import { X, Phone, Apple } from "lucide-react";
import { useUser } from "../context/UserContext";

export default function SignInModal({ open, onClose }) {
  const { loginWithGoogle } = useUser();

  if (!open) return null;

  const handleGoogleLogin = async () => {
    await loginWithGoogle();
    onClose(); // Close modal after login attempt
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-slate-900">Log in or sign up</h2>
          <p className="mt-2 text-sm text-slate-500">
            You’ll get smarter responses and can upload files, images, and more.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          <button onClick={handleGoogleLogin} className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21.35 11.1H12v2.8h5.35c-.23 1.2-.95 2.2-2.02 2.88v2.38h3.27c1.92-1.76 3.03-4.36 3.03-7.26 0-.62-.06-1.22-.18-1.8z" fill="#4285F4" />
              <path d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.27-2.38c-.9.6-2.05.96-3.35.96-2.58 0-4.77-1.74-5.56-4.09H3.05v2.56C4.7 19.9 8.06 22 12 22z" fill="#34A853" />
              <path d="M6.44 13.06a5.97 5.97 0 0 1 0-3.94V6.56H3.05a9.994 9.994 0 0 0 0 10.88l3.39-2.38z" fill="#FBBC05" />
              <path d="M12 4.5c1.47 0 2.8.5 3.84 1.48l2.87-2.87C16.94 1.44 14.7.5 12 .5 8.06.5 4.7 2.6 3.05 5.86l3.39 2.56C7.23 6.24 9.42 4.5 12 4.5z" fill="#EA4335" />
            </svg>
            Continue with Gmail
          </button>
          <button className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <Apple className="h-5 w-5" />
            Continue with Apple
          </button>
          <button className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <Phone className="h-5 w-5" />
            Continue with phone
          </button>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          OR
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-medium uppercase tracking-[0.2em] text-slate-500" htmlFor="signin-email">
            Email address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="Email address"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-maroon-500 focus:bg-white"
          />
          <button className="w-full rounded-full bg-maroon-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-maroon-800">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
