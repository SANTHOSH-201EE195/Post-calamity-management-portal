import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

const VerifyEmailPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { verifyEmail } = useAuth();

    const [email, setEmail] = useState(location.state?.email || '');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [resent, setResent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await verifyEmail(email, otp);
        setLoading(false);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error || 'Invalid or expired code. Please try again.');
        }
    };

    return (
        <AuthLayout title="Verify Email" subtitle="One last step!">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Check Your Email</h2>
            <p className="text-gray-600 mb-6">
                We sent a 6-digit verification code to <strong>{email}</strong>. Enter it below to activate your account.
            </p>
            {error && <p className="text-red-500 mb-4 bg-red-50 p-2 rounded">{error}</p>}
            {resent && <p className="text-green-600 mb-4 bg-green-50 p-2 rounded">Verification email resent successfully!</p>}
            <form onSubmit={handleSubmit}>
                {!location.state?.email && (
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email:
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Your email"
                            required
                        />
                    </div>
                )}
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="otp">
                        Verification Code:
                    </label>
                    <input
                        id="otp"
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-2xl tracking-[0.5em] font-mono"
                        placeholder="• • • • • •"
                        maxLength={6}
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || otp.length < 6}
                    className="w-full bg-[#E2A051] hover:bg-[#ca9045] disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded focus:outline-none transition-colors"
                >
                    {loading ? 'Verifying...' : 'Verify Email'}
                </button>
                <p className="text-center mt-6 text-sm text-gray-600">
                    Didn't receive the code?{' '}
                    <Link to="/login" className="font-bold text-blue-500 hover:text-blue-800">
                        Back to Login
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default VerifyEmailPage;
