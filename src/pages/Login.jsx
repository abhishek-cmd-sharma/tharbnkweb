import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Smartphone, Lock, ShieldCheck, Loader2, ArrowRight, Edit2, Globe } from 'lucide-react';
// import config from '../config';
import apiService from '../services/apiService';

const Login = () => {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [authMode, setAuthMode] = useState('VERIFY_MPIN'); // Dynamic: 'MPIN' or 'OTP'
  const [secret, setSecret] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // BACKEND URL
  // const BASE_URL = config.API_URL;

  // --- STEP 1: CHECK USER EXISTENCE ---
  const handleMobileSubmit = async (e) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    try {
      // 1. Call API to check if user exists
      const data = await apiService.post('/api/auth/login/mobile/send-otp', { mobile });
      console.log("Check User Response:", data);

      if (data.success) {
        // 2. CATCH RESPONSE & DECIDE FLOW
        // Backend should return { nextStep: 'VERIFY_MPIN' } if user exists
        // Backend should return { nextStep: 'VERIFY_OTP' } if new user or OTP login required
        const mode = data.data.nextStep;

        setAuthMode(mode);
        setStep(2); // Move to next step

        // Optional: Auto-focus or clear previous secret
        setSecret('');
      } else {
        // Fallback for API failure or Blocked user
        alert(data.message || "Unable to proceed. Please try again.");
      }

    } catch (error) {
      console.error("Check User Error:", error);
      alert(error.message || "Login attempt failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // --- STEP 2: VERIFY (MPIN or OTP) ---
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Determine Endpoint based on Auth Mode
      const endpoint = authMode === 'VERIFY_MPIN' ? '/api/auth/mpin-login' : '/api/auth/login/mobile/verify-otp';

      // Prepare Payload
      const payload = { mobile: mobile };
      if (authMode === 'VERIFY_MPIN') {
        payload.mpin = secret;
      } else {
        payload.otp = secret;
      }
      console.log("Login Payload:", payload);

      const data = await apiService.post(endpoint, payload);
      localStorage.setItem('mobile', payload.mobile);

      if (data.success) {
        if (authMode === 'VERIFY_OTP') {
          navigate('/register');
          return;
        }
        // Login Success -> Save User & Token
        localStorage.setItem('token', data.data.tokens.accessToken);
        login(data.data.user, data.data.tokens.accessToken);
        navigate('/dashboard');
      } else {
        alert(data.message || `Invalid ${authMode}. Please try again.`);
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert(error.message || "Login failed. Please try again.");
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
          <h1 className="text-4xl font-bold mb-4">India's No.1 Fintech Portal</h1>
          <p className="text-lg text-blue-100 max-w-md mx-auto leading-relaxed">
            Experience seamless banking, recharges, and bill payments with highest commission rates.
          </p>
        </div>
      </div>

      {/* --- RIGHT SIDE: LOGIN FORM --- */}
      <div className="w-full lg:w-1/2 xl:w-5/12 flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-white">
        <div className="w-full max-w-md space-y-8">

          {/* Header */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <img src="/logo.png" alt="TharBnk" className="h-12 w-auto" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-500 mt-2">Login to your retailer dashboard</p>
          </div>

          {/* --- STEP 1: MOBILE INPUT --- */}
          {step === 1 && (
            <form onSubmit={handleMobileSubmit} className="space-y-6 mt-8 animate-in fade-in slide-in-from-right-8 duration-500">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Mobile Number</label>
                <div className="flex items-center border-2 border-gray-100 rounded-xl p-4 bg-gray-50 focus-within:border-blue-500 focus-within:ring-4 ring-blue-50 transition-all">
                  <Smartphone className="text-gray-400 mr-3" size={22} />
                  <span className="text-gray-500 font-bold mr-2 text-lg">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    required
                    placeholder="Enter mobile number"
                    className="bg-transparent outline-none w-full text-gray-900 font-bold text-lg tracking-wide placeholder:text-gray-400 font-mono"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || mobile.length < 10}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-200 text-lg"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : <>Continue <ArrowRight size={20} /></>}
              </button>
            </form>
          )}

          {/* --- STEP 2: VERIFICATION (Dynamic UI) --- */}
          {step === 2 && (
            <form onSubmit={handleLoginSubmit} className="space-y-6 mt-8 animate-in fade-in slide-in-from-right-8 duration-500">

              {/* User Info Bar */}
              <div className="flex justify-between items-center bg-blue-50 p-4 rounded-xl border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
                    +91
                  </div>
                  <div>
                    <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Logging in as</p>
                    <span className="font-bold text-gray-800 text-lg tracking-wide">{mobile}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => { setStep(1); setSecret(''); }}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-blue-600 hover:bg-blue-100 transition shadow-sm"
                  title="Change Number"
                >
                  <Edit2 size={16} />
                </button>
              </div>

              {/* Input Field (Changes based on MPIN/OTP) */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-bold text-gray-700">
                    {authMode === 'VERIFY_MPIN' ? "Enter 4-Digit MPIN" : "Enter 4-Digit OTP"}
                  </label>
                </div>

                <div className={`flex items-center border-2 rounded-xl p-4 bg-gray-50 focus-within:ring-4 transition-all ${authMode === 'VERIFY_MPIN' ? 'focus-within:border-blue-500 ring-blue-50' : 'focus-within:border-green-500 ring-green-50 border-green-100'}`}>
                  {authMode === 'VERIFY_MPIN' ? (
                    <Lock className="text-purple-500 mr-3" size={22} />
                  ) : (
                    <ShieldCheck className="text-green-500 mr-3" size={22} />
                  )}

                  <input
                    type="password"
                    maxLength={4}
                    required
                    autoFocus
                    placeholder="• • • •"
                    className="bg-transparent outline-none w-full text-gray-900 font-extrabold tracking-[0.5em] text-xl placeholder:tracking-normal placeholder:font-normal"
                    value={secret}
                    onChange={(e) => setSecret(e.target.value.replace(/\D/g, ''))}
                  />
                </div>

                <div className="text-right mt-3">
                  {authMode === 'VERIFY_MPIN' ? (
                    <span className="text-sm text-blue-600 cursor-pointer hover:underline font-semibold">Forgot MPIN?</span>
                  ) : (
                    <span className="text-sm text-gray-500">Didn't receive code? <span className="text-blue-600 font-bold cursor-pointer hover:underline">Resend OTP</span></span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || secret.length < 4}
                className={`w-full text-white py-4 rounded-xl font-bold transition flex justify-center items-center gap-2 disabled:opacity-70 shadow-lg text-lg ${authMode === 'VERIFY_OTP' ? 'bg-green-600 hover:bg-green-700 shadow-green-200' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}`}
              >
                {loading ? (
                  <> <Loader2 className="animate-spin" size={24} /> Verifying... </>
                ) : (
                  <> {authMode === 'VERIFY_MPIN' ? "Login Securely" : "Verify & Login"} <ArrowRight size={20} /> </>
                )}
              </button>
            </form>
          )}

          {/* Footer */}
          <div className="pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-400 text-xs mb-4">
              By continuing, you agree to our <span className="text-gray-600 font-semibold cursor-pointer">Terms of Service</span> & <span className="text-gray-600 font-semibold cursor-pointer">Privacy Policy</span>
            </p>
            {step === 1 && (
              <p className="text-sm text-gray-600">
                Don't have an account? <Link to="/register" className="text-blue-600 font-bold hover:underline">Register Now</Link>
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;