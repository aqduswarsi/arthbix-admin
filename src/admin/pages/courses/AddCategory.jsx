import { FolderPlus } from "lucide-react";

export default function AddCategory() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl border border-line shadow-sm p-6">
        <h1 className="text-xl font-bold text-ink mb-6 flex items-center gap-2">
          <FolderPlus className="text-brand-600" />
          Add Course Category
        </h1>
        <form className="space-y-4">
          <div>
            <label
              htmlFor="category-name"
              className="block text-sm font-medium text-ink mb-2"
            >
              Category Name
            </label>
            <input
              id="category-name"
              type="text"
              placeholder="e.g. Forex Basics"
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>
          <button
            type="button"
            className="bg-brand-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-brand-700 transition"
          >
            Save Category
          </button>
        </form>
      </div>
    </div>
  );
}
