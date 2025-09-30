import React, { useState } from 'react'

const Flightpagefaq = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
      setActiveIndex(activeIndex === index ? null : index);
    };
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-manrope text-center font-bold text-gray-900 leading-[3.25rem]">
          Finding flight deals: frequently asked questions
          </h2>
        </div>
        <div className="accordion-group" data-accordion="default-accordion">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`accordion border border-solid border-gray-300 p-4 rounded-xl transition duration-500 mb-8 lg:p-4 ${
                activeIndex === index ? '  bg-red-400' : ''
              }`}
              onClick={() => toggleAccordion(index)}
            >
              <button
                className="accordion-toggle group inline-flex items-center justify-between text-left text-lg font-normal leading-8 text-gray-900 w-full transition duration-500 hover:text-red-500"
                aria-controls={`basic-collapse-${index}-with-icon`}
              >
                <h5>{faq.question}</h5>
                <svg
                  className={`w-6 h-6 transition duration-500 ${
                    activeIndex === index ? 'block' : 'hidden'
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 12H18"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <svg
                  className={`w-6 h-6 transition duration-500 ${
                    activeIndex !== index ? 'block' : 'hidden'
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 12H18M12 18V6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </button>
              <div
                id={`basic-collapse-${index}-with-icon`}
                className={`accordion-content w-full overflow-hidden pr-4 ${
                  activeIndex === index ? 'block' : 'hidden'
                }`}
              >
                <p className="text-base text-gray-900 font-normal leading-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
const faqData = [
    {
      question: 'How can I reset my password?',
      answer:
        "To reset your password, find the 'Forgot Password' option, enter your email address, and follow the instructions to reset your password.",
    },
    {
      question: 'How do I update my billing information?',
      answer:
        'To update billing information, navigate to the billing settings, and update your payment details there.',
    },
    {
      question: 'How can I contact customer support?',
      answer:
        'You can contact customer support by visiting the Help section and filling out a support request form.',
    },
    {
      question: 'How do I delete my account?',
      answer:
        'To delete your account, go to your account settings and find the "Delete Account" option. Follow the instructions to permanently delete your account.',
    },
  ];
  

export default Flightpagefaq
