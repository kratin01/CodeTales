import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function Login() {
  const { axios, setToken } = useAppContext();
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    setPending(true);
    try {
      const { data } = await axios.post("/api/admin/login", Object.fromEntries(fields));
      if (data.success && data.token) setToken(data.token);
      else toast.error(data.message || "Login failed");
    } catch (error) {
      toast.error(error.response?.data?.message || "Can’t sign in right now. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="grid place-items-center min-h-dvh bg-mist p-4">
      <div className="w-full max-w-md p-7 sm:p-10 bg-white rounded-3xl border border-line">
        <Link to="/" className="brand"><img src="/logo2.png" width="34" alt="" />CodeTales</Link>
        <h1 className="text-2xl font-semibold mt-7">Admin login</h1>
        <form onSubmit={handleSubmit} className="grid gap-5 mt-6 mb-4">
          <label>Email<input className="field" name="email" autoComplete="username" type="email" required /></label>
          <div className="relative">
            <label>Password<input className="field !pr-12" name="password" autoComplete="current-password"
              type={showPassword ? "text" : "password"} required /></label>
            <button type="button" aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)} className="absolute right-0 bottom-0 p-3.5 text-muted">
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button type="submit" disabled={pending} className="pill">{pending ? "Signing in…" : "Log in"}</button>
        </form>
        <Link className="action text-sm" to="/"><ArrowLeft size={16} /> Back to posts</Link>
      </div>
    </main>
  );
}
