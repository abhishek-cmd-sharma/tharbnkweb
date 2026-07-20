import React, { useState } from 'react';
import { ChevronLeft, Fingerprint, CheckCircle, ShieldCheck, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import apiService from '../../services/apiService';

const Aeps2fa = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, scanning, success, failed
  
  const [aadhaar, setAadhaar] = useState('');
  const [authType, setAuthType] = useState('fingerprint');
  const [device, setDevice] = useState('Mantra MFS100');

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiService.get('/api/user/profile');
        if (response.success && response.data) {
          const profile = response.data;
          setAadhaar(profile.aadhaarNumber || profile.aadhaar || '');
        } else if (user) {
          setAadhaar(user.aadhaarNumber || user.aadhaar || '');
        }
      } catch (error) {
        if (user) {
          setAadhaar(user.aadhaarNumber || user.aadhaar || '');
        }
      }
    };
    fetchProfile();
  }, [user]);

  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by your browser"));
      } else {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              latitude: position.coords.latitude.toString(),
              longitude: position.coords.longitude.toString()
            });
          },
          (error) => {
            reject(new Error("Please allow location access to proceed with AEPS"));
          }
        );
      }
    });
  };

  const captureRDService = async () => {
    return new Promise(async (resolve, reject) => {
      try {
        const ports = Array.from({length: 21}, (_, i) => 11100 + i);
        let devicePort = null;
        let isReady = false;
        
        for (const port of ports) {
          try {
            const res = await fetch(`http://127.0.0.1:${port}/`, { method: 'RDSERVICE' });
            if (res.ok) {
              const text = await res.text();
              if (text.includes('RDService')) {
                devicePort = port;
                if (text.includes('status="READY"')) {
                    isReady = true;
                }
                break;
              }
            }
          } catch (e) {
            // port not active, continue
          }
        }

        if (!devicePort) {
          return reject(new Error("No Biometric Device found. Please connect your device."));
        }
        
        if (!isReady) {
            return reject(new Error("Biometric Device found but not ready."));
        }

        let pidOptions = '';
        if (authType === 'face') {
            pidOptions = `<PidOptions ver="1.0" env="P"><Opts fCount="0" fType="2" iCount="1" iType="1" nmPoints="0" pCount="1" pType="3" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" /></PidOptions>`;
        } else if (authType === 'iris') {
            pidOptions = `<PidOptions ver="1.0"><Opts fCount="0" fType="0" iCount="1" iType="0" pCount="0" pType="0" format="0" pidVer="2.0" timeout="20000" env="P" /></PidOptions>`;
        } else {
            pidOptions = `<PidOptions ver="1.0"><Opts fCount="1" fType="2" iCount="0" pCount="0" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" env="P" /></PidOptions>`;
        }

        const captureRes = await fetch(`http://127.0.0.1:${devicePort}/rd/capture`, {
          method: 'CAPTURE',
          headers: { 'Content-Type': 'text/xml', 'Accept': 'text/xml' },
          body: pidOptions
        });

        if (!captureRes.ok) throw new Error("Capture failed from device");

        const pidData = await captureRes.text();
        if (pidData.includes('errCode="0"')) {
          resolve(pidData);
        } else {
          // Extract error message
          const errMatch = pidData.match(/errInfo="([^"]+)"/);
          reject(new Error(errMatch ? errMatch[1] : "Fingerprint capture failed"));
        }
      } catch (err) {
        reject(err);
      }
    });
  };

  const handle2FA = async () => {
    setStatus('scanning');
    setLoading(true);

    try {
      let location = null;
      try {
        location = await getLocation();
      } catch (locErr) {
        toast.error(locErr.message);
        setStatus('failed');
        setLoading(false);
        return;
      }

      const pidData = await captureRDService();
      
      const payload = {
        aadhaar,
        mobile: user?.mobile || user?.phone || user?.mobileNumber || '',
        latitude: location.latitude,
        longitude: location.longitude,
        captureType: authType === 'fingerprint' ? 'FINGER' : authType.toUpperCase(),
        pidData
      };

      const data = await apiService.post('/api/aeps1/aeps/outlet-login', payload);
      if (data.success) {
        setStatus('success');
        toast.success(data.message || '2FA Authentication Successful!');
        setTimeout(() => navigate('/dashboard'), 2000);
      } else {
        setStatus('failed');
        toast.error(data.message || 'Authentication Failed');
      }
    } catch (err) {
      console.error(err);
      setStatus('failed');
      toast.error(err.message || 'Failed to authenticate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-6 px-4 sm:px-6 flex items-center justify-center">
      <div className="max-w-md w-full">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AePS 2FA Login</h1>
            <p className="text-gray-500 text-sm mt-1">Daily biometric authentication</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50 text-center relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -z-10" />

          <div className="mb-6 inline-flex p-4 bg-blue-50 rounded-full relative">
            {status === 'scanning' && (
               <div className="absolute inset-0 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
            )}
            {status === 'success' ? (
              <CheckCircle size={48} className="text-green-500" />
            ) : (
              <Fingerprint size={48} className={`text-blue-600 ${status === 'scanning' ? 'animate-pulse' : ''}`} />
            )}
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2">Merchant Authentication</h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            As per NPCI guidelines, merchants are required to perform a daily biometric authentication to access AePS services.
          </p>

          <div className="space-y-4">

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-left">Auth Type</label>
              <select 
                value={authType} 
                onChange={(e) => { 
                  setAuthType(e.target.value); 
                  setDevice(e.target.value === 'fingerprint' ? 'Mantra MFS100' : e.target.value === 'iris' ? 'Mantra MIS100' : 'Face Auth'); 
                }} 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold cursor-pointer appearance-none text-center"
              >
                 <option value="fingerprint">Fingerprint</option>
                 <option value="iris">Iris</option>
                 <option value="face">Face</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-left">Select Device</label>
              <select 
                value={device} 
                onChange={(e) => setDevice(e.target.value)} 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold cursor-pointer appearance-none text-center"
              >
                {authType === 'fingerprint' && (
                  <>
                    <option>Mantra MFS100</option>
                    <option>Mantra MFS110 L1 Device</option>
                    <option>Morpho L1 (Idemia)</option>
                    <option>Morpho Legacy</option>
                    <option>StarTek L1 Device</option>
                    <option>AraTek Device</option>
                    <option>Evolute Device</option>
                    <option>Precision PB510</option>
                    <option>SecuGen Device</option>
                  </>
                )}
                {authType === 'iris' && (
                  <>
                    <option>Mantra MIS100</option>
                    <option>IriShield</option>
                  </>
                )}
                {authType === 'face' && (
                  <option>Face Auth</option>
                )}
              </select>
            </div>

            {status === 'success' ? (
              <div className="p-4 bg-green-50 text-green-700 rounded-xl font-medium flex items-center justify-center gap-2 border border-green-200">
                <ShieldCheck size={20} />
                Successfully Authenticated
              </div>
            ) : (
              <button
                onClick={handle2FA}
                disabled={loading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:active:scale-100"
              >
                {loading ? (
                  <>Scanning Fingerprint...</>
                ) : (
                  <>Capture Fingerprint</>
                )}
              </button>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
            <Zap size={14} className="text-blue-500" />
            Powered by InstantPay
          </div>

        </div>

      </div>
    </div>
  );
};

export default Aeps2fa;
