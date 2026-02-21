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
            <h2 className="text-3xl font-bold text-gray-800 mb-6">User Registration</h2>
            {error && <p className="text-red-500 mb-4 bg-red-50 p-2 rounded">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="firstName">First Name:</label>
                    <input id="firstName" name="firstName" type="text" onChange={handleChange} className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="First Name" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="lastName">Last Name:</label>
                    <input id="lastName" name="lastName" type="text" onChange={handleChange} className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Last Name" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email:</label>
                    <input id="email" name="email" type="email" onChange={handleChange} className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Email address" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="mobile">Mobile Number:</label>
                    <input id="mobile" name="mobile" type="text" onChange={handleChange} className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Mobile Number" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address">Address:</label>
                    <input id="address" name="address" type="text" onChange={handleChange} className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Address" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password:</label>
                    <input id="password" name="password" type="password" onChange={handleChange} className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Password (min 6 chars)" required minLength={6} />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#E2A051] hover:bg-[#ca9045] disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded focus:outline-none transition-colors"
                >
                    {loading ? 'Registering...' : 'Sign Up'}
                </button>
                <p className="text-center mt-6">
                    <Link to="/login" className="font-bold text-sm text-blue-500 hover:text-blue-800">
                        Already have an account? Sign In
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default UserRegisterPage;
