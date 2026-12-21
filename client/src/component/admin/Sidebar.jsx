import { Files, LayoutDashboard, MessageSquare, SquarePen } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  ["/admin", "Dashboard", <LayoutDashboard size={19} />],
  ["/admin/addBlog", "New post", <SquarePen size={19} />],
  ["/admin/listBlog", "Posts", <Files size={19} />],
  ["/admin/comments", "Comments", <MessageSquare size={19} />],
];

export default function Sidebar() {
  return (
    <nav aria-label="Admin" className="flex md:flex-col justify-between md:justify-start p-2 md:p-4 md:w-52 lg:w-60 gap-1">
      {links.map(([to, label, icon]) => (
        <NavLink key={to} end to={to}
          className="flex flex-col md:flex-row items-center gap-1 md:gap-3 px-1 md:px-4 py-3 rounded-xl text-xs md:text-base font-medium text-muted hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:text-primary">
          {icon}{label}
        </NavLink>
      ))}
    </nav>
  );
}
