import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout';
import { useAuth } from '../../context/AuthContext';

const UserRegisterPage = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        address: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { register } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await register(formData);
        setLoading(false);
        if (result.success) {
            if (result.requireVerification) {
                // Redirect to email verification page
                navigate('/verify-email', { state: { email: result.email } });
            } else {
                navigate('/dashboard');
            }
        } else {
            setError(result.error || 'Registration failed. This email may already be registered.');
        }
    };

    return (
        <AuthLayout title="User Sign Up" subtitle="Create your account!">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">Create an account</h2>
            {error && <p className="text-red-600 mb-6 bg-red-50 p-4 rounded-xl border border-red-100 text-sm font-medium">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="firstName">First Name</label>
                        <input id="firstName" name="firstName" type="text" onChange={handleChange} className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="e.g. John" required />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="lastName">Last Name</label>
                        <input id="lastName" name="lastName" type="text" onChange={handleChange} className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="e.g. Doe" required />
                    </div>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" onChange={handleChange} className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="you@example.com" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="mobile">Mobile Number (Optional)</label>
                    <input id="mobile" name="mobile" type="text" onChange={handleChange} className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="+91 98765 43210" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="address">Address (Optional)</label>
                    <input id="address" name="address" type="text" onChange={handleChange} className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="Enter your full address" />
                </div>
                <div className="mb-8">
                    <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="password">Password</label>
                    <input id="password" name="password" type="password" onChange={handleChange} className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="Create a password (min 6 chars)" required minLength={6} />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-bold py-3.5 px-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-brand-100 transition-all shadow-md hover:shadow-lg"
                >
                    {loading ? 'Creating Account...' : 'Sign Up'}
                </button>
                <p className="text-center mt-8 text-gray-600 text-sm">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-500 transition-colors">
                        Sign In
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default UserRegisterPage;
