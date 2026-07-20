import React from "react";

const TharbankDistributor = () => {
  return (
    <div className="w-full bg-white text-gray-800">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-3">
            Tharbank Distributor
          </h1>

          <p className="text-lg font-semibold mb-3">
            Become an Exclusive Distributor in Your Area!
          </p>

          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Become a Tharbank Distributor and build your own network of retailers
            offering services like AEPS, Micro ATM, IRCTC Ticket Booking, DMT,
            and Banking. By actively adding partners, you can earn up to ₹50,000
            monthly. Every time your network makes a transaction, you get a
            commission. With Tharbank’s easy platform, high payouts, and complete
            support, growing your business is simple. Start now and turn your
            network into a steady source of income!
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src="/images/Tharbank-distributor-hero.png"
            alt="Tharbank Distributor"
            className="max-w-sm w-full"
          />
        </div>
      </section>

      {/* BLUE STRIP */}
      <section className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white py-4 px-4 text-center">
        <p className="font-semibold text-sm md:text-base">
          Become a Distributor & Earn Up to ₹1 Lakh Per Month
        </p>
        <div className="mt-3 flex justify-center gap-3">
          <button className="bg-blue-900 px-4 py-2 rounded text-sm">
            Explore Now
          </button>
          <button className="bg-blue-900 px-4 py-2 rounded text-sm">
            Calculate Income
          </button>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center mb-12">
          Benefits of Becoming a Tharbank Distributor
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center text-sm">
          {[
            {
              title: "Go Live in 2 Days",
              desc: "Become our distributor today and kickstart your earnings in just 2 days.",
            },
            {
              title: "High Commission",
              desc: "Earn instant commission with every transaction your retailer network makes.",
            },
            {
              title: "Best Deals & Offers",
              desc: "Enjoy access to premium deals and discounts as one of our valued distributors.",
            },
            {
              title: "10+ Languages",
              desc: "Agents can choose any language for easy work and understanding.",
            },
            {
              title: "Manage Unlimited Retailers",
              desc: "Unlike other platforms, there is no extra charge or limitation on retailers.",
            },
            {
              title: "Best Service & Product Price",
              desc: "Experience the industry’s best service and unbeatable pricing with us.",
            },
            {
              title: "Effortless Business Mobility",
              desc: "Manage your business anytime, anywhere with our easy-to-use platform.",
            },
            {
              title: "24/7 Technical Support",
              desc: "Access round-the-clock multilingual technical support to keep your business running smoothly.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-xl font-bold mb-4">
            3 Simple Steps to Get a Tharbank Distributor ID
          </h2>

          <p className="text-sm text-gray-600 mb-4">
            Any person can become a Tharbank distributor by following the below-given steps:
          </p>

          <ul className="space-y-4 text-sm text-gray-700">
            <li>
              <strong>Fill out the Distributor Form and make the Payment:</strong>{" "}
              Fill out the form with your details, such as name, email, phone
              number, and location. Complete the payment to confirm your
              application.
            </li>
            <li>
              <strong>Complete the e-KYC Process:</strong>{" "}
              Our team will verify your identity through Aadhaar, PAN card, and
              other documents to complete the eKYC process.
            </li>
            <li>
              <strong>Verification and Activation:</strong>{" "}
              Once everything is verified, your distributor ID will be activated,
              and we will provide training to help you get started with Tharbank.
            </li>
          </ul>
        </div>

        <div className="flex justify-center">
          <img
            src="/images/Tharbank-distributor-steps.png"
            alt="Tharbank Steps"
            className="max-w-sm w-full"
          />
        </div>
      </section>
        <section className="max-w-7xl mx-auto px-6 py-16">

  {/* TOP HEADING */}
  <h2 className="text-2xl font-bold text-center mb-6">
    One Distributor ID with 25+ Banking & Utility Services
  </h2>

  <p className="text-sm text-gray-600 text-center max-w-4xl mx-auto mb-16">
    With just one Distributor ID, you can offer 25+ banking and utility services
    and build a network of agents to provide these services to customers.
  </p>

  {/* AEPS */}
  <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
    <div>
      <h3 className="text-lg font-bold mb-3">
        AEPS Distributor – Enabling Aadhaar-based Banking Services
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        Your agents can offer Aadhaar-based banking services like cash withdrawal,
        balance check, and mini-statements. Both you and your agents earn
        commission on every transaction. This helps customers access essential
        banking services, provides a consistent income stream for your agents,
        and creates a profitable opportunity for your business.
      </p>
    </div>

    <div className="flex justify-center">
      <img
        src="/images/aeps-distributor.png"
        alt="AEPS Distributor"
        className="max-w-sm w-full"
      />
    </div>
  </div>

  {/* MONEY TRANSFER */}
  <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
    <div className="flex justify-center md:order-1 order-2">
      <img
        src="/images/money-transfer-distributor.png"
        alt="Money Transfer Distributor"
        className="max-w-sm w-full"
      />
    </div>

    <div className="md:order-2 order-1">
      <h3 className="text-lg font-bold mb-3">
        Money Transfer Distributor – Quick and Trustworthy Domestic Money Transfers
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        Your agents can accept walk-in cash deposits and transfer funds directly
        to bank accounts anywhere in India. This service is especially helpful
        for customers who need to send money but do not have access to traditional
        banking facilities, allowing them to send money safely and quickly.
      </p>
    </div>
  </div>

  {/* MULTI RECHARGE */}
  <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
    <div>
      <h3 className="text-lg font-bold mb-3">
        Multi Recharge Distributor – Make Communication Simple
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        Your agents can help customers by offering mobile, DTH, and data card
        recharges, making it easy for them to stay connected. For every recharge
        completed, agents earn a commission. It is a simple way for agents to
        provide valuable services to their community while earning a steady
        income with each transaction.
      </p>
    </div>

    <div className="flex justify-center">
      <img
        src="/images/multi-recharge-distributor.png"
        alt="Multi Recharge Distributor"
        className="max-w-sm w-full"
      />
    </div>
  </div>

  {/* 25+ SERVICES */}
  <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
    <div className="flex justify-center md:order-1 order-2">
      <img
        src="/images/25plus-services.png"
        alt="25+ Services"
        className="max-w-sm w-full"
      />
    </div>

    <div className="md:order-2 order-1">
      <h3 className="text-lg font-bold mb-3">
        25+ Other Services Distributorship – Maximizing Revenue and Growth
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        Your agents can help customers recharge their mobile phones, DTHs, and
        data cards, making it easy for them to stay connected. With every
        recharge, both agents and you earn a commission. This creates a win-win
        situation by offering valuable services to the community while generating
        a steady income for both agents and your business.
      </p>
    </div>
  </div>

  {/* WHY Tharbank */}
  <h2 className="text-2xl font-bold text-center mb-12">
    Why Tharbank Distributors Opportunity are the Best in the Industry
  </h2>

  <div className="grid md:grid-cols-3 gap-8 text-center text-sm mb-20">
    <div className="border rounded-lg p-6 shadow-sm">
      <h4 className="font-semibold mb-2">
        Exclusively Dedicated Area for Every Distributor
      </h4>
      <p className="text-gray-600">
        Tharbank ensures every distributor gets their dedicated area, allowing
        you to build and grow your network without competition and maximize your
        earnings.
      </p>
    </div>

    <div className="border rounded-lg p-6 shadow-sm">
      <h4 className="font-semibold mb-2">
        Existing Retailers Mapping Under Distributor
      </h4>
      <p className="text-gray-600">
        As a Tharbank Distributor, you can map existing retailers in your area,
        helping you expand your reach and easily manage your network for better
        growth.
      </p>
    </div>

    <div className="border rounded-lg p-6 shadow-sm">
      <h4 className="font-semibold mb-2">
        Leads of Prospective Retailers in the Area
      </h4>
      <p className="text-gray-600">
        We provide leads for prospective retailers in your area, making it
        easier for you to expand your network and attract new partners.
      </p>
    </div>
  </div>

  {/* EXCLUSIVE PROGRAM */}
  <div className="mb-16">
    <h3 className="text-xl font-bold mb-3">
      Exclusive Distributor Program
    </h3>
    <p className="text-sm text-gray-600">
      Our Exclusive Distributor Program allows you to build a network of
      unlimited agents in your area without competition. Every time one of your
      agents completes a transaction, you earn a commission. The more agents
      work, the more you earn, creating a steady and growing income stream. It’s
      a fantastic opportunity to expand your business, support agents, and watch
      your earnings grow as your network grows.
    </p>
  </div>

  {/* MARKETING & PARTNERSHIP */}
  <div className="grid md:grid-cols-2 gap-10 items-center">
    <div>
      <h4 className="font-semibold mb-2">
        Marketing Strategies for Distributors: Expanding Reach and Earning
      </h4>
      <p className="text-sm text-gray-600 mb-6">
        To help you grow your business, we offer banners, posters, and signboards
        for easy promotion in your area. These materials help attract more
        customers and agents. Additionally, we provide you with leads to further
        expand your reach, ensuring more opportunities for growth and increased
        earnings.
      </p>

      <h4 className="font-semibold mb-2">
        Distribution Partnerships and Collaborations: Expanding Market Reach and
        Service Diversity
      </h4>
      <p className="text-sm text-gray-600">
        Distribution partnerships and collaborations help you reach more
        customers and offer a wider range of services. By partnering with other
        businesses, you can grow your network, attract new customers, and
        increase your overall business potential.
      </p>
    </div>

    <div className="flex justify-center">
      <img
        src="/images/distributor-marketing.png"
        alt="Distributor Marketing"
        className="max-w-sm w-full"
      />
    </div>
  </div>

</section>
          <section className="max-w-7xl mx-auto px-6 py-16">

  <h2 className="text-2xl font-bold text-center mb-12">
    FAQs for Tharbank Distributor Program
  </h2>

  <div className="grid md:grid-cols-2 gap-10 text-sm text-gray-700">

    {/* LEFT COLUMN */}
    <div className="space-y-5">

      <div>
        <h4 className="font-semibold text-gray-900">
          What is the Tharbank Distributor Program?
        </h4>
        <p>
          The Tharbank Distributor Program allows individuals to become exclusive
          distributors in their area, building a network of retailers offering
          financial and utility services like AEPS, Micro ATM, ticket booking,
          banking, and courier.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How much can I earn as a Tharbank Distributor?
        </h4>
        <p>
          Distributors can earn up to ₹50,000 per month by actively building and
          managing their retailer network.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What services can I offer as a Tharbank Distributor?
        </h4>
        <p>
          You can offer 25+ services, including AEPS-based banking, money
          transfers, mobile recharges, bill payments, and IRCTC ticket booking.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What is AEPS, and how does it work?
        </h4>
        <p>
          AEPS (Aadhaar Enabled Payment System) enables services like cash
          withdrawal, balance checks, and mini statements using Aadhaar
          authentication.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Can I manage my business remotely?
        </h4>
        <p>
          The Tharbank platform allows you to manage your business anytime and
          anywhere.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Are there any limits on the number of retailers I can manage?
        </h4>
        <p>
          No, Tharbank allows you to onboard and manage an unlimited number of
          retailers without extra charges.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What makes Tharbank’s Distributor Program unique?
        </h4>
        <p>
          Tharbank offers each distributor an exclusive area, mapping of existing
          retailers, and leads of prospective retailers, ensuring unmatched
          growth opportunities.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What services can retailers under me provide?
        </h4>
        <p>
          Retailers can offer AEPS services, domestic money transfers, recharges,
          bill payments, and other essential services.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Can I expand my network outside my area?
        </h4>
        <p>
          Distributors are assigned exclusive areas to operate without
          competition, but can indirectly collaborate with other distributors to
          expand reach.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Can I start this business without a shop?
        </h4>
        <p>
          Yes, no physical shop is required to start your Tharbank distributorship.
          You can operate from anywhere.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What is the Exclusive Distributor Program?
        </h4>
        <p>
          This program allows you to build a network of unlimited agents in your
          area with no competition, ensuring consistent growth and earnings.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Who can start a Tharbank distributorship?
        </h4>
        <p>
          Anyone with a network of local retailers or interest in financial
          services can join, including business owners, salespeople, or
          professionals.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How do I become a Tharbank Distributor?
        </h4>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Fill out the distributor form and make the payment.</li>
          <li>Complete the KYC process.</li>
          <li>Wait for application verification.</li>
          <li>Receive your distributor ID and training to start.</li>
        </ul>
      </div>

    </div>

    {/* RIGHT COLUMN */}
    <div className="space-y-5">

      <div>
        <h4 className="font-semibold text-gray-900">
          What are the benefits of becoming a Tharbank Distributor?
        </h4>
        <p>
          Distributors earn high commissions on transactions, get access to
          premium deals, manage unlimited retailers, and receive 24/7
          multilingual technical support.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How much investment is required to start?
        </h4>
        <p>
          You can start your distributorship with Tharbank for just ₹2,900.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Do I need prior experience to start?
        </h4>
        <p>
          No prior experience is required. Tharbank provides complete training and
          support to help you succeed.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How does Tharbank support distributors?
        </h4>
        <p>
          Tharbank provides 24/7 technical support, promotional materials like
          banners and posters, and leads for prospective retailers.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What is the commission structure for distributors?
        </h4>
        <p>
          Distributors earn instant commissions on every transaction their
          retailers make, ensuring a steady income stream.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How quickly can I start earning?
        </h4>
        <p>
          You can start earning within 2 days of registering and completing the
          onboarding process.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What marketing support does Tharbank offer?
        </h4>
        <p>
          Tharbank provides banners, posters, signboards, and leads to help
          promote your business locally.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How are commissions paid to distributors?
        </h4>
        <p>
          Commissions are paid instantly for every transaction, ensuring better
          cash flow and faster earnings.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Is there training provided for new distributors?
        </h4>
        <p>
          Yes, Tharbank provides comprehensive training after activation to ensure
          your success.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How does the Tharbank platform ensure ease of use?
        </h4>
        <p>
          The platform is user-friendly, available in 10+ languages, and
          designed for seamless management.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What steps should I take to ensure a successful distributorship?
        </h4>
        <p>
          Focus on building a strong retailer network, offering reliable
          services, and using local marketing strategies to gain trust and
          credibility.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How can partnerships help grow my business?
        </h4>
        <p>
          Collaborating with other businesses allows you to offer diverse
          services, reach more customers, and achieve shared growth.
        </p>
      </div>

    </div>

  </div>
</section>

    </div>
  );
};

export default TharbankDistributor;
