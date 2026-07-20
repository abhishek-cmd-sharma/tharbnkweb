import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, Mail, ChevronDown, ChevronUp, Plus, Loader2, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import config from '../../config';

const HelpDesk = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('tickets'); // 'faq' or 'tickets'
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  // New Ticket State
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const BASE_URL = config.API_URL;

  const faqs = [
    { id: 1, q: "How do I reset my MPIN?", a: "Go to Profile > Change MPIN. You will need to verify via OTP to set a new 4-digit PIN." },
    { id: 2, q: "Money deducted but recharge failed?", a: "This usually reverses automatically within 24-48 hours. If not, please raise a ticket below with the Transaction ID." },
    { id: 3, q: "How to complete KYC?", a: "Navigate to the Profile section, upload your Aadhaar and PAN card images. Verification takes 2-4 business hours." },
  ];

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('TharBnk_token') || localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const [pendingRes, historyRes] = await Promise.all([
        fetch(`${BASE_URL}/api/support/pending`, { headers }),
        fetch(`${BASE_URL}/api/support/history`, { headers })
      ]);

      const pendingData = await pendingRes.json();
      const historyData = await historyRes.json();

      let allTickets = [];
      if (pendingData.success) {
        allTickets = [...allTickets, ...(pendingData.data || [])];
      }
      if (historyData.success) {
        allTickets = [...allTickets, ...(historyData.data || [])];
      }

      // Sort by creation date descending
      allTickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setTickets(allTickets);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch tickets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'tickets') {
      fetchTickets();
    }
  }, [activeTab]);

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!subject || !message) return toast.error("Please fill all fields");
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/support/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('TharBnk_token') || localStorage.getItem('token')}`
        },
        body: JSON.stringify({ 
          subject, 
          category: "General Support", 
          query: message 
        })
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Ticket created successfully");
        setShowCreate(false);
        setSubject('');
        setMessage('');
        fetchTickets();
      } else {
        toast.error(data.message || "Failed to create ticket");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
            <div className="max-w-5xl mx-auto px-4 py-8">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Support Center</h1>
            <p className="text-gray-500 mt-1">We're here to help 24/7</p>
          </div>
        </div>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0"><Phone /></div>
            <div>
              <h3 className="font-bold text-gray-800">Call Us</h3>
              <p className="text-gray-500 text-sm">8440000877</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 shrink-0"><Mail /></div>
            <div>
              <h3 className="font-bold text-gray-800">Email Support</h3>
              <p className="text-gray-500 text-sm">support@TharBnk.com</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-6 py-3 font-bold text-sm ${activeTab === 'tickets' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            My Tickets
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className={`px-6 py-3 font-bold text-sm ${activeTab === 'faq' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            FAQs
          </button>
        </div>

        {/* Tickets Section */}
        {activeTab === 'tickets' && (
          <div className="space-y-6">
            {!showCreate ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <h2 className="text-lg font-bold text-gray-800">Recent Tickets</h2>
                  <div className="flex gap-2">
                    <button onClick={fetchTickets} className="p-2 text-gray-500 hover:bg-gray-200 rounded-lg transition">
                      <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                    </button>
                    <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition">
                      <Plus size={18} /> New Ticket
                    </button>
                  </div>
                </div>
                <div className="divide-y divide-gray-100">
                  {loading && tickets.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                      <Loader2 className="animate-spin mx-auto mb-2 text-blue-600" size={32} />
                      <p>Loading tickets...</p>
                    </div>
                  ) : tickets.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                      <MessageSquare className="mx-auto mb-4 text-gray-300" size={48} />
                      <p className="text-lg font-medium text-gray-600">No tickets found</p>
                      <p className="text-sm">You haven't raised any support tickets yet.</p>
                    </div>
                  ) : (
                    tickets.map(ticket => (
                      <div key={ticket._id} className="p-6 hover:bg-gray-50 transition cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-gray-800">{ticket.subject}</h3>
                          <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${ticket.status === 'Open' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                            {ticket.status || 'Pending'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">{ticket.query || ticket.message}</p>
                        <div className="flex justify-between items-center mt-3 text-xs text-gray-400 font-medium">
                          <span>Ticket ID: {ticket._id.slice(-8).toUpperCase()}</span>
                          <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Create New Ticket</h2>
                <form onSubmit={handleCreateTicket} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Briefly describe your issue"
                      className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Provide details about your transaction or issue..."
                      className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-32 resize-none"
                    />
                  </div>
                  <div className="flex gap-3 justify-end pt-4">
                    <button type="button" onClick={() => setShowCreate(false)} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50">Cancel</button>
                    <button type="submit" disabled={loading} className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 flex items-center gap-2">
                      {loading ? <Loader2 className="animate-spin" size={18} /> : "Submit Ticket"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* FAQs Section */}
        {activeTab === 'faq' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-800">Frequently Asked Questions</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {faqs.map((faq) => (
                <div key={faq.id}>
                  <button
                    onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                    className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition"
                  >
                    <span className="font-bold text-gray-700">{faq.q}</span>
                    {openFaq === faq.id ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                  </button>
                  {openFaq === faq.id && (
                    <div className="px-6 pb-6 text-sm text-gray-600 leading-relaxed bg-gray-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default HelpDesk;