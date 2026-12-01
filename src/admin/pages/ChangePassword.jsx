import { useState } from "react";
import { Eye, EyeOff, KeyRound, LockKeyhole, ShieldCheck } from "lucide-react";
import { api } from "../../api";

export default function ChangePassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    // quick checks in the browser, so we don't call the server for obvious mistakes
    if (newPassword.length < 6) {
      setIsError(true);
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setIsError(true);
      setMessage("The passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // the API call: PUT /api/admin/change-password, with the token
      const data = await api("/admin/change-password", {
        method: "PUT",
        body: { newPassword, confirmPassword },
        auth: true,
      });

      setIsError(false);
      setMessage(data.message);
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <section className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        <header className="p-6 border-b border-line flex items-center gap-4">
          <div className="p-3 bg-brand-50 rounded-xl text-brand-600">
            <LockKeyhole size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-ink">Change Password</h1>
            <p className="text-sm text-body mt-1">
              Update your administrator account password
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label
              htmlFor="new-password"
              className="block text-sm font-semibold text-ink mb-2"
            >
              New Password
            </label>
            <div className="relative">
              <input
                id="new-password"
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  setMessage("");
                }}
                autoComplete="new-password"
                placeholder="Enter your new password"
                className="w-full px-4 py-3 pr-12 bg-white border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
              />
              <button
                type="button"
                aria-label={
                  showNewPassword ? "Hide new password" : "Show new password"
                }
                onClick={() => setShowNewPassword((visible) => !visible)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-body hover:text-ink"
              >
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="text-xs text-body mt-2">
              Password must be at least 6 characters.
            </p>
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="block text-sm font-semibold text-ink mb-2"
            >
              Confirm New Password
            </label>
            <div className="relative">
              <input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setMessage("");
                }}
                autoComplete="new-password"
                placeholder="Confirm your new password"
                className="w-full px-4 py-3 pr-12 bg-white border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
              />
              <button
                type="button"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirmation password"
                    : "Show confirmation password"
                }
                onClick={() => setShowConfirmPassword((visible) => !visible)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-body hover:text-ink"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {message && (
            <p
              role="status"
              className={`text-sm ${isError ? "text-red-600" : "text-green-700"}`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <KeyRound size={18} />
            {loading ? "Changing..." : "Change Password"}
          </button>

          <div className="flex items-start gap-3 p-4 bg-page border-l-4 border-brand-500 text-sm text-body">
            <ShieldCheck size={18} className="shrink-0 mt-0.5" />
            <p>
              This password will apply only to the currently logged-in
              administrator account.
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}
