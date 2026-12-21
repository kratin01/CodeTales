import { ArrowUpRight, Bookmark } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function Navbar() {
  const { token } = useAppContext();
  const [params] = useSearchParams();
  const saved = params.has("saved");

  return (
    <nav className="wrap flex items-center justify-between py-5 sm:py-6" aria-label="Main">
      <Link to="/" className="brand">
        <img src="/logo2.png" alt="" width="38" height="38" />
        CodeTales
      </Link>
      <div className="flex items-center gap-3 sm:gap-7 text-sm sm:text-base">
        <Link to={saved ? "/" : "/?saved=1"} className="action">
          <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
          {saved ? "All posts" : "Saved"}
        </Link>
        <Link to="/admin" className="pill">
          {token ? "Dashboard" : "Login"} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}
