"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";
import { HiOutlineDocumentDuplicate, HiCheck } from "react-icons/hi2";

export function Gift() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!siteConfig.gift.enabled) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="gift" className="py-20 px-6 bg-primary-50">
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-sans text-sm tracking-widest uppercase text-primary-600 font-semibold mb-3">Tanda Kasih</p>
        <h2 className="text-4xl md:text-5xl font-serif text-primary-900 mb-6">Wedding Gift</h2>
        
        <p className="text-slate-600 text-balance leading-relaxed mb-12">
          {siteConfig.gift.greeting}
        </p>

        <div className="space-y-6">
          {siteConfig.gift.methods.map((method) => (
            <div 
              key={method.id}
              className="bg-white rounded-3xl p-8 shadow-sm border border-primary-200 transition-all duration-300 hover:shadow-md max-w-md mx-auto"
            >
              <h3 className="font-serif text-2xl text-primary-800 mb-4">{method.bankName}</h3>
              <p className="text-3xl font-medium tracking-wider text-slate-800 mb-2 font-mono">
                {method.accountNumber}
              </p>
              <p className="text-slate-500 mb-6">{method.accountAlias}</p>
              
              <button
                onClick={() => handleCopy(method.accountNumber, method.id)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-medium w-full justify-center ${
                  copiedId === method.id 
                    ? "bg-green-100 text-green-700 border border-green-200" 
                    : "bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-100"
                }`}
              >
                {copiedId === method.id ? (
                  <>
                    <HiCheck className="text-lg" />
                    <span>Berhasil Disalin</span>
                  </>
                ) : (
                  <>
                    <HiOutlineDocumentDuplicate className="text-lg" />
                    <span>Salin Nomor</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
