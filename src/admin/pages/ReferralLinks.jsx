import { useEffect, useState } from "react";
import { Link2, Copy, Check, Globe } from "lucide-react";
import { api } from "../../api";

export default function ReferralLinks() {
  const [code, setCode] = useState("");
  const [packages, setPackages] = useState([]);
  const [planId, setPlanId] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    api("/admin/referral-code", { auth: true })
      .then((data) => setCode(data.referralCode))
      .catch((err) => setError(err.message));

    api("/packages?status=active")
      .then((list) => {
        setPackages(list);
        if (list.length) setPlanId(list[0]._id);
      })
      .catch((err) => setError(err.message));
  }, []);

  const joiningLink = code
    ? `${window.location.origin}/signup?ref-code=${code}${
        planId ? `&plan=${planId}` : ""
      }`
    : "";

  const copyText = async (text, key) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      setError("Could not copy. Please copy it manually.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 bg-brand-500 text-white px-6 py-3 rounded-full font-semibold shadow-sm">
          <Link2 size={18} /> Link Generator
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-line shadow-sm p-6 text-center relative overflow-hidden min-h-[320px]">
          <h3 className="text-lg font-bold text-ink">My Promo Code</h3>
          <p className="text-4xl font-extrabold tracking-wider text-ink mt-6">
            {code || "..."}
          </p>
          <button
            onClick={() => copyText(code, "code")}
            disabled={!code}
            className="mt-6 inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            {copied === "code" ? <Check size={16} /> : <Copy size={16} />}
            {copied === "code" ? "Copied" : "Copy"}
          </button>

          <div className="absolute bottom-0 left-0 right-0 h-20 bg-brand-50 rounded-t-[100%]" />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-white rounded-full shadow flex items-center justify-center text-brand-600">
            <Globe size={26} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-line shadow-sm p-6">
          <h3 className="text-lg font-bold text-ink">Joining Link</h3>

          <label className="block text-sm font-medium text-body mt-5 mb-2">
            Select Plan
          </label>
          <select
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
            className="w-full px-4 py-3 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500 cursor-pointer"
          >
            {packages.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name} (₹{p.price.toLocaleString("en-IN")})
              </option>
            ))}
          </select>

          <textarea
            readOnly
            value={joiningLink}
            rows={3}
            className="w-full mt-4 px-4 py-3 bg-page border border-line rounded-lg text-sm text-ink resize-none focus:outline-none"
          />

          <button
            onClick={() => copyText(joiningLink, "link")}
            disabled={!joiningLink}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
          >
            {copied === "link" ? <Check size={16} /> : <Copy size={16} />}
            {copied === "link" ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
