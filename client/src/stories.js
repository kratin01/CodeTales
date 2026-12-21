export const blogCategories = ["Technology", "Startup", "Lifestyle", "Finance"];

export function readSaved(value) {
  try {
    const ids = JSON.parse(value);
    return Array.isArray(ids) ? ids.filter(id => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function readingMinutes(html = "") {
  const words = html.replace(/<[^>]*>|&nbsp;|&#160;/gi, " ").match(/\S+/g);
  return Math.max(1, Math.ceil((words?.length || 0) / 220));
}

export function selectStories(blogs, { query = "", category, order, savedIds }) {
  const term = query.trim().toLowerCase();
  const results = blogs.filter(blog =>
    (!savedIds || savedIds.includes(blog._id)) &&
    (!category || blog.category === category) &&
    (!term || [blog.title, blog.subTitle, blog.category].some(
      value => value?.toLowerCase().includes(term)
    ))
  );
  // The published feed is already newest first.
  if (order === "oldest") results.reverse();
  if (order === "quick") {
    const minutes = new Map(results.map(blog => [blog, readingMinutes(blog.description)]));
    results.sort((a, b) => minutes.get(a) - minutes.get(b));
  }
  return results;
}
