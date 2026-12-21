import DOMPurify from "dompurify";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Link2 } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../component/NavBar";
import Footer from "../component/Footer";
import Loader from "../component/Loader";
import Cover from "../component/Cover";
import SaveButton from "../component/SaveButton";
import Discussion from "../component/Discussion";
import { useAppContext } from "../context/AppContext";
import { readingMinutes } from "../stories";

function ReadingProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const article = bar.current.closest("article");
    function update() {
      const distance = article.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const ratio = distance <= 0 ? 1 : Math.min(1, window.scrollY / distance);
      bar.current.style.transform = `scaleX(${ratio})`;
    }
    const observer = new ResizeObserver(update);
    observer.observe(article);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="fixed top-0 inset-x-0 origin-left h-1 bg-[#8762b3] z-20" ref={bar} aria-hidden="true" />;
}

function Article({ blog, from }) {
  const publishedAt = blog.publishedAt ?? blog.createdAt;
  const [showLink, setShowLink] = useState(false);
  const url = window.location.origin + window.location.pathname;
  const markup = useMemo(() => {
    const fragment = DOMPurify.sanitize(blog.description, {
      USE_PROFILES: { html: true }, RETURN_DOM_FRAGMENT: true,
    });
    // Some editor-generated posts repeat the post title as the first heading.
    const first = fragment.firstElementChild;
    if (first?.matches("h1,h2") && first.textContent.trim() === blog.title.trim()) first.remove();
    const body = document.createElement("div");
    body.append(fragment);
    return { __html: body.innerHTML };
  }, [blog]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    } catch {
      setShowLink(true);
    }
  }

  return (
    <article>
      <title>{blog.title + " · CodeTales"}</title>
      <ReadingProgress />
      <div className="flex items-center justify-between flex-wrap mb-7 gap-3 text-sm">
        <Link to={from} className="action"><ArrowLeft size={17} /> Back to posts</Link>
        <div className="flex gap-4 items-center">
          <SaveButton blog={blog} />
          <button className="action" onClick={copyLink}><Link2 size={17} /> Copy link</button>
        </div>
      </div>
      {showLink && <label className="block mb-4">Copy this link to share
        <input className="field" readOnly value={url} onFocus={event => event.target.select()} />
      </label>}
      <span className="topic" data-topic={blog.category}>{blog.category}</span>
      <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.12] tracking-tight mt-4">{blog.title}</h1>
      {blog.subTitle && <p className="text-lg sm:text-xl text-muted mt-4">{blog.subTitle}</p>}
      <div className="flex gap-x-3 gap-y-1 flex-wrap items-center mt-5 mb-8 text-sm text-muted">
        <span className="font-medium text-primary">Kratin Aggarwal</span>
        <time dateTime={publishedAt}>{new Date(publishedAt).toLocaleDateString("en-US", { dateStyle: "long" })}</time>
        <span>{readingMinutes(blog.description)} min read</span>
      </div>
      <div className="rounded-2xl overflow-hidden"><Cover src={blog.image} /></div>
      <div className="rich-text mt-9" dangerouslySetInnerHTML={markup} />
    </article>
  );
}

function Post({ id }) {
  const { axios, blogs } = useAppContext();
  const { state } = useLocation();
  const from = state?.from || "/";
  const [failed, setFailed] = useState(false);
  const [blog, setBlog] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const controller = new AbortController();
    axios.get(`/api/blog/${id}`, { signal: controller.signal }).then(({ data }) => {
      if (!data.success || !data.blog) throw new Error();
      setBlog(data.blog);
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, [id, attempt, axios]);

  if (failed) return (
    <div className="empty" role="alert">
      <p>Couldn’t load this post. It may no longer be available.</p>
      <button className="pill" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Try again</button>
      <Link className="action" to={from}>Back to posts</Link>
    </div>
  );
  if (!blog) return <Loader />;

  const others = blogs.filter(item => item._id !== id);
  const next = others.find(item => item.category === blog.category) || others[0];
  return (
    <main className="mx-auto w-[90%] max-w-[720px] mt-5 sm:mt-10 wrap-anywhere">
      <Article blog={blog} from={from} />
      {next && (
        <Link to={`/blog/${next._id}`} state={{ from }}
          className="flex gap-4 items-center justify-between p-6 rounded-2xl bg-mist my-10 hover:bg-purple-100">
          <div>
            <p className="text-sm text-muted mb-1">Read next</p>
            <h2 className="text-lg font-medium text-primary">{next.title}</h2>
          </div>
          <ArrowUpRight className="shrink-0" />
        </Link>
      )}
      <Discussion id={id} />
    </main>
  );
}

export default function Blog() {
  const { id } = useParams();
  return <><Navbar /><Post key={id} id={id} /><Footer /></>;
}
