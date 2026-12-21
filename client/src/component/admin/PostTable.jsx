import BlogTableItem from "./BlogTableItem";

export default function PostTable({ posts, refresh }) {
  return (
    <div className="mt-5 rounded-2xl border border-line bg-white overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-muted">
          <tr>
            <th className="p-4 font-medium">Post title</th>
            <th className="p-4 font-medium max-sm:hidden">Date</th>
            <th className="p-4 font-medium max-sm:hidden">Status</th>
            <th className="p-4 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.length ? posts.map(blog =>
            <BlogTableItem key={blog._id} blog={blog} fetchBlogs={refresh} />
          ) : <tr><td className="p-6 text-muted text-center" colSpan="4">No posts here yet.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
