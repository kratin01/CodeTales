
import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const { title, description, category, image,_id } = blog || {};


  return (
    <Link to={`/blog/${_id}`}
      className="w-full rounded-lg overflow-hidden shadow hover:scale-105 hover:shadow-primary/25 duration-300 cursor-pointer"
    >
      <img
        src={image || "/placeholder.jpg"}
        alt={title}
        className="aspect-video object-cover"
      />
      <span className="ml-5 mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs">
        {category}
      </span>
      <div className="p-5">
        <h5 className="mb-2 font-medium text-gray-900">{title}</h5>
        <p className="mb-3 text-sm text-gray-600">{(blog.subTitle || description || "").replace(/<[^>]*>/g, "").slice(0, 105)}</p>
      </div>
    </Link>
  );
};

export default BlogCard;
