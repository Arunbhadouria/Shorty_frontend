import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await api.post("/auth/signup", {
                username,
                email,
                password,
            });

            // Automatically log in after signup
            const loginRes = await api.post("/auth/login", {
                email,
                password,
            });

            login(loginRes.data.token);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-100px)] flex items-center justify-center px-4 bg-gradient-mesh">
            <div className="glass-card w-full max-w-md p-8 space-y-8 relative overflow-hidden">
                {/* Background glow decoration */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-primary/20 blur-3xl rounded-full"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-brand-secondary/20 blur-3xl rounded-full"></div>

                <div className="text-center space-y-2 relative">
                    <h2 className="text-3xl font-bold text-white tracking-tight">Create Account</h2>
                    <p className="text-text-secondary">Join Shorty and start shortening links</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 relative">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-text-secondary ml-1">Username</label>
                        <input
                            type="text"
                            placeholder="johndoe"
                            className="input-field"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-text-secondary ml-1">Email Address</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            className="input-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-text-secondary ml-1">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="input-field"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Creating Account...
                            </>
                        ) : (
                            "Get Started"
                        )}
                    </button>
                </form>

                {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                        {error}
                    </div>
                )}

                <div className="text-center text-sm text-text-secondary pt-2 relative">
                    Already have an account?{" "}
                    <Link to="/login" className="text-brand-primary hover:text-brand-primary/80 font-medium transition-colors">
                        Login here
                    </Link>
                </div>
            </div>
        </div>
    );
}
