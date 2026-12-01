import { useEffect, useState } from "react";
import {
  Image as ImageIcon,
  Heading,
  Type,
  UploadCloud,
  Edit,
  Trash2,
  List,
  X,
  Save,
} from "lucide-react";
import { api, imageUrl } from "../../api";

export default function Sliders() {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // form state
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [status, setStatus] = useState("active");
  const [file, setFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [fileKey, setFileKey] = useState(0); // changing this resets the file input

  // load all sliders (admin sees active and inactive)
  const loadSliders = async () => {
    try {
      setError("");
      const data = await api("/sliders");
      setSliders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSliders();
  }, []);

  const resetForm = () => {
    setTitle("");
    setSubtitle("");
    setStatus("active");
    setFile(null);
    setPreviewImage(null);
    setEditingId(null);
    setFileKey((k) => k + 1);
  };

  const handleImageChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreviewImage(URL.createObjectURL(selected));
    }
  };

  const handleEdit = (slider) => {
    setEditingId(slider._id);
    setTitle(slider.title);
    setSubtitle(slider.subtitle || "");
    setStatus(slider.status);
    setFile(null);
    setPreviewImage(imageUrl(slider.image));
    setFileKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!title.trim()) return alert("Please enter a title");
    if (!editingId && !file) return alert("Please select an image");

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("subtitle", subtitle.trim());
    formData.append("status", status);
    if (file) formData.append("image", file);

    try {
      setSaving(true);
      setError("");
      if (editingId) {
        await api(`/sliders/${editingId}`, {
          method: "PUT",
          body: formData,
          auth: true,
        });
      } else {
        await api("/sliders", { method: "POST", body: formData, auth: true });
      }
      resetForm();
      await loadSliders();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slider?")) return;
    try {
      setError("");
      await api(`/sliders/${id}`, { method: "DELETE", auth: true });
      if (editingId === id) resetForm();
      await loadSliders();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT SIDE: ADD / EDIT FORM */}
      <div className="lg:col-span-5 bg-white rounded-xl border border-line shadow-sm p-6 h-fit">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
            <ImageIcon size={20} />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-ink">
              {editingId ? "Edit Slider" : "Add New Slider"}
            </h2>
            <p className="text-xs text-body mt-0.5">
              Configure the homepage slider image and text.
            </p>
          </div>
          {editingId && (
            <button
              onClick={resetForm}
              className="flex items-center gap-1 text-xs font-semibold text-body hover:text-ink"
            >
              <X size={14} /> Cancel
            </button>
          )}
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <div className="space-y-5">
          {/* Title Input */}
          <div>
            <label className="block text-sm font-semibold text-ink mb-2">
              Slider Title
            </label>
            <div className="relative">
              <Heading
                className="absolute left-3 top-1/2 -translate-y-1/2 text-body"
                size={16}
              />
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter title"
                className="w-full pl-9 pr-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500 transition-all"
              />
            </div>
          </div>

          {/* Subtitle Input */}
          <div>
            <label className="block text-sm font-semibold text-ink mb-2">
              Slider Subtitle
            </label>
            <div className="relative">
              <Type
                className="absolute left-3 top-1/2 -translate-y-1/2 text-body"
                size={16}
              />
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Enter subtitle"
                className="w-full pl-9 pr-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500 transition-all"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-ink mb-2">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500 transition-all"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-ink mb-2">
              Select Image {editingId && "(optional, keeps the old one)"}
            </label>
            <div className="border border-line rounded-lg overflow-hidden flex items-center bg-page">
              <label className="bg-white px-4 py-2.5 text-sm font-medium text-ink border-r border-line cursor-pointer hover:bg-gray-50 transition">
                Choose File
                <input
                  key={fileKey}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
              <span className="px-4 text-sm text-body truncate">
                {file ? file.name : "No file chosen"}
              </span>
            </div>
            <p className="text-xs text-body mt-1.5">
              JPG, PNG or WebP, up to 5 MB.
            </p>
          </div>

          {/* Image Preview Box */}
          <div className="border-2 border-dashed border-line rounded-xl h-48 flex flex-col items-center justify-center bg-page/50 overflow-hidden relative">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <ImageIcon size={32} className="text-gray-300 mb-2" />
                <span className="text-sm text-gray-400 font-medium">
                  Image Preview
                </span>
              </>
            )}
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm mt-2"
          >
            {editingId ? <Save size={18} /> : <UploadCloud size={18} />}
            {saving ? "Saving..." : editingId ? "Update Slider" : "Add Slider"}
          </button>
        </div>
      </div>

      {/* RIGHT SIDE: LIST OF SLIDERS */}
      <div className="lg:col-span-7 bg-white rounded-xl border border-line shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6 border-b border-line pb-4">
          <List size={20} className="text-ink" />
          <h2 className="text-lg font-bold text-ink">All Sliders</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="text-body border-b border-line">
                <th className="pb-3 font-semibold">Image</th>
                <th className="pb-3 font-semibold">Title</th>
                <th className="pb-3 font-semibold">Subtitle</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {loading && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-body">
                    Loading sliders...
                  </td>
                </tr>
              )}

              {!loading &&
                sliders.map((slider) => (
                  <tr
                    key={slider._id}
                    className="hover:bg-page/50 transition-colors"
                  >
                    <td className="py-4">
                      <img
                        src={imageUrl(slider.image)}
                        alt={slider.title}
                        className="w-24 h-14 object-cover rounded border border-line"
                      />
                    </td>
                    <td className="py-4 font-medium text-ink">
                      {slider.title}
                    </td>
                    <td className="py-4 text-body">{slider.subtitle}</td>
                    <td className="py-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${
                          slider.status === "active"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-gray-50 text-gray-600 border-gray-200"
                        }`}
                      >
                        {slider.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(slider)}
                          className="flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-ink px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                        >
                          <Edit size={14} /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(slider._id)}
                          className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && sliders.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-body">
                    No sliders found. Add one to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
