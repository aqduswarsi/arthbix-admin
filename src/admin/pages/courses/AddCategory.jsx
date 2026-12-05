import { useState } from "react";
import { FolderPlus } from "lucide-react";

export default function AddCategory() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      // Get existing authentication token
      const token = localStorage.getItem("token");

      // Validate authentication token
      if (!token) {
        throw new Error(
          "Authentication token not found. Please check your login session.",
        );
      }

      const response = await fetch(
        "https://arthvix-backend.onrender.com/api/course-categories",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add course category");
      }

      setSuccess(data.message || "Course category added successfully");

      setFormData({
        name: "",
        description: "",
        status: "active",
      });

      console.log("Category added:", data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl border border-line shadow-sm p-6">
        <h1 className="text-xl font-bold text-ink mb-6 flex items-center gap-2">
          <FolderPlus className="text-brand-600" />
          Add Course Category
        </h1>

        {success && (
          <div className="mb-4 p-3 bg-green-50 text-green-700 border border-green-200 rounded-lg text-sm">
            {success}
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="category-name"
              className="block text-sm font-medium text-ink mb-2"
            >
              Category Name
            </label>
            <input
              id="category-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Forex Basics"
              required
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label
              htmlFor="category-description"
              className="block text-sm font-medium text-ink mb-2"
            >
              Description
            </label>
            <textarea
              id="category-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter category description"
              rows={4}
              required
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label
              htmlFor="category-status"
              className="block text-sm font-medium text-ink mb-2"
            >
              Status
            </label>
            <select
              id="category-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-brand-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-brand-700 transition"
          >
            {loading ? "Saving Category..." : "Save Category"}
          </button>
        </form>
      </div>
    </div>
  );
}
