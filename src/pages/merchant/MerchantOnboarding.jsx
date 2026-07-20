/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useKYC } from '../../context/KYCContext';
import { 
  User, CreditCard, Camera, Home, FileText, CheckCircle, AlertCircle, UploadCloud, ChevronRight, Lock, Loader2, Fingerprint, Video, ShieldCheck, Smartphone 
} from 'lucide-react';
import toast from 'react-hot-toast';
import MobileUpdateModal from '../../components/MobileUpdateModal';
import apiService from '../../services/apiService';

const MerchantOnboarding = ({ embedded = false }) => {
  const { user } = useAuth();
  const { 
    kycStatus, 
    loading: kycLoading, 
    sendAadhaarOTP, 
    verifyAadhaarOTP, 
    verifyPAN, 
    uploadKYCDocument, 
    generateAgreement, 
    sendESignOTP, 
    verifyESignOTP, 
    signAgreementWithESign, 
    submitBasicStep,
    submitFinalKYC,
    updateUserProfile,
    verifyBankAccount
  } = useKYC();
  
  const [loading, setLoading] = useState(false);
  const [showMobileUpdateModal, setShowMobileUpdateModal] = useState(false);
  const [existingMobileHint, setExistingMobileHint] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [personalInfo, setPersonalInfo] = useState({ 
     firstName: user?.firstName || '', 
     lastName: user?.lastName || '', 
     dateOfBirth: user?.dateOfBirth || '',
     mobileNumber: user?.mobile || '',
     emailId: user?.email || '',
     address: user?.address?.line1 || '', 
     pincode: user?.address?.pincode || '',
     city: user?.address?.city || '',
     district: user?.address?.district || '',
     state: user?.address?.state || '',
     companyType: user?.companyType || ''
  });
  const [companyTypeList] = useState([
    {"id":1,"mccCode":4215,"mccDescription":"Courier services — air and ground and freight forwarders"},
    {"id":2,"mccCode":4722,"mccDescription":"Travel agencies and tour operators"},
    {"id":3,"mccCode":4789,"mccDescription":"Transportation services "},
    {"id":4,"mccCode":4812,"mccDescription":"Telecommunication equipment and telephone sales"},
    {"id":5,"mccCode":4814,"mccDescription":"Telecommunication services, including local and long distance calls"},
    {"id":6,"mccCode":4816,"mccDescription":"Computer network/information services"},
    {"id":7,"mccCode":4900,"mccDescription":"Utilities — electric, gas, water and sanitary"},
    {"id":8,"mccCode":5099,"mccDescription":"Durable goods"},
    {"id":9,"mccCode":5111,"mccDescription":"Stationery, office supplies and printing and writing paper"},
    {"id":10,"mccCode":5137,"mccDescription":"Men’s, women’s and children’s uniforms and commercial clothing"},
    {"id":11,"mccCode":5192,"mccDescription":"Books, periodicals and newspapers"},
    {"id":12,"mccCode":5193,"mccDescription":"Florists’ supplies, nursery stock and flowers"},
    {"id":13,"mccCode":5199,"mccDescription":"Non-durable goods"},
    {"id":14,"mccCode":5311,"mccDescription":"Department Stores"},
    {"id":15,"mccCode":5331,"mccDescription":"Variety Stores"},
    {"id":16,"mccCode":5411,"mccDescription":"Groceries and supermarkets"},
    {"id":17,"mccCode":5451,"mccDescription":"Dairies"},
    {"id":18,"mccCode":5462,"mccDescription":"Bakeries"},
    {"id":19,"mccCode":5533,"mccDescription":"Automotive parts and accessories outlets"},
    {"id":20,"mccCode":5651,"mccDescription":"Family clothing shops"},
    {"id":21,"mccCode":5655,"mccDescription":"Sports and riding apparels"},
    {"id":22,"mccCode":5661,"mccDescription":"Shoe shops"},
    {"id":23,"mccCode":5722,"mccDescription":"Household appliance shops"},
    {"id":24,"mccCode":5732,"mccDescription":"Electronics Shops"},
    {"id":25,"mccCode":5734,"mccDescription":"Computer software outlets"},
    {"id":26,"mccCode":5814,"mccDescription":"Fast food restaurants"},
    {"id":27,"mccCode":5942,"mccDescription":"Bookshops"},
    {"id":28,"mccCode":5943,"mccDescription":"Stationery, office and school supply shops"},
    {"id":29,"mccCode":5947,"mccDescription":"Gift, card, novelty and souvenir shops"}
  ]);
  const [bankDetails, setBankDetails] = useState({ accountName: '', accountNumber: '', ifscCode: '', bankName: '' });

  // Autofill Pincode
  useEffect(() => {
    if (personalInfo.pincode && personalInfo.pincode.length === 6 && (!personalInfo.city || !personalInfo.state)) {
      fetch(`https://api.postalpincode.in/pincode/${personalInfo.pincode}`)
        .then(res => res.json())
        .then(res => {
          if (res && res[0] && res[0].Status === 'Success') {
            const postOffice = res[0].PostOffice[0];
            setPersonalInfo(prev => ({
              ...prev,
              city: postOffice.District,
              state: postOffice.State,
              district: postOffice.District
            }));
          } else {
            throw new Error('Postal API Invalid response');
          }
        })
        .catch(err => {
          fetch(`https://api.zippopotam.us/in/${personalInfo.pincode}`)
            .then(res => res.json())
            .then(data => {
              if (data && data.places && data.places.length > 0) {
                const place = data.places[0];
                setPersonalInfo(prev => ({
                  ...prev,
                  city: place['place name'],
                  state: place.state,
                  district: place['place name']
                }));
              }
            })
            .catch(e => console.log('Pincode Fallback failed:', e));
        });
    }
  }, [personalInfo.pincode]); // eslint-disable-line react-hooks/exhaustive-deps
  
  // Aadhaar states
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [aadhaarOTP, setAadhaarOTP] = useState('');
  const [aadhaarRefId, setAadhaarRefId] = useState(null);
  
  // PAN states
  const [panData, setPanData] = useState({ panNumber: '', nameAsPerPan: '', dob: '' });
  
  // e-Sign states
  const [eSignAadhaar, setESignAadhaar] = useState('');
  const [eSignOTP, setESignOTP] = useState('');
  const [eSignRefId, setESignRefId] = useState(null);

  const [isAgreementAccepted, setIsAgreementAccepted] = useState(false);
  const [agreementOtpSent, setAgreementOtpSent] = useState(false);
  const [agreementOtp, setAgreementOtp] = useState('');
  const [agreementRefId, setAgreementRefId] = useState('');

  // File states
  const [files, setFiles] = useState({});

  // Camera states for Live Selfie & Video KYC
  const videoRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const [stream, setStream] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  
  // Video Recording States
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = React.useRef(null);
  const recordedChunksRef = React.useRef([]);

  const startCamera = async (facingMode = 'user') => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode } });
      setStream(mediaStream);
      setShowCamera(true);
      setCapturedImage(null);
    } catch (err) {
      toast.error("Camera access denied or no camera found.");
    }
  };

  useEffect(() => {
    if (showCamera && videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [showCamera, stream]);

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (isRecording && mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
    }
    setShowCamera(false);
  };

  const startRecording = () => {
    recordedChunksRef.current = [];
    const streamToRecord = videoRef.current.srcObject;
    try {
        mediaRecorderRef.current = new MediaRecorder(streamToRecord, { mimeType: 'video/webm' });
    } catch (e) {
        mediaRecorderRef.current = new MediaRecorder(streamToRecord);
    }
    
    mediaRecorderRef.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunksRef.current.push(event.data);
      }
    };
    
    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(recordedChunksRef.current, { type: 'video/mp4' });
      const file = new File([blob], `live_video_kyc.mp4`, { type: 'video/mp4' });
      
      setFiles(prev => ({ ...prev, videoKyc: file }));
      stopCamera();
      
      setLoading(true);
      const res = await uploadKYCDocument(file, 'video_kyc');
      setLoading(false);
      
      if (res.success) {
         toast.success(`Video KYC uploaded successfully!`);
         if (activeTab < 8) setActiveTab(activeTab + 1);
      } else {
         toast.error(res.message || `Failed to upload Video KYC`);
      }
    };
    
    mediaRecorderRef.current.start();
    setIsRecording(true);
  };

  const stopRecordingAction = () => {
    if (mediaRecorderRef.current && isRecording) {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
    }
  };

  const capturePhoto = (stepKey) => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      canvas.toBlob(async (blob) => {
        let docType = stepKey;
        if (stepKey === 'shopPhoto') docType = 'shop_exterior';

        const file = new File([blob], `live_${stepKey}.jpg`, { type: 'image/jpeg' });
        setCapturedImage(URL.createObjectURL(blob));
        setFiles(prev => ({ ...prev, [stepKey]: file }));
        stopCamera();
        
        // Upload immediately
        setLoading(true);
        const res = await uploadKYCDocument(file, docType);
        setLoading(false);
        if (res.success) {
           toast.success(`${stepKey === 'selfie' ? 'Selfie' : 'Shop Photo'} uploaded successfully!`);
           if (activeTab < 8) setActiveTab(activeTab + 1);
        } else {
           toast.error(res.message || `Failed to upload ${stepKey}`);
        }
      }, 'image/jpeg', 0.85);
    }
  };

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const steps = [
    { id: 0, title: 'Personal Info', icon: <User size={20}/>, key: 'personalInfo' },
    { id: 1, title: 'Aadhaar Card', icon: <Fingerprint size={20}/>, key: 'aadhaar' },
    { id: 2, title: 'PAN Card', icon: <CreditCard size={20}/>, key: 'pan' },
    { id: 3, title: 'Bank Details', icon: <Home size={20}/>, key: 'bankDetails' },
    { id: 4, title: 'Selfie', icon: <Camera size={20}/>, key: 'selfie' },
    { id: 5, title: 'Shop Photo', icon: <Camera size={20}/>, key: 'shopPhoto' },
    { id: 6, title: 'Shop Proof', icon: <FileText size={20}/>, key: 'shopProof' },
    { id: 7, title: 'Video KYC', icon: <Video size={20}/>, key: 'videoKyc' },
    { id: 8, title: 'e-Sign Agreement', icon: <Lock size={20}/>, key: 'agreement' }
  ];

  const getStatusInfo = (stepKey) => {
     if(!kycStatus) return { status: 'pending', color: 'text-gray-400', bg: 'bg-white/10' };
     
     const globalCompleted = kycStatus.agreement?.isSigned || user?.kycStatus === 'verified';
     if (globalCompleted) return { status: 'verified', color: 'text-green-500', bg: 'bg-green-500/20' };

     const stepData = kycStatus[stepKey];
     if (!stepData) return { status: 'pending', color: 'text-gray-400', bg: 'bg-white/10' };
     
     if (stepData.status === 'rejected') return { status: 'rejected', color: 'text-red-500', bg: 'bg-red-500/20' };
     if (stepData.isVerified || stepData.status === 'verified' || stepData.status === 'SUCCESS' || stepData.isSigned) {
         return { status: 'verified', color: 'text-green-500', bg: 'bg-green-500/20' };
     }
     if (stepData.isCompleted || stepData.isUploaded || stepData.status === 'uploaded' || stepData.status === 'submitted') {
         return { status: 'submitted', color: 'text-yellow-500', bg: 'bg-yellow-500/20' };
     }
     
     return { status: 'pending', color: 'text-gray-400', bg: 'bg-white/10' };
  };

  const getFirstIncompleteStepIdx = () => {
      if (!kycStatus) return 0;
      for (let i = 0; i < steps.length; i++) {
          const key = steps[i].key;
          const status = getStatusInfo(key).status;
          if (key === 'aadhaar' || key === 'pan') {
              if (status !== 'verified') return i;
          } else {
              if (status !== 'verified' && status !== 'submitted') return i;
          }
      }
      return steps.length - 1;
  };

  const isStepLocked = (idx) => {
      return idx !== getFirstIncompleteStepIdx();
  };

  // Auto-align active tab with the furthest step on load
  useEffect(() => {
     if (kycStatus) {
         setActiveTab(getFirstIncompleteStepIdx());
     }
  }, [kycStatus]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFileUpload = async (e, fileKey, documentType) => {
     const file = e.target.files[0];
     if (!file) return;
     setFiles(prev => ({ ...prev, [fileKey]: file }));
     
     if (documentType) {
        setLoading(true);
        const res = await uploadKYCDocument(file, documentType);
        setLoading(false);
        if (res.success) {
           toast.success("Document uploaded successfully!");
           if (documentType !== 'aadhaar_front' && documentType !== 'aadhaar_back' && documentType !== 'pan' && documentType !== 'pan_card') {
               if (activeTab < 8) setActiveTab(activeTab + 1);
           }
        } else {
           toast.error(res.message || "Failed to upload document");
        }
     }
  };

  const handleKycError = (res, e, defaultMsg) => {
     if (res?.requiresMobileUpdate || res?.data?.requiresMobileUpdate || e?.response?.data?.requiresMobileUpdate || e?.requiresMobileUpdate) {
        const hint = res?.existingMobileHint || res?.data?.existingMobileHint || e?.response?.data?.existingMobileHint || e?.existingMobileHint || '';
        setExistingMobileHint(hint);
        setShowMobileUpdateModal(true);
        return true;
     }
     toast.error(res?.message || res?.error || defaultMsg);
     return false;
  };

  const handlePersonalInfoSubmit = async () => {
     try {
        if (!personalInfo.firstName || !personalInfo.lastName || !personalInfo.address || !personalInfo.pincode || !personalInfo.dateOfBirth || !personalInfo.mobileNumber || !personalInfo.emailId || !personalInfo.city || !personalInfo.state || !personalInfo.district || !personalInfo.companyType) {
           return toast.error("Please fill all mandatory personal and company details");
        }
        setLoading(true);

        const profileData = {
          firstName: personalInfo.firstName,
          lastName: personalInfo.lastName,
          email: personalInfo.emailId,
          mobile: personalInfo.mobileNumber,
          dateOfBirth: personalInfo.dateOfBirth,
          companyType: personalInfo.companyType,
          address: {
            line1: personalInfo.address,
            city: personalInfo.city,
            state: personalInfo.state,
            pincode: personalInfo.pincode,
            district: personalInfo.district
          },
          shopAddress: {
            line1: personalInfo.address,
            city: personalInfo.city,
            state: personalInfo.state,
            pincode: personalInfo.pincode,
            district: personalInfo.district
          }
        };

        const res = await updateUserProfile(profileData);
        if (res.success || res.Data?.status === 1) {
           toast.success("Personal Info saved!");
           setActiveTab(1);
        } else {
           handleKycError(res, null, "Failed to save info");
        }
     } catch (e) {
        if (!handleKycError(null, e, "Error saving info")) {
           // handled by handleKycError
        }
     } finally {
        setLoading(false);
     }
  };

  const handleSendAadhaarOTP = async () => {
    if (!aadhaarNumber || aadhaarNumber.length !== 12) return toast.error("Enter valid 12-digit Aadhaar");
    
    const hasFront = kycStatus?.aadhaarFront?.isUploaded || files.aadhaarFront;
    const hasBack = kycStatus?.aadhaarBack?.isUploaded || files.aadhaarBack;
    if (!hasFront || !hasBack) return toast.error("Please upload Aadhaar Front and Back documents first");

    setLoading(true);
    const res = await sendAadhaarOTP(aadhaarNumber);
    setLoading(false);
    if (res.success) {
      toast.success("OTP Sent!");
      setAadhaarRefId(res.referenceId || res.data?.referenceId);
    } else {
      handleKycError(res, null, "Failed to send OTP");
    }
  };

  const handleVerifyAadhaarOTP = async () => {
    if (!aadhaarOTP || aadhaarOTP.length !== 6) return toast.error("Enter valid 6-digit OTP");
    setLoading(true);
    const res = await verifyAadhaarOTP(aadhaarRefId, aadhaarOTP, aadhaarNumber);
    setLoading(false);
    if (res.success) {
        toast.success("Aadhaar Verified!");
        setActiveTab(2);
    } else {
        handleKycError(res, null, "Verification failed");
    }
  };

  const handleVerifyPAN = async () => {
    if (!panData.panNumber || !panData.nameAsPerPan || !panData.dob) return toast.error("Enter all PAN details");
    
    const hasPanDoc = kycStatus?.panCardPhoto?.isUploaded || files.panCard;
    if (!hasPanDoc) return toast.error("Please upload PAN Card document first");

    setLoading(true);
    const res = await verifyPAN(panData.panNumber, panData.nameAsPerPan, panData.dob);
    setLoading(false);
    if (res.success) {
        toast.success("PAN Verified!");
        setActiveTab(3);
    } else {
        handleKycError(res, null, "Verification failed");
    }
  };

  const handleGenerateAgreement = async () => {
    setLoading(true);
    const res = await generateAgreement();
    setLoading(false);
    if (res.success) toast.success("Agreement Generated!");
    else handleKycError(res, null, "Generation failed");
  };

  const handleESignSendOTP = async () => {
    if (!eSignAadhaar || eSignAadhaar.length !== 12) return toast.error("Enter valid 12-digit Aadhaar");
    setLoading(true);
    const res = await sendESignOTP(eSignAadhaar, kycStatus?.agreement?.data?.agreementId);
    setLoading(false);
    if (res.success) {
      toast.success("OTP Sent!");
      setESignRefId(res.referenceId || res.data?.referenceId);
    } else handleKycError(res, null, "Failed to send OTP");
  };

  const handleESignVerifySign = async () => {
    if (!eSignOTP || eSignOTP.length !== 6) return toast.error("Enter valid 6-digit OTP");
    setLoading(true);
    // 1. Verify OTP
    const verifyRes = await verifyESignOTP(eSignRefId, eSignOTP, kycStatus?.agreement?.data?.agreementId, eSignAadhaar.slice(-4));
    if (verifyRes.success) {
        // 2. Sign Action
        const signRes = await signAgreementWithESign({ agreementId: kycStatus?.agreement?.data?.agreementId });
        if (signRes.success) {
            toast.success("Agreement Signed Successfully!");
        } else {
            handleKycError(signRes, null, "Failed to finalize signing");
        }
    } else {
        handleKycError(verifyRes, null, "Invalid OTP");
    }
    setLoading(false);
  };

  const handleAgreementSendOTP = async () => {
    if (!isAgreementAccepted) return toast.error('Please accept the agreement first.');
    setLoading(true);
    try {
      const res = await apiService.post('/api/agreement/send-otp', {
        mobile: user?.mobile,
        agreementNumber: `MSA${Date.now().toString().slice(-8)}`,
      });
      if (res.success || res.referenceId) {
        setAgreementRefId(res.referenceId || `MSA${Date.now().toString().slice(-8)}`);
        setAgreementOtpSent(true);
        toast.success('OTP Sent Successfully!');
      } else {
        toast.error(res.message || 'Failed to send OTP');
      }
    } catch (e) {
      toast.error('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleAgreementVerifyOTP = async () => {
    if (agreementOtp.length !== 4) return toast.error('Enter 4-digit OTP');
    setLoading(true);
    try {
      const res = await apiService.post('/api/agreement/verify-otp', {
        mobile: user?.mobile,
        otp: agreementOtp,
        referenceId: agreementRefId,
        agreementNumber: agreementRefId,
        signedAt: new Date().toISOString(),
        userName: user?.firstName ? `${user.firstName} ${user.lastName}` : user?.mobile,
        email: user?.email,
        address: user?.address?.line1 || 'As per Aadhaar',
        pan: user?.panNumber || 'XXXXXXXXXX',
      });
      if (res.success) {
        toast.success('Agreement Signed Successfully!');
        const submitRes = await submitFinalKYC();
        if (submitRes.success) {
           toast.success('KYC Submitted for Review!');
        }
      } else {
        toast.error(res.message || 'Verification failed');
      }
    } catch (e) {
      toast.error('Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const submitStep = async (stepKey) => {
     setLoading(true);
     try {
       if (stepKey === 'bankDetails') {
          const payload = {
             accountNumber: bankDetails.accountNumber,
             ifsc: bankDetails.ifscCode,
             bankName: bankDetails.bankName,
             mobileNumber: personalInfo.mobileNumber || user?.mobile
          };
          const res = await verifyBankAccount(payload);
          if (res.success || res.status === true) {
              toast.success("Bank account instantly verified & saved!");
              if (activeTab < 8) setActiveTab(activeTab + 1);
          } else {
              handleKycError(res, null, "Failed to verify bank account");
          }
       } else {
           const formData = new FormData();
           const res = await submitBasicStep(stepKey, formData);
           
           if (res.success || res.Data?.status === 1) {
              toast.success("Step submitted successfully");
              if (activeTab < 8) setActiveTab(activeTab + 1);
           } else {
              handleKycError(res, null, "Failed to submit");
           }
       }
     } catch (error) {
       if (!handleKycError(null, error, "Network error")) {
          // handled
       }
     } finally {
       setLoading(false);
     }
  };

  const handleFinalSubmit = async () => {
      setLoading(true);
      const res = await submitFinalKYC();
      setLoading(false);
      if (res.success) {
         toast.success("KYC submitted successfully for admin review!");
         setTimeout(() => window.location.reload(), 1500);
      } else {
         toast.error(res.message || "Failed to submit KYC");
      }
  };

  const renderStepContent = () => {
     const step = steps[activeTab];
     const statusInfo = getStatusInfo(step.key);

     if (statusInfo.status === 'verified') {
        return (
           <div className="flex flex-col items-center justify-center p-12 text-center">
              <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                 <CheckCircle size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title} Completed</h3>
              <p className="text-gray-400 mb-6">This step has been successfully verified.</p>
              
              {step.key === 'agreement' && !isGlobalSubmitted && !isGlobalVerified && (
                  <button onClick={handleFinalSubmit} disabled={loading} className="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transition flex items-center justify-center gap-2">
                      {loading ? <Loader2 className="animate-spin" /> : 'Final Submit for Admin Review'}
                  </button>
              )}
           </div>
        );
     }

     return (
        <div className="space-y-6 animate-fade-in">
           <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4">{step.title}</h3>

           {step.key === 'personalInfo' && (
              <div className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.firstName} onChange={(e) => setPersonalInfo({...personalInfo, firstName: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.lastName} onChange={(e) => setPersonalInfo({...personalInfo, lastName: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="date" placeholder="Date of Birth" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.dateOfBirth} onChange={(e) => setPersonalInfo({...personalInfo, dateOfBirth: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="tel" placeholder="Mobile Number" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.mobileNumber} onChange={(e) => setPersonalInfo({...personalInfo, mobileNumber: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white md:col-span-2" value={personalInfo.emailId} onChange={(e) => setPersonalInfo({...personalInfo, emailId: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    
                    <div className="md:col-span-2 pt-4 border-t border-white/10 mt-2">
                       <h4 className="text-sm text-gray-400 font-semibold mb-4 uppercase tracking-wider">Address Details</h4>
                    </div>
                    <input type="text" placeholder="Full Address" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white md:col-span-2" value={personalInfo.address} onChange={(e) => setPersonalInfo({...personalInfo, address: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="text" placeholder="Pincode" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.pincode} onChange={(e) => setPersonalInfo({...personalInfo, pincode: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="text" placeholder="City" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.city} onChange={(e) => setPersonalInfo({...personalInfo, city: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="text" placeholder="District" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.district} onChange={(e) => setPersonalInfo({...personalInfo, district: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    <input type="text" placeholder="State" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white" value={personalInfo.state} onChange={(e) => setPersonalInfo({...personalInfo, state: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'} />
                    
                    <div className="md:col-span-2 pt-4 border-t border-white/10 mt-2">
                       <h4 className="text-sm text-gray-400 font-semibold mb-4 uppercase tracking-wider">Company Details</h4>
                    </div>
                    <select className="w-full bg-[#1e293b] border border-white/10 rounded-xl p-3 text-white md:col-span-2" value={personalInfo.companyType} onChange={(e) => setPersonalInfo({...personalInfo, companyType: e.target.value})} disabled={kycStatus?.personalInfo?.status === 'verified'}>
                        <option value="" disabled>Select Company Type</option>
                        {companyTypeList.map(c => (
                           <option key={c.id} value={c.id.toString()}>{c.mccDescription} ({c.mccCode})</option>
                        ))}
                    </select>
                 </div>
                 
                 <button onClick={handlePersonalInfoSubmit} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 mt-4">
                    {loading ? <Loader2 className="animate-spin" /> : 'Save & Continue'}
                 </button>
              </div>
           )}

           {step.key === 'aadhaar' && (
              <div className="space-y-6">
                 {!kycStatus?.aadhaar?.isVerified ? (
                    <div className="space-y-4">
                       <input type="text" placeholder="12-Digit Aadhaar Number" maxLength={12} className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium tracking-widest" value={aadhaarNumber} onChange={e => setAadhaarNumber(e.target.value)} />
                       {!aadhaarRefId ? (
                         <button onClick={handleSendAadhaarOTP} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2">
                           {loading ? <Loader2 className="animate-spin" /> : 'Send OTP'}
                         </button>
                       ) : (
                         <>
                           <input type="text" placeholder="Enter 6-Digit OTP" maxLength={6} className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium tracking-widest" value={aadhaarOTP} onChange={e => setAadhaarOTP(e.target.value)} />
                           <button onClick={handleVerifyAadhaarOTP} disabled={loading} className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2">
                             {loading ? <Loader2 className="animate-spin" /> : 'Verify OTP'}
                           </button>
                         </>
                       )}
                    </div>
                 ) : (
                    <div className="p-4 bg-green-500/20 text-green-400 rounded-2xl border border-green-500/30 flex items-center gap-3"><CheckCircle /> Aadhaar Verified Successfully!</div>
                 )}

                 {/* Always show upload option as a fallback or requirement */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="border-2 border-dashed border-white/20 rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition relative cursor-pointer">
                       <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, 'aadhaarFront', 'aadhaar_front')} />
                       <UploadCloud size={32} className="text-blue-500 mb-2" />
                       <h4 className="font-bold text-white mb-1">Aadhaar Front</h4>
                       {kycStatus?.aadhaarFront?.isUploaded || files.aadhaarFront ? <span className="text-green-400 text-xs font-bold">Uploaded</span> : <span className="text-gray-400 text-xs">Tap to upload</span>}
                    </div>
                    <div className="border-2 border-dashed border-white/20 rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition relative cursor-pointer">
                       <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, 'aadhaarBack', 'aadhaar_back')} />
                       <UploadCloud size={32} className="text-blue-500 mb-2" />
                       <h4 className="font-bold text-white mb-1">Aadhaar Back</h4>
                       {kycStatus?.aadhaarBack?.isUploaded || files.aadhaarBack ? <span className="text-green-400 text-xs font-bold">Uploaded</span> : <span className="text-gray-400 text-xs">Tap to upload</span>}
                    </div>
                 </div>
              </div>
           )}

           {step.key === 'pan' && (
              <div className="space-y-6">
                 {!kycStatus?.pan?.isVerified ? (
                    <div className="space-y-4">
                       <input type="text" placeholder="PAN Number (e.g. ABCDE1234F)" maxLength={10} className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium uppercase tracking-widest" value={panData.panNumber} onChange={e => setPanData({...panData, panNumber: e.target.value.toUpperCase()})} />
                       <input type="text" placeholder="Name as per PAN" className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium" value={panData.nameAsPerPan} onChange={e => setPanData({...panData, nameAsPerPan: e.target.value})} />
                       <input type="text" placeholder="Date of Birth (DD/MM/YYYY)" maxLength={10} className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium" value={panData.dob} onChange={e => setPanData({...panData, dob: e.target.value})} />
                       <button onClick={handleVerifyPAN} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2">
                           {loading ? <Loader2 className="animate-spin" /> : 'Verify PAN'}
                       </button>
                    </div>
                 ) : (
                    <div className="p-4 bg-green-500/20 text-green-400 rounded-2xl border border-green-500/30 flex items-center gap-3"><CheckCircle /> PAN Verified Successfully!</div>
                 )}

                 <div className="border-2 border-dashed border-white/20 rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition relative cursor-pointer mt-6">
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, 'panCard', 'pan_card')} />
                    <UploadCloud size={32} className="text-blue-500 mb-2" />
                    <h4 className="font-bold text-white mb-1">Upload PAN Card Image</h4>
                    {kycStatus?.panCardPhoto?.isUploaded || files.panCard ? <span className="text-green-400 text-xs font-bold">Uploaded</span> : <span className="text-gray-400 text-xs">Tap to upload</span>}
                 </div>
              </div>
           )}

           {step.key === 'bankDetails' && (
              <div className="space-y-4">
                 <input type="text" placeholder="Account Holder Name" className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium" onChange={e => setBankDetails({...bankDetails, accountName: e.target.value})} />
                 <input type="text" placeholder="Account Number" className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium" onChange={e => setBankDetails({...bankDetails, accountNumber: e.target.value})} />
                 <input type="text" placeholder="IFSC Code" className="w-full p-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium uppercase" onChange={e => setBankDetails({...bankDetails, ifscCode: e.target.value.toUpperCase()})} />
                 <select className="w-full p-4 bg-[#1e293b] border border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-medium" onChange={e => setBankDetails({...bankDetails, bankName: e.target.value})} value={bankDetails.bankName}>
                    <option value="" disabled>Select Bank Name</option>
                    <option value="State Bank of India">State Bank of India</option>
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="Punjab National Bank">Punjab National Bank</option>
                    <option value="Axis Bank">Axis Bank</option>
                    <option value="Bank of Baroda">Bank of Baroda</option>
                    <option value="Bank of India">Bank of India</option>
                    <option value="Union Bank of India">Union Bank of India</option>
                    <option value="Canara Bank">Canara Bank</option>
                    <option value="Central Bank of India">Central Bank of India</option>
                    <option value="Indian Bank">Indian Bank</option>
                    <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                    <option value="IndusInd Bank">IndusInd Bank</option>
                    <option value="Yes Bank">Yes Bank</option>
                    <option value="IDBI Bank">IDBI Bank</option>
                    <option value="Federal Bank">Federal Bank</option>
                    <option value="IDFC First Bank">IDFC First Bank</option>
                    <option value="South Indian Bank">South Indian Bank</option>
                    <option value="Bandhan Bank">Bandhan Bank</option>
                    <option value="RBL Bank">RBL Bank</option>
                    <option value="Paytm Payments Bank">Paytm Payments Bank</option>
                    <option value="Airtel Payments Bank">Airtel Payments Bank</option>
                    <option value="India Post Payments Bank">India Post Payments Bank</option>
                    <option value="Fino Payments Bank">Fino Payments Bank</option>
                    <option value="Jio Payments Bank">Jio Payments Bank</option>
                    <option value="Other">Other</option>
                 </select>
                 
                 <button onClick={() => submitStep(step.key)} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 mt-4">
                    {loading ? <Loader2 className="animate-spin" /> : 'Save Bank Details'}
                 </button>
              </div>
           )}

           {['selfie', 'shopPhoto', 'shopProof', 'videoKyc'].includes(step.key) && (
              <div className="space-y-6 text-center">
                 {['selfie', 'shopPhoto', 'videoKyc'].includes(step.key) && (
                    <div className="bg-black/20 p-6 rounded-3xl border border-white/10 mb-6">
                       {showCamera ? (
                          <div className="flex flex-col items-center">
                             <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border-2 border-blue-500 mb-4 bg-black">
                                <video ref={videoRef} autoPlay playsInline muted className="w-full h-auto mirror-video" style={step.key === 'selfie' ? { transform: 'scaleX(-1)' } : {}}></video>
                                <canvas ref={canvasRef} className="hidden"></canvas>
                                {isRecording && (
                                   <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 px-3 py-1 rounded-full">
                                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                                      <span className="text-red-500 font-bold text-xs uppercase">Recording</span>
                                   </div>
                                )}
                             </div>
                             <div className="flex gap-4">
                                {step.key === 'videoKyc' ? (
                                   !isRecording ? (
                                       <button onClick={startRecording} className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition flex items-center gap-2">
                                          <Video size={20} /> Start Recording
                                       </button>
                                   ) : (
                                       <button onClick={stopRecordingAction} className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition flex items-center gap-2">
                                          <CheckCircle size={20} /> Stop & Upload
                                       </button>
                                   )
                                ) : (
                                   <button onClick={() => capturePhoto(step.key)} className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition flex items-center gap-2">
                                      <Camera size={20} /> Capture {step.title}
                                   </button>
                                )}
                                <button onClick={stopCamera} disabled={isRecording} className={`bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition ${isRecording ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                   Cancel
                                </button>
                             </div>
                          </div>
                       ) : (
                          <div className="flex flex-col items-center">
                             {capturedImage && step.key !== 'videoKyc' ? (
                                <div className="mb-4">
                                   <img src={capturedImage} alt={`Captured ${step.title}`} className="w-48 h-48 object-cover rounded-2xl border-4 border-green-500 mx-auto" />
                                   <p className="text-green-400 mt-2 font-bold flex items-center justify-center gap-2"><CheckCircle size={16} /> Image Captured</p>
                                </div>
                             ) : (
                                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500 mb-4 mx-auto">
                                   {step.key === 'videoKyc' ? <Video size={40} /> : <Camera size={40} />}
                                </div>
                             )}
                             <p className="text-gray-300 mb-4 text-sm max-w-sm mx-auto">
                                {step.key === 'videoKyc' ? "Record a short 5-10 second video of yourself confirming your name and business." : "For the best results, ensure you are in a well-lit environment."}
                             </p>
                             <button onClick={() => startCamera(step.key === 'selfie' || step.key === 'videoKyc' ? 'user' : 'environment')} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-2xl shadow-lg transition w-full max-w-xs mx-auto">
                                {step.key === 'videoKyc' ? 'Start Live Video' : (capturedImage ? `Retake Live ${step.title}` : `Take Live ${step.title}`)}
                             </button>
                          </div>
                       )}
                    </div>
                 )}

                 {!['selfie', 'shopPhoto', 'videoKyc'].includes(step.key) && (
                   <div className="border-2 border-dashed border-white/20 rounded-3xl p-12 flex flex-col items-center justify-center text-center hover:bg-white/5 transition relative cursor-pointer">
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                         let docType = step.key;
                         if (step.key === 'shopPhoto') docType = 'shop_photo';
                         if (step.key === 'shopProof') docType = 'shop_proof';
                         if (step.key === 'videoKyc') docType = 'video_kyc';
                         handleFileUpload(e, step.key, docType);
                      }} />
                      {loading ? <Loader2 size={48} className="text-blue-500 mb-4 animate-spin" /> : <UploadCloud size={48} className="text-blue-500 mb-4" />}
                      <h4 className="font-bold text-white mb-1">Click to Upload {step.title}</h4>
                      <p className="text-sm text-gray-400">JPG, PNG or MP4 (Max 15MB)</p>
                      {files[step.key] && <p className="mt-4 text-green-400 font-bold text-sm bg-green-500/20 px-3 py-1 rounded-full">{files[step.key].name}</p>}
                   </div>
                 )}
              </div>
           )}

           {step.key === 'agreement' && (
              <div className="space-y-6">
                 {!agreementOtpSent ? (
                   <div className="bg-white text-black p-8 rounded-3xl space-y-6">
                     <div className="text-center mb-6">
                       <div className="bg-[#1427a0] text-white px-4 py-2 rounded-lg inline-block font-black text-xl mb-4 tracking-widest">TharBnk</div>
                       <h3 className="text-[#1427a0] font-black text-xl mb-1">MASTER SERVICE AGREEMENT</h3>
                       <h4 className="text-gray-700 font-bold text-lg">CUM INDEMNITY BOND</h4>
                       <p className="text-gray-500 text-sm mt-3 font-semibold">Date: {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })} | Place: Barmer, Rajasthan</p>
                     </div>
                     
                     <div className="space-y-4 text-sm text-gray-700 leading-relaxed max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                           <h5 className="font-bold text-[#1427a0] border-b pb-2 mb-3 text-[13px]">PARTIES TO THE AGREEMENT</h5>
                           <p className="mb-2"><strong className="text-gray-900 block mb-1">FIRST PARTY (Service Provider):</strong> THARTAX FINTECH PRIVATE LIMITED</p>
                           <p className="mb-2"><strong className="text-gray-900 block mb-1">SECOND PARTY (User/Merchant):</strong> {user?.firstName} {user?.lastName}</p>
                           <p><strong>Mobile:</strong> {user?.mobile}</p>
                        </div>
                        <p className="pl-2"><strong>1. DEFINITIONS:</strong> "Services" includes AEPS, Micro ATM, Aadhaar Pay, UPI ATM, DMT, BBPS, Recharge, CMS, Insurance.</p>
                        <p className="pl-2"><strong>2. COMPLIANCE & SCOPE:</strong> The User shall use the Services strictly in compliance with RBI, NPCI, and UIDAI guidelines.</p>
                        <p className="pl-2"><strong>3. ABSOLUTE LIABILITY & INDEMNITY:</strong> All transactions processed using the User's ID and Password/OTP shall be deemed executed by the User. The User indemnifies the Company against all losses.</p>
                        <p className="pl-2"><strong>4. FRAUD & LEGAL ACTION:</strong> The Company shall freeze the User's wallet in case of suspicious transactions and may share data with Law Enforcement Agencies.</p>
                        <p className="pl-2"><strong>5. DIGITAL EVIDENCE:</strong> The User agrees that System Logs shall be treated as admissible evidence.</p>
                     </div>

                     <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl">
                        <h5 className="font-bold text-[#1427a0] mb-2 text-[13px]">LEGAL VALIDITY & ELECTRONIC SIGNATURE</h5>
                        <p className="text-blue-900 text-[13px]">Verification through OTP on the registered mobile number shall be treated as an Electronic Signature under the IT Act, 2000. This digital record is a legally binding document fully admissible as evidence.</p>
                     </div>

                     <label className="flex items-start gap-4 p-5 bg-[#EFF6FF] rounded-xl cursor-pointer hover:bg-blue-50 transition border border-blue-100">
                        <input type="checkbox" className="w-6 h-6 mt-0.5 rounded text-[#1427a0] border-2 border-gray-300" checked={isAgreementAccepted} onChange={(e) => setIsAgreementAccepted(e.target.checked)} />
                        <span className="text-[13px] font-semibold text-gray-800 flex-1 leading-snug">
                           I have read, understood, and agree to all terms of this Master Service Agreement. I confirm my voluntary consent.
                        </span>
                     </label>

                     <button onClick={handleAgreementSendOTP} disabled={!isAgreementAccepted || loading} className={`w-full text-white font-bold py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 ${isAgreementAccepted ? 'bg-[#1427a0] hover:bg-[#101c7d]' : 'bg-gray-400 cursor-not-allowed'}`}>
                         {loading ? <Loader2 className="animate-spin" /> : <>Sign via OTP <ChevronRight size={18} /></>}
                     </button>
                   </div>
                 ) : (
                    <div className="space-y-4 p-8 border border-white/10 rounded-3xl bg-white/5 max-w-md mx-auto">
                       <div className="flex justify-center mb-6">
                          <Lock size={48} className="text-[#1427a0]" />
                       </div>
                       <div className="text-center mb-6">
                          <h4 className="text-2xl font-bold text-white">Verify & Sign Agreement</h4>
                          <p className="text-gray-400 mt-2 text-sm">Enter the 4-digit OTP sent to your registered mobile number: <span className="text-white font-bold">{user?.mobile?.replace(/(\d{2})\d{6}(\d{2})/, '$1XXXXXX$2')}</span></p>
                       </div>
                       
                       <input type="text" placeholder="XXXX" maxLength={4} className="w-full p-4 bg-black/40 border border-white/10 rounded-2xl outline-none focus:border-[#1427a0] text-white font-bold tracking-[1em] text-center text-3xl" value={agreementOtp} onChange={e => setAgreementOtp(e.target.value)} />
                       
                       <button onClick={handleAgreementVerifyOTP} disabled={loading || agreementOtp.length !== 4} className={`w-full bg-[#1427a0] hover:bg-[#101c7d] text-white font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 mt-4 ${agreementOtp.length !== 4 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                         {loading ? <Loader2 className="animate-spin" /> : <>Verify & Sign Agreement <CheckCircle size={18} /></>}
                       </button>

                       <button onClick={() => setAgreementOtpSent(false)} disabled={loading} className="w-full text-red-400 font-bold py-3 mt-2 hover:text-red-300 transition hover:bg-red-500/10 rounded-xl">
                          Cancel
                       </button>
                    </div>
                 )}
              </div>
           )}
        </div>
     );
  };

  const isGlobalVerified = user?.kycStatus === 'verified' || kycStatus?.overall?.status === 'verified' || kycStatus?.overall?.status === 'completed';
  const isGlobalSubmitted = (kycStatus?.overall?.status === 'submitted' || kycStatus?.overall?.status === 'under_review') && kycStatus?.agreement?.isSigned;

  return (
    <div className={`${embedded ? 'bg-[#0f172a] text-white py-8 px-6 font-sans rounded-3xl shadow-2xl overflow-hidden' : 'min-h-screen bg-[#0f172a] text-white py-12 px-4 font-sans'}`}>
       <div className="max-w-6xl mx-auto">
          
          <div className="mb-10 text-center">
             <h1 className="text-3xl font-bold text-white mb-2">Merchant Onboarding</h1>
             <p className="text-gray-400">Complete your KYC to unlock all banking services</p>
          </div>

          {(isGlobalVerified || isGlobalSubmitted) && (
             <div className={`max-w-3xl mx-auto p-6 rounded-3xl mb-8 flex items-center gap-4 ${isGlobalVerified ? 'bg-green-500/20 border border-green-500/30 text-green-400' : 'bg-yellow-500/20 border border-yellow-500/30 text-yellow-400'}`}>
                <CheckCircle size={32} className="shrink-0" />
                <div>
                   <h3 className="text-lg font-bold">{isGlobalVerified ? 'KYC Verified Successfully' : 'KYC Submitted for Review'}</h3>
                   <p className="text-sm opacity-80">{isGlobalVerified ? 'You now have full access to all services.' : 'Admin is reviewing your documents. Please check back later.'}</p>
                </div>
             </div>
          )}
          
          {(() => {
              const isGlobalRejected = user?.kycStatus === 'rejected' || kycStatus?.overall?.status === 'rejected' || kycStatus?.overall?.status === 'partial';
              if (isGlobalRejected && !isGlobalVerified && !isGlobalSubmitted) {
                 return (
                    <div className="max-w-3xl mx-auto p-6 rounded-3xl mb-8 flex items-center gap-4 bg-red-500/20 border border-red-500/30 text-red-400">
                        <AlertCircle size={32} className="shrink-0" />
                        <div>
                           <h3 className="text-lg font-bold">KYC Rejected / Correction Required</h3>
                           <p className="text-sm opacity-80">Reason: {user?.adminNote || kycStatus?.overall?.adminNote || 'Some documents were rejected. Please check the marked steps below and re-submit.'}</p>
                        </div>
                    </div>
                 );
              }
              return null;
          })()}

          <div className="flex flex-col lg:flex-row gap-8">
             {/* Sidebar Steps */}
             <div className="lg:w-1/3 space-y-2">
                {steps.map((step, idx) => {
                   const { status, color, bg } = getStatusInfo(step.key);
                   const isActive = activeTab === idx;
                   const locked = isStepLocked(idx);
                   return (
                      <button
                         key={step.id}
                         onClick={() => !locked && setActiveTab(idx)}
                         disabled={locked}
                         className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border text-left 
                            ${isActive ? 'bg-white/10 border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.05)]' : 'bg-transparent border-transparent hover:bg-white/5'}
                            ${locked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg} ${color}`}>
                            {locked ? <Lock size={18} /> : status === 'verified' ? <CheckCircle size={18} /> : status === 'rejected' ? <AlertCircle size={18} /> : step.icon}
                         </div>
                         <div className="flex-1">
                            <h4 className={`font-bold ${isActive ? 'text-white' : 'text-gray-300'}`}>{step.title}</h4>
                            <p className="text-xs text-gray-500 capitalize">{status.replace('_', ' ')}</p>
                         </div>
                         <ChevronRight size={18} className={`${isActive ? 'text-white' : 'text-gray-600'}`} />
                      </button>
                   );
                })}
             </div>

             {/* Main Content Area */}
             <div className="lg:w-2/3 bg-white/5 rounded-3xl border border-white/10 p-8 shadow-[0_0_30px_rgba(0,0,0,0.3)] backdrop-blur-xl min-h-[500px]">
                {kycLoading && !kycStatus ? (
                    <div className="flex h-full items-center justify-center">
                       <Loader2 className="animate-spin text-blue-500" size={48} />
                    </div>
                ) : renderStepContent()}
              </div>
           </div>
        </div>

        <MobileUpdateModal 
           isOpen={showMobileUpdateModal} 
           onClose={() => setShowMobileUpdateModal(false)}
           existingMobileHint={existingMobileHint}
           onSuccess={(newMobile) => {
              setShowMobileUpdateModal(false);
              // Retry the personal info submit with the new mobile number
              setPersonalInfo(prev => ({ ...prev, mobileNumber: newMobile }));
              setTimeout(() => handlePersonalInfoSubmit(), 500);
           }}
        />
     </div>
   );
 };

export default MerchantOnboarding;

