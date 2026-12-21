import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resendVerification, verifyEmail } from "../../../api/services/authService";
import { useAuth } from "../../../hooks/useAuth";
import { extractError } from "../../../utils/extractError";

export default function EmailVerification() {
  const { user, setUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.hash.slice(1)).get("verify-email");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  async function submit() {
    setPending(true);
    setMessage(null);
    setError(null);
    try {
      if (token) {
        const { data } = await verifyEmail(token);
        setUser(data.user);
        setMessage("Email verified.");
        navigate(location.pathname + location.search, { replace: true });
      } else {
        await resendVerification();
        setMessage("Check your inbox for the verification email.");
      }
    } catch (failure) {
      setError(extractError(failure, "Could not verify your email. Please try again."));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-4 text-sm">
      <p className="font-semibold text-fg">{user.emailVerified ? "Email verified" : "Verify your email"}</p>
      <p className="mt-1 break-all text-muted">{user.email}</p>
      {!user.emailVerified && (
        <button type="button" onClick={submit} disabled={pending}
          className="mt-2 min-h-[44px] rounded-xl bg-ink/[0.05] px-3 font-semibold text-fg disabled:opacity-50">
          {pending ? "One moment…" : token ? "Verify this email address" : "Send verification email"}
        </button>
      )}
      {token && (
        <button type="button" disabled={pending}
          onClick={() => { setError(null); navigate(location.pathname + location.search, { replace: true }); }}
          className="ml-2 min-h-[44px] px-2 text-muted disabled:opacity-50">
          Dismiss verification link
        </button>
      )}
      {message && <p role="status" className="mt-2 text-ok">{message}</p>}
      {error && <p role="alert" className="mt-2 text-bad">{error}</p>}
    </div>
  );
}
