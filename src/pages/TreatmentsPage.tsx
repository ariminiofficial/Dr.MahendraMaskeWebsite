import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { TREATMENTS_LIST, TreatmentCategory } from '../data/servicesAndTreatments';
import { PageHeader } from '../components/PageHeader';

const CATEGORIES: ('All' | TreatmentCategory)[] = [
  'All',
  'Interventional Procedure',
  'Diagnostic Test',
  'Cardiac Condition',
  'Symptom Care',
  'Preventive & Paediatric',
];

export const TreatmentsPage: React.FC = () => {
  const [category, setCategory] = useState<'All' | TreatmentCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = TREATMENTS_LIST.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.shortDesc.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Conditions, Diagnostics & Procedures"
        title="Cardiological Treatments & Procedures"
        subtitle="Explore diagnostic tests, interventional procedures, cardiac conditions, and symptom evaluations provided by Dr. Mahendra M. Maske in Nagpur."
        breadcrumbLabel="Treatments"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F4F9FC]">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-white text-[#123B5D] shadow-xs'
                      : 'text-[#4E6274] hover:text-[#123B5D]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#4E6274]/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search procedure or symptom..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#DCE6EE] bg-[#F4F9FC]/60 text-sm focus:outline-none focus:bg-white focus:border-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                to={`/treatments/${item.slug}`}
                className="group card-modern rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F4F9FC] text-[#118783] text-[11px] font-semibold">
                    {item.category}
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#123B5D] mt-3 group-hover:text-[#16A6A1] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#4E6274] mt-2 leading-relaxed">{item.shortDesc}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B5D] group-hover:text-[#16A6A1]">
                  Read Clinical Guide <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 card-modern rounded-2xl text-[#4E6274] text-sm">
              No treatments matched “{query}”. Try clearing the search filter.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
