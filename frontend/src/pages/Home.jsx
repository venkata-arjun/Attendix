import { useNavigate } from "react-router-dom";
import collegeImg from "../assets/college.jpg";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center px-6 lg:px-12 py-12 lg:py-16">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[80vh] lg:min-h-screen">
          {/* Left: Content - Reduced Sizes */}
          <div className="flex flex-col justify-center text-center lg:text-left h-full py-8 lg:py-0">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-gray-900 bg-clip-text text-transparent leading-tight">
              Attendix
            </h1>

            <p className="mt-4 text-lg sm:text-xl lg:text-2xl text-indigo-600 font-semibold tracking-tight">
              Campus Event & Crowd Tracker
            </p>

            <p className="mt-8 text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto lg:mx-0 leading-relaxed">
              Smart, secure, and seamless attendance management for modern
              campuses. Real-time event tracking, venue capacity monitoring, and
              QR-based check-ins ensure safety and efficiency across all your
              institution's activities.
            </p>

            {/* Smaller Feature Highlights */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10 max-w-4xl mx-auto lg:mx-0">
              <div className="group flex flex-col items-center lg:items-start">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-indigo-200 transition-colors duration-300">
                  <svg
                    className="w-7 h-7 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <p className="font-semibold text-gray-900 text-base">
                  Real-time Tracking
                </p>
                <p className="text-gray-500 text-xs mt-1 text-center lg:text-left">
                  Live attendance and capacity updates
                </p>
              </div>

              <div className="group flex flex-col items-center lg:items-start">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-indigo-200 transition-colors duration-300">
                  <svg
                    className="w-7 h-7 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <p className="font-semibold text-gray-900 text-base">
                  Secure QR Check-in
                </p>
                <p className="text-gray-500 text-xs mt-1 text-center lg:text-left">
                  Fast, encrypted verification
                </p>
              </div>

              <div className="group flex flex-col items-center lg:items-start">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-indigo-200 transition-colors duration-300">
                  <svg
                    className="w-7 h-7 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="font-semibold text-gray-900 text-base">
                  Event Management
                </p>
                <p className="text-gray-500 text-xs mt-1 text-center lg:text-left">
                  Organize and monitor campus events
                </p>
              </div>
            </div>

            {/* Compact Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <button
                onClick={() => navigate("/login/student")}
                className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-medium text-base rounded-xl hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="relative z-10">Student Login</span>
              </button>

              <button
                onClick={() => navigate("/login/employee")}
                className="group px-8 py-4 bg-white text-indigo-700 font-medium text-base rounded-xl border-2 border-indigo-600 hover:bg-indigo-50 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Employee / Admin Login
              </button>
            </div>
          </div>

          {/* Right: Reduced Image Height */}
          <div className="flex items-center justify-center h-full">
            <div className="relative rounded-3xl overflow-hidden shadow-3xl ring-1 ring-black/10 w-full max-w-3xl h-[400px] sm:h-[500px] lg:h-[650px] xl:h-[700px]">
              <img
                src={collegeImg}
                alt="Modern college campus with active students and events"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold drop-shadow-2xl">
                  Attendix
                </h2>
                <p className="mt-3 text-base lg:text-lg opacity-95 leading-relaxed max-w-md drop-shadow-lg">
                  Real-time technology for smarter attendance, events, and venue
                  safety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Fade-In Animation */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .grid > div {
          animation: fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
        }
        .grid > div:nth-child(2) {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}
