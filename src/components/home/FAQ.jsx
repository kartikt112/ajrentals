import React, { useState } from 'react';
import SectionLabel from '../shared/SectionLabel';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: "What types of trailers do you rent?",
        answer: "We offer a variety of trailers including utility trailers, dump trailers, flatbed trailers, and equipment trailers. Whether you're hauling materials for a home project or transporting heavy machinery to a job site, we have the right trailer for you."
    },
    {
        question: "What dumpster sizes are available?",
        answer: "We stock 10, 15, 20, 30, and 40 Yard roll-off dumpsters. Our team can help you choose the right size based on your project scope — from a small garage cleanout to a full commercial demolition."
    },
    {
        question: "How does your pricing work?",
        answer: "Our pricing is straightforward and transparent. We provide a clear quote upfront based on the equipment, rental duration, and delivery needs. No hidden fees, no surprise charges — what we quote is what you pay."
    },
    {
        question: "How long can I rent equipment for?",
        answer: "We offer flexible rental durations — daily, weekly, or monthly. Whether you need a trailer for a weekend move or heavy equipment for a month-long construction project, we'll work with your timeline."
    },
    {
        question: "Do you deliver and pick up equipment?",
        answer: "Yes! We handle delivery and pickup throughout Belleville, MI and surrounding areas. In many cases, we can accommodate same-day or next-day delivery depending on availability and your location."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <SectionLabel text="FAQ" />
                    <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-[#1E293B] mt-2 mb-6">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-slate-600 font-sans text-lg">
                        Have questions about our rental process, equipment, or pricing? We've got answers.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className="mb-4 border border-slate-200 rounded-2xl overflow-hidden hover:border-[#DC2626]/50 transition-colors bg-slate-50 shadow-sm"
                            >
                                <button
                                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                                    onClick={() => toggleFaq(index)}
                                    aria-expanded={isOpen}
                                >
                                    <span className={`font-heading font-bold text-lg md:text-xl pr-8 ${isOpen ? 'text-[#DC2626]' : 'text-[#1E293B]'}`}>
                                        {faq.question}
                                    </span>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-[#DC2626] text-white rotate-180' : 'bg-[#DC2626]/20 text-[#DC2626]'}`}>
                                        <ChevronDown size={20} />
                                    </div>
                                </button>

                                <div
                                    className="overflow-hidden transition-all duration-300 ease-in-out"
                                    style={{ maxHeight: isOpen ? '500px' : '0' }}
                                >
                                    <div className="p-6 pt-0 text-slate-600 leading-relaxed font-sans">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
