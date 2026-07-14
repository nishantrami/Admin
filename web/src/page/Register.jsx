import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState('');   
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();

        // Validation
        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
            toast.error('All fields are required!');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error('Please enter a valid email address!');
            return;
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters long!');
            return;
        }

        if (password !== confirmPassword) {
            toast.error('Passwords do not match!');
            return;
        }

        // Get existing users
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Check if user already exists
        const userExists = users.some(user => user.email.toLowerCase() === email.toLowerCase());
        if (userExists) {
            toast.error('Email is already registered!');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: password // In real app, we would hash it
        };

        // Save to localStorage
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        toast.success('Registration successful! Please login.');
        navigate('/login');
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
                    <p className="text-slate-400 text-sm">Create an admin account to manage records</p>
                </div>

                {/* Registration Card */}
                <div className="card border-0 shadow-2xl rounded-4 bg-white/95 backdrop-blur-md overflow-hidden">
                    <div className="card-body p-4 p-sm-5">
                        <h4 className="fw-bold text-slate-800 mb-4">Register</h4>

                        <form onSubmit={handleRegister}>
                            {/* Full Name */}
                            <div className="mb-3">
                                <label className="form-label text-slate-600 fw-semibold text-xs uppercase tracking-wider">Full Name</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-slate-50 border-end-0 text-slate-400">
                                        <i className="fa-regular fa-user"></i>
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control border-start-0 bg-slate-50 text-slate-800 focus:shadow-none focus:border-primary py-2.5"
                                        placeholder="Enter Your Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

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
                            <div className="mb-3">
                                <label className="form-label text-slate-600 fw-semibold text-xs uppercase tracking-wider">Password</label>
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
                                <div className="form-text text-slate-400 text-xs">Must be at least 6 characters</div>
                            </div>

                            {/* Confirm Password */}
                            <div className="mb-4">
                                <label className="form-label text-slate-600 fw-semibold text-xs uppercase tracking-wider">Confirm Password</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-slate-50 border-end-0 text-slate-400">
                                        <i className="fa-solid fa-shield-halved"></i>
                                    </span>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className="form-control border-start-0 border-end-0 bg-slate-50 text-slate-800 focus:shadow-none focus:border-primary py-2.5"
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="btn bg-slate-50 border border-start-0 border-slate-200 text-slate-400 hover:text-slate-600 px-3"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        <i className={`fa-regular ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                            </div>

                            {/* Register Button */}
                            <button
                                type="submit"
                                className="btn btn-primary w-100 py-2.5 rounded-3 fw-bold text-white shadow-md hover:bg-primary-dark transition duration-200"
                            >
                                Create Account
                            </button>
                        </form>

                        {/* Login Navigation Link */}
                        <div className="text-center mt-4 pt-2 border-top border-slate-100">
                            <span className="text-slate-500 text-sm">Already have an account? </span>
                            <Link to="/login" className="text-primary fw-semibold text-sm hover:underline decoration-2">
                                Login here
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
