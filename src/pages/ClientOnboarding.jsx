import React from 'react';
import { 
  Smartphone, Briefcase, Camera, FileEdit, ShieldCheck, Landmark, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ClientOnboarding = () => {
    const steps = [
        {
            id: 1,
            title: "Registration Mobile & Mail ID",
            icon: <Smartphone className="text-blue-500" />,
            color: "from-blue-400 to-blue-600",
            shadow: "shadow-blue-200",
            position: "left-center",
            description: "Verify your identity with mobile OTP and email confirmation."
        },
        {
            id: 2,
            title: "Business Details",
            icon: <Briefcase className="text-purple-500" />,
            color: "from-purple-400 to-purple-600",
            shadow: "shadow-purple-200",
            position: "top-left",
            description: "Provide shop name, address, and nature of business."
        },
        {
            id: 3,
            title: "Selfie & Shop Photo",
            icon: <Camera className="text-pink-500" />,
            color: "from-pink-400 to-pink-600",
            shadow: "shadow-pink-200",
            position: "top-right",
            description: "Upload a clear selfie and geo-tagged shop front photo."
        },
        {
            id: 4,
            title: "Agreement E-Sign",
            icon: <FileEdit className="text-orange-500" />,
            color: "from-orange-400 to-orange-600",
            shadow: "shadow-orange-200",
            position: "right-center",
            description: "Review and sign the digital service agreement instantly."
        },
        {
            id: 5,
            title: "Document Verification",
            subtitle: "Aadhar, Pan Card",
            icon: <ShieldCheck className="text-cyan-500" />,
            color: "from-cyan-400 to-cyan-600",
            shadow: "shadow-cyan-200",
            position: "bottom-right",
            description: "Secure upload of Aadhaar and PAN for KYC compliance."
        },
        {
            id: 6,
            title: "Bank Details For Settlements",
            icon: <Landmark className="text-green-500" />,
            color: "from-green-400 to-green-600",
            shadow: "shadow-green-200",
            position: "bottom-left",
            description: "Connect your bank account for real-time settlements."
        }
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                        Client Onboarding <span className="text-blue-600">Journey</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Follow our streamlined 6-step process to get your business live and start earning commissions immediately.
                    </p>
                </div>

                {/* Main Onboarding Visualizer */}
                <div className="relative flex justify-center items-center py-20 min-h-[700px]">
                    
                    {/* Central Hub */}
                    <div className="z-10 bg-[#0f172a] w-48 h-48 md:w-56 md:h-56 rounded-full flex items-center justify-center shadow-2xl border-4 border-dashed border-gray-300 group transition-transform duration-500 hover:scale-105">
                        <div className="text-center px-4">
                            <h3 className="text-white font-bold text-xl md:text-2xl leading-tight">Onboarding Process</h3>
                        </div>
                    </div>

                    {/* Connection Lines (Desktop Only) */}
                    <svg className="absolute w-full h-full pointer-events-none hidden lg:block" viewBox="0 0 1000 700">
                        <defs>
                            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#e2e8f0" />
                                <stop offset="50%" stopColor="#94a3b8" />
                                <stop offset="100%" stopColor="#e2e8f0" />
                            </linearGradient>
                        </defs>
                        {/* Lines from center (500, 350) to steps */}
                        <line x1="500" y1="350" x2="150" y2="350" stroke="url(#lineGrad)" strokeWidth="3" strokeDasharray="10 5" />
                        <line x1="500" y1="350" x2="250" y2="100" stroke="url(#lineGrad)" strokeWidth="3" strokeDasharray="10 5" />
                        <line x1="500" y1="350" x2="750" y2="100" stroke="url(#lineGrad)" strokeWidth="3" strokeDasharray="10 5" />
                        <line x1="500" y1="350" x2="850" y2="350" stroke="url(#lineGrad)" strokeWidth="3" strokeDasharray="10 5" />
                        <line x1="500" y1="350" x2="750" y2="600" stroke="url(#lineGrad)" strokeWidth="3" strokeDasharray="10 5" />
                        <line x1="500" y1="350" x2="250" y2="600" stroke="url(#lineGrad)" strokeWidth="3" strokeDasharray="10 5" />
                        
                        {/* Little indicator dots at the ends of lines */}
                        <circle cx="150" cy="350" r="4" fill="#3b82f6" />
                        <circle cx="250" cy="100" r="4" fill="#a855f7" />
                        <circle cx="750" cy="100" r="4" fill="#ec4899" />
                        <circle cx="850" cy="350" r="4" fill="#f97316" />
                        <circle cx="750" cy="600" r="4" fill="#06b6d4" />
                        <circle cx="250" cy="600" r="4" fill="#22c55e" />
                    </svg>

                    {/* Step Circles */}
                    <div className="flex flex-col lg:block gap-8 w-full max-w-5xl">
                        {steps.map((step, index) => {
                            let positionStyles = "";
                            // eslint-disable-next-line no-unused-vars
                            let lineX1 = "50%", lineY1 = "50%", lineX2 = "50%", lineY2 = "50%";

                            if (window.innerWidth >= 1024) {
                                switch(step.position) {
                                    case "left-center": positionStyles = "absolute top-1/2 left-0 -translate-y-1/2"; break;
                                    case "top-left": positionStyles = "absolute top-0 left-1/4 -translate-x-1/2"; break;
                                    case "top-right": positionStyles = "absolute top-0 left-3/4 -translate-x-1/2"; break;
                                    case "right-center": positionStyles = "absolute top-1/2 right-0 -translate-y-1/2"; break;
                                    case "bottom-right": positionStyles = "absolute bottom-0 left-3/4 -translate-x-1/2"; break;
                                    case "bottom-left": positionStyles = "absolute bottom-0 left-1/4 -translate-x-1/2"; break;
                                    default: break;
                                }
                            }

                            return (
                                <div 
                                    key={step.id} 
                                    className={`${positionStyles} lg:w-64 z-20 group cursor-default`}
                                >
                                    <div className="bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center relative">
                                        <div className={`w-16 h-16 rounded-full bg-white p-1 border-2 border-dashed border-gray-200 mb-4 flex items-center justify-center transform group-hover:rotate-12 transition-transform`}>
                                            <div className={`w-full h-full rounded-full bg-gradient-to-br ${step.color} p-3 flex items-center justify-center`}>
                                                <div className="bg-white p-2 rounded-full">
                                                    {step.icon}
                                                </div>
                                            </div>
                                        </div>
                                        <h4 className="text-gray-900 font-bold text-lg mb-2">
                                            {step.title}
                                            {step.subtitle && <><br /><span className="text-sm font-medium text-gray-500">{step.subtitle}</span></>}
                                        </h4>
                                        <p className="text-gray-500 text-sm hidden lg:block h-0 overflow-hidden group-hover:h-auto transition-all">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-20 text-center">
                    <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-gray-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -m-8 w-64 h-64 bg-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to get started?</h2>
                            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
                                The onboarding process typically takes less than 15 minutes. High speed approval guaranteed.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link 
                                    to="/register" 
                                    className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
                                >
                                    Start Registration <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link 
                                    to="/contact" 
                                    className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-100 rounded-2xl font-bold hover:bg-gray-50 transition flex items-center justify-center gap-2"
                                >
                                    Talk to Support
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Styles for SVG Lines and Positioning */}
            <style dangerouslySetInnerHTML={{ __html: `
                @media (min-width: 1024px) {
                    .onboarding-container { height: 700px; }
                    /* Correct radial positioning */
                    .step-1 { top: 10%; left: 0%; }
                    .step-2 { top: -5%; left: 50%; transform: translateX(-50%); }
                    .step-3 { top: 10%; right: 0%; }
                    .step-4 { bottom: 10%; right: 0%; }
                    .step-5 { bottom: -5%; left: 50%; transform: translateX(-50%); }
                    .step-6 { bottom: 10%; left: 0%; }
                }
            `}} />
        </div>
    );
};

export default ClientOnboarding;
