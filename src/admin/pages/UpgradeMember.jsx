import { useEffect, useState } from "react";
import {
  ArrowUpCircle,
  Search,
  ArrowUpRight,
  X,
  Edit,
  Trash2,
} from "lucide-react";
import { api } from "../../api";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const inputClass =
  "w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500";

export default function UpgradeMember() {
  const [members, setMembers] = useState([]);
  const [total, setTotal] = useState(0);
  const [packages, setPackages] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // upgrade modal state
  const [selected, setSelected] = useState(null);
  const [newPackageId, setNewPackageId] = useState("");
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState("");

  // edit modal state
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    status: "active",
    password: "",
  });
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState("");

  const loadMembers = async (search = "") => {
    try {
      setLoading(true);
      setError("");
      const data = await api(
        `/members${search ? `?search=${encodeURIComponent(search)}` : ""}`,
        { auth: true },
      );
      setMembers(data.members);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
    api("/packages?status=active")
      .then(setPackages)
      .catch((err) => setError(err.message));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setSuccess("");
    loadMembers(searchText.trim());
  };

  // ---------- UPGRADE ----------
  const upgradeOptions = selected
    ? packages.filter((p) => p.price > selected.paidAmount)
    : [];

  const openUpgrade = (member) => {
    setSelected(member);
    setNewPackageId("");
    setModalError("");
  };

  const closeUpgrade = () => {
    setSelected(null);
    setModalError("");
  };

  const handleUpgrade = async () => {
    if (!newPackageId) return setModalError("Please select a package");

    try {
      setSaving(true);
      setModalError("");
      const data = await api(`/members/${selected._id}/upgrade`, {
        method: "PUT",
        body: { packageId: newPackageId },
        auth: true,
      });
      setSuccess(data.message);
      closeUpgrade();
      await loadMembers(searchText.trim());
    } catch (err) {
      setModalError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ---------- EDIT ----------
  const openEdit = (member) => {
    setEditing(member);
    setEditForm({
      name: member.name,
      email: member.email,
      phone: member.phone,
      state: member.state || "",
      status: member.status,
      password: "",
    });
    setEditError("");
  };

  const closeEdit = () => {
    setEditing(null);
    setEditError("");
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
    setEditError("");
  };

  const handleEditSave = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(editForm.phone)) {
      return setEditError("Phone must be a 10-digit number");
    }
    if (editForm.password && editForm.password.length < 6) {
      return setEditError("Password must be at least 6 characters");
    }

    // send the password only if the admin typed a new one
    const body = {
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
      state: editForm.state,
      status: editForm.status,
    };
    if (editForm.password) body.password = editForm.password;

    try {
      setEditSaving(true);
      setEditError("");
      const data = await api(`/members/${editing._id}`, {
        method: "PUT",
        body,
        auth: true,
      });
      setSuccess(data.message);
      closeEdit();
      await loadMembers(searchText.trim());
    } catch (err) {
      setEditError(err.message);
    } finally {
      setEditSaving(false);
    }
  };

  // ---------- DELETE ----------
  const handleDelete = async (member) => {
    if (!window.confirm(`Delete ${member.name}? This cannot be undone.`))
      return;

    try {
      setError("");
      setSuccess("");
      const data = await api(`/members/${member._id}`, {
        method: "DELETE",
        auth: true,
      });
      setSuccess(data.message);
      await loadMembers(searchText.trim());
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-line shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-brand-50 rounded-xl text-brand-600">
            <ArrowUpCircle size={26} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ink">Plan Upgrade</h1>
            <p className="text-sm text-body mt-1">
              Upgrade a member's package offline. Income is distributed
              automatically.
            </p>
          </div>
        </div>
        <div className="bg-brand-600 text-white px-5 py-3 rounded-lg font-semibold text-sm whitespace-nowrap">
          Total Members: {total}
        </div>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className="bg-white rounded-xl border border-line shadow-sm p-4 flex gap-3"
      >
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-body"
            size={18}
          />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by name, email, phone or referral code"
            className="w-full pl-10 pr-4 py-3 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
          />
        </div>
        <button
          type="submit"
          className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
        >
          Search
        </button>
      </form>

      {error && (
        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {error}
        </div>
      )}
      {success && (
        <div className="p-3 bg-green-50 text-green-800 text-sm rounded-lg border border-green-200">
          {success}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-4 font-semibold">#</th>
                <th className="px-5 py-4 font-semibold">Member</th>
                <th className="px-5 py-4 font-semibold">Ref Code</th>
                <th className="px-5 py-4 font-semibold">Referred By</th>
                <th className="px-5 py-4 font-semibold">Current Package</th>
                <th className="px-5 py-4 font-semibold">Paid Amount</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Joined</th>
                <th className="px-5 py-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {loading && (
                <tr>
                  <td colSpan="9" className="py-10 text-center text-body">
                    Loading members...
                  </td>
                </tr>
              )}

              {!loading &&
                members.map((m, index) => (
                  <tr
                    key={m._id}
                    className="hover:bg-page/50 transition-colors"
                  >
                    <td className="px-5 py-4 text-ink">{index + 1}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink">{m.name}</p>
                      <p className="text-body">{m.email}</p>
                      <p className="text-xs text-body">{m.phone}</p>
                    </td>
                    <td className="px-5 py-4 font-mono text-ink">
                      {m.referralCode}
                    </td>
                    <td className="px-5 py-4 font-mono text-ink">
                      {m.referredByCode}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex px-3 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700">
                        {m.packageName}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-green-600">
                      ₹{m.paidAmount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-medium capitalize ${
                          m.status === "active"
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-body">
                      {formatDate(m.joinedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openUpgrade(m)}
                          className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-md text-xs font-semibold transition-colors"
                        >
                          Upgrade <ArrowUpRight size={14} />
                        </button>
                        <button
                          onClick={() => openEdit(m)}
                          className="inline-flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-ink px-3 py-2 rounded-md text-xs font-semibold transition-colors"
                        >
                          <Edit size={14} /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(m)}
                          className="inline-flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md text-xs font-semibold transition-colors"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && members.length === 0 && (
                <tr>
                  <td colSpan="9" className="py-10 text-center text-body">
                    No members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upgrade modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-ink">Upgrade Member</h2>
                <p className="text-sm text-body mt-1">
                  {selected.name} is on <b>{selected.packageName}</b> (₹
                  {selected.paidAmount.toLocaleString("en-IN")})
                </p>
              </div>
              <button
                onClick={closeUpgrade}
                className="text-body hover:text-ink"
              >
                <X size={20} />
              </button>
            </div>

            {modalError && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {modalError}
              </div>
            )}

            {upgradeOptions.length === 0 ? (
              <p className="text-sm text-body py-4">
                This member is already on the highest package.
              </p>
            ) : (
              <>
                <label className="block text-sm font-medium text-ink mb-2">
                  New Package
                </label>
                <select
                  value={newPackageId}
                  onChange={(e) => setNewPackageId(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="">Select package</option>
                  {upgradeOptions.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name} - ₹{p.price.toLocaleString("en-IN")}
                    </option>
                  ))}
                </select>
              </>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeUpgrade}
                className="px-4 py-2 rounded-lg text-sm font-medium text-body hover:bg-page"
              >
                Cancel
              </button>
              {upgradeOptions.length > 0 && (
                <button
                  onClick={handleUpgrade}
                  disabled={saving}
                  className="px-5 py-2 rounded-lg text-sm font-semibold bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white"
                >
                  {saving ? "Upgrading..." : "Confirm Upgrade"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleEditSave}
            autoComplete="off"
            className="w-full max-w-lg bg-white rounded-xl shadow-xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-ink">Edit Member</h2>
                <p className="text-sm text-body mt-1">
                  Ref code: <b>{editing.referralCode}</b>
                </p>
              </div>
              <button
                type="button"
                onClick={closeEdit}
                className="text-body hover:text-ink"
              >
                <X size={20} />
              </button>
            </div>

            {editError && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {editError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleEditChange}
                  autoComplete="off"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={editForm.phone}
                  onChange={handleEditChange}
                  maxLength={10}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={editForm.state}
                  onChange={handleEditChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={editForm.status}
                  onChange={handleEditChange}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  New Password{" "}
                  <span className="text-body font-normal">(optional)</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={editForm.password}
                  onChange={handleEditChange}
                  placeholder="Leave empty to keep"
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={closeEdit}
                className="px-4 py-2 rounded-lg text-sm font-medium text-body hover:bg-page"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={editSaving}
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white"
              >
                {editSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
