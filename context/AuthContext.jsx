import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { insforge, ADMIN_EMAIL } from '../lib/insforge';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);         // InsForge auth user
    const [userProfile, setUserProfile] = useState(null); // user_profiles row
    const [role, setRole] = useState(null);          // 'admin' | 'user' | null
    const [isLoading, setIsLoading] = useState(true);

    // All applications and donations — loaded by admin or filtered by user
    const [applications, setApplications] = useState([]);
    const [donations, setDonations] = useState([]);
    const [allUsers, setAllUsers] = useState([]);

    // ─── Normalizers: DB snake_case → camelCase used by all pages ── ────────
    const normalizeApp = (app) => ({
        ...app,
        applicantName: app.applicant_name,
        submissionDate: app.submission_date,
        lossType: app.loss_type,
        userId: app.user_id,
        occurrenceDate: app.occurrence_date,
        birthDate: app.birth_date,
    });

    const normalizeDonation = (d) => ({
        ...d,
        userId: d.user_id,
        userName: d.user_name,
        donationDate: d.donation_date,
    });

    const normalizeUserProfile = (u) => ({
        ...u,
        firstName: u.first_name,
        lastName: u.last_name,
        registrationDate: u.registration_date,
    });

    // ─── Helper: load profile from user_profiles ────────────────────────────
    const loadProfile = useCallback(async (userId) => {
        const { data } = await insforge.database
            .from('user_profiles')
            .select('*')
            .eq('id', userId)
            .maybeSingle();
        setUserProfile(data || null);
        return data;
    }, []);

    // ─── Helper: load data based on role ────────────────────────────────────
    const loadDataForRole = useCallback(async (authUser, detectedRole) => {
        if (detectedRole === 'admin') {
            const [appsRes, donsRes, usersRes] = await Promise.all([
                insforge.database.from('applications').select('*').order('submission_date', { ascending: false }),
                insforge.database.from('donations').select('*').order('donation_date', { ascending: false }),
                insforge.database.from('user_profiles').select('*').order('registration_date', { ascending: false }),
            ]);
            setApplications((appsRes.data || []).map(normalizeApp));
            setDonations((donsRes.data || []).map(normalizeDonation));
            setAllUsers((usersRes.data || []).map(normalizeUserProfile));
        } else if (detectedRole === 'user') {
            const [appsRes, donsRes] = await Promise.all([
                insforge.database.from('applications').select('*').eq('user_id', authUser.id).order('submission_date', { ascending: false }),
                insforge.database.from('donations').select('*').eq('user_id', authUser.id).order('donation_date', { ascending: false }),
            ]);
            setApplications((appsRes.data || []).map(normalizeApp));
            setDonations((donsRes.data || []).map(normalizeDonation));
        }
    }, []);

    // ─── On mount: restore session ──────────────────────────────────────────
    useEffect(() => {
        const init = async () => {
            const { data } = await insforge.auth.getCurrentSession();
            if (data?.session?.user) {
                const authUser = data.session.user;
                const detectedRole = authUser.email === ADMIN_EMAIL ? 'admin' : 'user';
                setUser(authUser);
                setRole(detectedRole);
                await loadProfile(authUser.id);
                await loadDataForRole(authUser, detectedRole);
            }
            setIsLoading(false);
        };
        init();
    }, [loadProfile, loadDataForRole]);

    // ─── login ───────────────────────────────────────────────────────────────
    const login = async (credentials, requestedRole) => {
        const email = credentials.email || credentials.mobile;
        const { data, error } = await insforge.auth.signInWithPassword({
            email,
            password: credentials.password,
        });

        // InsForge returns requireEmailVerification when email not yet verified
        if (data?.requireEmailVerification) {
            return { success: false, requireVerification: true, email };
        }

        if (error || !data) return { success: false, error: error?.message || 'Login failed' };

        const authUser = data.user;
        const isAdmin = authUser.email === ADMIN_EMAIL;

        // Role guard
        if (requestedRole === 'admin' && !isAdmin) {
            await insforge.auth.signOut();
            return { success: false, error: 'Access denied. Not an admin account.' };
        }
        if (requestedRole === 'user' && isAdmin) {
            await insforge.auth.signOut();
            return { success: false, error: 'Please use the admin login page.' };
        }

        const detectedRole = isAdmin ? 'admin' : 'user';
        setUser(authUser);
        setRole(detectedRole);
        await loadProfile(authUser.id);
        await loadDataForRole(authUser, detectedRole);
        return { success: true };
    };

    // ─── register ────────────────────────────────────────────────────────────
    const register = async (formData) => {
        const { data, error } = await insforge.auth.signUp({
            email: formData.email,
            password: formData.password,
            name: `${formData.firstName} ${formData.lastName}`,
        });

        if (error) return { success: false, error: error.message };

        // Insert extended profile (user may not be signed in yet if email verify required)
        const userId = data?.user?.id;
        if (userId) {
            await insforge.database.from('user_profiles').insert({
                id: userId,
                first_name: formData.firstName,
                last_name: formData.lastName,
                mobile: formData.mobile || '',
                address: formData.address || '',
            });
        }

        if (data?.requireEmailVerification) {
            return { success: true, requireVerification: true, email: formData.email };
        }

        // If verified immediately (unlikely with current InsForge config)
        if (data?.user) {
            setUser(data.user);
            setRole('user');
            await loadProfile(data.user.id);
        }

        return { success: true };
    };

    // ─── verifyEmail ─────────────────────────────────────────────────────────
    const verifyEmail = async (email, otp) => {
        const { data, error } = await insforge.auth.verifyEmail({ email, otp });
        if (error || !data) return { success: false, error: error?.message || 'Verification failed' };

        const authUser = data.user;
        setUser(authUser);
        setRole('user');
        await loadProfile(authUser.id);
        await loadDataForRole(authUser, 'user');
        return { success: true };
    };

    // ─── logout ──────────────────────────────────────────────────────────────
    const logout = async () => {
        await insforge.auth.signOut();
        setUser(null);
        setUserProfile(null);
        setRole(null);
        setApplications([]);
        setDonations([]);
        setAllUsers([]);
    };

    // ─── updateUser (profile) ────────────────────────────────────────────────
    const updateUser = async (formData) => {
        if (!user) return false;
        const { error } = await insforge.database
            .from('user_profiles')
            .update({
                first_name: formData.firstName,
                last_name: formData.lastName,
                mobile: formData.mobile,
                address: formData.address,
            })
            .eq('id', user.id);
        if (error) return false;
        await loadProfile(user.id);
        return true;
    };

    // ─── submitApplication ────────────────────────────────────────────────────
    const submitApplication = async (formData) => {
        if (!user) return false;
        const { data, error } = await insforge.database.from('applications').insert({
            user_id: user.id,
            applicant_name: formData.applicantName,
            occurrence_date: formData.occurrenceDate || null,
            birth_date: formData.birthDate || null,
            loss_type: formData.lossType,
            address: formData.address,
            zipcode: formData.zipcode,
            state: formData.state,
            aadhar: formData.aadhar,
            proofs: formData.proofs || '',
        }).select();
        if (error) return false;
        setApplications(prev => [normalizeApp(data[0]), ...prev]);
        return true;
    };

    // ─── updateApplicationStatus (admin) ─────────────────────────────────────
    const updateApplicationStatus = async (appId, status, remark) => {
        const { error } = await insforge.database
            .from('applications')
            .update({ status, remark: remark || null })
            .eq('id', appId);
        if (error) return false;
        setApplications(prev => prev.map(a => a.id === appId ? { ...a, status, remark } : a));
        return true;
    };

    // ─── addDonation ──────────────────────────────────────────────────────────
    const addDonation = async ({ amount, message }) => {
        if (!user) return false;
        const userName = userProfile
            ? `${userProfile.first_name} ${userProfile.last_name}`
            : user.email;
        const { data, error } = await insforge.database.from('donations').insert({
            user_id: user.id,
            user_name: userName,
            amount,
            message: message || '',
        }).select();
        if (error) return false;
        setDonations(prev => [normalizeDonation(data[0]), ...prev]);
        return true;
    };

    // ─── updateUserStatus (admin) ─────────────────────────────────────────────
    const updateUserStatus = async (userId, active) => {
        const { error } = await insforge.database
            .from('user_profiles')
            .update({ active })
            .eq('id', userId);
        if (error) return false;
        setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, active } : u));
        return true;
    };

    // ─── Expose a merged "user" object the pages expect ──────────────────────
    // Pages use user.firstName, user.lastName, user.mobile, user.address, user.active
    const mergedUser = user ? {
        ...user,
        firstName: userProfile?.first_name || '',
        lastName: userProfile?.last_name || '',
        mobile: userProfile?.mobile || user.email,
        address: userProfile?.address || '',
        active: userProfile?.active !== undefined ? userProfile.active : true,
        registrationDate: userProfile?.registration_date || user.createdAt,
    } : null;

    const value = {
        user: mergedUser,
        role,
        isLoading,
        applications,
        donations,
        allUsers,
        users: allUsers,   // alias used by AdminManageUsersPage
        login,
        register,
        verifyEmail,
        logout,
        updateUser,
        submitApplication,
        updateApplicationStatus,
        addDonation,
        updateUserStatus,
        refreshData: () => user && loadDataForRole(user, role),
    };

    return (
        <AuthContext.Provider value={value}>
            {!isLoading && children}
        </AuthContext.Provider>
    );
};
