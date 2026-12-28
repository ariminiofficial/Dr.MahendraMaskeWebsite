import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { TREATMENTS_LIST, TreatmentCategory } from '../data/servicesAndTreatments';
import { PageHeader } from '../components/PageHeader';
import { TreatmentVisual } from '../components/TreatmentVisual';
import { assetUrl } from '../utils/asset';

const CATEGORIES: ('All' | TreatmentCategory)[] = [
  'All',
  'Interventional Procedure',
  'Diagnostic Test',
  'Cardiac Condition',
  'Symptom Care',
  'Preventive & Paediatric',
];

const CATEGORY_SHOWCASE: {
  category: TreatmentCategory;
  shortLabel: string;
  tagline: string;
  image: string;
  pos?: string;
}[] = [
  {
    category: 'Interventional Procedure',
    shortLabel: 'Interventional',
    tagline: 'Angioplasty, Valves & Devices',
    image: assetUrl('images/cath-lab.jpg'),
  },
  {
    category: 'Diagnostic Test',
    shortLabel: 'Diagnostics',
    tagline: 'Echo, ECG, TMT & Holter',
    image: assetUrl('images/echo-diagnostics.jpg'),
  },
  {
    category: 'Cardiac Condition',
    shortLabel: 'Conditions',
    tagline: 'CAD, BP, Heart Failure & Valves',
    image: assetUrl('images/coronary-stent-model.jpg'),
  },
  {
    category: 'Symptom Care',
    shortLabel: 'Symptom Care',
    tagline: 'Chest Pain, Syncope & Edema',
    image: assetUrl('images/cardiology-consult-patient.jpg'),
    pos: 'object-top',
  },
  {
    category: 'Preventive & Paediatric',
    shortLabel: 'Preventive',
    tagline: 'Check-Ups & Paediatric Echo',
    image: assetUrl('images/tmt-stress-lab.jpg'),
  },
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

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* 5 unique real clinic photos — each used once */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {CATEGORY_SHOWCASE.map((item) => {
              const count = TREATMENTS_LIST.filter((t) => t.category === item.category).length;
              const isSelected = category === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => setCategory(isSelected ? 'All' : item.category)}
                  className={`group relative rounded-2xl overflow-hidden text-left aspect-[4/3] cursor-pointer transition-all ${
                    isSelected
                      ? 'ring-2 ring-[#16A6A1] ring-offset-2 shadow-md'
                      : 'hover:shadow-md'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.category}
                    className={`w-full h-full object-cover ${item.pos || 'object-center'} group-hover:scale-105 transition-transform duration-300`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#123B5D]/90 via-[#123B5D]/35 to-transparent" />
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-white/90 text-[#123B5D] text-[11px] font-bold">
                    {count}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                    <div className="font-display text-sm font-bold leading-tight">
                      {item.shortLabel}
                    </div>
                    <div className="text-[11px] text-white/80 leading-tight mt-0.5 truncate">
                      {item.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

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

          <div className="flex items-center justify-between text-xs text-[#4E6274]">
            <span>
              Showing <strong className="text-[#123B5D]">{filtered.length}</strong>{' '}
              {filtered.length === 1 ? 'treatment' : 'treatments'}
              {category !== 'All' ? ` in ${category}` : ''}
            </span>
            {(category !== 'All' || query.trim()) && (
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="font-semibold text-[#118783] hover:text-[#123B5D] cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                to={`/treatments/${item.slug}`}
                className="group card-modern rounded-2xl overflow-hidden flex flex-col hover:-translate-y-0.5 transition-all"
              >
                <div className="relative">
                  <TreatmentVisual slug={item.slug} category={item.category} />
                  <span className="absolute top-3 left-3 inline-block px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[#123B5D] text-[11px] font-semibold shadow-xs">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-[#123B5D] group-hover:text-[#16A6A1] transition-colors leading-snug line-clamp-2">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#4E6274] mt-2 leading-relaxed line-clamp-2">
                      {item.shortDesc}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#118783] group-hover:text-[#123B5D]">
                    Read Clinical Guide{' '}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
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
