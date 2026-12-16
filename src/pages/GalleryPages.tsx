import React, { useState } from 'react';
import { PlayCircle, CheckCircle2, X } from 'lucide-react';
import { GalleryItem, VideoItem } from '../data/communityContent';
import { useSiteData } from '../context/SiteDataContext';
import { getVideoEmbed } from '../utils/media';
import { PageHeader } from '../components/PageHeader';

export const PhotoGalleryPage: React.FC = () => {
  const { siteData } = useSiteData();
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const items =
    filter === 'All'
      ? siteData.photos
      : siteData.photos.filter((p) => p.category === filter);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Clinic & Clinical Environment"
        title="Photo Gallery"
        subtitle="Inside Infinity Clinics, diagnostic echocardiography & TMT suites, cath-lab interventions, and clinical practice of Dr. Mahendra M. Maske."
        breadcrumbLabel="Photo Gallery"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#ECF5FB]">
            {(['All', 'Clinic & Diagnostics', 'Patient Care', 'Academic & Conferences'] as const).map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    filter === c
                      ? 'bg-white text-[#031B4E] shadow-xs'
                      : 'text-[#566593] hover:text-[#031B4E]'
                  }`}
                >
                  {c}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card-modern rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-[#ECF5FB] overflow-hidden">
                <img
                  src={siteData.doctorPhoto}
                  alt={siteData.doctorName}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#ECF5FB] text-[#0097B3] text-[11px] font-semibold">
                  Best Cardiologist in Nagpur
                </span>
                <h2 className="font-display font-bold text-base text-[#031B4E] mt-2">
                  {siteData.doctorName}
                </h2>
                <p className="text-xs text-[#566593] mt-1">
                  Director, Infinity Clinics — Heart & Multispeciality Diagnostic Research Centre,
                  Nagpur.
                </p>
              </div>
            </div>

            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePhoto(item)}
                className="group text-left card-modern rounded-2xl overflow-hidden cursor-pointer flex flex-col"
              >
                {item.image && (
                  <div className="aspect-[4/3] bg-[#ECF5FB] overflow-hidden w-full">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ECF5FB] text-[#0097B3] text-[11px] font-semibold">
                    {item.tag}
                  </span>
                  <h2 className="font-display font-bold text-base text-[#031B4E] mt-2">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#566593] mt-1 leading-relaxed">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden border border-[#E1EBF1] shadow-2xl">
            {activePhoto.image && (
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full aspect-video object-cover"
              />
            )}
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-[#00B0D0] uppercase">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#031B4E] mt-0.5">
                    {activePhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="p-1.5 rounded-full bg-[#ECF5FB] hover:bg-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#566593] leading-relaxed">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const VideoGalleryPage: React.FC = () => {
  const { siteData } = useSiteData();
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const selectedEmbed = getVideoEmbed(selectedVideo?.videoUrl);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Informative Heart Awareness"
        title="Video Gallery"
        subtitle="Educational patient walkthroughs on heart attack warning signs, echocardiography, angiography vs. angioplasty, and preventive cardiac care."
        breadcrumbLabel="Video Gallery"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteData.videos.map((vid) => (
            <div
              key={vid.id}
              className="card-modern rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(vid)}
                  className="w-full bg-[#031B4E] text-white p-6 flex flex-col justify-between text-left group cursor-pointer min-h-[172px]"
                >
                  <div className="flex items-center justify-between w-full text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-[#ECF5FB]0/20 text-[#7CE8FC] font-semibold">
                      {vid.topic}
                    </span>
                    <span className="text-[#566593]/80 tabular-nums">{vid.duration}</span>
                  </div>
                  <div className="flex items-center gap-3.5 mt-4">
                    <PlayCircle className="w-11 h-11 text-rose-500 shrink-0 group-hover:scale-105 transition-transform" />
                    <div className="font-display font-bold text-lg leading-snug">{vid.title}</div>
                  </div>
                </button>
                <div className="p-6 space-y-3">
                  <p className="text-sm text-[#566593] leading-relaxed">{vid.summary}</p>
                  <ul className="space-y-1.5 text-xs text-[#031B4E]/85">
                    {vid.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00B0D0] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 border border-[#E1EBF1] shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#00B0D0] uppercase">
                  {selectedVideo.topic} • {selectedVideo.duration}
                </span>
                <h3 className="font-display text-xl font-bold text-[#031B4E] mt-1">
                  {selectedVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="p-1.5 rounded-full bg-[#ECF5FB] hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#031B4E]/85 leading-relaxed">{selectedVideo.summary}</p>
            {selectedEmbed.type === 'iframe' && selectedEmbed.src && (
              <div className="aspect-video rounded-xl overflow-hidden bg-slate-950 border border-[#E1EBF1]">
                <iframe
                  src={selectedEmbed.src}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
            {selectedEmbed.type === 'video' && selectedEmbed.src && (
              <div className="aspect-video rounded-xl overflow-hidden bg-slate-950 border border-[#E1EBF1]">
                <video src={selectedEmbed.src} controls playsInline className="w-full h-full" />
              </div>
            )}
            <div className="p-4 rounded-xl bg-[#ECF5FB]/60 border border-[#E1EBF1] space-y-2">
              <div className="text-xs font-bold text-[#031B4E]">Key Topics Covered</div>
              <ul className="space-y-1.5 text-xs text-[#031B4E]/85">
                {selectedVideo.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00B0D0] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
