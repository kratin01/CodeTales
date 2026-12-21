import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import DeleteConfirmationModal from "../DeleteConfirmationModal";

export default function BlogTableItem({ blog, fetchBlogs }) {
  const { title, publishedAt = blog.createdAt, isPublished } = blog;
  const { axios, fetchBlogs: refreshPublicFeed } = useAppContext();
  const [confirm, setConfirm] = useState(false);
  const [pending, setPending] = useState(false);

  async function update(action) {
    if (pending) return;
    setPending(true);
    setConfirm(false);
    try {
      const { data } = await axios.post("/api/blog/" + action, { id: blog._id });
      if (!data.success) return toast.error(data.message);
      toast.success(data.message, { id: "admin-update" });
      refreshPublicFeed();
      fetchBlogs();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <tr className="border-t border-line">
      <td className="p-4 font-medium wrap-anywhere">{title}</td>
      <td className="p-4 max-sm:hidden text-muted">{new Date(publishedAt).toLocaleDateString()}</td>
      <td className="p-4 max-sm:hidden">
        <span className={isPublished ? "text-green-700" : "text-amber-800"}>
          {isPublished ? "Published" : "Draft"}
        </span>
      </td>
      <td className="p-2 sm:p-4 w-32">
        <div className="flex items-center gap-2">
          <button disabled={pending} onClick={() => update("toggle-publish")}
            className="border border-line hover:bg-mist px-2 py-2 rounded-lg">
            {isPublished ? "Unpublish" : "Publish"}
          </button>
          <button disabled={pending} aria-label={`Delete ${title}`} className="p-2 text-red-700"
            onClick={() => setConfirm(true)}><Trash2 size={17} /></button>
        </div>
        {confirm && <DeleteConfirmationModal onClose={() => setConfirm(false)}
          onConfirm={() => update("delete")} title={title} subject="post" />}
      </td>
    </tr>
  );
}
