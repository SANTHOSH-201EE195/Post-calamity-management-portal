import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout';
import { insforge } from '../../lib/insforge';

const UserResetPasswordPage = () => {
    const [step, setStep] = useState(1); // 1: enter email, 2: enter code+new password
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [resetToken, setResetToken] = useState('');

    const handleSendCode = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const { data, error: err } = await insforge.auth.sendResetPasswordEmail({ email });
        setLoading(false);
        if (err) {
            setError(err.message || 'Failed to send reset email.');
        } else {
            setMessage('Reset code sent! Check your email for a 6-digit code.');
            setStep(2);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setLoading(true);
        // Step 1: Exchange code for token
        const { data: tokenData, error: tokenErr } = await insforge.auth.exchangeResetPasswordToken({ email, code });
        if (tokenErr || !tokenData) {
            setLoading(false);
            setError(tokenErr?.message || 'Invalid or expired code.');
            return;
        }
        // Step 2: Reset password with token
        const { data, error: resetErr } = await insforge.auth.resetPassword({ newPassword, otp: tokenData.token });
        setLoading(false);
        if (resetErr) {
            setError(resetErr.message || 'Failed to reset password.');
        } else {
            setMessage('Password reset successfully! You can now sign in with your new password.');
            setStep(1);
            setEmail('');
            setCode('');
            setNewPassword('');
            setConfirmPassword('');
        }
    };

    return (
        <AuthLayout title="Reset Password" subtitle="Recover your account">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">RESET PASSWORD</h2>
            {error && <p className="text-red-500 mb-4 bg-red-50 p-2 rounded">{error}</p>}
            {message && <p className="text-green-600 mb-4 bg-green-50 p-2 rounded">{message}</p>}

            {step === 1 ? (
                <form onSubmit={handleSendCode}>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email Address:</label>
                        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Your registered email" required />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-[#E2A051] hover:bg-[#ca9045] disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded transition-colors">
                        {loading ? 'Sending...' : 'Send Reset Code'}
                    </button>
                </form>
            ) : (
                <form onSubmit={handleResetPassword}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">6-Digit Code from Email:</label>
                        <input type="text" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center font-mono tracking-widest text-xl"
                            placeholder="• • • • • •" maxLength={6} required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">New Password:</label>
                        <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="New password" required minLength={6} />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Confirm New Password:</label>
                        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Confirm new password" required />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-[#E2A051] hover:bg-[#ca9045] disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded transition-colors">
                        {loading ? 'Resetting...' : 'Reset Password'}
                    </button>
                </form>
            )}
            <p className="text-center mt-6">
                <Link to="/login" className="font-bold text-sm text-blue-500 hover:text-blue-800">Back to Login</Link>
            </p>
        </AuthLayout>
    );
};

export default UserResetPasswordPage;
