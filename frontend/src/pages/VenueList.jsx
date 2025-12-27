import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EditVenueModal from "./EditVenueModal";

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
            Are you sure you want to delete the venue{" "}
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
                "Delete Venue"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function VenueList({ refresh, onVenueDeleted }) {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [editingVenue, setEditingVenue] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [capacity, setCapacity] = useState("");
  const [deleteCandidate, setDeleteCandidate] = useState(null); // { id, name }
  const navigate = useNavigate();

  const handleDeleteClick = (venue) => {
    setDeleteCandidate({ id: venue._id, name: venue.name });
  };

  const handleConfirmDelete = async () => {
    if (!deleteCandidate) return;

    setDeletingId(deleteCandidate.id);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `http://localhost:5000/api/venues/${deleteCandidate.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error("Failed to delete venue");

      if (onVenueDeleted) onVenueDeleted();
      else
        setVenues((v) => v.filter((venue) => venue._id !== deleteCandidate.id));

      setDeleteCandidate(null); // Close modal
    } catch {
      alert("Failed to delete venue");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteCandidate(null);
  };

  useEffect(() => {
    const fetchVenues = async () => {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      if (!token) {
        setError("Not authenticated. Please login.");
        navigate("/login/employee");
        return;
      }

      if (role !== "admin") {
        setError("Only admins can view venues.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/venues", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 401) {
          localStorage.clear();
          navigate("/login/employee");
          return;
        }

        if (response.status === 403) {
          setError("You are not authorized to view venues.");
          setLoading(false);
          return;
        }

        if (!response.ok) throw new Error("Failed to fetch venues");

        const data = await response.json();
        setVenues(data.venues || []);
      } catch {
        setError("Failed to load venues");
      } finally {
        setLoading(false);
      }
    };

    fetchVenues();
  }, [refresh, navigate]);

  // Filtering
  const filtered = venues.filter((venue) => {
    const matchesSearch =
      !search ||
      venue.name.toLowerCase().includes(search.toLowerCase()) ||
      venue.location.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = !status || venue.status === status;

    let matchesCapacity = true;
    if (capacity === "0-50") matchesCapacity = venue.maxCapacity <= 50;
    else if (capacity === "51-100")
      matchesCapacity = venue.maxCapacity >= 51 && venue.maxCapacity <= 100;
    else if (capacity === "101-200")
      matchesCapacity = venue.maxCapacity >= 101 && venue.maxCapacity <= 200;
    else if (capacity === "201-300")
      matchesCapacity = venue.maxCapacity >= 201 && venue.maxCapacity <= 300;
    else if (capacity === "300+") matchesCapacity = venue.maxCapacity > 300;

    return matchesSearch && matchesStatus && matchesCapacity;
  });

  return (
    <div className="w-full">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search by Name or Location
            </label>
            <input
              type="text"
              placeholder="e.g., Auditorium or Block A"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Capacity Range
            </label>
            <select
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            >
              <option value="">All Capacities</option>
              <option value="0-50">0 – 50</option>
              <option value="51-100">51 – 100</option>
              <option value="101-200">101 – 200</option>
              <option value="201-300">201 – 300</option>
              <option value="300+">300+</option>
            </select>
          </div>
        </div>
      </div>

      {/* Loading / Error / Empty States */}
      {loading && (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          <Spinner />
          <p className="mt-3 text-gray-600">Loading venues...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
          {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          No venues found matching your filters.
        </div>
      )}

      {/* Venue List */}
      {!loading && !error && filtered.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Venue Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Max Capacity
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.map((venue, idx) => (
                  <tr
                    key={venue._id}
                    className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {venue.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {venue.location}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {venue.maxCapacity}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          venue.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {venue.status.charAt(0).toUpperCase() +
                          venue.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setEditingVenue(venue)}
                          className="text-indigo-600 hover:text-indigo-900 transition"
                          title="Edit"
                        >
                          <EditIcon />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(venue)}
                          disabled={deletingId === venue._id}
                          className={`text-red-600 hover:text-red-900 transition ${
                            deletingId === venue._id
                              ? "opacity-50 cursor-not-allowed"
                              : ""
                          }`}
                          title="Delete"
                        >
                          {deletingId === venue._id ? (
                            <Spinner />
                          ) : (
                            <DeleteIcon />
                          )}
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
            {filtered.map((venue) => (
              <div key={venue._id} className="p-5 hover:bg-gray-50 transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {venue.name}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {venue.location}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      venue.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {venue.status.charAt(0).toUpperCase() +
                      venue.status.slice(1)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    Max Capacity:{" "}
                    <span className="font-medium">{venue.maxCapacity}</span>
                  </div>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setEditingVenue(venue)}
                      className="flex items-center gap-2 text-indigo-600 hover:text-indigo-900 font-medium text-sm"
                    >
                      <EditIcon />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteClick(venue)}
                      disabled={deletingId === venue._id}
                      className={`flex items-center gap-2 text-red-600 hover:text-red-900 font-medium text-sm ${
                        deletingId === venue._id ? "opacity-50" : ""
                      }`}
                    >
                      {deletingId === venue._id ? <Spinner /> : <DeleteIcon />}
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingVenue && (
        <EditVenueModal
          venue={editingVenue}
          onClose={() => setEditingVenue(null)}
          onSave={() => {
            setEditingVenue(null);
            if (onVenueDeleted) onVenueDeleted();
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
