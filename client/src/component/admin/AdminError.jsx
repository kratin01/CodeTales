export default function AdminError({ retry }) {
  return (
    <div role="alert" className="empty">
      <p>Couldn’t load this page. Try again or log out and sign back in.</p>
      <button className="pill" onClick={retry}>Try again</button>
    </div>
  );
}
