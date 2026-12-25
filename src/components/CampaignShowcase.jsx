import React from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import { WORK_ITEMS } from '../data/agencyData';

const CampaignShowcase = () => {
  return (
    <section
      id="work"
      className="bg-[#09152B] py-20 md:py-28 lg:py-32 border-b border-white/10"
    >
      <div className="container-editorial">
        {/* Heading */}
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 md:pb-16 border-b border-white/10">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
              <span>Our Work</span>
            </p>
            <h2 className="font-condensed font-semibold uppercase text-white text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.9]">
              Campaign <span className="text-[#DFBE6C]">Showcase.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#9AA7BD] max-w-sm lg:text-right">
            Add real campaign images or videos in{' '}
            <code className="text-white/90">src/data/agencyData.js</code>.
          </p>
        </div>

        {/* Alternating Left-Right Large Editorial Previews */}
        <div className="divide-y divide-white/10">
          {WORK_ITEMS.map((item, idx) => {
            const isImageRight = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className="reveal-up py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Media Preview */}
                <div
                  className={`lg:col-span-7 ${
                    isImageRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#0F2040] border border-white/15 group">
                    {item.mediaUrl ? (
                      item.type === 'video' ? (
                        <video
                          src={item.mediaUrl}
                          controls
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={item.mediaUrl}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#102345] via-[#0B1934] to-[#071226]">
                        <span className="w-14 h-14 rounded-full bg-white/[0.06] border border-[#C6A14A]/45 flex items-center justify-center mb-4">
                          {item.type === 'video' ? (
                            <Film className="w-5 h-5 text-[#DFBE6C]" />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-[#DFBE6C]" />
                          )}
                        </span>
                        <span className="font-condensed text-2xl uppercase tracking-[0.06em] text-white">
                          {item.type === 'video' ? 'Video Slot' : 'Image Slot'}
                        </span>
                        <span className="text-xs text-[#9AA7BD] mt-1.5">
                          Awaiting real campaign media
                        </span>
                      </div>
                    )}

                    {/* Top index pill */}
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#060E1F]/80 backdrop-blur-sm border border-white/15 text-[10px] font-medium tracking-[0.16em] text-[#DFBE6C] uppercase">
                      0{idx + 1} · {item.type}
                    </span>
                  </div>
                </div>

                {/* Editorial Caption */}
                <div
                  className={`lg:col-span-5 flex flex-col items-start ${
                    isImageRight
                      ? 'lg:order-1 lg:pr-6'
                      : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <span className="px-3 py-1 rounded-full border border-[#C6A14A]/40 text-[10px] font-medium tracking-[0.18em] text-[#DFBE6C] uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-4 font-condensed font-semibold uppercase text-white text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.95]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#9AA7BD] leading-relaxed max-w-sm">
                    Placeholder ready for verified campaign creative, live post
                    captures, or video reels.
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CampaignShowcase;
