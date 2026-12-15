import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export function FAQAccordion({ faqs }) {
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openId === faq.id;
        const panelId = `faq-panel-${faq.id}`;
        const buttonId = `faq-button-${faq.id}`;

        return (
          <div
            key={faq.id}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'border-[#2349A8] bg-[#E8F2FF]/45'
                : 'border-[#DCE3ED] bg-white hover:border-[#3565D9]/50'
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(faq.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
              >
                <span className="font-heading text-base sm:text-lg font-bold text-[#14234A]">
                  <span className="mr-2 text-[#2349A8]">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  {faq.question}
                </span>

                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isOpen
                      ? 'bg-[#2349A8] text-white'
                      : 'bg-[#E8F2FF] text-[#2349A8]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-4 pb-5 sm:px-5"
            >
              <p className="border-t border-[#DCE3ED] pt-3.5 text-sm sm:text-base leading-relaxed text-[#596579]">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
