import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";

import SiteLayout from "./site/layout/SiteLayout";
import Home from "./site/pages/Home";
import About from "./site/pages/About";
import SiteCourses from "./site/pages/Courses";
import CourseDetail from "./site/pages/CourseDetail";

import AdminLayout from "./admin/components/layout";
import ProtectedRoute from "./admin/components/ProtectedRoute";
import Login from "./admin/pages/Login";
import Dashboard from "./admin/pages/Dashboard";
import Genealogy from "./admin/pages/Genealogy";
import AddMember from "./admin/pages/AddMember";
import UpgradeMember from "./admin/pages/UpgradeMember";
import Sliders from "./admin/pages/Sliders";
import KycRecords from "./admin/pages/KycRecords";
import Payouts from "./admin/pages/Payouts";
import LevelIncome from "./admin/pages/LevelIncome";
import ReferralLinks from "./admin/pages/ReferralLinks";
import ChangePassword from "./admin/pages/ChangePassword";
import AddCategory from "./admin/pages/courses/AddCategory";
import AddCourses from "./admin/pages/courses/AddCourses";
import AddLecture from "./admin/pages/courses/AddLecture";
import PurchaseHistory from "./admin/pages/courses/PurchaseHistory";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-page px-4 text-center">
      <h1 className="text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-2 text-sm text-body">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-6 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        Go to home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC SITE ROUTES */}
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<SiteCourses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
        </Route>

        {/* ADMIN LOGIN */}
        <Route path="/admin-portal/login" element={<Login />} />

        {/* ADMIN PROTECTED ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin-portal" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="genealogy" element={<Genealogy />} />
            <Route path="members/add" element={<AddMember />} />
            <Route path="members/upgrade" element={<UpgradeMember />} />
            <Route path="sliders" element={<Sliders />} />
            <Route path="kyc" element={<KycRecords />} />
            <Route path="payouts" element={<Payouts />} />
            <Route path="level-income" element={<LevelIncome />} />
            <Route path="referral-links" element={<ReferralLinks />} />
            <Route path="change-password" element={<ChangePassword />} />
            <Route
              path="courses"
              element={<Navigate to="/admin-portal/courses/category" replace />}
            />
            <Route path="courses/category" element={<AddCategory />} />
            <Route path="courses/add" element={<AddCourses />} />
            <Route path="courses/lecture" element={<AddLecture />} />
            <Route path="courses/history" element={<PurchaseHistory />} />
          </Route>
        </Route>

        <Route
          path="/admin-portal/*"
          element={<Navigate to="/admin-portal" replace />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
