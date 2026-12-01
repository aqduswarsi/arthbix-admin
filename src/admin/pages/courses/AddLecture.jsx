import { useState } from "react";
import { Eye, Trash2 } from "lucide-react";

const initialLectures = [
  { id: 59, product: "Content Creation", title: "Content Creation", url: "#" },
  { id: 57, product: "Content Creation", title: "Content Creation", url: "#" },
  { id: 56, product: "CapCut Mastery", title: "CapCut Mastery", url: "#" },
  { id: 55, product: "VN Video Editing", title: "VN Video Editing", url: "#" },
];

export default function AddLecture() {
  const [lectures, setLectures] = useState(initialLectures);

  // Form State
  const [selectedProduct, setSelectedProduct] = useState("");
  const [lectureTitle, setLectureTitle] = useState("");
  const [lectureUrl, setLectureUrl] = useState("");

  // Add Lecture Function
  const handleAddLecture = (e) => {
    e.preventDefault();
    if (!selectedProduct || !lectureTitle)
      return alert("Please fill all required fields");

    const newLecture = {
      id: Math.floor(Math.random() * 100) + 60,
      product: selectedProduct,
      title: lectureTitle,
      url: lectureUrl || "#",
    };

    setLectures([newLecture, ...lectures]);
    // Reset Form
    setSelectedProduct("");
    setLectureTitle("");
    setLectureUrl("");
  };

  // Delete Lecture
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this lecture?")) {
      setLectures(lectures.filter((l) => l.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* TOP FORM CARD */}
      <div className="bg-white rounded-xl border border-line shadow-sm p-6">
        <h1 className="text-xl font-bold text-ink mb-6 pb-4 border-b border-line">
          Add Lecture
        </h1>

        <form
          onSubmit={handleAddLecture}
          className="flex flex-col md:flex-row gap-4 items-end"
        >
          {/* Select Product */}
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-ink mb-2">
              Select Product
            </label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500 cursor-pointer"
            >
              <option value="">Select Product..</option>
              <option value="Content Creation">Content Creation</option>
              <option value="CapCut Mastery">CapCut Mastery</option>
              <option value="VN Video Editing">VN Video Editing</option>
            </select>
          </div>

          {/* Lecture Title */}
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-ink mb-2">
              Lecture Title
            </label>
            <input
              type="text"
              value={lectureTitle}
              onChange={(e) => setLectureTitle(e.target.value)}
              placeholder="Enter Lecture title"
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Lecture URL */}
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-ink mb-2">
              Lecture Url
            </label>
            <input
              type="text"
              value={lectureUrl}
              onChange={(e) => setLectureUrl(e.target.value)}
              placeholder="Enter Lecture Url"
              className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md text-sm font-medium transition-colors w-full md:w-auto shrink-0 h-[42px]"
          >
            Add Lecture
          </button>
        </form>
      </div>

      {/* BOTTOM TABLE CARD */}
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        <div className="p-5 border-b border-line">
          <h2 className="text-lg font-bold text-ink">Lecture Report</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white text-body border-b border-line">
              <tr>
                <th className="px-6 py-4 font-bold text-ink text-xs tracking-wider uppercase">
                  ID
                </th>
                <th className="px-6 py-4 font-bold text-ink text-xs tracking-wider uppercase">
                  Product
                </th>
                <th className="px-6 py-4 font-bold text-ink text-xs tracking-wider uppercase">
                  Title
                </th>
                <th className="px-6 py-4 font-bold text-ink text-xs tracking-wider uppercase text-center">
                  Lecture Video
                </th>
                <th className="px-6 py-4 font-bold text-ink text-xs tracking-wider uppercase text-center">
                  Delete
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {lectures.map((lecture) => (
                <tr
                  key={lecture.id}
                  className="hover:bg-page/50 transition-colors"
                >
                  <td className="px-6 py-4 text-body">{lecture.id}</td>
                  <td className="px-6 py-4 text-body">{lecture.product}</td>
                  <td className="px-6 py-4 text-body">{lecture.title}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white w-9 h-7 rounded transition-colors">
                      <Eye size={16} />
                    </button>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleDelete(lecture.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {lectures.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-body">
                    No lectures found.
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
