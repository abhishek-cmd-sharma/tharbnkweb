import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Lock, Smartphone, ShieldCheck, 
  Loader2, ArrowRight, CheckCircle, Globe, AtSign 
} from 'lucide-react';
import apiService from '../services/apiService';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '', // Added Username
    email: '',
    mobile: '', // From LocalStorage
    mpin: '',
    confirmMpin: ''
  });

  // --- POPULATE MOBILE FROM LOCALSTORAGE ---
  useEffect(() => {
    const storedMobile = localStorage.getItem('mobile');
    
    if (storedMobile) {
      setFormData(prev => ({ ...prev, mobile: storedMobile }));
    } else {
      // Safety redirect if accessed directly without OTP
      alert("No mobile number found. Please verify OTP first.");
      navigate('/');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (formData.mpin !== formData.confirmMpin) {
      alert("MPINs do not match");
      return;
    }

    setLoading(true);
    try {
      const data = await apiService.post('/api/auth/register', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.username, // Sending Username to Backend
        email: formData.email,
        mobile: formData.mobile,
        mpin: formData.mpin
      });
      console.log("Register Response:", data);

      if (data.success) {
        localStorage.removeItem('mobile');
        alert("Registration Successful!");
        login(data.data.user, data.data.tokens.accessToken);
        localStorage.setItem('token', data.data.tokens.accessToken);
        navigate('/dashboard');
      } else {
        alert(data.message || "Registration Failed");
      }
    } catch (error) {
      console.error("Register Error:", error);
      alert("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      
      {/* --- LEFT SIDE: PROMOTIONAL BANNER --- */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-7/12 bg-gradient-to-br from-blue-700 to-indigo-900 relative overflow-hidden items-center justify-center p-12 text-white">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-400 blur-3xl"></div>
          </div>
          
          <div className="relative z-10 text-center">
              <div className="mb-8 flex justify-center">
                 <div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                    <Globe size={48} className="text-blue-200" />
                 </div>
              </div>
              <h1 className="text-4xl font-bold mb-4">Start Your Business</h1>
              <p className="text-lg text-blue-100 max-w-md mx-auto leading-relaxed">
                  Join India's fastest growing fintech network. Highest commissions & instant support.
              </p>
          </div>
      </div>

      {/* --- RIGHT SIDE: REGISTRATION FORM --- */}
      <div className="w-full lg:w-1/2 xl:w-5/12 flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-white overflow-y-auto">
        <div className="w-full max-w-md space-y-6">
            
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Final Step</h2>
              <p className="text-gray-500 mt-2">Setup your profile and security PIN</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
                
                {/* Mobile (READ ONLY) */}
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Mobile Number</label>
                    <div className="flex items-center border-2 border-gray-200 bg-gray-100 rounded-xl p-3 cursor-not-allowed">
                        <Smartphone size={18} className="text-gray-400 mr-2"/>
                        <span className="text-gray-500 font-bold mr-1 text-sm">+91</span>
                        <input 
                            type="tel" 
                            name="mobile"
                            readOnly 
                            disabled 
                            className="bg-transparent outline-none w-full text-sm font-bold text-gray-600 font-mono cursor-not-allowed"
                            value={formData.mobile} 
                        />
                        <CheckCircle size={18} className="text-green-500 ml-2" />
                    </div>
                </div>

                {/* Name Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">First Name</label>
                        <div className="flex items-center border-2 border-gray-100 rounded-xl p-3 focus-within:border-blue-500 focus-within:ring-4 ring-blue-50 transition-all">
                            <User size={18} className="text-gray-400 mr-2"/>
                            <input 
                                type="text" 
                                name="firstName"
                                required 
                                placeholder="John"
                                className="bg-transparent outline-none w-full text-sm font-bold text-gray-800"
                                value={formData.firstName} 
                                onChange={handleChange} 
                            />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Last Name</label>
                        <div className="flex items-center border-2 border-gray-100 rounded-xl p-3 focus-within:border-blue-500 focus-within:ring-4 ring-blue-50 transition-all">
                            <input 
                                type="text" 
                                name="lastName"
                                required 
                                placeholder="Doe"
                                className="bg-transparent outline-none w-full text-sm font-bold text-gray-800"
                                value={formData.lastName} 
                                onChange={handleChange} 
                            />
                        </div>
                    </div>
                </div>

                {/* NEW: Username Field */}
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Username</label>
                    <div className="flex items-center border-2 border-gray-100 rounded-xl p-3 focus-within:border-blue-500 focus-within:ring-4 ring-blue-50 transition-all">
                        <AtSign size={18} className="text-gray-400 mr-2"/>
                        <input 
                            type="text" 
                            name="username"
                            required 
                            placeholder="john_doe123"
                            className="bg-transparent outline-none w-full text-sm font-bold text-gray-800"
                            value={formData.username} 
                            onChange={handleChange} 
                        />
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Email Address</label>
                    <div className="flex items-center border-2 border-gray-100 rounded-xl p-3 focus-within:border-blue-500 focus-within:ring-4 ring-blue-50 transition-all">
                        <Mail size={18} className="text-gray-400 mr-2"/>
                        <input 
                            type="email" 
                            name="email"
                            required 
                            placeholder="john@example.com"
                            className="bg-transparent outline-none w-full text-sm font-bold text-gray-800"
                            value={formData.email} 
                            onChange={handleChange} 
                        />
                    </div>
                </div>

                {/* MPIN Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Set MPIN</label>
                        <div className="flex items-center border-2 border-gray-100 rounded-xl p-3 focus-within:border-blue-500 focus-within:ring-4 ring-blue-50 transition-all">
                            <Lock size={18} className="text-purple-500 mr-2"/>
                            <input 
                                type="password" 
                                name="mpin"
                                maxLength={4}
                                required 
                                placeholder="••••"
                                className="bg-transparent outline-none w-full text-sm font-extrabold tracking-widest text-gray-800"
                                value={formData.mpin} 
                                onChange={(e) => setFormData({...formData, mpin: e.target.value.replace(/\D/g, '')})} 
                            />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Confirm MPIN</label>
                        <div className="flex items-center border-2 border-gray-100 rounded-xl p-3 focus-within:border-blue-500 focus-within:ring-4 ring-blue-50 transition-all">
                            <ShieldCheck size={18} className="text-green-500 mr-2"/>
                            <input 
                                type="password" 
                                name="confirmMpin"
                                maxLength={4}
                                required 
                                placeholder="••••"
                                className="bg-transparent outline-none w-full text-sm font-extrabold tracking-widest text-gray-800"
                                value={formData.confirmMpin} 
                                onChange={(e) => setFormData({...formData, confirmMpin: e.target.value.replace(/\D/g, '')})} 
                            />
                        </div>
                    </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition flex justify-center items-center gap-2 shadow-lg shadow-blue-200 mt-6 text-lg"
                >
                  {loading ? <Loader2 className="animate-spin" size={24} /> : <>Complete Registration <ArrowRight size={20} /></>}
                </button>
            </form>

            <div className="pt-4 text-center border-t border-gray-100 mt-6">
               <p className="text-sm text-gray-600">
                  Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline">Login Here</Link>
               </p>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Register;