import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Login({ onLogin }) {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email.trim() || !password) {
            toast.error('All fields are required!');
            return;
        }

        // Get users list from localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Find user by email and password matching
        const user = users.find(
            (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );

        if (user) {
            // Success! Save session and notify app
            localStorage.setItem('currentUser', JSON.stringify(user));
            onLogin(user);
            toast.success(`Welcome back, ${user.name}!`);
            navigate('/');
        } else {
            // Check if user exists but wrong password, or doesn't exist
            const emailExists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
            if (emailExists) {
                toast.error('Invalid password. Please try again.');
            } else {
                toast.error('Account not found. Please register first.');
            }
        }
    };

    return (
        <div className="min-h-screen d-flex align-items-center justify-content-center bg-gradient-to-br from-indigo-900 via-slate-900 to-blue-900 p-4">
            <div className="w-100" style={{ maxWidth: '450px' }}>
                {/* Brand Logo/Header */}
                <div className="text-center mb-4">
                    <div className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-3 shadow-lg mb-3" style={{ width: '60px', height: '60px' }}>
                        <i className="fa-solid fa-graduation-cap fa-2xl"></i>
                    </div>
                    <h2 className="text-white fw-bold mb-1">EduPerform</h2>
                    <p className="text-slate-400 text-sm">Sign in to your dashboard account</p>
                </div>

                {/* Login Card */}
                <div className="card border-0 shadow-2xl rounded-4 bg-white/95 backdrop-blur-md overflow-hidden">
                    <div className="card-body p-4 p-sm-5">
                        <h4 className="fw-bold text-slate-800 mb-4">Login</h4>

                        <form onSubmit={handleLogin}>
                            {/* Email Address */}
                            <div className="mb-3">
                                <label className="form-label text-slate-600 fw-semibold text-xs uppercase tracking-wider">Email Address</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-slate-50 border-end-0 text-slate-400">
                                        <i className="fa-regular fa-envelope"></i>
                                    </span>
                                    <input
                                        type="email"
                                        className="form-control border-start-0 bg-slate-50 text-slate-800 focus:shadow-none focus:border-primary py-2.5"
                                        placeholder="admin@eduperform.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="mb-4">
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <label className="form-label text-slate-600 fw-semibold text-xs uppercase tracking-wider mb-0">Password</label>
                                </div>
                                <div className="input-group">
                                    <span className="input-group-text bg-slate-50 border-end-0 text-slate-400">
                                        <i className="fa-solid fa-lock"></i>
                                    </span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-control border-start-0 border-end-0 bg-slate-50 text-slate-800 focus:shadow-none focus:border-primary py-2.5"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="btn bg-slate-50 border border-start-0 border-slate-200 text-slate-400 hover:text-slate-600 px-3"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                className="btn btn-primary w-100 py-2.5 rounded-3 fw-bold text-white shadow-md hover:bg-primary-dark transition duration-200"
                            >
                                Sign In
                            </button>
                        </form>

                        {/* Register Navigation Link */}
                        <div className="text-center mt-4 pt-2 border-top border-slate-100">
                            <span className="text-slate-500 text-sm">Don't have an account? </span>
                            <Link to="/register" className="text-primary fw-semibold text-sm hover:underline decoration-2">
                                Register here
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
