"use client";

import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import toast from "react-hot-toast";

type AuthMode = "login" | "register";
type SubmitStatus = "idle" | "loading" | "success" | "error";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: AuthMode;
};

export default function AuthModal({
  isOpen,
  onClose,
  defaultMode = "login",
}: Props) {
  const { login } = useAuth();
  const [mode, setMode] = useState<AuthMode>(defaultMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState("");

  const handleClose = () => {
    setEmail("");
    setPassword("");
    setUsername("");
    setError("");
    setStatus("idle");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const body =
        mode === "login" ? { email, password } : { email, password, username };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      // store token
      if (data.session?.access_token) {
        login(data.session.access_token, data.session.refresh_token, data.user);
        localStorage.setItem("access_token", data.session.access_token);
        localStorage.setItem("refresh_token", data.session.refresh_token);
      }
      toast.success(
        mode === "login" ? "Welcome back! 👋" : "Account created! 🎉",
      );
      setStatus("success");
      setTimeout(() => handleClose(), 1500);
    } catch (err: any) {
      setError(err.message ?? "Something went wrong!");
      setStatus("error");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md bg-white dark:bg-[#0d0b1e] rounded-3xl shadow-2xl shadow-black/20 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top purple bar */}
        <div className="h-1.5 bg-gradient-to-r from-[#8370FE] to-[#a394ff]" />

        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-[22px] font-extrabold text-[#1E1E3A] dark:text-white">
                {mode === "login" ? "Welcome back! 👋" : "Join us! 🧠"}
              </h2>
              <p className="text-[13.5px] text-[#676781] dark:text-gray-400 mt-0.5">
                {mode === "login"
                  ? "Login to access your account"
                  : "Create your free account today"}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-xl text-[#9898A6] hover:text-[#1E1E3A] dark:hover:text-white hover:bg-[#F4F3FF] dark:hover:bg-white/10 transition-all"
            >
              <i className="bx bx-x text-xl" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex bg-[#F4F3FF] dark:bg-white/8 rounded-2xl p-1 mb-6">
            {(["login", "register"] as AuthMode[]).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                  setStatus("idle");
                }}
                className={`flex-1 py-2 text-[13.5px] font-bold rounded-xl transition-all duration-200 capitalize ${
                  mode === m
                    ? "bg-white dark:bg-[#8370FE] text-[#8370FE] dark:text-white shadow-sm"
                    : "text-[#676781] dark:text-gray-400 hover:text-[#8370FE]"
                }`}
              >
                {m === "login" ? "Login" : "Register"}
              </button>
            ))}
          </div>

          {/* Success state */}
          {status === "success" ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-400/15 flex items-center justify-center text-3xl mb-4">
                🎉
              </div>
              <h3 className="text-lg font-extrabold text-[#1E1E3A] dark:text-white mb-1">
                {mode === "login" ? "Welcome back!" : "Account created!"}
              </h3>
              <p className="text-[13.5px] text-[#676781] dark:text-gray-400">
                {mode === "login" ? "You're now logged in." : "You're all set!"}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Username — register only */}
              {mode === "register" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                    Username
                  </label>
                  <div className="relative">
                    <i className="bx bx-user absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9898A6] text-lg" />
                    <input
                      type="text"
                      placeholder="How should we call you?"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Email
                </label>
                <div className="relative">
                  <i className="bx bx-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9898A6] text-lg" />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Password
                </label>
                <div className="relative">
                  <i className="bx bx-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9898A6] text-lg" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder={
                      mode === "register"
                        ? "Min. 8 characters"
                        : "Your password"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full pl-10 pr-11 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9898A6] hover:text-[#8370FE] transition-colors"
                  >
                    <i
                      className={`bx ${showPassword ? "bx-hide" : "bx-show"} text-lg`}
                    />
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-400/10 border border-red-200 dark:border-red-400/20 rounded-xl text-[13px] font-medium text-red-600 dark:text-red-400">
                  <i className="bx bx-error-circle shrink-0" />
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3 bg-[#8370FE] hover:bg-[#6B5FE4] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[14px] font-bold rounded-xl shadow-md shadow-[#8370FE]/25 hover:-translate-y-px active:translate-y-0 transition-all duration-150 flex items-center justify-center gap-2"
              >
                {status === "loading" ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {mode === "login" ? "Logging in..." : "Creating account..."}
                  </>
                ) : (
                  <>
                    <i
                      className={`bx ${mode === "login" ? "bx-log-in" : "bx-user-plus"} text-lg`}
                    />
                    {mode === "login" ? "Login" : "Create Account"}
                  </>
                )}
              </button>

              {/* Switch mode */}
              <p className="text-center text-[13px] text-[#9898A6] dark:text-gray-500">
                {mode === "login"
                  ? "Don't have an account? "
                  : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === "login" ? "register" : "login");
                    setError("");
                  }}
                  className="text-[#8370FE] font-semibold hover:underline"
                >
                  {mode === "login" ? "Register" : "Login"}
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
