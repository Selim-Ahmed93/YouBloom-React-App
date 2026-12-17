import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { phone, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-rose-700 text-white font-bold text-sm shadow-sm group-hover:bg-rose-800 transition">
            yb
          </span>
          <div>
            <span className="font-bold text-slate-900 tracking-tight text-base sm:text-lg">
              youbloom
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
              React Demo
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {phone && (
            <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200">
              {phone}
            </span>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-700 hover:text-rose-700 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}