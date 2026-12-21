import { useSearchParams } from "react-router-dom";
import Navbar from "../component/NavBar";
import Header from "../component/Header";
import BlogList from "../component/BlogList";
import Footer from "../component/Footer";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const savedOnly = params.has("saved");

  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  return (
    <>
      <Navbar />
      <main className="wrap min-h-[68vh]">
        <Header query={params.get("q") || ""} savedOnly={savedOnly} update={update} />
        <BlogList params={params} update={update} savedOnly={savedOnly} />
      </main>
      <Footer />
    </>
  );
}
