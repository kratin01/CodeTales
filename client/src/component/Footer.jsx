import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="wrap flex flex-wrap justify-between items-center gap-4 border-t border-line py-7 mt-16 text-sm text-muted">
      <Link to="/" className="flex gap-2 items-center">
        <img src="/logo2.png" alt="" width="23" height="23" />
        © {new Date().getFullYear()} CodeTales
      </Link>
      <a href="#root" className="action">Back to top <ArrowUp size={16} /></a>
    </footer>
  );
}
