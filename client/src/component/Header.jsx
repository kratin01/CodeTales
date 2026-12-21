import { Search, X } from "lucide-react";
import { useRef } from "react";

export default function Header({ query, savedOnly, update }) {
  const input = useRef(null);
  return (
    <header className="hero">
      <div className="relative z-10">
        <h1>{savedOnly ? <>Saved <em>stories</em></> : <>Ideas worth <em>exploring.</em></>}</h1>
        <p>{savedOnly ? "Your reading list, saved in this browser." :
          "Kratin Aggarwal’s notes on tech, money and everyday life."}</p>
        <form role="search" className="search-box" onSubmit={event => {
          event.preventDefault();
          document.getElementById("stories").focus();
        }}>
          <Search size={20} aria-hidden="true" />
          <input ref={input} type="search" value={query} aria-label="Search posts"
            onChange={event => update("q", event.target.value)}
            placeholder={savedOnly ? "Search saved posts" : "Search posts or topics"} />
          {query && <button type="button" aria-label="Clear search" onClick={() => {
            update("q", "");
            input.current.focus();
          }}><X size={18} /></button>}
          <button className="pill" type="submit">Search</button>
        </form>
      </div>
      <img className="desk" src="/reading.svg" alt="" />
    </header>
  );
}
