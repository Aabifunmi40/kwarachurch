import { useState } from "react";
import { Link } from "react-router-dom";

const ROOT = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:5000" : "https://kwarabackend.onrender.com")
).replace(/\/(api)?\/?$/, "");
const input = "w-full rounded-lg border border-slate-300 px-4 py-3";

export default function AdminSignup() {
  const [message, setMessage] = useState("");

  async function signup(e) {
    e.preventDefault();
    const { setupKey, email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setMessage("Creating account...");

    try {
      const res = await fetch(`${ROOT}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-setup-key": setupKey },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      setMessage(data.message || (res.ok ? "Account created." : `Error ${res.status}`));
    } catch {
      setMessage("Could not reach the server.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0F1F4B] px-5 pb-10 pt-32">
      <form onSubmit={signup} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8">
        <h1 className="text-center text-3xl font-bold text-[#0F1F4B]">Admin sign up</h1>
        <input name="email" type="email" required placeholder="Email" className={input} />
        <input name="password" type="password" required minLength={8} placeholder="Password (8+ characters)" className={input} />
        <input name="setupKey" type="password" required placeholder="Setup key" className={input} />
        <button className="w-full rounded-full bg-[#0F1F4B] py-3 font-semibold text-white">Sign up</button>
        <p role="status" className="text-center text-sm">{message}</p>
        <Link to="/admin" className="block text-center text-sm underline">Go to login</Link>
      </form>
    </main>
  );
}