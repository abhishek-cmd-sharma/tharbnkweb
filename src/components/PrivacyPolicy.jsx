import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="w-full bg-[#f8fafc] text-slate-900 font-sans py-24">
      <div className="max-w-4xl mx-auto px-6 bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 tracking-tight">Privacy Policy</h1>

        <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
          <p>
            At TharBnk, we take your privacy seriously. This privacy policy describes how we collect, use, and handle your personal information when you use our services.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">1. Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email address, phone number, and financial details required to process transactions and provide our fintech services effectively. We also collect usage data to improve our platform's functionality.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">2. How We Use Your Information</h2>
          <p>
            The information we collect is used to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Provide, operate, and maintain our services.</li>
            <li>Process transactions and send related information, including confirmations and receipts.</li>
            <li>Verify identity and prevent fraud or unauthorized activity.</li>
            <li>Provide customer support and respond to inquiries.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">3. Data Security</h2>
          <p>
            We implement advanced encryption and security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. We regularly review our security systems to ensure your data remains safe.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">4. Sharing of Information</h2>
          <p>
            We do not sell, trade, or rent user personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners and trusted affiliates.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">5. User Rights</h2>
          <p>
            You have the right to access the personal data we hold about you. You may also have the right to withdraw your consent to our processing of your personal data at any time, subject to legal or contractual restrictions and reasonable notice. To exercise these rights, please contact our support team.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">6. Data Retention Policy</h2>
          <p>
            We retain your personal information only for as long as is necessary to fulfill the purposes for which it was collected, comply with our legal and regulatory obligations, resolve disputes, and enforce our agreements. Once the data is no longer necessary, it will be securely deleted or anonymized.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">7. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at Info@tharbnk.com.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
