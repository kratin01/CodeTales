import { Bookmark } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function SaveButton({ blog, compact = false }) {
  const { saved, toggleSaved } = useAppContext();
  const active = saved.includes(blog._id);
  const label = active ? "Remove from saved" : "Save for later";
  return (
    <button className={compact ? "bookmark" : "action"} title={label}
      aria-label={`${label} — ${blog.title}`} aria-pressed={active} onClick={() => toggleSaved(blog._id)}>
      <Bookmark size={18} fill={active ? "currentColor" : "none"} />
      {!compact && (active ? "Saved" : "Save")}
    </button>
  );
}
