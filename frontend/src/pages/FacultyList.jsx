import { useEffect, useState } from "react";
import EditFacultyModal from "./EditFacultyModal";

const BRANCHES = [
  "IT",
  "CSE",
  "EEE",
  "ECE",
  "MECH",
  "CIVIL",
  "CSBS",
  "AIDS",
  "AIML",
];

// Inline SVG Icons
const EditIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
);

const DeleteIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);

const Spinner = () => (
  <svg
    className="animate-spin h-5 w-5 text-indigo-600"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

// Delete Confirmation Modal
const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  itemName,
  loading,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            Confirm Delete
          </h2>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-gray-700 text-center mb-8">
            Are you sure you want to delete the faculty member{" "}
            <span className="font-semibold">"{itemName}"</span>?
            <br />
            <span className="text-sm text-red-600">
              This action cannot be undone.
            </span>
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={onClose}
              disabled={loading}
              className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Spinner />
                  Deleting...
                </>
              ) : (
                "Delete Faculty"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function FacultyList() {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("");
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null); // { id, name }

  const handleDeleteClick = (faculty) => {
    setDeleteCandidate({ id: faculty._id, name: faculty.name });
  };

  const handleConfirmDelete = async () => {
    if (!deleteCandidate) return;

    setDeletingId(deleteCandidate.id);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/faculties/${deleteCandidate.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error("Failed to delete");

      setFaculties((prev) => prev.filter((f) => f._id !== deleteCandidate.id));
      setDeleteCandidate(null); // Close modal
    } catch {
      alert("Failed to delete faculty member");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteCandidate(null);
  };

  useEffect(() => {
    const fetchFaculties = async () => {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("http://localhost:5000/api/admin/faculties", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setFaculties(data.faculties || []);
      } catch {
        setError("Failed to load faculty members");
      } finally {
        setLoading(false);
      }
    };
    fetchFaculties();
  }, []);

  const filtered = faculties.filter(
    (f) =>
      (!search ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.email.toLowerCase().includes(search.toLowerCase())) &&
      (!branch || f.branch === branch)
  );

  return (
    <div className="w-full">
      {/* Filters Section */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search by Name or Email
            </label>
            <input
              type="text"
              placeholder="Enter name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Branch
            </label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            >
              <option value="">All Branches</option>
              {BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Loading / Error / Empty States */}
      {loading && (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          <Spinner />
          <p className="mt-3 text-gray-600">Loading faculty members...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
          {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          No faculty members found matching your filters.
        </div>
      )}

      {/* Faculty List */}
      {!loading && !error && filtered.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Branch
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.map((f, idx) => (
                  <tr
                    key={f._id}
                    className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {f.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {f.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-indigo-100 text-indigo-800">
                        {f.branch}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setEditingFaculty(f)}
                          className="text-indigo-600 hover:text-indigo-900 transition"
                          title="Edit"
                        >
                          <EditIcon />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(f)}
                          disabled={deletingId === f._id}
                          className={`text-red-600 hover:text-red-900 transition ${
                            deletingId === f._id
                              ? "opacity-50 cursor-not-allowed"
                              : ""
                          }`}
                          title="Delete"
                        >
                          {deletingId === f._id ? <Spinner /> : <DeleteIcon />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-gray-200">
            {filtered.map((f) => (
              <div key={f._id} className="p-5 hover:bg-gray-50 transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{f.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{f.email}</p>
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-800">
                    {f.branch}
                  </span>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => setEditingFaculty(f)}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-900 font-medium text-sm"
                  >
                    <EditIcon />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(f)}
                    disabled={deletingId === f._id}
                    className={`flex items-center gap-2 text-red-600 hover:text-red-900 font-medium text-sm ${
                      deletingId === f._id ? "opacity-50" : ""
                    }`}
                  >
                    {deletingId === f._id ? <Spinner /> : <DeleteIcon />}
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingFaculty && (
        <EditFacultyModal
          faculty={editingFaculty}
          onClose={() => setEditingFaculty(null)}
          onSave={(updated) => {
            setEditingFaculty(null);
            if (updated) {
              setFaculties((prev) =>
                prev.map((f) =>
                  f._id === updated._id ? { ...f, ...updated } : f
                )
              );
            }
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={!!deleteCandidate}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        itemName={deleteCandidate?.name || ""}
        loading={!!deletingId}
      />
    </div>
  );
}
