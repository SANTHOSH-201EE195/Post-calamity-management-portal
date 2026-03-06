
import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';

const NeedRegistrationFormPage = () => {
    const { user, submitApplication } = useAuth();
    const currentUser = user;
    const [message, setMessage] = useState('');

    const [formData, setFormData] = useState({
        occurrenceDate: new Date().toISOString().split('T')[0],
        applicantName: `${currentUser.firstName} ${currentUser.lastName}`,
        birthDate: '',
        lossType: 'Stock loss',
        address: '',
        zipcode: '',
        state: '',
        aadhar: '',
        proofs: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setFormData({ ...formData, proofs: e.target.files[0].name })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        const success = await submitApplication(formData);
        if (success) {
            setMessage('Application submitted successfully!');
            // Reset form if needed
        } else {
            setMessage('Failed to submit application.');
        }
    };
    return (
        <DashboardLayout pageTitle="Need Registration Form">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 max-w-4xl mx-auto mt-4">
                <div className="mb-8 border-b border-gray-100 pb-6 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Need Registration</h2>
                    <p className="text-gray-500 text-lg">Submit your damage and loss details for fast verification and relief.</p>
                </div>

                {message && (
                    <div className="mb-8 p-4 rounded-xl text-center text-sm font-medium bg-success-50 text-success-700 border border-success-100">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <label className="block text-gray-700 text-sm font-semibold mb-3">Date of Occurrence <span className="text-red-500">*</span></label>
                        <input name="occurrenceDate" type="date" value={formData.occurrenceDate} onChange={handleChange} className="w-full md:w-1/2 p-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors shadow-sm" />
                    </div>

                    <div className="mt-8">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold text-sm">1</span>
                            <h3 className="text-xl font-bold text-gray-800">Primary Details</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Name of Applicant</label>
                                <input name="applicantName" type="text" value={formData.applicantName} disabled className="w-full p-3 bg-gray-100 border border-gray-200 text-gray-500 rounded-xl cursor-not-allowed font-medium" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Date of Birth <span className="text-red-500">*</span></label>
                                <input name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} className="w-full p-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors shadow-sm" required />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Type of loss <span className="text-red-500">*</span></label>
                                <select name="lossType" value={formData.lossType} onChange={handleChange} className="w-full p-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors shadow-sm cursor-pointer">
                                    <option>Stock loss</option>
                                    <option>Property damage</option>
                                    <option>Crop loss</option>
                                    <option>Vehicle damage</option>
                                    <option>Business interruption</option>
                                </select>
                            </div>
                            <div className="md:col-span-2 relative">
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Address details <span className="text-red-500">*</span></label>
                                <div className="absolute top-0 right-0 text-xs text-brand-600 font-medium bg-brand-50 px-2 py-1 rounded cursor-pointer hover:bg-brand-100 transition-colors">🎤 Voice typing ready</div>
                                <textarea name="address" value={formData.address} onChange={handleChange} rows={3} className="w-full p-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors resize-none shadow-sm" required placeholder="Enter full address of the affected location..." />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Zipcode <span className="text-red-500">*</span></label>
                                <input name="zipcode" type="text" value={formData.zipcode} onChange={handleChange} className="w-full p-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors shadow-sm" required placeholder="e.g. 600001" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">State <span className="text-red-500">*</span></label>
                                <input name="state" type="text" value={formData.state} onChange={handleChange} className="w-full p-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors shadow-sm" required placeholder="e.g. Tamil Nadu" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Aadhaar Number <span className="text-red-500">*</span></label>
                                <input name="aadhar" type="text" value={formData.aadhar} onChange={handleChange} className="w-full p-3 bg-white border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors shadow-sm tracking-widest" required placeholder="XXXX XXXX XXXX" maxLength="12" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Damage Proofs (Upload) <span className="text-red-500">*</span></label>
                                <input name="proofs" type="file" onChange={handleFileChange} className="w-full p-2.5 bg-gray-50 border border-dashed border-gray-300 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100" required />
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
                        <button type="button" className="mr-4 text-gray-500 hover:text-gray-700 font-medium py-3 px-6 rounded-xl transition-colors">Cancel</button>
                        <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-10 rounded-xl focus:outline-none focus:ring-4 focus:ring-brand-100 transition-all shadow-md hover:shadow-lg">Submit Application</button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default NeedRegistrationFormPage;
