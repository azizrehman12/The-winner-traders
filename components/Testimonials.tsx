import React, { forwardRef } from 'react';
import { SUCCESS_CLIPS } from '../constants.tsx';

const getYouTubeThumbnail = (url: string) => {
  // Support for youtube.com/watch?v=, youtu.be/, and youtube.com/shorts/
  const videoId = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([^&\s?]+)/)?.[1];
  if (videoId) {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  }
  return null;
};

export const Testimonials = forwardRef<HTMLDivElement>((props, ref) => {
  // Ensure exactly 10 items; repeat if fewer
  const clips10 = Array.from({ length: 10 }, (_, i) => SUCCESS_CLIPS[i % SUCCESS_CLIPS.length]);
  // Duplicate for seamless marquee
  const marqueeClips = [...clips10, ...clips10];

  console.log('SUCCESS_CLIPS:', SUCCESS_CLIPS);
  console.log('clips10:', clips10);
  console.log('marqueeClips:', marqueeClips);

  return (
    <section ref={ref} className="py-24 px-6 bg-slate-100 dark:bg-[#0a0a0a] transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-slate-900 dark:text-white text-4xl font-black mb-10 text-center uppercase tracking-tighter">Transition Success Clips</h2>

        <div className="overflow-hidden">
          <div className="flex gap-6 whitespace-nowrap animate-marquee-ltr">
            {marqueeClips.map((clip, i) => {
              const ytThumbnail = clip.videoUrl ? getYouTubeThumbnail(clip.videoUrl) : null;
              console.log(`Clip ${i}:`, clip.videoThumb, ytThumbnail);

              return (
                <a 
                  key={i} 
                  href={clip.videoUrl || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block group cursor-pointer"
                >
                  <div className="relative w-36 sm:w-40 md:w-48 lg:w-52 aspect-[9/16] rounded-xl overflow-hidden border border-[#d4af37]/40 shadow-lg bg-black">
                    <img
                      src={ytThumbnail || clip.videoThumb}
                      alt={clip.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { 
                        const target = e.currentTarget as HTMLImageElement;
                        // If YouTube thumbnail fails, try local image
                        if (ytThumbnail && target.src === ytThumbnail) {
                          target.src = clip.videoThumb;
                        }
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                      <div className="w-12 h-12 rounded-full bg-[#d4af37] flex items-center justify-center">
                        <svg className="w-5 h-5 ml-0.5 text-black" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/90 to-transparent">
                      <p className="text-white text-xs font-semibold truncate">{clip.name}</p>
                      <p className="text-[#d4af37] text-[10px] font-bold uppercase truncate">{clip.result}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});

Testimonials.displayName = 'Testimonials';
