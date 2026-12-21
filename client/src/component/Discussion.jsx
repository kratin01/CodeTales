import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

export default function Discussion({ id }) {
  const { axios } = useAppContext();
  const [comments, setComments] = useState(null);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    axios.post("/api/blog/comments", { blogId: id }, { signal: controller.signal })
      .then(({ data }) => {
        if (!data.success || !Array.isArray(data.comments)) throw new Error();
        setComments(data.comments);
      }).catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [id, axios, attempt]);

  async function addComment(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const content = fields.get("content").trim();
    if (!name || !content) return toast.error("Enter your name and a comment.");
    setPending(true);
    try {
      const { data } = await axios.post("/api/blog/add-comment", { blogId: id, name, content });
      if (!data.success) return toast.error(data.message || "Couldn’t submit comment.");
      form.reset();
      toast.success("Thanks! Your comment is awaiting review.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Couldn’t submit comment. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold mb-5">Comments {comments && `(${comments.length})`}</h2>
      {failed ? <p role="alert">Comments couldn’t load.{" "}
        <button className="underline" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Retry</button>
      </p> : !comments ? <p role="status">Loading comments…</p> :
        comments.map(item => (
          <div key={item._id} className="border-t border-line py-5">
            <span className="font-medium">{item.name}</span>
            <time className="text-sm text-muted ml-3" dateTime={item.createdAt}>
              {new Date(item.createdAt).toLocaleDateString()}
            </time>
            <p className="whitespace-pre-wrap mt-2">{item.content}</p>
          </div>
        ))}
      <form onSubmit={addComment} className="mt-5">
        <fieldset disabled={pending} className="grid gap-4">
          <label>Your name<input className="field" name="name" autoComplete="name" required /></label>
          <label>Comment<textarea name="content" className="field" rows="4" required /></label>
          <div className="flex flex-wrap items-center gap-4 justify-between">
            <p className="text-sm text-muted">Comments appear after approval.</p>
            <button className="pill" type="submit">{pending ? "Sending…" : "Submit comment"}</button>
          </div>
        </fieldset>
      </form>
    </section>
  );
}
