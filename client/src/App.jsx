import { lazy, Suspense } from "react";
import Loader from "./component/Loader";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/admin/Layout";
import Dashboard from "./pages/admin/Dashboard";
import ListBlog from "./pages/admin/ListBlog";
import Comments from "./pages/admin/Comments";
import Login from "./component/admin/Login";

import { Toaster } from "react-hot-toast";
import { useAppContext } from "./context/AppContext";

const AddBlog = lazy(() => import("./pages/admin/AddBlog"));
const Blog = lazy(() => import("./pages/Blog"));

const App = () => {
  const { token } = useAppContext();
  return (
    <div>
      <Toaster position="bottom-center" />

      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:id" element={<Blog />} />

          <Route path="/admin" element={token ? <Layout /> : <Login />}>
            <Route index element={<Dashboard />} />
            <Route path="addBlog" element={<AddBlog />} />
            <Route path="listBlog" element={<ListBlog />} />
            <Route path="comments" element={<Comments />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
