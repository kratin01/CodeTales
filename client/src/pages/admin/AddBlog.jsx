import { useEffect, useRef, useState } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { blogCategories, readingMinutes } from "../../stories";

const AddBlog = () => {
  const { axios, fetchBlogs, navigate } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const [minutes, setMinutes] = useState(0);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCategory] = useState("");
  const [isPublished, setIsPublished] = useState(false);

  // ---- Quill init ----
  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write your blog content here...",
        modules: {
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ["bold", "italic", "underline", "strike"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["link", "blockquote", "code-block"],
            ["clean"],
          ],
        },
      });
      const editor = quillRef.current;
      editor.root.setAttribute("aria-label", "Post content");
      editor.on("text-change", () => {
        setMinutes(editor.getText().trim() ? readingMinutes(editor.root.innerHTML) : 0);
      });
    }
  }, []);

  // ---- Generate AI content ----
  const generateContent = async () => {
    if (!title.trim()) {
      toast.error("Please enter a title first");
      return;
    }

    if (minutes && !window.confirm("Replace the current post content with an AI draft?")) return;
    const editor = quillRef.current;
    editor.disable();
    try {
      setLoading(true);

      const { data } = await axios.post("/api/blog/generate", {
        prompt: title,
      });

      if (!data?.success) {
        toast.error(data?.message || "Failed to generate content");
        return;
      }

      const html = (data.content || "").trim();

      if (!html) {
        toast.error("Empty content from AI");
        return;
      }

      quillRef.current.setText(""); // reset
      quillRef.current.clipboard.dangerouslyPasteHTML(0, html);
      toast.success("Content generated");
    } catch (err) {
      toast.error(err?.message || "Error generating content");
    } finally {
      editor.enable();
      setLoading(false);
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (isAdding || loading) return;
    if (!title.trim() || !quillRef.current?.getText().trim()) {
      toast.error("Add a title and post content first.");
      return;
    }

    try {
      setIsAdding(true);

      const description = quillRef.current.root.innerHTML;

      const blog = {
        title: title.trim(),
        subTitle: subTitle.trim(),
        description,
        category,
        isPublished,
      };

      const formData = new FormData();
      formData.append("blog", JSON.stringify(blog));
      formData.append("image", e.currentTarget.elements.image.files[0]);

      const { data } = await axios.post("/api/blog/add", formData);

      if (data.success) {
        toast.success(data.message || "Blog created");

        if (isPublished) fetchBlogs();
        navigate(isPublished ? "/" : "/admin/listBlog?status=drafts");
      } else {
        toast.error(data.message || "Failed to add blog");
      }
    } catch (err) {
      toast.error(err?.message || "Error adding blog");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold mb-5">New post</h1>
      <fieldset className="bg-white rounded-2xl p-5 sm:p-8 grid gap-5 border border-line" disabled={isAdding}>
        <label>Title
          <input className="field" required onChange={e => setTitle(e.target.value)} value={title} />
        </label>
        <label>Subtitle (optional)
          <input className="field" onChange={e => setSubTitle(e.target.value)} value={subTitle} />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>Cover image
            <input className="field text-sm file:text-primary file:font-semibold file:mr-2"
              type="file" name="image" accept="image/*" required
              onChange={event => {
                const file = event.target.files[0];
                setPreview(file ? URL.createObjectURL(file) : "");
              }} />
          </label>
          <label>Category
            <select className="field" required value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">Choose category</option>
              {blogCategories.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          {preview && <img src={preview} alt="Cover preview" className="max-h-40 rounded-lg" />}
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span>Post content</span>
            <button disabled={loading} type="button" onClick={generateContent}
              className="text-sm font-medium rounded-full bg-mist text-primary py-2 px-4">
              {loading ? "Generating…" : "Generate with AI"}
            </button>
          </div>
          <div className="[&_.ql-editor]:min-h-60 [&_.ql-editor]:text-base">
            <div ref={editorRef} />
          </div>
          <p className="text-sm text-muted mt-2">{minutes} min read</p>
        </div>
        <div className="flex items-center flex-wrap gap-3 justify-between">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-4 accent-primary" checked={isPublished}
              onChange={e => setIsPublished(e.target.checked)} /> Publish now
          </label>
          <button disabled={loading || isAdding} className="pill" type="submit">
            {isAdding ? "Saving…" : isPublished ? "Publish post" : "Save draft"}
          </button>
        </div>
      </fieldset>
    </form>
  );
};

export default AddBlog;
