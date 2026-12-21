import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { requestGoogleConfirmation } from "../../../api/services/authService";
import { extractError } from "../../../utils/extractError";

export default function GoogleActionConfirmation({ action, confirmed, onConfirm, disabled }) {
  const [nonce, setNonce] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function start() {
    setLoading(true);
    setError(null);
    setNonce(null);
    onConfirm(null);
    try {
      const { data } = await requestGoogleConfirmation(action);
      setNonce(data.nonce);
    } catch (failure) {
      setError(extractError(failure, "Could not start Google confirmation."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2 text-sm">
      {confirmed ? <p role="status" className="text-ok">Google account confirmed.</p> : (
        <p className="text-muted">Confirm with your linked Google account before continuing.</p>
      )}
      {!confirmed && nonce && !disabled && (
        <div className="w-fit" style={{ colorScheme: "light" }}>
          <GoogleLogin
            key={nonce}
            nonce={nonce}
            onSuccess={({ credential }) => {
              if (!credential) {
                setError("Google did not return a confirmation. Try again.");
                return;
              }
              setError(null);
              onConfirm(credential);
            }}
            onError={() => setError("Google confirmation was cancelled or failed. Try again.")}
            theme="filled_black"
            shape="pill"
          />
        </div>
      )}
      <button
        type="button"
        onClick={start}
        disabled={loading || disabled}
        className="min-h-[44px] rounded-xl bg-ink/[0.05] px-3 font-semibold text-fg disabled:opacity-50"
      >
        {loading ? "Preparing confirmation…" : nonce ? "Start a new confirmation" : "Confirm with Google"}
      </button>
      {error && <p role="alert" className="text-bad">{error}</p>}
    </div>
  );
}
