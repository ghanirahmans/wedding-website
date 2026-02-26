"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";
import { HiPlus, HiMinus, HiOutlineChevronDown } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export function InfoFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="info" className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-sans text-sm tracking-widest uppercase text-primary-600 font-semibold mb-3">Informasi</p>
          <h2 className="text-4xl md:text-5xl font-serif text-primary-900">FAQ & Kontak</h2>
        </div>

        <div className="bg-primary-50/50 rounded-3xl p-8 mb-12 border border-primary-100 flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
          <div className="flex-1">
            <h3 className="text-sm tracking-widest uppercase text-primary-600 font-semibold mb-2">Dress Code</h3>
            <p className="font-serif text-2xl text-primary-800">{siteConfig.info.dressCode}</p>
          </div>
          <div className="flex-1">
            <h3 className="text-sm tracking-widest uppercase text-primary-600 font-semibold mb-4 text-center md:text-left">Contact Person</h3>
            <div className="flex flex-col gap-3">
              {siteConfig.info.contacts.map((contact, idx) => (
                <a 
                  key={idx}
                  href={`https://wa.me/${contact.phone}?text=Halo%20${encodeURIComponent(contact.name)},%20saya%20ingin%20bertanya%20seputar%20acara%20pernikahan.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center md:justify-start gap-2 bg-white border border-primary-200 px-4 py-3 rounded-xl hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition-colors text-slate-700 font-medium w-full"
                >
                  <FaWhatsapp className="text-xl text-green-600" />
                  <span>{contact.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-serif text-primary-800 mb-6 text-center">Pertanyaan Umum</h3>
          <div className="space-y-4">
            {siteConfig.info.faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border border-primary-200 rounded-2xl overflow-hidden bg-white transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-primary-50/50 transition-colors"
                >
                  <span className="font-medium text-primary-900 pr-4">{faq.question}</span>
                  <div className="shrink-0 text-primary-500">
                    {openIndex === index ? <HiMinus className="text-xl" /> : <HiPlus className="text-xl" />}
                  </div>
                </button>
                <div 
                  className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-slate-600 leading-relaxed pt-2 border-t border-primary-100">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
