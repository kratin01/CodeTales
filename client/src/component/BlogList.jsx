import { ArrowDownWideNarrow, Bookmark, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import ShimmerUI from "./ShimmerUI_BlogCards";
import { useAppContext } from "../context/AppContext";
import { blogCategories, selectStories } from "../stories";

export default function BlogList({ params, update, savedOnly }) {
  const { blogs, loading, unavailable, fetchBlogs, saved } = useAppContext();
  const category = params.get("topic") || "";
  const query = params.get("q") || "";
  const order = params.get("sort") || "";
  const posts = selectStories(blogs, { query, category, order, savedIds: savedOnly ? saved : null });
  const emptyList = savedOnly && !blogs.some(blog => saved.includes(blog._id));

  return (
    <section id="stories" aria-label="Posts" tabIndex={-1}>
      <div className="filters">
        <div className="flex flex-wrap gap-1 sm:gap-2" role="group" aria-label="Topic">
          {["All", ...blogCategories].map(topic => {
            const value = topic === "All" ? "" : topic;
            return <button key={topic} aria-pressed={category === value}
              onClick={() => update("topic", value)}>{value || "All posts"}</button>;
          })}
        </div>
        {!loading && !unavailable && <span className="text-sm text-muted min-[721px]:hidden">{posts.length} {posts.length === 1 ? "post" : "posts"}</span>}
        <label className="sort">
          <ArrowDownWideNarrow size={17} />
          <select value={order} aria-label="Sort posts" onChange={event => update("sort", event.target.value)}>
            <option value="">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="quick">Quick reads first</option>
          </select>
          <ChevronDown size={15} />
        </label>
      </div>
      {loading ? <ShimmerUI /> : unavailable ? (
        <div className="empty" role="alert">
          <p>Posts couldn’t load.</p>
          <button className="pill" onClick={fetchBlogs}>Try again</button>
        </div>
      ) : posts.length ? (
        <>
          <p className="sr-only" role="status">{posts.length} matching posts</p>
          <div className="story-grid">
            {posts.map(blog => <BlogCard key={blog._id} blog={blog} />)}
          </div>
        </>
      ) : (
        <div className="empty" role="status">
          {emptyList ? <>
            <Bookmark size={26} />
            <h2>No saved posts yet</h2>
            <p>Tap the bookmark on a post to read it later.</p>
            <Link to="/" className="pill">Explore posts</Link>
          </> : blogs.length ? <>
            <h2>No matching posts</h2>
            <Link to={savedOnly ? "/?saved=1" : "/"} className="pill">Clear filters</Link>
          </> : <h2>No published posts yet</h2>}
        </div>
      )}
    </section>
  );
}
