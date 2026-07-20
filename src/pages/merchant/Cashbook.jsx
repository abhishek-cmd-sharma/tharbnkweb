import React, { useState, useRef } from 'react';
import { ChevronLeft, Upload, FileText, CheckCircle, X, Download } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';

const Cashbook = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);
  
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [remarks, setRemarks] = useState('');

  const searchParams = new URLSearchParams(location.search);
  const passedDate = searchParams.get('date');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImage(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      toast.error('Please upload an image of your cashbook register');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('registerImage', image);
      if (remarks) formData.append('remarks', remarks);
      if (passedDate) formData.append('date', passedDate);

      const data = await apiService.post('/api/cashbook/submit', formData);
      
      if (data.success || data.message) {
        toast.success(data.message || 'Cashbook submitted successfully');
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        toast.error(data.message || 'Failed to submit cashbook');
      }
    } catch (err) {
      console.error(err);
      toast.error('An error occurred while submitting.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-6 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Cashbook Register</h1>
            <p className="text-gray-500 text-sm mt-1">Upload your daily transaction records</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 p-4 bg-blue-50 rounded-xl gap-4">
            <div className="flex items-center gap-3">
              <FileText className="text-blue-600" size={24} />
              <p className="text-sm text-blue-900 font-medium">
                As per RBI guidelines, retailers must maintain a physical register of all cash transactions and upload a photo daily.
              </p>
            </div>
            <a
              href="/assets/aeps-register-format.pdf"
              download="AePS_Register_Format.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-100 text-sm font-bold transition-colors whitespace-nowrap shadow-sm"
            >
              <Download size={16} />
              Download Format
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Upload Area */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Register Photo <span className="text-red-500">*</span></label>
              
              {!previewUrl ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50 hover:border-blue-400 transition-colors group"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="text-blue-500" size={28} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">Click to upload</h3>
                  <p className="text-sm text-gray-500">SVG, PNG, JPG or GIF (max. 5MB)</p>
                </div>
              ) : (
                <div className="relative rounded-2xl overflow-hidden border border-gray-200 aspect-[4/3] bg-gray-100 flex items-center justify-center">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-colors shadow-lg"
                  >
                    <X size={20} />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 px-4 py-2 bg-gray-900/70 backdrop-blur rounded-lg text-white text-sm flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-400" />
                    <span className="truncate">{image?.name}</span>
                  </div>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/jpeg, image/png, image/jpg"
              />
            </div>

            {/* Remarks */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Remarks (Optional)</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Any notes about today's transactions..."
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 ring-blue-500/20 focus:border-blue-500 transition-all resize-none h-24"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:active:scale-100"
            >
              {loading ? (
                <>Submitting <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
              ) : (
                <>Submit Cashbook <CheckCircle size={20} /></>
              )}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default Cashbook;
