import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { KYCProvider } from './context/KYCContext';

import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

// Pages
import NavbarHome from "./components/NavbarHome";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import Home from "./components/Home";
import WhyTharBnk from "./components/WhyTharBnk";
import TharBnkOpportunities from "./components/TharBnkOpportunities";
import PartnersSlider from "./components/PartnersSlider";
import Footer from "./components/Footer";
import EnquireButton from "./components/EnquireButton";

// Direct import (NOT lazy - used outside Suspense boundary)
import ScrollToTop from './components/ScrollToTop';

// Lazy Loaded Pages
const About = React.lazy(() => import('./components/About'));
const TharBnkRetailer = React.lazy(() => import('./components/TharBnkRetailer'));
const Contact = React.lazy(() => import('./components/Contact'));
const BlogPage = React.lazy(() => import('./components/BlogPage'));
const Products = React.lazy(() => import('./components/Products'));
const AepsPage = React.lazy(() => import('./components/AepsPage'));
const TharBnkPage = React.lazy(() => import('./components/TharBnkPage'));
const IRCTCAgentPage = React.lazy(() => import('./components/IRCTCAgentPage'));
const MicroAtmPage = React.lazy(() => import('./components/MicroAtmPage'));
const UtilityBillPage = React.lazy(() => import('./components/UtilityBillPage'));
const BusTicketAgentPage = React.lazy(() => import('./components/BusTicketAgentPage'));
const MoneyTransfer = React.lazy(() => import('./components/MoneyTransfer'));
const TharBnkDistributor = React.lazy(() => import('./components/TharBnkDistributor'));
const WhiteLabel = React.lazy(() => import('./components/WhiteLabel'));
const ApiPage = React.lazy(() => import('./components/ApiPage'));
const DthRecharge = React.lazy(() => import('./components/DthRecharge'));
const BankingServices = React.lazy(() => import('./components/BankingServices'));
const PaymentSolutions = React.lazy(() => import('./components/PaymentSolutions'));
const CashEmiPage = React.lazy(() => import('./components/CashEmiPage'));
const CourierServicePage = React.lazy(() => import('./components/CourierServicePage'));
const GiftCardPage = React.lazy(() => import('./components/GiftCardPage'));
const SolarPage = React.lazy(() => import('./components/SolarPage'));
const BikeInsurancePage = React.lazy(() => import('./components/BikeInsurancePage'));
const CarInsurancePage = React.lazy(() => import('./components/CarInsurancePage'));
const HealthInsurancePage = React.lazy(() => import('./components/HealthInsurancePage'));
const HospicashPage = React.lazy(() => import('./components/HospicashPage'));
const PanCardPage = React.lazy(() => import('./components/PanCardPage'));
const Login = React.lazy(() => import('./pages/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const ClientOnboarding = React.lazy(() => import('./pages/ClientOnboarding'));
const MerchantOnboarding = React.lazy(() => import('./pages/merchant/MerchantOnboarding'));
const PrivacyPolicy = React.lazy(() => import('./components/PrivacyPolicy'));
const TermsAndConditions = React.lazy(() => import('./components/TermsAndConditions'));
const RefundPolicy = React.lazy(() => import('./components/RefundPolicy'));
const DeleteAccount = React.lazy(() => import('./components/DeleteAccount'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Wallet = React.lazy(() => import('./pages/Wallet'));
const Profile = React.lazy(() => import('./pages/Profile'));
const TransferToBank = React.lazy(() => import('./pages/TransferToBank'));
const Kyc = React.lazy(() => import('./pages/Kyc'));
const Reports = React.lazy(() => import('./pages/Reports'));
const Recharge = React.lazy(() => import('./pages/services/Recharge'));
const BillPay = React.lazy(() => import('./pages/services/BillPay'));
const Store = React.lazy(() => import('./pages/mall/Store'));
const Address = React.lazy(() => import('./pages/mall/Address'));
const PaymentMethod = React.lazy(() => import('./pages/mall/PaymentMethod'));
const OrderSuccess = React.lazy(() => import('./pages/mall/OrderSuccess'));
const HelpDesk = React.lazy(() => import('./pages/support/HelpDesk'));
const AepsPageService = React.lazy(() => import('./pages/services/AepsPage'));
const MobileRechargePage = React.lazy(() => import('./pages/services/MobileRecharge'));
const DthConnectionPage = React.lazy(() => import('./pages/services/DthConnection'));
const DomesticMoneyTransferPage = React.lazy(() => import('./pages/services/DomesticMoneyTransfer'));
const BillPaymentPage = React.lazy(() => import('./pages/services/BillPayment'));
const AadhaarPayPage = React.lazy(() => import('./pages/services/AadharPay'));
const MicroAtmPageService = React.lazy(() => import('./pages/services/MicroATM'));
const UpiCashWithdrawal = React.lazy(() => import('./pages/services/UpiCashWithdrawal'));
const ComplaintTracking = React.lazy(() => import('./pages/services/ComplaintDashboard'));

// Merchant Services
const Aeps2fa = React.lazy(() => import('./pages/merchant/Aeps2fa'));
const Commission = React.lazy(() => import('./pages/merchant/Commission'));
const UpgradeMerchant = React.lazy(() => import('./pages/merchant/UpgradeMerchant'));
const Cashbook = React.lazy(() => import('./pages/merchant/Cashbook'));
const TdsCertificate = React.lazy(() => import('./pages/merchant/TdsCertificate'));
const MerchantCertificate = React.lazy(() => import('./pages/merchant/MerchantCertificate'));
const RewardLeague = React.lazy(() => import('./pages/merchant/RewardLeague'));






























 // Import the new page























const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
};

const ConditionalRoute = ({ guest: GuestComponent, authenticated: AuthComponent }) => {
  const { user } = useAuth();
  return user ? <AuthComponent /> : <GuestComponent />;
};

const ConditionalNavbar = () => {
  const { user } = useAuth();
  return user ? <Navbar /> : <NavbarHome />;
};

const HomePage = () => (
  <PageTransition>
    <HeroSlider />
    <Home />
    <WhyTharBnk />
    <TharBnkOpportunities />
    <PartnersSlider />
  </PageTransition>
);

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div className="flex h-screen w-full items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div></div>}>
      <Routes location={location} key={location.pathname}>
        {/* HOME */}
        <Route path="/" element={<HomePage />} />

        {/* ABOUT */}
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />

        {/* TharBnk RETAILER */}
        <Route path="/TharBnkRetailer" element={<PageTransition><TharBnkRetailer/></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact/></PageTransition>}/>
        <Route path="blog" element={<PageTransition><BlogPage/></PageTransition>}/>
        <Route path="/product" element={<PageTransition><Products/></PageTransition>}/>
        
        {/* Services with Info vs Functional Views */}
        <Route path="/aeps" element={<PageTransition><ConditionalRoute guest={AepsPage} authenticated={AepsPageService} /></PageTransition>} />
        <Route path="/mobile-recharge" element={<PageTransition><ConditionalRoute guest={TharBnkPage} authenticated={MobileRechargePage} /></PageTransition>} />
        <Route path="/dth" element={<PageTransition><ConditionalRoute guest={DthRecharge} authenticated={DthConnectionPage} /></PageTransition>} />
        <Route path="/micro-atm" element={<PageTransition><ConditionalRoute guest={MicroAtmPage} authenticated={MicroAtmPageService} /></PageTransition>} />
        <Route path="/money-transfer" element={<PageTransition><ConditionalRoute guest={MoneyTransfer} authenticated={DomesticMoneyTransferPage} /></PageTransition>} />
        <Route path="/dmt" element={<PrivateRoute><PageTransition><DomesticMoneyTransferPage /></PageTransition></PrivateRoute>} />
        <Route path="/bill-payment" element={<PageTransition><ConditionalRoute guest={UtilityBillPage} authenticated={BillPaymentPage} /></PageTransition>} />
        
        {/* Other Specialized Info Pages */}
        <Route path="/irctc" element={<PageTransition><IRCTCAgentPage/></PageTransition>}/>
        <Route path="/bus-ticket" element={<PageTransition><BusTicketAgentPage/></PageTransition>}/>
        <Route path="/emi-collection" element={<PageTransition><CashEmiPage /></PageTransition>} />
        <Route path="/courier" element={<PageTransition><CourierServicePage /></PageTransition>} />
        <Route path="/gift-card" element={<PageTransition><GiftCardPage /></PageTransition>} />
        <Route path="/solar" element={<PageTransition><SolarPage /></PageTransition>} />
        <Route path="/bike-insurance" element={<PageTransition><BikeInsurancePage /></PageTransition>} />
        <Route path="/car-insurance" element={<PageTransition><CarInsurancePage /></PageTransition>} />
        <Route path="/health-insurance" element={<PageTransition><HealthInsurancePage /></PageTransition>} />
        <Route path="/hospicash" element={<PageTransition><HospicashPage /></PageTransition>} />
        <Route path="/pan-card" element={<PageTransition><PanCardPage /></PageTransition>} />

        {/* Partner & Corporate Routes */}
        <Route path="/TharBnk-distributor" element={<PageTransition><TharBnkDistributor/></PageTransition>}/>
        <Route path="/Whitelabel" element={<PageTransition><WhiteLabel/></PageTransition>}/>
        <Route path="/Apipage" element={<PageTransition><ApiPage/></PageTransition>}/>
        <Route path="/banking-services" element={<PageTransition><BankingServices /></PageTransition>} />
        <Route path="/payment-solutions" element={<PageTransition><PaymentSolutions /></PageTransition>} />

        {/* Public Routes */}
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
        <Route path="/onboarding" element={<PageTransition><ClientOnboarding /></PageTransition>} />
        <Route path="/merchant-onboarding" element={<PrivateRoute><PageTransition><MerchantOnboarding /></PageTransition></PrivateRoute>} />
        <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
        <Route path="/terms-conditions" element={<PageTransition><TermsAndConditions /></PageTransition>} />
        <Route path="/refund-policy" element={<PageTransition><RefundPolicy /></PageTransition>} />
        <Route path="/delete-account" element={<PageTransition><DeleteAccount /></PageTransition>} />

        {/* Additional Protected Functional Routes */}
        <Route path="/aadhar-pay" element={<PrivateRoute><PageTransition><AadhaarPayPage /></PageTransition></PrivateRoute>} />
        <Route path="/all-bill-payments" element={<PrivateRoute><PageTransition><BillPaymentPage /></PageTransition></PrivateRoute>} />
        <Route path="/upi-cash-withdrawal" element={<PrivateRoute><PageTransition><UpiCashWithdrawal /></PageTransition></PrivateRoute>} />
        <Route path="/upi-qr" element={<PrivateRoute><PageTransition><UpiCashWithdrawal /></PageTransition></PrivateRoute>} />

        {/* Merchant Services Routes (Mapped exactly to API response) */}
        <Route path="/merchant/aeps-2fa" element={<PrivateRoute><PageTransition><Aeps2fa /></PageTransition></PrivateRoute>} />
        <Route path="/aeps-2fa-authentication" element={<PrivateRoute><PageTransition><Aeps2fa /></PageTransition></PrivateRoute>} />
        
        <Route path="/merchant/commission" element={<PrivateRoute><PageTransition><Commission /></PageTransition></PrivateRoute>} />
        <Route path="/commission" element={<PrivateRoute><PageTransition><Commission /></PageTransition></PrivateRoute>} />
        
        <Route path="/merchant/upgrade" element={<PrivateRoute><PageTransition><UpgradeMerchant /></PageTransition></PrivateRoute>} />
        <Route path="/upgrade-super-merchant" element={<PrivateRoute><PageTransition><UpgradeMerchant /></PageTransition></PrivateRoute>} />
        
        <Route path="/merchant/cashbook" element={<PrivateRoute><PageTransition><Cashbook /></PageTransition></PrivateRoute>} />
        <Route path="/refer-earn" element={<PrivateRoute><PageTransition><Cashbook /></PageTransition></PrivateRoute>} />
        
        <Route path="/merchant/tds" element={<PrivateRoute><PageTransition><TdsCertificate /></PageTransition></PrivateRoute>} />
        <Route path="/merchant-tds" element={<PrivateRoute><PageTransition><TdsCertificate /></PageTransition></PrivateRoute>} />
        
        <Route path="/merchant/certificate" element={<PrivateRoute><PageTransition><MerchantCertificate /></PageTransition></PrivateRoute>} />
        <Route path="/merchant-certificate" element={<PrivateRoute><PageTransition><MerchantCertificate /></PageTransition></PrivateRoute>} />
        
        <Route path="/merchant/rewards" element={<PrivateRoute><PageTransition><RewardLeague /></PageTransition></PrivateRoute>} />
        <Route path="/reward-league" element={<PrivateRoute><PageTransition><RewardLeague /></PageTransition></PrivateRoute>} />
        
        <Route path="/kyc-merchant" element={<PrivateRoute><PageTransition><MerchantOnboarding /></PageTransition></PrivateRoute>} />
      
        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={<PrivateRoute><PageTransition><Dashboard /></PageTransition></PrivateRoute>} />
        <Route path="/wallet" element={<PrivateRoute><PageTransition><Wallet /></PageTransition></PrivateRoute>} />
        <Route path="/wallet/transfer-to-bank" element={<PrivateRoute><PageTransition><TransferToBank /></PageTransition></PrivateRoute>} />
        <Route path="/recharge" element={<PrivateRoute><PageTransition><Recharge /></PageTransition></PrivateRoute>} />
        <Route path="/billpay" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/ComplaintDashboard" element={<PageTransition><ComplaintTracking /></PageTransition>} />
        
        {/* Dynamic BBPS BillPay Routes */}
        <Route path="/PostpaidBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/EMIBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/HospitalBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/SubscriptionBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/ClubBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/GenericBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/GasBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/CableBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/GooglePlayBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/BroadbandBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/LandlineBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/MunicipalityBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/EducationFees" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/FastagBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/fastag-recharge" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/Water" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/CreditCardBill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/credit-card-bill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/electricity-bill" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/gas-booking" element={<PrivateRoute><PageTransition><BillPay /></PageTransition></PrivateRoute>} />
        <Route path="/dth-recharge" element={<PageTransition><ConditionalRoute guest={DthRecharge} authenticated={DthConnectionPage} /></PageTransition>} />

        <Route path="/store" element={<PrivateRoute><PageTransition><Store /></PageTransition></PrivateRoute>} />
        <Route path="/store/address" element={<PrivateRoute><PageTransition><Address /></PageTransition></PrivateRoute>} />
        <Route path="/store/payment" element={<PrivateRoute><PageTransition><PaymentMethod /></PageTransition></PrivateRoute>} />
        <Route path="/store/success" element={<PrivateRoute><PageTransition><OrderSuccess /></PageTransition></PrivateRoute>} />
        <Route path="/support" element={<PrivateRoute><PageTransition><HelpDesk /></PageTransition></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><PageTransition><Profile /></PageTransition></PrivateRoute>} />
        <Route path="/kyc" element={<PrivateRoute><PageTransition><Kyc /></PageTransition></PrivateRoute>} />
        <Route path="/reports" element={<PrivateRoute><PageTransition><Reports /></PageTransition></PrivateRoute>} />
      </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <KYCProvider>
          <Router>
            <Toaster 
              position="top-center" 
              reverseOrder={false}
              toastOptions={{
                duration: 2500,
                style: {
                  borderRadius: '10px',
                  background: '#333',
                  color: '#fff',
                },
              }}
              containerStyle={{
                top: 40,
              }}
              gutter={8}
              limit={1}
            />

            {/* Fixed Enquire Button */}
            <EnquireButton />

            {/* Conditional Navbar - Shows NavbarHome when not logged in, Navbar when logged in */}
            <ConditionalNavbar />

            {/* Scroll to top on every route change */}
            <ScrollToTop />

            {/* Pages */}
            <main>
              <AnimatedRoutes />
            </main>

            {/* Footer (always visible) */}
            <Footer />
          </Router>
        </KYCProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;