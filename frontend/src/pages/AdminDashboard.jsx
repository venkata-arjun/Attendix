import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AdminHeader from "../components/AdminHeader";
import CreateFaculty from "./CreateFaculty";
import CreateStudent from "./CreateStudent";
import CreateVenue from "./CreateVenue";
import VenueList from "./VenueList";
import FacultyList from "./FacultyList";
import StudentList from "./StudentList";

const tabs = [
  { key: "createVenue", label: "Create Venue" },
  { key: "viewVenues", label: "View Venues" },
  { key: "faculty", label: "Create Faculty" },
  { key: "allFaculties", label: "All Faculties" },
  { key: "students", label: "Create Student" },
  { key: "allStudents", label: "All Students" },
];

const MenuIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("createVenue");
  const [venueRefresh, setVenueRefresh] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentLabel =
    tabs.find((t) => t.key === activeTab)?.label || "Dashboard";

  const renderContent = () => {
    switch (activeTab) {
      case "createVenue":
        return (
          <CreateVenue onVenueCreated={() => setVenueRefresh((v) => v + 1)} />
        );
      case "viewVenues":
        return (
          <VenueList
            refresh={venueRefresh}
            onVenueDeleted={() => setVenueRefresh((v) => v + 1)}
          />
        );
      case "faculty":
        return <CreateFaculty />;
      case "students":
        return <CreateStudent />;
      case "allFaculties":
        return <FacultyList />;
      case "allStudents":
        return <StudentList />;
      default:
        return null;
    }
  };

  return (
    <>
      <AdminHeader />

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-5 py-4 bg-white border-b border-gray-200 shadow-sm">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">{currentLabel}</h1>
        <div className="w-10" /> {/* Spacer for balance */}
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-72 bg-white shadow-2xl flex flex-col">
            <div className="p-5 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Admin Menu</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.key
                      ? "bg-indigo-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Layout */}
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Desktop Navigation Tabs */}
        <div className="hidden md:block bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-5">
            <nav className="flex flex-wrap gap-3 justify-center">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-3 rounded-xl font-medium text-sm transition-all ${
                    activeTab === tab.key
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Light Background Heading */}
              <div className="bg-indigo-50 px-8 py-8 border-b border-indigo-100">
                <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 text-center">
                  {currentLabel}
                </h2>
              </div>

              {/* Content Area */}
              <div className="p-6 md:p-10">{renderContent()}</div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
