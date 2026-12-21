import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import useAdminData from "../../component/admin/useAdminData";
import AdminError from "../../component/admin/AdminError";
import PostTable from "../../component/admin/PostTable";
import ShimmerUI from "../../component/admin/ShimmerUI/ShimmerUI_ListBlog";

export default function ListBlog() {
  const { data, loading, refresh } = useAdminData("blogs", "blogs");
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const status = params.get("status") || "";
  if (loading) return <ShimmerUI />;
  if (!data) return <AdminError retry={refresh} />;
  const posts = data.filter(post =>
    (!status || post.isPublished === (status === "published")) &&
    post.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <h1 className="text-2xl font-semibold">Posts</h1>
      <div className="mt-5 flex gap-2">
        <input className="field min-w-0 max-w-sm" type="search" value={query} aria-label="Search by title"
          placeholder="Search by title" onChange={event => setQuery(event.target.value)} />
        <select className="field max-w-32" value={status} aria-label="Post status"
          onChange={event => setParams(event.target.value ? { status: event.target.value } : {})}>
          <option value="">All posts</option>
          <option value="published">Published</option>
          <option value="drafts">Drafts</option>
        </select>
      </div>
      <PostTable posts={posts} refresh={refresh} />
    </>
  );
}
