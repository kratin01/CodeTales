import React, { useState } from "react";
import { blogCategories } from "../assets/assets";
import { motion } from "motion/react";
import BlogCard from "./BlogCard";
import { useAppContext } from "../context/AppContext";
import ShimmerUI from "./ShimmerUI_BlogCards";

const BlogList = () => {
  const [menu, setMenu] = useState("All");
  const { blogs, input, loading, unavailable, fetchBlogs } = useAppContext();
  const query = input.trim().toLowerCase();
  const results = blogs.filter(blog =>
    (menu === "All" || menu === blog.category) &&
    [blog.title,blog.subTitle,blog.category].some(text => text?.toLowerCase().includes(query))
  );

  if (unavailable) return (
    <section className="text-center my-16" role="alert">
      <p>The blog feed is unavailable.</p>
      <button onClick={fetchBlogs} className="mt-3 text-primary underline cursor-pointer">Try again</button>
    </section>
  );
  if (loading) {
    return <ShimmerUI />;
  }

  return (
    <div>
      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-8 my-10 relative">
        {blogCategories.map((item) => (
          <div key={item} className="relative">
            <button
              onClick={() => setMenu(item)}
              className={`cursor-pointer text-gray-500 ${
                menu === item && "text-white px-4 pt-0.5"
              }`}
            >
              {item}
              {menu === item && (
                <motion.div
                  layoutId="underline"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute left-0 right-0 top-0 h-7 -z-1 bg-primary rounded-full"
                ></motion.div>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Blog cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40">
        {!results.length && <p className="col-span-full text-center text-gray-600" role="status">
          {blogs.length ? "No posts match this search and category." : "No published posts yet."}
        </p>}
        {results.map((item) => (
            <BlogCard key={item._id} blog={item} />
          ))}
      </div>
    </div>
  );
};

export default BlogList;
