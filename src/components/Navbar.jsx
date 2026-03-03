import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 glass-card px-6 py-4 mx-4 mt-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/30 transform group-hover:rotate-12 transition-transform cursor-pointer">
            <span className="text-white font-bold text-2xl leading-none italic">S</span>
          </div>
          <h2 className="text-2xl font-black text-gradient tracking-tight">Shorty</h2>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-10">
        <Link to="/" className="text-text-secondary hover:text-white transition-all font-semibold hover:scale-105">
          Home
        </Link>
        {token && (
          <Link to="/dashboard" className="text-text-secondary hover:text-white transition-all font-semibold hover:scale-105">
            Dashboard
          </Link>
        )}
        {token ? (
          <button
            onClick={logout}
            className="btn-secondary px-8 py-2 text-sm uppercase tracking-wider cursor-pointer"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn-secondary px-8 py-2 text-sm uppercase tracking-wider">
            Login
          </Link>
        )}
      </div>

      <div className="md:hidden text-white cursor-pointer hover:bg-white/10 p-2 rounded-lg transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </div>
    </nav>
  );
}