import { Clock3 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { readingMinutes } from "../stories";
import SaveButton from "./SaveButton";
import Cover from "./Cover";

export default function BlogCard({ blog }) {
  const { title, category, image, _id, publishedAt = blog.createdAt } = blog;
  const { search } = useLocation();
  return (
    <article className="story">
      <Link to={`/blog/${_id}`} state={{ from: "/" + search }}>
        <div className="overflow-hidden rounded-2xl">
          <Cover src={image} lazy />
        </div>
        <div className="flex items-center gap-3 mt-4 text-[13px] text-muted">
          <span className="topic" data-topic={category}>{category}</span>
          <span className="flex items-center gap-1.5"><Clock3 size={14} />
            {readingMinutes(blog.description)} min read
          </span>
        </div>
        <h2>{title}</h2>
        <time className="text-sm text-muted" dateTime={publishedAt}>
          {new Date(publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </time>
      </Link>
      <SaveButton blog={blog} compact />
    </article>
  );
}
