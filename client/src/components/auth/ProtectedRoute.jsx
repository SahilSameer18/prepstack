import { useAuth } from "../../hooks/useAuth";
import { Navigate, useLocation } from "react-router-dom";
import PageLoader from "../ui/PageLoader";
import { PageErrorState } from "../ui/ErrorComponents";

const ProtectedRoute = ({ children }) => {
  const { user, loading, authError, retrySession } = useAuth();
  const location = useLocation();
  // Verification links contain an inbox credential. Keep it out of the login URL and logs.
  const isVerificationLink = location.pathname === "/profile" && location.hash.startsWith("#verify-email=");
  const returnTo = location.pathname + location.search + (isVerificationLink ? "" : location.hash);
  const loginPath = `/login?returnTo=${encodeURIComponent(returnTo)}${isVerificationLink ? location.hash : ""}`;

  if (loading) {
    return <PageLoader message="Verifying your session..." />;
  }

  // Keep retry available for temporary failures, with an explicit way to sign in again.
  if (!user && authError) {
    return <PageErrorState message={authError} onRetry={retrySession} backTo={loginPath} backLabel="Sign in" />;
  }

  if (!user) {
    return <Navigate to={loginPath} replace />;
  }

  return <div className="page-enter">{children}</div>;
};

export default ProtectedRoute;
