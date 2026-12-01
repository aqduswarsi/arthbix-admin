import { useEffect, useState } from "react";
import { UserPlus, Plus } from "lucide-react";
import { api } from "../../api";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  state: "",
  password: "",
  packageId: "",
  referralCode: "",
};

export default function AddMember() {
  const [form, setForm] = useState(emptyForm);
  const [packages, setPackages] = useState([]);
  const [adminCode, setAdminCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    api("/packages?status=active")
      .then(setPackages)
      .catch((err) => setError(err.message));

    api("/admin/referral-code", { auth: true })
      .then((data) => setAdminCode(data.referralCode))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(null);

    if (!/^[0-9]{10}$/.test(form.phone)) {
      return setError("Phone must be a 10-digit number");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    try {
      setLoading(true);
      const data = await api("/members", {
        method: "POST",
        body: { ...form, referralCode: form.referralCode.trim() },
        auth: true,
      });
      setSuccess(data.member);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all";

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-line shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-line">
          <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
            <UserPlus size={22} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Add New Member</h2>
            <p className="text-sm text-body">
              Manually register a member with cash payment.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 text-green-800 text-sm rounded-lg border border-green-200">
            <p className="font-semibold">Member added successfully</p>
            <p className="mt-1">
              Member ID: <b>{success.memberId}</b> | Referral Code:{" "}
              <b>{success.referralCode}</b> | Package: <b>{success.package}</b>{" "}
              | Sponsor: <b>{success.sponsor}</b>
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
                autoComplete="off"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
                maxLength={10}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                State <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••"
                autoComplete="new-password"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Package <span className="text-red-500">*</span>
              </label>
              <select
                name="packageId"
                value={form.packageId}
                onChange={handleChange}
                className={`${inputClass} appearance-none cursor-pointer`}
                required
              >
                <option value="">Select Package</option>
                {packages.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name} - ₹{p.price}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-ink mb-2">
                Referral Code{" "}
                <span className="text-body font-normal">(optional)</span>
              </label>
              <input
                type="text"
                name="referralCode"
                value={form.referralCode}
                onChange={handleChange}
                placeholder={
                  adminCode
                    ? `Leave empty to use your code: ${adminCode}`
                    : "Leave empty to use the admin referral code"
                }
                className={inputClass}
              />
              <p className="text-xs text-body mt-1.5">
                If left empty, the member is placed under the admin
                {adminCode && (
                  <>
                    {" "}
                    (<b>{adminCode}</b>)
                  </>
                )}
                .
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-line mt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm"
            >
              <Plus size={18} /> {loading ? "Adding..." : "Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
