import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    User, Save, Loader2, AlertTriangle, CheckCircle,
    ChevronRight, FileText, Mail, X, Users, UserPlus, 
    Percent, TrendingUp, Search, PlusCircle, ArrowLeft, 
    Smartphone, MessageSquare, Gift, Share2, Download, 
    GraduationCap, Shield, RefreshCw, Star, Headphones, LogOut
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../services/apiService';

const Profile = () => {
    const navigate = useNavigate();
    const { user, login, logout } = useAuth();
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('DETAILS');
    const [activeView, setActiveView] = useState('MENU');
    const [rating, setRating] = useState(0);
    const [ratingFeedback, setRatingFeedback] = useState('');
    const [writeUsSubject, setWriteUsSubject] = useState('');
    const [writeUsMessage, setWriteUsMessage] = useState('');

    // --- State for Profile Details ---
    const [profileData, setProfileData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        username: '',
        avatar: ''
    });

    // --- KYC Photo States ---
    const [selfieData, setSelfieData] = useState(null);
    const [shopPhotosData, setShopPhotosData] = useState(null);
    const [showPhotosModal, setShowPhotosModal] = useState(false);

    // --- State for MPIN Management ---
    const [mpinData, setMpinData] = useState({
        oldMpin: '',
        newMpin: '',
        confirmMpin: ''
    });

    // Helper to get headers with token
    /*
    const getHeaders = () => {
        const token = localStorage.getItem('TharBnk_token');
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    };
    */

    // GET USER PROFILE & KYC DETAILS
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profileDataJson = await apiService.get('/api/user/profile');
                const selfieJson = await apiService.get('/api/kyc/selfie/details').catch(() => null);
                const shopJson = await apiService.get('/api/kyc/shop-photos/details').catch(() => null);

                if (profileDataJson.success) {
                    const userData = profileDataJson.data;
                    setProfileData({
                        firstName: userData.firstName || '',
                        lastName: userData.lastName || '',
                        email: userData.email || '',
                        mobile: userData.mobile || '',
                        username: userData.username || '',
                        avatar: userData.avatar || ''
                    });

                    if (user) {
                        login({ ...user, ...userData }, localStorage.getItem('TharBnk_token'));
                    }
                }

                if (selfieJson && selfieJson.success) setSelfieData(selfieJson.data);
                if (shopJson && shopJson.success) setShopPhotosData(shopJson.data);

            } catch (error) {
                console.error("Failed to load profile:", error);
            }
        };

        if (user) {
            setProfileData({
                firstName: user.firstName || '',
                lastName: user.lastName || '',
                email: user.email || '',
                mobile: user.mobile || '',
                username: user.username || '',
                avatar: user.avatar || ''
            });
            fetchProfile();
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768 && activeView === 'MENU') {
                setActiveView('PROFILE');
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [activeView]);

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    // UPDATE USER PROFILE
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const resData = await apiService.put('/api/user/profile', {
                firstName: profileData.firstName,
                lastName: profileData.lastName,
                email: profileData.email
            });

            if (resData.success) {
                login({ ...user, ...profileData }, localStorage.getItem('TharBnk_token'));
                toast.success("Profile Updated Successfully!");
            } else {
                toast.error(resData.message || "Failed to update profile");
            }
        } catch (error) {
            console.error(error);
            toast.error("Network error. Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    // UPDATE MPIN
    const handleMpinUpdate = async (e) => {
        e.preventDefault();
        if (mpinData.newMpin !== mpinData.confirmMpin) {
            toast.error("New MPIN and Confirm MPIN do not match.");
            return;
        }
        if (mpinData.newMpin.length !== 4) {
            toast.error("MPIN must be 4 digits.");
            return;
        }

        setLoading(true);
        const updateData = await apiService.put('/api/user/change-mpin', {
            currentMpin: mpinData.oldMpin,
            newMpin: mpinData.newMpin,
            confirmMpin: mpinData.confirmMpin
        });

        if (updateData.success) {
            toast.success("MPIN Changed Successfully!");
            setMpinData({ oldMpin: '', newMpin: '', confirmMpin: '' });
        } else {
            toast.error(updateData.message || "Failed to change MPIN");
        }
        setLoading(false);
    };

    // Resolve Image URL helper
    const getImageUrl = (url) => {
        if (!url) return '';
        return url; // Assuming backend handles correct urls
    };

    const handleKycClick = () => {
        if (selfieData || shopPhotosData) {
            setShowPhotosModal(true);
        } else if (user?.kycStatus?.toLowerCase() !== 'verified' && user?.kycStatus?.toLowerCase() !== 'approved') {
            navigate('/kyc');
        }
    };

    const handleWriteUsSubmit = async (e) => {
        e.preventDefault();
        if (!writeUsSubject || !writeUsMessage) {
            toast.error("Please fill in both subject and message");
            return;
        }
        setLoading(true);
        try {
            const res = await apiService.post('/api/support/create', {
                subject: writeUsSubject,
                category: "General Support",
                query: writeUsMessage
            });
            if (res.success) {
                toast.success("Support ticket created successfully!");
                setWriteUsSubject('');
                setWriteUsMessage('');
                setActiveView('MENU');
            } else {
                toast.error(res.message || "Failed to create ticket");
            }
        } catch (error) {
            console.error(error);
            toast.error("Network error. Failed to submit.");
        } finally {
            setLoading(false);
        }
    };

    const handleRateSubmit = (e) => {
        e.preventDefault();
        if (rating === 0) {
            toast.error("Please select a rating star");
            return;
        }
        toast.success("Thank you for your rating & feedback!");
        setRating(0);
        setRatingFeedback('');
        setActiveView('MENU');
    };

    const menuItems = [
        { id: 'PROFILE', title: 'My Profile', desc: 'Personal & Business details', icon: <User size={20} /> },
        { id: 'DEVICE', title: 'Device Management', desc: 'Device access & security', icon: <Smartphone size={20} /> },
        { id: 'COMPLAINTS', title: 'Complaints & Enquiry', desc: 'Raise & track complaints', icon: <MessageSquare size={20} /> },
        { id: 'OFFERS', title: 'Offers & Rewards', desc: 'Cashback, rewards & schemes', icon: <Gift size={20} /> },
        { id: 'REFER', title: 'Refer & Earn', desc: 'Invite friends and earn rewards', icon: <Share2 size={20} /> },
        { id: 'DOWNLOADS', title: 'Downloads', desc: 'Reports, cards & certificates', icon: <Download size={20} /> },
        { id: 'TRAINING', title: 'Training & Certification', desc: 'Courses & documents', icon: <GraduationCap size={20} /> },
        { id: 'PRIVACY', title: 'Privacy Policy', desc: 'How we protect your data', icon: <Shield size={20} /> },
        { id: 'TERMS', title: 'Terms & Conditions', desc: 'Rules & agreements', icon: <FileText size={20} /> },
        { id: 'REFUND', title: 'Refund Policy', desc: 'Refund eligibility & process', icon: <RefreshCw size={20} /> },
        { id: 'WRITE_US', title: 'Write to Us', desc: 'Queries & feedback', icon: <Mail size={20} /> },
        { id: 'RATE', title: 'Rate Our App', desc: 'Help us improve', icon: <Star size={20} /> },
        { id: 'SUPPORT', title: 'Contact Support', desc: 'Get help instantly', icon: <Headphones size={20} /> },
        
        ...(user && ['whitelabel', 'master_distributor', 'area_distributor', 'admin', 'superadmin'].includes(user.userType) ? [
            { id: 'NETWORK', title: 'My Downlines', desc: 'Manage and view downline retailers', icon: <Users size={20} /> },
            { id: 'ADD_USER', title: 'Register Downline', desc: 'Register a new retailer under you', icon: <UserPlus size={20} /> },
            { id: 'COMMISSION', title: 'Commission Setup', desc: 'Set margins for your downlines', icon: <Percent size={20} /> },
            { id: 'EARNINGS', title: 'Commission Income', desc: 'Track your network earnings', icon: <TrendingUp size={20} /> }
        ] : []),
        
        { id: 'LOGOUT', title: 'Logout', desc: 'Securely sign out', icon: <LogOut size={20} className="text-red-500" /> }
    ];

    return (
        <div className="min-h-screen bg-[#f1f5f9] font-sans pb-24">
            <div className="max-w-6xl mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    
                    {/* Left Sidebar Menu */}
                    <div className={`w-full md:w-80 shrink-0 ${activeView !== 'MENU' ? 'hidden md:block' : 'block'}`}>
                        <div className="bg-white rounded-3xl p-5 border border-slate-200/60 shadow-sm mb-4">
                            <h2 className="text-xl font-bold text-slate-800">Settings</h2>
                            <p className="text-slate-400 text-xs mt-1 font-medium">Manage details, downlines & security</p>
                        </div>
                        
                        <div className="space-y-2">
                            {menuItems.map((item) => {
                                const isActive = activeView === item.id;
                                return (
                                    <div 
                                        key={item.id}
                                        onClick={() => {
                                            if (item.id === 'LOGOUT') {
                                                logout();
                                            } else if (['COMPLAINTS', 'SUPPORT'].includes(item.id)) {
                                                navigate('/support');
                                            } else if (item.id === 'OFFERS') {
                                                navigate('/reward-league');
                                            } else if (item.id === 'REFER') {
                                                navigate('/refer-earn');
                                            } else if (item.id === 'PRIVACY') {
                                                navigate('/privacy-policy');
                                            } else if (item.id === 'TERMS') {
                                                navigate('/terms-conditions');
                                            } else if (item.id === 'REFUND') {
                                                navigate('/refund-policy');
                                            } else {
                                                setActiveView(item.id);
                                            }
                                        }}
                                        className={`rounded-2xl p-3.5 border flex items-center justify-between cursor-pointer transition-all active:scale-[0.99] ${
                                            isActive 
                                            ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/10' 
                                            : 'bg-white border-slate-200/60 text-slate-700 hover:border-blue-400 hover:shadow-sm'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3.5">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                                isActive ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'
                                            }`}>
                                                {item.icon}
                                            </div>
                                            <div>
                                                <h3 className={`font-bold text-sm ${isActive ? 'text-white' : 'text-slate-800'}`}>{item.title}</h3>
                                                <p className={`text-[10px] mt-0.5 font-medium ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>{item.desc}</p>
                                            </div>
                                        </div>
                                        <ChevronRight size={16} className={isActive ? 'text-white' : 'text-slate-300'} />
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Active Content Panel */}
                    <div className={`flex-grow w-full ${activeView === 'MENU' ? 'hidden md:block' : 'block'}`}>
                        {activeView !== 'MENU' && (
                            <button 
                                onClick={() => setActiveView('MENU')}
                                className="mb-5 flex items-center gap-2 text-blue-700 hover:text-blue-950 font-bold text-sm bg-white px-4 py-2.5 rounded-xl border border-slate-200/80 shadow-sm transition-all md:hidden active:scale-95"
                            >
                                <ArrowLeft size={18} />
                                Back to Settings
                            </button>
                        )}

                {/* Subview: My Profile */}
                {activeView === 'PROFILE' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        {/* User Card */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"></div>
                            
                            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 p-1 shadow-lg shadow-blue-600/20">
                                <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-white">
                                    {profileData.avatar ? (
                                        <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-3xl font-black text-blue-600">{profileData.firstName?.charAt(0) || 'U'}</span>
                                    )}
                                </div>
                            </div>
                            
                            <div className="text-center md:text-left z-10">
                                <h2 className="text-2xl font-bold text-slate-900">{profileData.firstName} {profileData.lastName}</h2>
                                <p className="text-slate-400 font-medium text-sm mt-0.5">@{profileData.username || profileData.mobile} • ID: {user?.memberId || "N/A"}</p>
                                <div className="mt-2 bg-purple-50 text-purple-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-purple-200/50 w-max mx-auto md:mx-0">
                                    {user?.userType?.replace('_', ' ') || 'RETAILER'}
                                </div>
                            </div>
                        </div>

                        {/* Profile Info Form */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-950 mb-6">Personal Details</h3>
                            <form onSubmit={handleUpdateProfile} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">First Name</label>
                                        <input
                                            type="text" name="firstName" value={profileData.firstName} onChange={handleProfileChange}
                                            className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-semibold"
                                            disabled={user?.kycStatus?.toLowerCase() === 'verified'}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Last Name</label>
                                        <input
                                            type="text" name="lastName" value={profileData.lastName} onChange={handleProfileChange}
                                            className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-semibold"
                                            disabled={user?.kycStatus?.toLowerCase() === 'verified'}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Email Address</label>
                                        <input
                                            type="email" name="email" value={profileData.email} onChange={handleProfileChange}
                                            className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-semibold"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Mobile Number</label>
                                        <input
                                            type="text" value={profileData.mobile} disabled
                                            className="w-full bg-slate-100 border border-slate-200 text-slate-500 px-4 py-3 rounded-xl outline-none font-semibold cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        disabled={loading || user?.kycStatus?.toLowerCase() === 'verified'}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* KYC Section */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-950 mb-6">KYC Status</h3>
                            {user?.kycStatus?.toLowerCase() === 'verified' || user?.kycStatus?.toLowerCase() === 'approved' ? (
                                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
                                        <CheckCircle size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-emerald-900">Identity Verified</h4>
                                        <p className="text-emerald-700 text-xs mt-0.5">Your KYC verification is complete. You have full access to all services.</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-amber-500 shadow-sm shrink-0">
                                            <AlertTriangle size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-amber-900 font-sans">Pending Verification</h4>
                                            <p className="text-slate-600 text-xs mt-0.5">Please complete document onboarding to unlock all banking transactions.</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => navigate('/kyc')}
                                        className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-amber-500/20"
                                    >
                                        Complete KYC Now
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Subview: Device Management */}
                {activeView === 'DEVICE' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        {/* Security Form */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-950 mb-6">Device Security (Update MPIN)</h3>
                            <form onSubmit={handleMpinUpdate} className="space-y-4 max-w-md">
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Current MPIN</label>
                                    <input
                                        type="password" maxLength={4}
                                        placeholder="Enter current 4-digit MPIN"
                                        value={mpinData.oldMpin} onChange={(e) => setMpinData({ ...mpinData, oldMpin: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-mono text-center tracking-widest text-lg placeholder:font-sans placeholder:tracking-normal placeholder:text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">New MPIN</label>
                                    <input
                                        type="password" maxLength={4}
                                        placeholder="Enter new 4-digit MPIN"
                                        value={mpinData.newMpin} onChange={(e) => setMpinData({ ...mpinData, newMpin: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-mono text-center tracking-widest text-lg placeholder:font-sans placeholder:tracking-normal placeholder:text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Confirm New MPIN</label>
                                    <input
                                        type="password" maxLength={4}
                                        placeholder="Confirm new 4-digit MPIN"
                                        value={mpinData.confirmMpin} onChange={(e) => setMpinData({ ...mpinData, confirmMpin: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-mono text-center tracking-widest text-lg placeholder:font-sans placeholder:tracking-normal placeholder:text-sm"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex justify-center items-center gap-2 mt-4"
                                >
                                    {loading ? <Loader2 className="animate-spin" size={20} /> : "Update MPIN"}
                                </button>
                            </form>
                        </div>

                        {/* Active Sessions */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-950 mb-4">Active Device Access</h3>
                            <div className="divide-y divide-slate-100">
                                <div className="py-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                            <Smartphone size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">Chrome Browser (Current Session)</p>
                                            <p className="text-slate-400 text-xs">Windows 10 • IP: 192.168.1.1</p>
                                        </div>
                                    </div>
                                    <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">Active</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Subview: Downloads */}
                {activeView === 'DOWNLOADS' && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-950 mb-6">Available Certificates & Assets</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-bold text-slate-800">Merchant Authorization Certificate</h4>
                                        <p className="text-slate-400 text-xs mt-1">Official certificate to display at your retail shop.</p>
                                    </div>
                                    <button 
                                        onClick={() => navigate('/merchant-certificate')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm flex items-center justify-center gap-2 mt-6"
                                    >
                                        <Download size={16} /> Open & Download
                                    </button>
                                </div>

                                <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-bold text-slate-800">TDS Certificate</h4>
                                        <p className="text-slate-400 text-xs mt-1">Download your monthly TDS tax deduction certificates.</p>
                                    </div>
                                    <button 
                                        onClick={() => navigate('/merchant/tds')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm flex items-center justify-center gap-2 mt-6"
                                    >
                                        <Download size={16} /> Open & Download
                                    </button>
                                </div>

                                <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-bold text-slate-800">TharBnk QR Poster</h4>
                                        <p className="text-slate-400 text-xs mt-1">Printable high-resolution QR scanner poster.</p>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            const link = document.createElement('a');
                                            link.href = 'https://res.cloudinary.com/dvp9iaq9u/image/upload/v1/tharbnk/qr-code.png';
                                            link.download = 'TharBnk_QR.png';
                                            link.target = '_blank';
                                            link.click();
                                        }}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm flex items-center justify-center gap-2 mt-6"
                                    >
                                        <Download size={16} /> Download Image
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Subview: Training */}
                {activeView === 'TRAINING' && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-950 mb-6">Retailer Guides & Video Lessons</h3>
                            <div className="space-y-4">
                                <div className="flex flex-col md:flex-row gap-4 p-4 border border-slate-100 bg-slate-50/50 rounded-2xl items-center">
                                    <div className="w-24 h-16 bg-blue-900/10 rounded-xl flex items-center justify-center text-blue-600 shrink-0 font-bold font-mono">VIDEO</div>
                                    <div className="flex-grow text-center md:text-left">
                                        <h4 className="font-bold text-slate-800">AEPS & Biometric Device Configuration Guide</h4>
                                        <p className="text-slate-400 text-xs mt-0.5">Learn how to setup Mantra/Morpho scanner device on Windows & Mobile.</p>
                                    </div>
                                    <a 
                                        href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" 
                                        target="_blank" rel="noopener noreferrer"
                                        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all shrink-0"
                                    >
                                        Watch Video
                                    </a>
                                </div>
                                <div className="flex flex-col md:flex-row gap-4 p-4 border border-slate-100 bg-slate-50/50 rounded-2xl items-center">
                                    <div className="w-24 h-16 bg-blue-900/10 rounded-xl flex items-center justify-center text-blue-600 shrink-0 font-bold font-mono">PDF</div>
                                    <div className="flex-grow text-center md:text-left">
                                        <h4 className="font-bold text-slate-800">TharBnk Retailer Terms & BBPS Guide</h4>
                                        <p className="text-slate-400 text-xs mt-0.5">Step by step documentation on collecting electricity, gas, and postpaid bills.</p>
                                    </div>
                                    <button 
                                        onClick={() => toast.success("Download starting...")}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all shrink-0"
                                    >
                                        Download PDF
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Subview: Write to Us */}
                {activeView === 'WRITE_US' && (
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <h3 className="text-lg font-bold text-slate-950 mb-6">Queries & Feedback Ticket</h3>
                        <form onSubmit={handleWriteUsSubmit} className="space-y-4 max-w-lg">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Subject</label>
                                <input
                                    type="text"
                                    placeholder="Enter your topic/subject"
                                    value={writeUsSubject}
                                    onChange={(e) => setWriteUsSubject(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-semibold"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Message Detail</label>
                                <textarea
                                    rows="4"
                                    placeholder="Briefly describe your issue or enquiry..."
                                    value={writeUsMessage}
                                    onChange={(e) => setWriteUsMessage(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all font-semibold resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex justify-center items-center gap-2 mt-4"
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : "Submit Message"}
                            </button>
                        </form>
                    </div>
                )}

                {/* Subview: Rate Our App */}
                {activeView === 'RATE' && (
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300 text-center max-w-md mx-auto">
                        <Star size={48} className="mx-auto text-yellow-500 mb-4 fill-yellow-400" />
                        <h3 className="text-xl font-bold text-slate-950 mb-2">Rate Your Experience</h3>
                        <p className="text-slate-400 text-xs mb-6 px-4">Your rating helps us improve the platform for merchants all over India.</p>
                        
                        <div className="flex justify-center gap-2 mb-6">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                    key={star} 
                                    size={36} 
                                    onClick={() => setRating(star)}
                                    className={`cursor-pointer transition-colors ${
                                        star <= rating ? 'text-yellow-500 fill-yellow-500 scale-110' : 'text-slate-300'
                                    }`}
                                />
                            ))}
                        </div>

                        <form onSubmit={handleRateSubmit} className="space-y-4 text-left">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Write detailed feedback (Optional)</label>
                                <textarea
                                    rows="3"
                                    placeholder="Tell us what you like or how we can improve..."
                                    value={ratingFeedback}
                                    onChange={(e) => setRatingFeedback(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all text-sm font-semibold resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-md mt-2"
                            >
                                Submit Rating
                            </button>
                        </form>
                    </div>
                )}

                {/* Subviews: Hierarchy & Network Management */}
                {activeView === 'NETWORK' && (
                    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/60 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-3 text-slate-400" size={18} />
                                <input
                                    type="text" placeholder="Search downline by name or mobile..."
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all text-sm"
                                />
                            </div>
                            <button onClick={() => setActiveView('ADD_USER')} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-md">
                                <PlusCircle size={18} /> Add New
                            </button>
                        </div>
                        <div className="border border-slate-100 rounded-2xl overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-4">Retailer Info</th>
                                        <th className="px-6 py-4">Total Sale (MTD)</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-slate-400 font-medium">
                                            No downlines found under your account hierarchy.
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeView === 'ADD_USER' && (
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">First Name</label>
                                <input type="text" className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none font-semibold" placeholder="Enter first name" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Last Name</label>
                                <input type="text" className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none font-semibold" placeholder="Enter last name" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Mobile Number</label>
                                <input type="text" className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none font-semibold" placeholder="10-digit mobile" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Email Address</label>
                                <input type="email" className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none font-semibold" placeholder="Email address" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Select Package/Plan</label>
                                <select className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none font-semibold">
                                    <option>Basic Retailer Plan</option>
                                    <option>Premium Retailer Plan</option>
                                </select>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all">
                                Send Registration Link
                            </button>
                        </div>
                    </div>
                )}

                {activeView === 'COMMISSION' && (
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-2xl">
                            <Percent size={40} className="mx-auto text-slate-300 mb-4" />
                            <h4 className="text-base font-bold text-slate-800">Commission Setup Configurations</h4>
                            <p className="text-slate-400 text-xs mt-2 max-w-xs mx-auto">Configure AEPS, Domestic Money Transfer (DMT), and Recharge sharing slabs for your retail network.</p>
                            <button className="mt-4 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-sm transition-colors">Configure Slabs</button>
                        </div>
                    </div>
                )}

                {activeView === 'EARNINGS' && (
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-2xl text-white shadow-md">
                                <p className="text-emerald-100 text-xs font-semibold mb-1">Total Earned (MTD)</p>
                                <h2 className="text-3xl font-black">₹4,250.00</h2>
                            </div>
                            <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                                <p className="text-slate-500 text-xs font-semibold mb-1">Today's Earnings</p>
                                <h2 className="text-2xl font-bold text-slate-800">₹145.50</h2>
                            </div>
                        </div>
                        <div className="border border-slate-100 rounded-xl overflow-hidden">
                            <div className="bg-slate-50 px-4 py-3 border-b border-slate-150 font-bold text-slate-700 text-xs uppercase tracking-wider">Recent Transactions Setup</div>
                            <div className="divide-y divide-slate-100">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="px-4 py-3 flex items-center justify-between hover:bg-slate-50/50">
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">AEPS Commission Credited</p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">Today, 10:45 AM</p>
                                        </div>
                                        <span className="font-bold text-emerald-600 text-sm">+₹5.50</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                    </div>
                </div>
            </div>

            {/* --- PHOTOS MODAL (KYC) --- */}
            {showPhotosModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in zoom-in-95 duration-200 p-6">
                        <button
                            onClick={() => setShowPhotosModal(false)}
                            className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
                        >
                            <X size={18} />
                        </button>

                        <h3 className="text-xl font-bold text-slate-950 mb-6">KYC Verification Photos</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {selfieData && (
                                <div className="flex flex-col">
                                    <h4 className="text-sm font-bold text-slate-800 mb-2 flex items-center justify-between">
                                        Selfie
                                        <span className={`text-[10px] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider ${selfieData?.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                                            selfieData?.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {selfieData?.status || 'pending'}
                                        </span>
                                    </h4>
                                    <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                        <img
                                            src={getImageUrl(selfieData?.imageUrl)}
                                            alt="Selfie"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            )}

                            {shopPhotosData && (
                                <div className="flex flex-col">
                                    <h4 className="text-sm font-bold text-slate-800 mb-2 flex items-center justify-between">
                                        Shop Photo
                                        <span className={`text-[10px] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider ${shopPhotosData?.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                                            shopPhotosData?.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {shopPhotosData?.status || 'pending'}
                                        </span>
                                    </h4>
                                    <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                        <img
                                            src={getImageUrl(
                                                typeof shopPhotosData?.photos?.exterior === 'string'
                                                    ? shopPhotosData.photos.exterior
                                                    : shopPhotosData?.photos?.exterior?.url
                                            )}
                                            alt="Shop Exterior"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={() => setShowPhotosModal(false)}
                                className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl transition-all"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;