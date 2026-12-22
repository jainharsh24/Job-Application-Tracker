import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/auth/register", {
                name,
                email,
                password
            });

            console.log(response.data);
            toast.success("Registration successful");
            navigate("/login");

        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        }
    };

    return (
    <div className="auth-page">
        <div className="auth-card">

            <h1 className="text-3xl font-bold text-center text-blue-600">
                ApplyTrack
            </h1>

            <p className="text-slate-500 text-center mt-2 mb-8">
                Create your account and start tracking.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="auth-input"
                    required
                />

                <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="auth-input"
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="auth-input"
                    required
                />

                <button type="submit" className="auth-button">
                    Create Account
                </button>

            </form>

            <p className="text-center text-sm text-slate-500 mt-6">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-600 font-semibold">
                    Login
                </Link>
            </p>

        </div>
    </div>
);
}

export default Register;