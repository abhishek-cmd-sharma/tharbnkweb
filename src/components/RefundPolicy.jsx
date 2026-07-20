import React from 'react';

const RefundPolicy = () => {
  return (
    <div className="w-full bg-[#f8fafc] text-slate-900 font-sans py-24">
      <div className="max-w-4xl mx-auto px-6 bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 tracking-tight">Refund Policy</h1>
        
        <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
          <p>
            At TharBnk, we strive to ensure a smooth and reliable experience for all our users. By using our platform, you agree to the following refund policies.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">1. Digital Services & Transactions</h2>
          <p>
            Due to the nature of digital transactions, mobile recharges, bill payments, and money transfers processed through TharBnk are considered final. Once a transaction is successfully completed and the service is delivered to the recipient, it cannot be reversed.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">2. Failed Transactions</h2>
          <p>
            In the event that your account is debited but the transaction fails (e.g., recharge not successful, bill not paid), the deducted amount will be automatically refunded to your TharBnk wallet or the original payment method within 3 to 7 business days, depending on your bank's processing time.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">3. Incorrect Details</h2>
          <p>
            TharBnk is not responsible for transactions made to incorrect accounts, phone numbers, or customer IDs due to user error. Users are strongly advised to verify all details before confirming any transaction.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">4. Disputed Transactions</h2>
          <p>
            If you suspect an unauthorized transaction or face an issue where funds were deducted but the service was not provided, please contact our support team immediately. We will investigate the issue and coordinate with the respective operator or bank to resolve the dispute as quickly as possible.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">5. Account Termination</h2>
          <p>
            If your TharBnk account is terminated due to a violation of our Terms and Conditions, any remaining wallet balance may be forfeited or withheld pending investigation, subject to applicable laws and our internal policies.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4">6. Contact Us</h2>
          <p>
            If you have any questions or concerns regarding our refund policy, please contact our customer support team at support@tharbnk.com or call us at 8440000877.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
