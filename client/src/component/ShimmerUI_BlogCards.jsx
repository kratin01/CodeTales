export default function ShimmerUI() {
  return (
    <div className="story-grid motion-safe:animate-pulse" role="status">
      <span className="sr-only">Loading posts…</span>
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="space-y-4">
          <div className="aspect-video rounded-2xl bg-mist" />
          <div className="h-3 w-1/3 rounded bg-mist" />
          <div className="h-5 w-4/5 rounded bg-mist" />
        </div>
      ))}
    </div>
  );
}
