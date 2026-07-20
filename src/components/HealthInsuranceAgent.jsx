import { Link } from "react-router-dom";
const HealthInsuranceAgent = () => {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 bg-white">
        <div className="md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
            Insurance Agent or Adviser
          </h1>

          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Sell insurance policies to your customers <br />
            and earn attractive commissions
          </h2>

          <p className="text-gray-600 leading-relaxed">
            With TharBnk, you can easily start your business by offering health,
            motor, and Hospicash insurance, helping you grow your earnings.
          </p>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1505305976870-c0be1cd39939?q=80&w=1000&auto=format&fit=crop"
            alt="Insurance Agent"
            className="max-w-md" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-10 text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">
          Free Retailer Agent Registration – Earn Up to ₹50K Per Month from Your Shop
        </h2>

        <div className="flex justify-center gap-4">
          <Link to="/contact"><button className="bg-white text-blue-700 px-6 py-2 rounded font-medium hover:bg-gray-100">
            Enquire Now
          </button></Link>
          <Link to="/register"><button className="border border-white px-6 py-2 rounded font-medium hover:bg-white hover:text-blue-700">
            Calculate Income
          </button></Link>
        </div>
      </section>

      {/* WHY BECOME AGENT */}
      <section className="px-8 md:px-20 py-16 bg-gray-50">
        <h2 className="text-2xl font-bold text-center mb-12">
          Why Become an Insurance Agent?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold mb-2">Fully Automated</h4>
            <p className="text-gray-600 text-sm">
              Issue policy instantly to your customers through a fully automated
              and user-friendly portal.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold mb-2">Paperless</h4>
            <p className="text-gray-600 text-sm">
              You can provide insurance policies to your customers without
              uploading or sending any paper.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold mb-2">Zero Investment</h4>
            <p className="text-gray-600 text-sm">
              You do not have to pay an activation fee to start an insurance
              business, as you can start selling insurance from more than 15
              companies.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold mb-2">Easy Process</h4>
            <p className="text-gray-600 text-sm">
              Issuing insurance is easy as no medical checkups are required for
              insurance.
            </p>
          </div>

        </div>
      </section>

      {/* HEALTH INSURANCE */}
      <section className="px-8 md:px-20 py-16 bg-white">
        <h2 className="text-2xl font-bold text-center mb-12">
          Sale Wide Range of Insurance Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-xl font-semibold text-blue-700 mb-3">
              Health Insurance
            </h3>

            <p className="text-gray-600 text-sm mb-3">
              Partner with TharBnk to become a health insurance agent and earn
              attractive commissions. Health Insurance helps people manage their
              medical expenses by covering hospital stays, surgeries, medicines,
              and doctor visits. Instead of paying everything, the insurance pays
              most of the bills.
            </p>

            <p className="text-gray-600 text-sm mb-4">
              Through TharBnk, you can offer a variety of Health Insurance plans.
              These plans can cover different treatments and hospital services,
              allowing customers to choose what suits them best. This partnership
              helps your customers feel secure about their health expenses while
              adding valuable services to your business.
            </p>

            <Link to="/register"><button className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800">
              Join Now
            </button></Link>
          </div>

          <div className="flex justify-center">
            <img src="https://images.unsplash.com/photo-1505305976870-c0be1cd39939?q=80&w=1000&auto=format&fit=crop" alt="Health Insurance" className="max-w-sm" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
          </div>
        </div>
      </section>

      {/* HOSPICASH INSURANCE */}
      <section className="px-8 md:px-20 py-16 bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          <div className="flex justify-center order-2 md:order-1">
            <img src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop" alt="Hospicash Insurance" className="max-w-sm" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
          </div>

          <div className="order-1 md:order-2">
            <h3 className="text-xl font-semibold text-blue-700 mb-3">
              Hospicash Insurance
            </h3>

            <p className="text-gray-600 text-sm mb-3">
              Partner with TharBnk to offer Hospicash Insurance to your customers.
              This type of insurance pays a fixed amount of money every day someone
              is in the hospital. It helps them pay for things like room rent,
              doctor fees, and other daily costs that may not be fully covered by
              health insurance.
            </p>

            <p className="text-gray-600 text-sm mb-4">
              With TharBnk, you can provide different Hospicash plans, each offering
              various amounts of daily money, so your customers can choose what
              suits them best. This partnership helps you offer more services to
              your customers and gives them extra support during challenging times
              in a simple, affordable way.
            </p>

            <Link to="/register"><button className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800">
              Join Now
            </button></Link>
          </div>

        </div>
      </section>
        {/* ADVANTAGES SECTION */}
<section className="px-8 md:px-20 py-16 bg-white">
  <h2 className="text-2xl font-bold text-center mb-2">
    What Are the Advantages of Working as an Insurance Agent?
  </h2>
  <p className="text-center text-gray-600 mb-12">
    Being an insurance agent can be a great career choice with many benefits.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-sm">
    <div>
      <h4 className="font-semibold mb-1">Zero Investment</h4>
      <p>You don’t need to spend any money to get started, making it easy for anyone to begin this career.</p>
    </div>

    <div>
      <h4 className="font-semibold mb-1">Adjustable Hours</h4>
      <p>You can choose when you work, allowing you to balance your job with your personal life.</p>
    </div>

    <div>
      <h4 className="font-semibold mb-1">Growth Opportunity</h4>
      <p>The insurance industry offers many opportunities to advance in your career and earn more skills.</p>
    </div>

    <div>
      <h4 className="font-semibold mb-1">Helping Others</h4>
      <p>You get to assist people in protecting their families and belongings, giving them peace of mind.</p>
    </div>

    <div>
      <h4 className="font-semibold mb-1">Consistent Income</h4>
      <p>Once you build a good client base, you can earn a stable & continuous income from commissions.</p>
    </div>

    <div>
      <h4 className="font-semibold mb-1">Work from Anywhere</h4>
      <p>Many agents can work from home or anywhere they choose, allowing them to set up their workspace.</p>
    </div>

    <div>
      <h4 className="font-semibold mb-1">Networking Opportunities</h4>
      <p>You’ll meet various people who can help you find new clients and get referrals.</p>
    </div>
  </div>
</section>

{/* WHO CAN BECOME */}
<section className="px-8 md:px-20 py-16 bg-gray-50">
  <h2 className="text-2xl font-bold mb-4">
    Who Can Become an Insurance Agent?
  </h2>

  <p className="text-gray-600 mb-6">
    Becoming an insurance agent is an excellent opportunity for many different people, no matter their background.
  </p>

  <h4 className="font-semibold mb-2">
    Potential Candidates for Insurance Agents:
  </h4>

  <ul className="list-disc pl-5 text-gray-600 text-sm space-y-2">
    <li>
      <b>Business Owners:</b> If you own a business, becoming an insurance agent can help you earn extra money and offer essential services to your customers.
    </li>
    <li>
      <b>Financial Advisors:</b> If you already work in finance, adding insurance to your services can help give your clients more complete advice about their money.
    </li>
    <li>
      <b>Homemakers:</b> Stay-at-home parents can also become insurance agents. This job is flexible, making it easy to work around family schedules.
    </li>
    <li>
      <b>Other Professionals:</b> People from various job roles like teachers, salespeople, or even retirees can become insurance agents. It’s a great way to start a new career or earn extra cash.
    </li>
  </ul>
</section>

{/* COMMISSION SECTION */}
<section className="px-8 md:px-20 py-16 bg-white">
  <h2 className="text-2xl font-bold text-center mb-10">
    How Much Commission Can I Earn as a General Insurance Agent?
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

    <div>
      <h4 className="font-semibold mb-3">
        Types of Insurance and Commission Rates
      </h4>

      <div className="text-sm text-gray-600 space-y-3">
        <div>
          <b>Health Insurance</b>
          <p>Initial Commission: 10% to 15% of the premium.</p>
          <p>Renewal Commission: 2% to 5% of the premium.</p>
        </div>

        <div>
          <b>Hospicash Insurance</b>
          <p>Initial Commission: 10% to 15% of the premium.</p>
          <p>Renewal Commission: 2% to 5% of the premium.</p>
        </div>

        <div>
          <b>Car Insurance (4-Wheeler)</b>
          <p>Initial Commission: 10% to 15% of the premium.</p>
          <p>Renewal Commission: 7% to 10% of the premium.</p>
        </div>

        <div>
          <b>Bike Insurance (2-Wheeler)</b>
          <p>Initial Commission: 15% to 20% of the premium.</p>
          <p>Renewal Commission: 5% to 10% of the premium.</p>
        </div>

        <div>
          <b>General Insurance (Property, Liability, etc.)</b>
          <p>Initial Commission: 5% to 20% of the premium, depending on the specific type of coverage.</p>
          <p>Renewal Commission: 2% to 5% of the premium.</p>
        </div>
      </div>
    </div>

    <div className="flex justify-center">
      <img src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop" alt="Commission Chart" className="max-w-sm" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
    </div>

  </div>
</section>

{/* DOCUMENTS REQUIRED */}
<section className="px-8 md:px-20 py-16 bg-gray-50">
  <h2 className="text-2xl font-bold mb-4">
    What Documents Are Required for an Insurance Agent?
  </h2>

  <p className="text-gray-600 mb-4">
    To become an insurance agent, you’ll typically need the following documents:
  </p>

  <ul className="list-disc pl-5 text-gray-600 text-sm space-y-2">
    <li>Aadhaar Card: For identity verification.</li>
    <li>PAN Card: For tax purposes.</li>
    <li>Educational Certificates: Class 10th and/or 12th mark sheet.</li>
  </ul>
</section>
{/* FAQs ON INSURANCE AGENT OR ADVISER */}
<section className="px-8 md:px-20 py-16 bg-white">
  <h2 className="text-2xl font-bold text-center mb-12">
    FAQs on Insurance Agent or Adviser
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm text-gray-700">

    {/* LEFT COLUMN */}
    <div className="space-y-6">

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What is an Insurance Adviser?
        </h4>
        <p>
          An Insurance Adviser is a professional who helps individuals and
          businesses choose the right insurance policies based on their needs.
          They provide guidance on different types of insurance such as health,
          life, auto, and property insurance.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What ongoing support can I expect from an Insurance Consultant?
        </h4>
        <p>
          An Insurance Consultant typically offers ongoing support, including
          regular reviews of your insurance policies, updates on regulatory
          changes, and guidance on any adjustments needed as your business grows
          or changes. This ensures that your coverage remains relevant and
          effective.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          How is the commission structure set for insurance agents?
        </h4>
        <p>
          The insurance company determines the commission structure, which can
          vary based on several factors, including the type of insurance, the
          agent’s experience, and the company’s policies.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          Is it necessary to use a financial adviser?
        </h4>
        <p>
          While it’s unnecessary to use a life insurance adviser, their expertise
          can be invaluable in helping you make informed decisions about life
          insurance. They can provide insights and recommendations that may be
          difficult to obtain independently.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What types of motor insurance agents provide?
        </h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <b>Third-Party Liability Insurance:</b> Covers damages to another party
            in the event of an accident.
          </li>
          <li>
            <b>Comprehensive Insurance:</b> Offers protection against damages to
            your vehicle, theft, and third-party liabilities.
          </li>
          <li>
            <b>Own Damage Insurance:</b> This covers damages to your vehicle
            exclusively, often combined with third-party insurance.
          </li>
          <li>
            <b>Personal Accident Coverage:</b> Provides financial support in case
            of injury or death of the driver or passengers in an accident.
          </li>
        </ul>
      </div>

    </div>

    {/* RIGHT COLUMN */}
    <div className="space-y-6">

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          Can I work as an insurance agent part-time?
        </h4>
        <p>
          Yes, many people work as part-time insurance agents. This flexibility
          allows you to earn extra income while managing other commitments or
          jobs.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          How do I choose the right insurance product for my needs?
        </h4>
        <p>
          Assess your needs, risks, and financial situation to choose the right
          insurance product. Consider factors like coverage amounts, premium
          costs, policy features, and exclusions. Consulting with an insurance
          adviser can also help you make informed decisions.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What types of insurance can a general insurance agent sell?
        </h4>
        <p>
          A general insurance agent can sell various types of insurance products,
          including auto insurance, home insurance, health insurance, business
          insurance, and liability insurance.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          What qualifications do I need to become a health insurance agent?
        </h4>
        <p>
          To become a health insurance agent, you typically need to complete a
          prescribed training course and pass an exam conducted by the insurance
          regulator. You may also need to obtain a license and meet eligibility
          criteria set by the insurance authority.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-blue-700 mb-1">
          How long does the online registration take?
        </h4>
        <p>
          The duration of the online registration process can vary by state, but
          it generally takes a few days to two weeks to process your application
          and issue your license.
        </p>
      </div>

    </div>

  </div>
</section>

    </div>
  );
};

export default HealthInsuranceAgent;
