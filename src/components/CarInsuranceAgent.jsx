import { Link } from "react-router-dom";
import React from "react";

const CarInsuranceAgent = () => {
  return (
    <div className="w-full bg-white text-gray-800">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            Insurance Agent or Adviser
          </h1>
          <p className="text-lg font-semibold mb-2">
            Sell insurance policies to your customers <br /> and earn attractive commissions
          </p>
          <p className="text-gray-600 max-w-lg">
            With TharBnk, you can easily start your business by offering health, motor,
            and hospital insurance, helping you grow your earnings.
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1505305976870-c0be1cd39939?q=80&w=1000&auto=format&fit=crop"
            alt="Insurance Agent"
            className="max-w-sm w-full" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
        </div>
      </section>

      {/* BLUE STRIP */}
      <section className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white text-center py-4 px-4">
        <p className="font-semibold text-sm md:text-base">
          Free Retailer Agent Registration – Earn Up to ₹50K Per Month from Your Shop
        </p>
        <div className="mt-3 flex justify-center gap-3">
          <Link to="/about"><button className="bg-blue-900 px-4 py-2 rounded text-sm">
            Explore Now
          </button></Link>
          <Link to="/register"><button className="bg-blue-900 px-4 py-2 rounded text-sm">
            Calculate Income
          </button></Link>
        </div>
      </section>

      {/* WHY BECOME AGENT */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="text-center text-2xl font-bold mb-10">
          Why Become an Insurance Agent?
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              title: "Fully Automated",
              desc: "Issue policy instantly to your customers through a fully automated and user-friendly portal.",
            },
            {
              title: "Less Paperless",
              desc: "You can provide insurance policies to your customers without uploading or sending any paper.",
            },
            {
              title: "Zero Investment",
              desc: "You do not have to pay an activation fee to start an insurance business.",
            },
            {
              title: "Easy Process",
              desc: "Issuing insurance is an easy process as no medical checkups are required.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="text-center text-2xl font-bold mb-12">
          Sale Wide Range of Insurance Products
        </h2>

        {/* HEALTH INSURANCE */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <h3 className="text-xl font-bold text-blue-600 mb-3">
              Health Insurance
            </h3>
            <p className="text-gray-600 mb-4">
              Partner with TharBnk to become a health insurance agent and earn
              attractive commissions. Health insurance helps people manage
              their medical expenses by covering hospital stays, surgeries,
              medicines, and doctor visits.
            </p>
            <p className="text-gray-600 mb-6">
              Through TharBnk, you can offer a variety of health insurance plans
              from different insurers, allowing customers to choose what suits
              them best.
            </p>
            <Link to="/register"><button className="bg-blue-600 text-white px-5 py-2 rounded">
              Join Now →
            </button></Link>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1505305976870-c0be1cd39939?q=80&w=1000&auto=format&fit=crop"
              alt="Health Insurance"
              className="max-w-sm w-full" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
          </div>
        </div>

        {/* HOSPICASH INSURANCE */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"
              alt="Hospicash"
              className="max-w-sm w-full" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-blue-600 mb-3">
              Hospicash Insurance
            </h3>
            <p className="text-gray-600 mb-4">
              Hospicash insurance offers financial support to your customers
              during hospital stays by providing a fixed daily cash benefit.
            </p>
            <p className="text-gray-600 mb-6">
              With TharBnk, you can provide affordable hospicash plans and help
              customers manage unexpected expenses easily.
            </p>
            <Link to="/register"><button className="bg-blue-600 text-white px-5 py-2 rounded">
              Join Now →
            </button></Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">

  {/* ADVANTAGES */}
  <div className="text-center mb-14">
    <h2 className="text-2xl font-bold mb-2">
      What Are the Advantages of Working as an Insurance Agent?
    </h2>
    <p className="text-gray-600">
      Being an insurance agent can be a great career choice with many benefits.
    </p>
  </div>

  <div className="grid md:grid-cols-4 gap-8 text-center mb-16">
    {[
      {
        title: "Zero Investment",
        desc: "You don't need to spend any money to get started, making it easy for anyone to begin their career.",
      },
      {
        title: "Adjustable Hours",
        desc: "You can choose when you work, allowing you to balance your job with your personal life.",
      },
      {
        title: "Growth Opportunity",
        desc: "The insurance industry offers many opportunities to advance your career and learn new skills.",
      },
      {
        title: "Helping Others",
        desc: "You get to assist people in protecting their families and belongings, giving them peace of mind.",
      },
      {
        title: "Consistent Income",
        desc: "Once you build a good client base, you can earn a stable income from commissions.",
      },
      {
        title: "Work From Anywhere",
        desc: "Many agents can work remotely, allowing them to set up their workspace anywhere.",
      },
      {
        title: "Networking Opportunities",
        desc: "You’ll meet various people who can help you gain new clients and referrals.",
      },
    ].map((item, index) => (
      <div
        key={index}
        className="border rounded-lg p-6 shadow-sm hover:shadow-md transition"
      >
        <h3 className="font-semibold mb-2">{item.title}</h3>
        <p className="text-sm text-gray-600">{item.desc}</p>
      </div>
    ))}
  </div>

  {/* WHO CAN BECOME */}
  <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
    <div>
      <h3 className="text-xl font-bold mb-3">
        Who Can Become an Insurance Agent?
      </h3>
      <p className="text-gray-600 mb-4">
        Becoming an insurance agent is an excellent opportunity for many people,
        no matter their background.
      </p>

      <ul className="space-y-3 text-gray-700 text-sm">
        <li>
          <strong>Business Owners:</strong> If you own a business, becoming an
          insurance agent can help you earn extra money and offer essential
          services to your customers.
        </li>
        <li>
          <strong>Financial Advisors:</strong> If you already work in finance,
          adding insurance to your services can help your clients make better
          decisions.
        </li>
        <li>
          <strong>Homemakers:</strong> Stay-at-home parents can also become
          insurance agents as it offers flexible working hours.
        </li>
        <li>
          <strong>Other Professionals:</strong> People from various jobs like
          teachers, salespeople, or event planners can also join.
        </li>
      </ul>
    </div>

    <div className="flex justify-center">
      <img
        src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"
        alt="Insurance Agents"
        className="max-w-sm w-full" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
    </div>
  </div>

  {/* COMMISSION */}
  <div className="grid md:grid-cols-2 gap-10 items-center">
    <div>
      <h3 className="text-xl font-bold mb-4">
        How Much Commission Can I Earn as a General Insurance Agent?
      </h3>

      <div className="space-y-4 text-sm text-gray-700">
        <div>
          <h4 className="font-semibold">Health Insurance</h4>
          <p>Initial Commission: 5% to 10% of the premium</p>
          <p>Renewal Commission: 2% to 5% of the premium</p>
        </div>

        <div>
          <h4 className="font-semibold">Hospicash Insurance</h4>
          <p>Initial Commission: 10% to 15% of the premium</p>
          <p>Renewal Commission: 2% to 5% of the premium</p>
        </div>

        <div>
          <h4 className="font-semibold">Car Insurance (4-Wheeler)</h4>
          <p>Initial Commission: 10% to 15% of the premium</p>
          <p>Renewal Commission: 5% to 10% of the premium</p>
        </div>

        <div>
          <h4 className="font-semibold">Bike Insurance (2-Wheeler)</h4>
          <p>Initial Commission: 15% to 20% of the premium</p>
          <p>Renewal Commission: 5% to 10% of the premium</p>
        </div>

        <div>
          <h4 className="font-semibold">General Insurance</h4>
          <p>Initial Commission: Up to 20% of the premium</p>
          <p>Renewal Commission: 2% to 5% of the premium</p>
        </div>
      </div>
    </div>

    <div className="flex justify-center">
      <img
        src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"
        alt="Commission Graph"
        className="max-w-sm w-full" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
    </div>
  </div>

</section>
         <section className="max-w-7xl mx-auto px-6 py-16">

  <h2 className="text-2xl font-bold text-center mb-12">
    FAQs on Insurance Agent or Adviser
  </h2>

  <div className="grid md:grid-cols-2 gap-10 text-sm text-gray-700">

    {/* LEFT COLUMN */}
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-gray-900">
          What is an Insurance Adviser?
        </h4>
        <p className="mt-1">
          An Insurance Adviser is a professional who helps individuals and
          businesses choose the right insurance policies based on their needs.
          They provide guidance on different types of insurance, such as health,
          life, auto, and property insurance.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What ongoing support can I expect from an Insurance Consultant?
        </h4>
        <p className="mt-1">
          An Insurance Consultant typically offers ongoing support, including
          regular reviews of your insurance policies, updates on changes in
          regulations, and guidance on any adjustments needed as your business
          grows or changes. This ensures that your coverage remains relevant and
          effective.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How is the commission structure set for insurance agents?
        </h4>
        <p className="mt-1">
          The insurance company determines the commission structure, which can
          vary based on several factors, including the type of insurance, the
          agent’s experience, and the company’s policies.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          Is it necessary to use a life insurance adviser?
        </h4>
        <p className="mt-1">
          While it’s not necessary to use a life insurance adviser, their
          expertise can be invaluable in helping you make informed decisions
          about life insurance. They can provide insights and recommendations
          that may be difficult to obtain independently.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What types of motor insurance can agents provide?
        </h4>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>
            <strong>Third-Party Liability Insurance:</strong> Covers damages to
            another party in the event of an accident.
          </li>
          <li>
            <strong>Comprehensive Insurance:</strong> Offers protection against
            damages to your vehicle, theft, and third-party liabilities.
          </li>
          <li>
            <strong>Own Damage Insurance:</strong> Covers damages to your vehicle
            caused by accidents, fire, or natural disasters.
          </li>
          <li>
            <strong>Personal Accident Coverage:</strong> Provides financial
            support in case of injury or death of the driver or passengers in an
            accident.
          </li>
        </ul>
      </div>
    </div>

    {/* RIGHT COLUMN */}
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-gray-900">
          Can I work as an insurance agent part-time?
        </h4>
        <p className="mt-1">
          Yes, many people work as part-time insurance agents. This flexibility
          allows you to earn extra income while managing other commitments or
          jobs.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How do I choose the right insurance product for my needs?
        </h4>
        <p className="mt-1">
          Access your needs, risks, and financial situation to choose the right
          insurance product. Consider factors like coverage amounts, premium
          costs, and policy features. Consulting with an insurance adviser can
          also help you make informed decisions.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What types of insurance can a general insurance agent sell?
        </h4>
        <p className="mt-1">
          A general insurance agent can sell various types of insurance products,
          including auto insurance, home insurance, health insurance, business
          insurance, and liability insurance.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          What qualifications do I need to become a health insurance agent?
        </h4>
        <p className="mt-1">
          A basic graduation degree and completing the mandatory IRDAI
          certification course are required to become a health insurance agent.
          Passing the required exams is also necessary to start your career.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900">
          How long does the online registration take?
        </h4>
        <p className="mt-1">
          The duration of the online registration process can vary by state, but
          generally takes a few days to two weeks to process your application and
          issue your license.
        </p>
      </div>
    </div>

  </div>
</section>


    </div>
  );
};

export default CarInsuranceAgent;
