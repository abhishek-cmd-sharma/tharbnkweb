import { Link } from "react-router-dom";
const ApiPage = () => {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 bg-white">
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold text-blue-700 mb-4">
            API
          </h1>

          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Upgrade Your Business with Our APIs
          </h2>

          <p className="text-gray-600 leading-relaxed">
            TharBnk simplifies financial transactions by offering easy-to-use APIs
            like AEPS, recharge, PAN card, AEPS, and more. These APIs integrate
            seamlessly with B2B and B2C platforms, ensuring secure, smooth, and
            efficient operations. With TharBnk businesses can deliver fast,
            real-time payment solutions that are reliable and hassle-free.
          </p>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="/api_graphic.png"
            alt="API"
            className="max-w-2xl drop-shadow-2xl transform hover:scale-105 transition-transform duration-700 brightness-105"
            onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-12 text-center">
        <h2 className="text-2xl font-semibold mb-6">
          Become a API Partner & Earn Up to ₹1 Lakh Per Month
        </h2>

        <div className="flex justify-center gap-4">
          <Link to="/about"><button className="bg-white text-blue-700 px-6 py-2 rounded font-medium hover:bg-gray-100">
            Explore Now
          </button></Link>
          <Link to="/register"><button className="border border-white px-6 py-2 rounded font-medium hover:bg-white hover:text-blue-700">
            Calculate Income
          </button></Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-8 md:px-20 py-16 bg-gray-50">
        <h2 className="text-2xl font-bold text-center mb-12">
          Discover a Faster and Smarter Way to Run Your Recharge and AEPS Business
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-2">Powerful REST APIs</h3>
            <p className="text-gray-600 text-sm">
              Easily integrate banking & utility services into your apps with our
              flexible APIs.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-2">Flexible Platform</h3>
            <p className="text-gray-600 text-sm">
              Robust REST APIs enable smooth integration for multiple use cases.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-2">Go Live Quickly</h3>
            <p className="text-gray-600 text-sm">
              Rapid deployment and integration for faster market entry.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-2">Clear Documentation</h3>
            <p className="text-gray-600 text-sm">
              Start quickly with detailed documentation, code samples, and SDKs.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-2">Dedicated Support</h3>
            <p className="text-gray-600 text-sm">
              Get prompt resolution with our dedicated support team.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-2">Detailed Dashboard</h3>
            <p className="text-gray-600 text-sm">
              Manage all API transactions efficiently from a single dashboard.
            </p>
          </div>

        </div>
      </section>

      {/* WHAT IS API */}
      <section className="px-8 md:px-20 py-16 bg-white">
        <h2 className="text-2xl font-bold mb-4 text-center">
          What is API?
        </h2>

        <p className="text-gray-600 text-center max-w-4xl mx-auto">
          An API (Application Programming Interface) is a set of protocols and tools
          that allow software applications to communicate and exchange data.
          In fintech, APIs enable systems to securely share information, such as
          payment details, transaction histories, and account data, between
          platforms or applications. This seamless data exchange allows businesses
          and customers to perform financial transactions quickly, securely, and
          efficiently.
        </p>
      </section>

      {/* TYPES OF API */}
      <section className="px-8 md:px-20 py-16 bg-gray-50">
        <h2 className="text-2xl font-bold mb-10 text-center">
          Types of APIs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <div>
            <h3 className="font-semibold mb-3">
              REST API (Representational State Transfer API):
            </h3>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 text-sm">
              <li>Connects web services effortlessly.</li>
              <li>Simple, fast, and user-friendly.</li>
              <li>Works using standard HTTP methods like GET, POST, PUT, and DELETE.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Web API:</h3>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 text-sm">
              <li>Enables communication over the internet.</li>
              <li>
                It is commonly used to integrate external services like payment
                gateways and social media plugins.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Open Banking API:</h3>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 text-sm">
              <li>
                Securely allows third-party services to access user banking data
                with consent.
              </li>
              <li>
                Powers financial tools like budgeting apps and payment solutions.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Other Common Types of APIs:</h3>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 text-sm">
              <li>SOAP API: Secure and reliable, often used in large enterprises.</li>
              <li>GraphQL API: Allows optimized data requests for specific needs.</li>
              <li>OAuth API: Ensures secure authorization for third-party applications.</li>
            </ul>
          </div>

        </div>
      </section>
        {/* POPULAR API SERVICES */}
<section className="px-8 md:px-20 py-16 bg-white">
  <h2 className="text-2xl font-bold text-center mb-10">
    Popular API Services Offered by TharBnk
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    <div className="space-y-5 text-gray-700 text-sm">

      <div>
        <h4 className="font-semibold">Recharge API Services</h4>
        <p>Mobile Recharge API: Offer seamless mobile recharges with the best margins and commission structures.</p>
        <p>Utility Bill Payment API: Support utility bill payments through the Bharat Bill Payment System (BBPS).</p>
      </div>

      <div>
        <h4 className="font-semibold">AEPS API (Aadhaar Enabled Payment System)</h4>
        <p>Commission Structures: Transparent cost and earnings analysis.</p>
        <p>Integration: Easy to set up for banking and financial services.</p>
      </div>

      <div>
        <h4 className="font-semibold">Money Transfer API</h4>
        <p>Domestic Money Transfer (DMT) API: Secure & quick money transfer services.</p>
        <p>Best Providers in India: Partner with providers for competitive rates.</p>
      </div>

      <div>
        <h4 className="font-semibold">PAN Card and Insurance APIs</h4>
        <p>PAN Card API Services: Streamline PAN card applications for customers.</p>
        <p>White Label Insurance API Solutions: Offer insurance services under your brand.</p>
      </div>

      <div>
        <h4 className="font-semibold">IRCTC and Travel APIs</h4>
        <p>IRCTC API Services: Enable travel bookings through a trusted platform.</p>
        <p>Travel Business Integration: Expand offerings with seamless travel service integration.</p>
      </div>

    </div>

    <div className="flex justify-center">
      <img src="/api_graphic.png" alt="API Services" className="max-w-2xl drop-shadow-2xl transform hover:scale-105 transition-transform duration-700 brightness-105 mx-auto" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
    </div>
  </div>
</section>

{/* API INTEGRATION & DOCUMENTATION */}
<section className="px-8 md:px-20 py-16 bg-gray-50">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

    <div className="flex justify-center">
      <img src="/api_graphic.png" alt="API Documentation" className="max-w-2xl drop-shadow-2xl transform hover:scale-105 transition-transform duration-700 brightness-105 mx-auto" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
    </div>

    <div className="space-y-5">
      <h2 className="text-2xl font-bold">API Integration and Documentation</h2>

      <div>
        <h4 className="font-semibold">API Key and Authentication</h4>
        <p className="text-gray-600 text-sm">
          API keys provide secure access to services. TharBnk offers easy-to-follow
          authentication guidelines to ensure safe and efficient use. Our detailed
          documentation includes code samples, SDKs, and integration guides to help
          you get started quickly.
        </p>
      </div>

      <div>
        <h4 className="font-semibold">Bank API Integration</h4>
        <p className="text-gray-600 text-sm">
          Integrate banking APIs to simplify financial services and create a better
          customer experience.
        </p>
      </div>
    </div>
  </div>
</section>

{/* BENEFITS */}
<section className="px-8 md:px-20 py-16 bg-white">
  <h2 className="text-2xl font-bold text-center mb-12">
    Benefits of APIs in Modern Businesses
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

    <div>
      <h4 className="font-semibold mb-2">Improved Efficiency</h4>
      <p className="text-gray-600 text-sm">
        Automate tasks & simplify complex processes.
      </p>
    </div>

    <div>
      <h4 className="font-semibold mb-2">Greater Flexibility</h4>
      <p className="text-gray-600 text-sm">
        Easily scale and integrate new technologies.
      </p>
    </div>

    <div>
      <h4 className="font-semibold mb-2">Cost-Effective</h4>
      <p className="text-gray-600 text-sm">
        Save both time and resources.
      </p>
    </div>

    <div>
      <h4 className="font-semibold mb-2">Multi Faster Innovation</h4>
      <p className="text-gray-600 text-sm">
        Adapt quickly to market changes and customer needs.
      </p>
    </div>

    <div>
      <h4 className="font-semibold mb-2">Enhanced Customer Experience</h4>
      <p className="text-gray-600 text-sm">
        Deliver real-time services for better satisfaction.
      </p>
    </div>

  </div>
</section>

{/* BECOME PARTNER */}
<section className="px-8 md:px-20 py-16 bg-gray-50">
  <h2 className="text-2xl font-bold text-center mb-10">
    Becoming a TharBnk API Partner
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

    <div className="space-y-6">

      <div>
        <h4 className="font-semibold mb-2">Steps to Partner with TharBnk</h4>
        <ul className="list-disc pl-5 text-gray-600 text-sm space-y-1">
          <li>Sign up for the API partner program.</li>
          <li>Select the services you want to offer.</li>
          <li>Integrate TharBnk APIs into your platform.</li>
          <li>Go live and start earning.</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold mb-2">
          Benefits for Entrepreneurs and Business Owners
        </h4>
        <ul className="list-disc pl-5 text-gray-600 text-sm space-y-1">
          <li>Access to a variety of API services.</li>
          <li>High margins with real-time commission tracking.</li>
          <li>Dedicated support to ensure smooth operations.</li>
        </ul>
      </div>

    </div>

    <div className="flex justify-center">
      <img src="/api_graphic.png" alt="API Partner" className="max-w-lg transform hover:scale-105 transition-transform duration-700 mx-auto" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
    </div>

  </div>
</section>
    {/* FAQs ABOUT TharBnk API SERVICES */}
<section className="px-8 md:px-20 py-16 bg-white">
  <h2 className="text-2xl font-bold text-center mb-12">
    FAQs About TharBnk API Services
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm text-gray-700">

    {/* LEFT COLUMN */}
    <div className="space-y-6">

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What is an API?
        </h4>
        <p>
          An API (Application Programming Interface) is a set of protocols that
          allows software systems to communicate. APIs enable secure data exchange
          for transactions like payments, recharges, and account management.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          How does TharBnk help entrepreneurs with APIs?
        </h4>
        <p>
          TharBnk provides API solutions to help entrepreneurs integrate services
          like payments and recharges into their platforms, improving customer
          experiences and revenue generation.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What are REST APIs, and why are they popular?
        </h4>
        <p>
          REST APIs use standard HTTP methods (GET, POST, PUT, DELETE) to
          communicate efficiently between applications, making them widely used
          and scalable.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          How do TharBnk APIs ensure secure transactions?
        </h4>
        <p>
          TharBnk APIs use authentication mechanisms like API keys and provide
          detailed integration documentation to ensure secure and efficient
          operations.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What benefits do entrepreneurs get from TharBnk’s API services?
        </h4>
        <p>
          Entrepreneurs benefit from high margins, transparent commissions,
          various services, and dedicated support for seamless operations.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          How can I become a TharBnk API partner?
        </h4>
        <p>
          Sign up for the partner program, choose services to integrate, use
          TharBnk APIs in your platform, and launch your services to start earning.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What industries can benefit from TharBnk APIs?
        </h4>
        <p>
          TharBnk APIs are ideal for fintech, utility services, travel businesses,
          and other sectors that need secure, real-time payment solutions.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What support does TharBnk offer for API users?
        </h4>
        <p>
          TharBnk provides dedicated support, rapid issue resolution, and
          comprehensive dashboards for managing transactions efficiently.
        </p>
      </div>

    </div>

    {/* RIGHT COLUMN */}
    <div className="space-y-6">

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What types of APIs does TharBnk offer?
        </h4>
        <p>
          TharBnk offers APIs such as Money Transfer, Recharge, PAN Card, AEPS,
          Utility Bill Payments, and more to simplify business operations.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What makes TharBnk’s APIs reliable?
        </h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Robust REST architecture.</li>
          <li>Secure transactions.</li>
          <li>Real-time updates.</li>
          <li>Comprehensive dashboard management.</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What services can I integrate with TharBnk APIs?
        </h4>
        <p>
          You can integrate mobile recharges, utility bill payments, domestic money
          transfers, Aadhaar-enabled payment systems (AEPS), PAN card applications,
          and travel booking systems.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          Why should businesses use APIs?
        </h4>
        <p>
          APIs improve operational efficiency, enhance customer experience,
          reduce costs, enable scalability, and allow faster innovation to adapt
          to market needs.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What is the TharBnk API Partner Program?
        </h4>
        <p>
          The TharBnk API Partner Program allows businesses to integrate API
          services, go live quickly, and start earning with transparent commission
          tracking and support.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What documentation does TharBnk provide for API integration?
        </h4>
        <p>
          TharBnk offers detailed documentation, including code samples, SDKs, and
          integration guides for smooth and quick setup.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          Are TharBnk APIs suitable for startups?
        </h4>
        <p>
          TharBnk provides affordable API solutions with flexible pricing, making
          them ideal for startups and small businesses.
        </p>
      </div>

    </div>
  </div>
</section>

    </div>
  );
};

export default ApiPage;
