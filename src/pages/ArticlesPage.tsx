import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, ArrowLeft } from 'lucide-react';
import { ArticlePost } from '../data/communityContent';
import { useSiteData } from '../context/SiteDataContext';
import { PageHeader } from '../components/PageHeader';

interface ArticlesPageProps {
  defaultCategory?: 'All' | 'Blog' | 'News & Events' | 'Case of the Month';
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({ defaultCategory = 'All' }) => {
  const { siteData } = useSiteData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<'All' | 'Blog' | 'News & Events' | 'Case of the Month'>(
    defaultCategory
  );

  useEffect(() => {
    setCategory(defaultCategory);
  }, [defaultCategory]);

  const activeSlug = searchParams.get('post');
  const activePost: ArticlePost | undefined = activeSlug
    ? siteData.articles.find((p) => p.slug === activeSlug)
    : undefined;

  const filtered =
    category === 'All'
      ? siteData.articles
      : siteData.articles.filter((p) => p.category === category);

  const pageTitle =
    category === 'Blog'
      ? 'Heart Health Blog'
      : category === 'News & Events'
      ? 'News & Clinic Updates'
      : category === 'Case of the Month'
      ? 'Case of the Month & Clinical Highlights'
      : 'Articles, Blog & Clinical Case Studies';

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Patient Education & Academic Insights"
        title={pageTitle}
        subtitle="Evidence-based heart health guides, clinical case spotlights, and updates from Dr. Mahendra M. Maske and Infinity Clinics, Nagpur."
        breadcrumbLabel={pageTitle}
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activePost ? (
            <div className="max-w-3xl mx-auto card-modern rounded-2xl p-6 sm:p-10 space-y-6">
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A6A1] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to All Articles
              </button>
              <div className="flex items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#F4F9FC] font-semibold text-[#118783]">
                  {activePost.category}
                </span>
                <span className="text-[#4E6274]/80">• {activePost.date}</span>
                <span className="text-[#4E6274]/80">• {activePost.readTime}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B5D]">
                {activePost.title}
              </h2>
              {activePost.image && (
                <div className="bg-[#F4F9FC] rounded-2xl border border-[#DCE6EE] p-2 flex items-center justify-center">
                  <img
                    src={activePost.image}
                    alt={activePost.title}
                    className="max-h-[75vh] w-auto object-contain rounded-xl"
                  />
                </div>
              )}
              <div className="space-y-4 text-[#123B5D]/85 leading-relaxed text-sm sm:text-base">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-[#F4F9FC]/60 border border-[#DCE6EE] space-y-2.5">
                <h3 className="font-display text-sm font-bold text-[#123B5D]">
                  Key Clinical Takeaways
                </h3>
                <ul className="space-y-2 text-sm text-[#123B5D]/85">
                  {activePost.keyTakeaways.map((kt) => (
                    <li key={kt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                      <span>{kt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F4F9FC]">
                {(['All', 'Blog', 'Case of the Month', 'News & Events'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      category === cat
                        ? 'bg-white text-[#123B5D] shadow-xs'
                        : 'text-[#4E6274] hover:text-[#123B5D]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((post) => (
                  <div
                    key={post.slug}
                    className="group card-modern rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {post.image && (
                        <div className="overflow-hidden aspect-[16/9] bg-[#F4F9FC]">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#16A6A1] mb-2">
                          <span>{post.category}</span>
                          <span className="text-[#4E6274]/80 font-normal">{post.readTime}</span>
                        </div>
                        <h2 className="font-display text-lg font-bold text-[#123B5D] leading-snug">
                          {post.title}
                        </h2>
                        <p className="text-xs text-[#4E6274] mt-2 leading-relaxed">{post.excerpt}</p>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => setSearchParams({ post: post.slug })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A6A1] hover:underline cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" /> Read Full Article →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
