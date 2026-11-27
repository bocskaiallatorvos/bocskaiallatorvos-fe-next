"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { WPPost } from "@/lib/cms/types";

export default function FaqList({ faqs }: { faqs: WPPost[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={faq.id}
          className={`bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-200 hover:shadow-md ${
            openIndex === index ? "ring-1 ring-indigo-100" : ""
          }`}
        >
          <button
            onClick={() => toggle(index)}
            aria-expanded={openIndex === index}
            className="w-full flex justify-between items-center p-6 text-left"
          >
            <span className="text-lg font-semibold text-gray-800">
              {faq.title.rendered}
            </span>
            <ChevronDown
              className={`w-6 h-6 text-brandButton transition-transform duration-200 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>

          {openIndex === index && (
            <div
              className="faq-answer px-6 pb-6 text-gray-600 leading-relaxed text-base animate-fadeIn"
              dangerouslySetInnerHTML={{ __html: faq.content.rendered || "" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
