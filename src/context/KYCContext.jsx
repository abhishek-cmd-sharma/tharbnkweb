import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import apiService from '../services/apiService';

const KYCContext = createContext();

export const KYCProvider = ({ children }) => {
  const { user } = useAuth();
  
  const [kycStatus, setKycStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const getEnhancedKYCStatus = async () => {
    setLoading(true);
    try {
      const [enhancedData, panData, aadhaarData] = await Promise.all([
        apiService.get('/api/kyc/enhanced/status').catch(e => ({ success: false, data: null })),
        apiService.get('/api/pan-kyc/status').catch(e => ({ success: false, data: null })),
        apiService.get('/api/sandbox-kyc/status').catch(e => ({ success: false, data: null }))
      ]);

      if (enhancedData.success) {
        let mergedStatus = { ...enhancedData.data };
        
        // Merge real PAN data
        if (panData.success && panData.message) {
            mergedStatus.pan = {
               isVerified: panData.message.verified || false,
               status: panData.message.status || 'not_started',
               isCompleted: panData.message.verified || false,
            };
        }

        // Merge real Aadhaar data
        if (aadhaarData.success && aadhaarData.data) {
            mergedStatus.aadhaar = {
               isVerified: aadhaarData.data.hasKYC && aadhaarData.data.status === 'verified',
               status: aadhaarData.data.status || 'not_started',
               isCompleted: aadhaarData.data.hasKYC,
            };
        }

        // Map backend 'bankAccount' to frontend 'bankDetails' step key
        if (enhancedData.data?.bankAccount) {
            mergedStatus.bankDetails = enhancedData.data.bankAccount;
        }

        setKycStatus(mergedStatus);
      }
      setLoading(false);
      return enhancedData;
    } catch (e) {
      setLoading(false);
      return { success: false };
    }
  };

  // --- Aadhaar ---
  const sendAadhaarOTP = async (aadhaarNumber) => {
    try {
      return await apiService.post('/api/sandbox-kyc/aadhaar/send-otp', { aadhaarNumber, reason: 'KYC Verification' });
    } catch (err) { return { success: false, message: err.message }; }
  };

  const verifyAadhaarOTP = async (referenceId, otp, aadhaarNumber) => {
    try {
      const res = await apiService.post('/api/sandbox-kyc/aadhaar/verify-otp', { referenceId, otp, aadhaarNumber });
      if (res.success) getEnhancedKYCStatus();
      return res;
    } catch (err) { return { success: false, message: err.message }; }
  };

  // --- PAN ---
  const verifyPAN = async (panNumber, nameAsPerPan, dateOfBirth) => {
    try {
      const res = await apiService.post('/api/pan-kyc/verify', { panNumber: panNumber.toUpperCase(), nameAsPerPan, dateOfBirth, reason: 'KYC Verification' });
      if (res.success) getEnhancedKYCStatus();
      return res;
    } catch (err) { return { success: false, message: err.message }; }
  };

  // --- Documents (Selfie, Shop, General Upload) ---
  const uploadKYCDocument = async (file, documentType) => {
    try {
      const formData = new FormData();
      formData.append('document', file);
      formData.append('documentType', documentType);
      const res = await apiService.post('/api/kyc/document/upload', formData);
      if (res.success) getEnhancedKYCStatus();
      return res;
    } catch (err) { return { success: false, message: err.message }; }
  };
  
  const uploadSelfie = async (file) => {
    return await uploadKYCDocument(file, 'selfie');
  };

  // --- e-Sign Agreement ---
  const generateAgreement = async () => {
    try {
      return await apiService.post('/api/kyc/agreement/generate');
    } catch (err) { return { success: false, message: err.message }; }
  };

  const sendESignOTP = async (aadhaarNumber, agreementId) => {
    try {
      return await apiService.post('/api/kyc/esign/send-otp', { aadhaarNumber, agreementId });
    } catch (err) { return { success: false, message: err.message }; }
  };

  const verifyESignOTP = async (referenceId, otp, agreementId, aadhaarLast4) => {
    try {
      const res = await apiService.post('/api/kyc/esign/verify-otp', { referenceId, otp, agreementId, aadhaarLast4 });
      if (res.success) getEnhancedKYCStatus();
      return res;
    } catch (err) { return { success: false, message: err.message }; }
  };

  const signAgreementWithESign = async (signData) => {
    try {
      const res = await apiService.post('/api/ekyc1', { ...signData, action: 'esign' });
      if (res.success) getEnhancedKYCStatus();
      return res;
    } catch (err) { return { success: false, message: err.message }; }
  };
  
  const submitBasicStep = async (stepKey, formData) => {
      try {
        const res = await apiService.post('/api/kyc/enhanced/submit', formData);
        if (res.success) getEnhancedKYCStatus();
        return res;
      } catch (err) { return { success: false, message: err.message }; }
  };

  const submitFinalKYC = async () => {
      try {
        const res = await apiService.post('/api/kyc/enhanced/submit');
        if (res.success) getEnhancedKYCStatus();
        return res;
      } catch (err) { return { success: false, message: err.message }; }
  };

  const updateUserProfile = async (profileData) => {
      try {
        const res = await apiService.put('/api/user/profile', profileData);
        if (res.success) getEnhancedKYCStatus();
        return res;
      } catch (err) { return { success: false, message: err.message }; }
  };

  const verifyBankAccount = async (bankDetails) => {
      try {
        const res = await apiService.post('/api/banking/validate-account', bankDetails);
        if (res.success || res.status === true) getEnhancedKYCStatus();
        return res;
      } catch (err) { return { success: false, message: err.message }; }
  };

  useEffect(() => {
    if (user && localStorage.getItem('token')) {
      getEnhancedKYCStatus();
    }
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <KYCContext.Provider value={{
      kycStatus,
      loading,
      getEnhancedKYCStatus,
      sendAadhaarOTP,
      verifyAadhaarOTP,
      verifyPAN,
      uploadKYCDocument,
      uploadSelfie,
      generateAgreement,
      sendESignOTP,
      verifyESignOTP,
      signAgreementWithESign,
      submitBasicStep,
      submitFinalKYC,
      updateUserProfile,
      verifyBankAccount
    }}>
      {children}
    </KYCContext.Provider>
  );
};

export const useKYC = () => useContext(KYCContext);
