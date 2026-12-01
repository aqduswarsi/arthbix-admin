import { useState } from "react";
import { FilePlus, UploadCloud, Eye, Edit, Trash2 } from "lucide-react";

const initialCourses = [
  {
    id: 43,
    category: "Skill Master",
    name: "Canva Mastery",
    package: "Skill Master (₹499)",
    status: "active",
  },
  {
    id: 42,
    category: "Skill Master",
    name: "E Commerce Business Mastery",
    package: "Skill Master (₹499)",
    status: "active",
  },
  {
    id: 41,
    category: "Premium Package",
    name: "Social Media Marketing",
    package: "Premium Package (₹10,999)",
    status: "active",
  },
];

export default function AddCourses() {
  const [courses, setCourses] = useState(initialCourses);
  const [courseName, setCourseName] = useState("");
  const [category, setCategory] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("Skill Master (₹499)");
  const [status, setStatus] = useState("Active");
  const [bannerImage, setBannerImage] = useState(null);

  // Image preview logic
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setBannerImage(URL.createObjectURL(file));
  };

  // Add Course Function
  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!courseName || !category) return alert("Please fill required fields");

    const newCourse = {
      id: Math.floor(Math.random() * 100) + 44,
      category: category,
      name: courseName,
      package: selectedPackage,
      status: status.toLowerCase(),
    };

    setCourses([newCourse, ...courses]);
    // Reset Form
    setCourseName("");
    setCategory("");
    setBannerImage(null);
  };

  // Delete Course
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* TOP FORM CARD */}
      <div className="bg-white rounded-xl border border-line shadow-sm p-6">
        <h1 className="text-xl font-bold text-ink mb-6 pb-4 border-b border-line">
          Add Course
        </h1>

        <form onSubmit={handleAddCourse} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-ink mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
              >
                <option value="">Select Category</option>
                <option value="Skill Master">Skill Master</option>
                <option value="Premium Package">Premium Package</option>
                <option value="Career Plus">Career Plus</option>
              </select>
            </div>

            {/* Course Name */}
            <div>
              <label className="block text-sm font-semibold text-ink mb-2">
                Course Name
              </label>
              <input
                type="text"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="Enter course name"
                className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
              />
            </div>

            {/* Banner Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-ink mb-2">
                Banner Image
              </label>
              <div className="border border-line rounded-lg overflow-hidden flex items-center bg-page h-[42px]">
                <label className="bg-white px-4 py-2.5 text-sm font-medium text-ink border-r border-line cursor-pointer hover:bg-gray-50 transition h-full flex items-center">
                  Choose File
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
                <span className="px-4 text-sm text-body truncate">
                  {bannerImage ? "Image Selected" : "No file chosen"}
                </span>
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
                className="w-full px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Package Level */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink mb-2">
                Package Level
              </label>
              <select
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value)}
                className="w-full md:w-1/2 px-4 py-2.5 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
              >
                <option value="Skill Master (₹499)">Skill Master (₹499)</option>
                <option value="Premium Package (₹10,999)">
                  Premium Package (₹10,999)
                </option>
                <option value="Career Plus (₹6,999)">
                  Career Plus (₹6,999)
                </option>
              </select>
              <p className="text-xs text-body mt-1.5">
                Users with this package will see this course in My Courses.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md text-sm font-medium transition-colors"
            >
              Add Course
            </button>
          </div>
        </form>
      </div>

      {/* PRODUCTS REPORT TABLE */}
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        <div className="p-5 border-b border-line flex justify-between items-center bg-white">
          <h2 className="text-lg font-bold text-ink">Products Report</h2>
          <span className="text-sm text-body">
            Total: {courses.length} courses
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-page text-body border-b border-line">
              <tr>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  ID
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Category
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Course Name
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase text-center">
                  Banner
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Package
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Status
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courses.map((course) => (
                <tr
                  key={course.id}
                  className="hover:bg-page/50 transition-colors"
                >
                  <td className="px-5 py-4 text-body">{course.id}</td>
                  <td className="px-5 py-4 text-body">{course.category}</td>
                  <td className="px-5 py-4 font-semibold text-ink">
                    {course.name}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded text-xs font-medium transition-colors">
                      <Eye size={14} /> View
                    </button>
                  </td>
                  <td className="px-5 py-4 text-body">{course.package}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${course.status === "active" ? "text-green-600" : "text-gray-500"}`}
                    >
                      {course.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-xs font-medium">
                        <Edit size={14} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="flex items-center gap-1 text-red-500 hover:text-red-700 text-xs font-medium"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
