import { Link } from "react-router-dom";
import { FilePen, Files, MessageSquare, Plus } from "lucide-react";
import useAdminData from "../../component/admin/useAdminData";
import AdminError from "../../component/admin/AdminError";
import PostTable from "../../component/admin/PostTable";
import ShimmerUI from "../../component/admin/ShimmerUI/ShimmerUI";

export default function Dashboard() {
  const { data, loading, refresh } = useAdminData("dashboard", "dashboardData");
  if (loading) return <ShimmerUI />;
  if (!data) return <AdminError retry={refresh} />;

  const stats = [
    ["Posts", data.blogs, "listBlog", <Files size={20} />],
    ["Comments", data.comments, "comments", <MessageSquare size={20} />],
    ["Drafts", data.drafts, "listBlog?status=drafts", <FilePen size={20} />],
  ];
  return (
    <>
      <div className="flex justify-between items-center gap-2">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <Link className="pill text-sm" to="addBlog"><Plus size={16} /> New post</Link>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-4 my-7">
        {stats.map(([label, count, to, icon]) => (
          <Link key={label} to={to} className="bg-white border border-line rounded-2xl p-3 sm:p-5 hover:border-primary">
            <div className="text-primary mb-3">{icon}</div>
            <p className="text-2xl font-semibold">{count}</p>
            <p className="text-muted text-xs sm:text-base">{label}</p>
          </Link>
        ))}
      </div>
      <h2 className="text-xl font-medium">Latest posts</h2>
      <PostTable posts={data.recentBlogs} refresh={refresh} />
    </>
  );
}
