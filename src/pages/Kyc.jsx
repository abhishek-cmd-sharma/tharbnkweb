import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle, ArrowRight, UploadCloud, 
  Camera, FileText, ShieldCheck, Loader2 
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../services/apiService';

const Kyc = () => {
  useAuth(); // context required for auth side effects
  const navigate = useNavigate();

  // State Management
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [kycStatus, setKycStatus] = useState(null);

  // Form Data
  const [documents, setDocuments] = useState({ aadhaar: null, pan: null });
  const [selfie, setSelfie] = useState(null);
  const [shopPhoto, setShopPhoto] = useState(null);
  const [otp, setOtp] = useState('');

  // Fetch initial KYC Status
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const data = await apiService.get('/api/kyc/enhanced/status');
        if (data.success) {
          setKycStatus(data.data);
          // Auto-advance step based on status
          if (!data.data.documentVerification) setCurrentStep(1);
          else if (!data.data.selfieUpload) setCurrentStep(2);
          else if (!data.data.shopPhotoUpload) setCurrentStep(3);
          else if (!data.data.esignature) setCurrentStep(4);
          else setCurrentStep(5); // Complete
        }
      } catch (err) {
        console.error("Error fetching KYC status:", err);
      }
    };
    fetchStatus();
  }, []);

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      if (type === 'aadhaar' || type === 'pan') {
        setDocuments(prev => ({ ...prev, [type]: file }));
      } else if (type === 'selfie') {
        setSelfie(file);
      } else if (type === 'shop') {
        setShopPhoto(file);
      }
    }
  };

  // Step 1: Upload Documents
  const submitDocuments = async () => {
    if (!documents.aadhaar || !documents.pan) {
      return toast.error("Please upload both Aadhaar and PAN cards.");
    }
    setLoading(true);
    try {
      // Mocked FormData submission
      const formData = new FormData();
      formData.append('documentType', 'aadhaar');
      formData.append('file', documents.aadhaar);

      // In real scenario, upload both files to /api/kyc/document/upload
      toast.success("Documents uploaded successfully!");
      setCurrentStep(2);
    } catch (err) {
      toast.error("Failed to upload documents.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Selfie
  const submitSelfie = async () => {
    if (!selfie) return toast.error("Please upload a selfie.");
    setLoading(true);
    try {
      // Simulated upload to /api/kyc/selfie/upload
      toast.success("Selfie verified successfully!");
      setCurrentStep(3);
    } catch (err) {
      toast.error("Failed to upload selfie.");
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Shop Photo
  const submitShopPhoto = async () => {
    if (!shopPhoto) return toast.error("Please upload a shop photo.");
    setLoading(true);
    try {
      // Simulated upload to /api/kyc/shop-photos/upload
      toast.success("Shop photo uploaded!");
      setCurrentStep(4);
    } catch (err) {
      toast.error("Failed to upload shop photo.");
    } finally {
      setLoading(false);
    }
  };

  // Step 4: E-Sign
  const requestESignOtp = async () => {
    setLoading(true);
    try {
      // Simulated call to /api/kyc/esign/send-otp
      toast.success("OTP sent to Aadhaar linked mobile.");
    } catch (err) {
      toast.error("Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const verifyESignOtp = async () => {
    if (otp.length < 6) return toast.error("Enter valid OTP");
    setLoading(true);
    try {
      // Simulated call to /api/kyc/esign/verify-otp
      toast.success("E-Sign completed successfully!");
      setCurrentStep(5);
    } catch (err) {
      toast.error("Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
            <div className="max-w-4xl mx-auto px-4 py-8">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Complete Your KYC</h1>
          <p className="text-gray-500 mt-2">Finish these quick steps to unlock all banking services.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-12 relative">
           <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -z-10 -translate-y-1/2 rounded-full"></div>
           <div className="absolute top-1/2 left-0 h-1 bg-blue-600 -z-10 -translate-y-1/2 transition-all duration-500" style={{ width: `${(currentStep - 1) * 25}%` }}></div>
           
           {[1, 2, 3, 4, 5].map((step) => (
             <div key={step} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${currentStep > step ? 'bg-green-500 text-white' : currentStep === step ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-gray-200 text-gray-500'}`}>
               {currentStep > step ? <CheckCircle size={20} /> : step}
             </div>
           ))}
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          
          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="text-blue-600" />
                <h2 className="text-xl font-bold">Document Verification</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-500 transition-colors cursor-pointer relative">
                  <input type="file" onChange={(e) => handleFileChange(e, 'aadhaar')} accept="image/*,.pdf" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <UploadCloud className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="font-bold text-gray-700">Upload Aadhaar Card</p>
                  <p className="text-xs text-gray-500 mt-1">{documents.aadhaar ? documents.aadhaar.name : "JPEG, PNG, or PDF up to 5MB"}</p>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-500 transition-colors cursor-pointer relative">
                  <input type="file" onChange={(e) => handleFileChange(e, 'pan')} accept="image/*,.pdf" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <UploadCloud className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="font-bold text-gray-700">Upload PAN Card</p>
                  <p className="text-xs text-gray-500 mt-1">{documents.pan ? documents.pan.name : "JPEG, PNG, or PDF up to 5MB"}</p>
                </div>
              </div>
              <button onClick={submitDocuments} disabled={loading} className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-lg float-right flex items-center gap-2 hover:bg-blue-700">
                {loading ? <Loader2 className="animate-spin" /> : "Save & Continue"} <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-6">
                <Camera className="text-pink-500" />
                <h2 className="text-xl font-bold">Selfie Verification</h2>
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-pink-500 transition-colors cursor-pointer relative max-w-md mx-auto">
                 <input type="file" onChange={(e) => handleFileChange(e, 'selfie')} accept="image/*" capture="user" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                 <Camera className="mx-auto text-gray-400 mb-4" size={48} />
                 <p className="font-bold text-gray-700 text-lg">Take a clear Selfie</p>
                 <p className="text-sm text-gray-500 mt-2">{selfie ? selfie.name : "Ensure good lighting and no accessories."}</p>
              </div>
              <div className="flex justify-between mt-8">
                <button onClick={() => setCurrentStep(1)} className="text-gray-500 font-bold hover:underline">Back</button>
                <button onClick={submitSelfie} disabled={loading} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                  {loading ? <Loader2 className="animate-spin" /> : "Verify Selfie"} <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-6">
                <Camera className="text-orange-500" />
                <h2 className="text-xl font-bold">Shop Photo</h2>
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-orange-500 transition-colors cursor-pointer relative max-w-md mx-auto">
                 <input type="file" onChange={(e) => handleFileChange(e, 'shop')} accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                 <UploadCloud className="mx-auto text-gray-400 mb-4" size={48} />
                 <p className="font-bold text-gray-700 text-lg">Upload Shop Front Photo</p>
                 <p className="text-sm text-gray-500 mt-2">{shopPhoto ? shopPhoto.name : "Photo must clearly show the shop board."}</p>
              </div>
              <div className="flex justify-between mt-8">
                <button onClick={() => setCurrentStep(2)} className="text-gray-500 font-bold hover:underline">Back</button>
                <button onClick={submitShopPhoto} disabled={loading} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                  {loading ? <Loader2 className="animate-spin" /> : "Save Photo"} <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {currentStep === 4 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="text-green-500" />
                <h2 className="text-xl font-bold">Aadhaar E-Sign</h2>
              </div>
              <div className="max-w-md mx-auto space-y-6">
                 <p className="text-gray-600 text-center">We will send an OTP to the mobile number linked with your Aadhaar Card.</p>
                 <button onClick={requestESignOtp} className="w-full bg-gray-100 text-gray-800 font-bold py-3 rounded-lg border border-gray-300 hover:bg-gray-200 transition">
                   Send OTP to Aadhaar Linked Mobile
                 </button>
                 
                 <div className="pt-6 border-t border-gray-100">
                   <label className="block text-sm font-bold text-gray-700 mb-2">Enter 6-Digit OTP</label>
                   <input 
                     type="text" 
                     maxLength={6}
                     value={otp}
                     onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                     className="w-full border border-gray-300 rounded-lg p-3 text-center text-xl font-bold tracking-widest focus:ring-2 focus:ring-blue-500 outline-none"
                     placeholder="••••••"
                   />
                 </div>
              </div>
              <div className="flex justify-between mt-8">
                <button onClick={() => setCurrentStep(3)} className="text-gray-500 font-bold hover:underline">Back</button>
                <button onClick={verifyESignOtp} disabled={loading || otp.length < 6} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                  {loading ? <Loader2 className="animate-spin" /> : "Complete E-Sign"} <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5 */}
          {currentStep === 5 && (
            <div className="animate-in fade-in zoom-in-95 duration-500 text-center py-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                 <CheckCircle size={48} className="text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">KYC Submitted!</h2>
              <p className="text-gray-600 max-w-md mx-auto mb-8">
                Your documents have been successfully submitted and are under review. Your account will be fully activated shortly.
              </p>
              <button onClick={() => navigate('/dashboard')} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                Go to Dashboard
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Kyc;
