import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="w-full bg-[#f8fafc] text-slate-900 font-sans py-24">
      <div className="max-w-4xl mx-auto px-6 bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 tracking-tight">Terms and Conditions</h1>
        
        <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
          <p>
            Welcome to TharBnk. By accessing our platform and using our services, you agree to comply with and be bound by the following terms and conditions of use.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">1. Acceptance of Terms</h2>
          <p>
            The use of TharBnk services, including our web portal, mobile app, and APIs, constitutes agreement to these Terms. If you do not agree, please do not use our services.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">2. Service Usage</h2>
          <p>
            You agree to use our services strictly for lawful purposes. You must not:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Engage in fraudulent transactions or activities.</li>
            <li>Misrepresent your identity or affiliation with any entity.</li>
            <li>Incite harm to minors in any way or violate privacy laws.</li>
            <li>Upload maliciously or distribute viruses or harmful code through our APIs.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">3. Account Responsibilities</h2>
          <p>
            You must maintain the confidentiality of any passwords or auth tokens linked to your account. You are fully responsible for all activities that occur under your account. 
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">4. Fees, Payments, and Commissions</h2>
          <p>
            TharBnk reserves the right to modify its pricing, transaction fees, and commission structures over time based on business operations. All payments completed successfully via the portal are final and non-refundable unless verified as unauthorized by bank compliance.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">5. Limitation of Liability</h2>
          <p>
            In no event shall TharBnk be liable for indirect, incidental, or consequential damages arising from the use or inability to use the services provided on the platform.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">6. Refund Policy and Process</h2>
          <p>
            Any requests for refunds must be raised in accordance with our refund policy. Refunds for failed transactions will be processed automatically within 5-7 business days. For any manual refund requests, users must submit their claim with valid transaction details. Approved refunds will be credited back to the original payment method.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">7. Fraud Reporting and Time Limits</h2>
          <p>
            Users are required to report any fraudulent, unauthorized, or suspicious transactions to TharBnk immediately. Any claims regarding fraudulent transactions must be reported within 3 days of the transaction date. TharBnk will not be liable for claims made beyond this time limit.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">8. Grievance Redressal and Escalation</h2>
          <p>
            We are committed to resolving your concerns promptly. If you have any complaints or grievances, please refer to our escalation matrix:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2 mb-4">
            <li><strong>Level 1 (Support):</strong> Contact our customer support. We aim to acknowledge your complaint within 24 hours.</li>
            <li><strong>Level 2 (Escalation):</strong> If unresolved within 3 business days, you may escalate to our Grievance Officer.</li>
          </ul>
          <p>
            <strong>Grievance Officer Details:</strong><br />
            Name: GOVIND RAM<br />
            Email: Info@tharbnk.com
          </p>
          <p className="mt-4">
            <strong>Complaint Timelines & Issue Resolution TAT:</strong> General queries and complaints will be resolved within 7 business days. Complex issues requiring deeper investigation may take up to 15 business days.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">9. Governing Law and Jurisdiction</h2>
          <p>
            These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts located in India.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
