import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import DeleteConfirmationModal from "../DeleteConfirmationModal";

export default function CommentTableItem({ comment, fetchComments }) {
  const { blog, createdAt, _id, name, content, isApproved } = comment;
  const { axios } = useAppContext();
  const [confirm, setConfirm] = useState(false);
  const [pending, setPending] = useState(false);

  async function update(action) {
    if (pending) return;
    setPending(true);
    setConfirm(false);
    try {
      const { data } = await axios.post(`/api/admin/${action}-comment`, { id: _id });
      if (!data.success) return toast.error(data.message);
      toast.success(data.message, { id: "admin-update" });
      fetchComments();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="p-5 wrap-anywhere border-b border-line last:border-0">
      <h2 className="font-medium">{blog?.title || "Deleted post"}</h2>
      <p className="text-sm text-muted mt-2">{name} · {new Date(createdAt).toLocaleDateString()}</p>
      <p className="py-3 whitespace-pre-wrap">{content}</p>
      <div className="flex items-center gap-5 text-sm">
        <button className="pill" disabled={pending} onClick={() => update(isApproved ? "disapprove" : "approve")}>
          {isApproved ? "Move to pending" : "Approve"}
        </button>
        <button className="text-red-700 py-2" disabled={pending} onClick={() => setConfirm(true)}>Delete</button>
      </div>
      {confirm && <DeleteConfirmationModal subject="comment" title={content}
        onClose={() => setConfirm(false)} onConfirm={() => update("delete")} />}
    </article>
  );
}
