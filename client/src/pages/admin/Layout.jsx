import { Link, Outlet } from "react-router-dom";
import Sidebar from "../../component/admin/Sidebar";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

export default function Layout() {
  const { setToken, navigate } = useAppContext();

  function logout() {
    setToken(null);
    navigate("/");
    toast.success("Logged out");
  }

  return (
    <>
      <header className="flex items-center justify-between px-5 sm:px-9 py-4 border-b border-line">
        <Link to="/" className="brand"><img src="/logo2.png" width="36" alt="" />CodeTales</Link>
        <button onClick={logout} className="pill text-sm">Log out</button>
      </header>
      <div className="md:flex min-h-[calc(100dvh-78px)]">
        <Sidebar />
        <main className="bg-mist flex-1 min-w-0 p-4 sm:p-8 lg:p-12">
          <div className="max-w-5xl mx-auto"><Outlet /></div>
        </main>
      </div>
    </>
  );
}
