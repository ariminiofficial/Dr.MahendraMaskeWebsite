import React from 'react';
import { Star, ExternalLink, MessageSquareQuote } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { DOCTOR_PROFILE } from '../data/doctorProfile';
import { PageHeader } from '../components/PageHeader';

export const ReviewsPage: React.FC = () => {
  const { siteData } = useSiteData();
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Patient Testimonials & Google Reviews"
        title="What Patients & Referring Doctors Say"
        subtitle="Verified 5-star reviews for Dr. Mahendra M. Maske and Infinity Clinics, Omkar Nagar, Manewada Ring Road, Nagpur."
        breadcrumbLabel="Testimonials"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="card-modern rounded-2xl p-6 sm:p-8 bg-[#ECF5FB]/60 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-xs font-bold text-[#031B4E] ml-1">
                  5.0 / 5.0 Verified Google Feedback
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#031B4E]">
                Trusted as the Best Cardiologist in Nagpur by Families & Physicians
              </h2>
              <p className="text-sm text-[#566593]">
                Patients consistently value Dr. Maske’s clear explanations and the convenience of
                in-house ECG, Echo, TMT, X-ray & pharmacy at Infinity Clinics.
              </p>
            </div>
            <a
              href={DOCTOR_PROFILE.social.ekaCare}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#031B4E] hover:bg-[#052870] text-white text-xs font-semibold shrink-0"
            >
              View Eka Care Profile <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteData.reviews.map((rev) => (
              <div
                key={rev.id}
                className="card-modern rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#334155]">
                    <span className="inline-flex items-center gap-1 text-amber-500 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-current" /> {rev.rating}.0
                    </span>
                    <span className="font-medium text-[#0097B3]">
                      Posted on {rev.source} • {rev.date}
                    </span>
                  </div>
                  <p className="text-sm text-[#031B4E] leading-relaxed">“{rev.comment}”</p>
                </div>

                <div className="space-y-3">
                  {rev.doctorReply && (
                    <div className="p-4 rounded-xl bg-[#ECF5FB]/80 border border-[#D3E3EE] text-xs text-[#031B4E]">
                      <div className="font-semibold text-[#031B4E] flex items-center gap-1.5 mb-1">
                        <MessageSquareQuote className="w-3.5 h-3.5 text-[#00B0D0]" /> Reply from
                        Infinity Clinics
                      </div>
                      {rev.doctorReply}
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-100 text-xs font-bold text-[#031B4E]">
                    — {rev.author}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
