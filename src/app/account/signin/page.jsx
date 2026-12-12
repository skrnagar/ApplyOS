"use client";
import { useEffect, useState } from "react";
import useAuth from "@/utils/useAuth";
import useRedirectIfAuthenticated from "@/utils/useRedirectIfAuthenticated";
import { isServerAuthEnabled, isSupabaseAuthEnabled } from "@/utils/authMode";
import { metaForPath } from "@/utils/seo";

export function meta() {
  return metaForPath("/account/signin");
}
import { Eye, EyeOff, Calendar } from "lucide-react";
import AccountAuthShell from "@/components/auth/AccountAuthShell";
import { Link } from "react-router";
import { AccountInput } from "@/components/auth/AccountInput";

const URL_ERROR_MESSAGES = {
  Configuration:
    "Server auth configuration is missing or invalid. If you’re the admin, set AUTH_SECRET and AUTH_URL.",
  AccessDenied: "You don’t have permission to sign in.",
  Verification: "This sign-in link has expired or was already used.",
  CredentialsSignin: "Incorrect email or password.",
  OAuthSignin: "Could not complete sign-in with the provider.",
  OAuthCallback: "Something went wrong during the OAuth callback.",
  Default: "Sign-in could not be completed.",
};

const FIELD_ERRORS = {
  CredentialsSignin: "Incorrect email or password.",
  AccessDenied: "You don't have permission to sign in.",
  EmailNotConfirmed: "Confirm your email first, then try signing in again.",
  Configuration:
    "Supabase URL or key is missing or invalid. In Vercel set NEXT_PUBLIC_SUPABASE_URL to https://YOUR_PROJECT.supabase.co and NEXT_PUBLIC_SUPABASE_ANON_KEY to your anon key, then redeploy.",
  AuthError:
    "Could not connect to Supabase. Check NEXT_PUBLIC_SUPABASE_URL (must be https://….supabase.co) and redeploy.",
};

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fromLeadPopup, setFromLeadPopup] = useState(false);
  const [adminRedirect, setAdminRedirect] = useState(false);
  const { signInWithCredentials } = useAuth();
  const serverAuth = isServerAuthEnabled();
  const supabaseAuth = isSupabaseAuthEnabled();
  const { checking } = useRedirectIfAuthenticated();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromEmail = params.get("email");
    if (fromEmail) setEmail(fromEmail);
    if (params.get("from") === "lead_popup") setFromLeadPopup(true);
    setAdminRedirect(params.get("callbackUrl") === "/admin" || params.get("callbackUrl") === "%2Fadmin");

    const code = params.get("error");
    if (code) {
      setError(URL_ERROR_MESSAGES[code] || URL_ERROR_MESSAGES.Default);
    }

    const next = new URL(window.location.href);
    let cleaned = false;
    if (next.searchParams.has("error")) {
      next.searchParams.delete("error");
      cleaned = true;
    }
    if (next.searchParams.has("from")) {
      next.searchParams.delete("from");
      cleaned = true;
    }
    if (cleaned) {
      window.history.replaceState({}, "", next.pathname + (next.search || ""));
    }
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    if (!email?.trim() || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }
    try {
      await signInWithCredentials({
        email: email.trim(),
        password,
        redirect: true,
      });
    } catch (err) {
      setError(
        FIELD_ERRORS[err?.message] ||
          (err?.message === "Incorrect email or password."
            ? err.message
            : null) ||
          err?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center gap-3">
        <div
          className="h-10 w-10 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"
          aria-hidden
        />
        <p className="text-sm text-neutral-500">Opening your workspace…</p>
      </div>
    );
  }

  return (
    <AccountAuthShell
      title="Welcome back"
      subtitle="Sign in to your HireOrbital workspace."
      backHref="/"
      backLabel="Home"
      secondaryBackHref="/account/signup"
      secondaryBackLabel="Sign up"
      banner={
        adminRedirect ? (
          <p className="rounded-xl border border-emerald-200/80 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-950 leading-relaxed">
            Signing in to access <strong>HireOrbital Admin</strong>. After sign-in you&apos;ll return
            to <code className="text-xs">/admin</code>. Your account also needs{" "}
            <code className="text-xs">profiles.is_admin = true</code> in Supabase.
          </p>
        ) : fromLeadPopup ? (
          <p className="rounded-xl border border-emerald-200/80 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-950 leading-relaxed">
            Welcome back — sign in to open your HireOrbital workspace.
          </p>
        ) : !serverAuth && !supabaseAuth ? (
          <p className="rounded-xl border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-sm text-amber-950 leading-relaxed">
            Demo mode: accounts are stored in this browser until you configure Supabase (
            <code className="text-xs">NEXT_PUBLIC_SUPABASE_*</code>) or server auth (
            <code className="text-xs">AUTH_SECRET</code>).
          </p>
        ) : null
      }
      footer={
        <>
          <p>
            New here?{" "}
            <Link to="/account/signup" className="font-semibold text-emerald-700 hover:text-emerald-800">
              Create an account
            </Link>
          </p>
          <p className="mt-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 font-semibold text-neutral-700 hover:text-emerald-800"
            >
              <Calendar size={16} aria-hidden />
              Schedule a call
            </Link>
          </p>
          <div className="mt-6 pt-5 border-t border-neutral-200/80 text-left">
            <h2 className="text-sm font-semibold text-neutral-900 mb-2">
              Inside your HireOrbital workspace
            </h2>
            <p className="text-xs text-neutral-600 leading-relaxed mb-3">
              Your dashboard shows every step of your job search in one place. Sign in anytime to
              see new jobs we sent for you and reply to your career assistant.
            </p>
            <ul className="space-y-1.5 text-xs text-neutral-600 mb-4 list-disc pl-4">
              <li>View daily job applications sent on your behalf.</li>
              <li>Check your resume score and updated LinkedIn profile tips.</li>
              <li>See recruiter outreach emails, replies, and interview dates.</li>
              <li>Update your target roles, pay range, and preferred cities anytime.</li>
            </ul>
            <p className="text-xs text-neutral-500 leading-relaxed mb-3">
              Not ready to sign in yet? Test your resume score for free or compare our monthly
              plans with no login needed. Your account data stays private and encrypted at all
              times. If you forgot your password, click the reset link above to receive a quick
              email link and get back into your workspace right away. Need extra help signing in?
              Reach out to our support team anytime and we will help you connect fast.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <Link to="/" className="text-emerald-700 hover:underline">
                Home
              </Link>
              <Link to="/resume-checker" className="text-emerald-700 hover:underline">
                Free ATS resume checker
              </Link>
              <Link to="/pricing" className="text-emerald-700 hover:underline">
                Pricing plans
              </Link>
              <Link to="/tools" className="text-emerald-700 hover:underline">
                Career tools
              </Link>
            </div>
          </div>
        </>
      }
    >
      <form
        onSubmit={onSubmit}
        onReset={(e) => e.preventDefault()}
        className="space-y-5"
        autoComplete="on"
      >
        <AccountInput
          id="signin-email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          autoComplete="email"
        />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="signin-password" className="text-sm font-medium text-neutral-700">
              Password
            </label>
              {supabaseAuth ? (
              <Link
                to="/account/forgot-password"
                className="text-sm font-medium text-emerald-700 hover:text-emerald-800"
              >
                Forgot password?
              </Link>
            ) : null}
          </div>
          <div className="relative">
            <input
              id="signin-password"
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
              data-1p-ignore="true"
              data-lpignore="true"
              data-form-type="other"
              className="w-full px-4 py-3 pr-12 rounded-xl border border-neutral-200 bg-neutral-50/80 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/60 transition-shadow"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-neutral-500 hover:text-neutral-800 rounded-lg"
              aria-label={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-xl bg-neutral-900 text-white font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AccountAuthShell>
  );
}
