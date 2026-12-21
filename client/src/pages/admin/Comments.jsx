import { useState } from "react";
import useAdminData from "../../component/admin/useAdminData";
import AdminError from "../../component/admin/AdminError";
import CommentTableItem from "../../component/admin/CommentTableItem";
import ShimmerUI from "../../component/admin/ShimmerUI/ShimmerUI_Comments";

export default function Comments() {
  const [approved, setApproved] = useState(false);
  const { data, loading, refresh } = useAdminData("comments", "comments");
  if (loading) return <ShimmerUI />;
  if (!data) return <AdminError retry={refresh} />;
  const comments = data.filter(comment => comment.isApproved === approved);
  return (
    <>
      <h1 className="text-2xl font-semibold">Comments</h1>
      <div className="filters">
        <div className="flex gap-2">
          <button aria-pressed={!approved} onClick={() => setApproved(false)}>Pending</button>
          <button aria-pressed={approved} onClick={() => setApproved(true)}>Approved</button>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-line">
        {comments.length ? comments.map(comment =>
          <CommentTableItem key={comment._id} comment={comment} fetchComments={refresh} />
        ) : <p className="text-muted p-6 text-center">No {approved ? "approved" : "pending"} comments.</p>}
      </div>
    </>
  );
}
