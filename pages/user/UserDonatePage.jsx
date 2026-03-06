
import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { DonateIcon } from '../../components/icons';

const UserDonatePage = () => {
    const [amount, setAmount] = useState('');
    const [message, setMessage] = useState('');
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });
    const { addDonation, donations, user } = useAuth();

    const userDonations = donations.filter(d => d.userId === user.id);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusMessage({ type: '', text: '' });

        const donationAmount = parseFloat(amount);
        if (isNaN(donationAmount) || donationAmount <= 0) {
            setStatusMessage({ type: 'error', text: 'Please enter a valid donation amount.' });
            return;
        }

        const success = await addDonation({ amount: donationAmount, message });
        if (success) {
            setStatusMessage({ type: 'success', text: 'Thank you for your generous donation!' });
            setAmount('');
            setMessage('');
        } else {
            setStatusMessage({ type: 'error', text: 'Failed to process donation. Please try again.' });
        }
    };

    return (
        <DashboardLayout pageTitle="Donate">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 max-w-4xl mx-auto mt-4">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center p-4 bg-red-50 rounded-full mb-6">
                        <DonateIcon className="w-12 h-12 text-red-500" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">Make a Difference Today</h2>
                    <p className="text-gray-500 mb-8 max-w-2xl mx-auto text-lg pt-2 leading-relaxed">
                        Your contribution directly impacts families affected by disasters. Every donation provides critical relief materials and medical aid.
                    </p>
                </div>

                {statusMessage.text && (
                    <div className={`mb-8 p-4 rounded-xl text-center text-sm font-medium ${statusMessage.type === 'success' ? 'bg-success-50 text-success-700 border border-success-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                        {statusMessage.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="amount">
                            Donation Amount (₹)
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="text-gray-500 font-semibold text-lg">₹</span>
                            </div>
                            <input
                                id="amount"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-colors text-lg font-medium shadow-sm"
                                placeholder="Enter amount"
                                required
                                min="1"
                            />
                        </div>
                    </div>
                    <div className="mb-8">
                        <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="message">
                            Message of Support (Optional)
                        </label>
                        <textarea
                            id="message"
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full p-4 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-colors resize-none shadow-sm"
                            placeholder="Leave a message of support for the community..."
                        />
                    </div>
                    <div className="flex items-center justify-center pt-2">
                        <button
                            type="submit"
                            className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-12 rounded-full focus:outline-none focus:ring-4 focus:ring-brand-100 transition-all shadow-md hover:shadow-lg text-lg flex items-center gap-2"
                        >
                            <span>Donate Now</span>
                            <DonateIcon className="w-5 h-5 opacity-90" />
                        </button>
                    </div>
                </form>

                {userDonations.length > 0 && (
                    <div className="mt-16 pt-8 border-t border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Your Impact History</h3>
                        <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
                            <table className="min-w-full bg-white text-left text-sm whitespace-nowrap">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th scope="col" className="py-4 px-6 font-semibold text-gray-600">Date</th>
                                        <th scope="col" className="py-4 px-6 font-semibold text-gray-600">Amount</th>
                                        <th scope="col" className="py-4 px-6 font-semibold text-gray-600">Message</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-700 divide-y divide-gray-50">
                                    {userDonations.sort((a, b) => new Date(b.donationDate).getTime() - new Date(a.donationDate).getTime()).map((donation, index) => (
                                        <tr key={donation.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 px-6 text-gray-500">{new Date(donation.donationDate).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td>
                                            <td className="py-4 px-6 font-bold text-gray-900">₹{donation.amount.toLocaleString()}</td>
                                            <td className="py-4 px-6 text-gray-500 italic truncate max-w-xs" title={donation.message}>
                                                {donation.message ? `"${donation.message}"` : '-'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout >
    );
};

export default UserDonatePage;
