import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/communityContent';
import { useSiteData } from '../context/SiteDataContext';
import { PageHeader } from '../components/PageHeader';

const FAQ_CATS: ('All' | FaqItem['category'])[] = [
  'All',
  'General',
  'Symptoms & Emergency',
  'Prevention & Diet',
  'Clinic & Diagnostics',
];

export const FaqPage: React.FC = () => {
  const { siteData } = useSiteData();
  const [cat, setCat] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(siteData.faqs[0]?.id || '');

  const items = cat === 'All' ? siteData.faqs : siteData.faqs.filter((f) => f.category === cat);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Patient Questions Answered"
        title="Frequently Asked Questions (FAQ)"
        subtitle="Practical answers on chest pain, heart attack warning signs, coronary artery disease risk factors, heart-healthy nutrition, and diagnostics at Infinity Clinics."
        breadcrumbLabel="FAQ"
      />

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F4F9FC]">
            {FAQ_CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  cat === c
                    ? 'bg-white text-[#123B5D] shadow-xs'
                    : 'text-[#4E6274] hover:text-[#123B5D]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {items.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="card-modern rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#16A6A1] block mb-0.5">
                        {faq.category}
                      </span>
                      <span className="font-display text-base font-bold text-[#123B5D]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4E6274] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#4E6274] space-y-2.5 border-t border-slate-100">
                      {faq.answer.map((p, i) => (
                        <p key={i} className="leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {faq.bullets && (
                        <ul className="space-y-1.5 pl-5 list-disc">
                          {faq.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
