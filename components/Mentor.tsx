import { REVIEWS } from '../constants.tsx';

const ReviewCard = ({ review }: { review: any }) => (
  <div className="review-card p-6 rounded-3xl bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 w-[350px] md:w-[450px] flex-shrink-0 cursor-default">
    <div className="mb-4">
      <img 
        src={review.image} 
        className="w-full h-48 rounded-xl object-cover border border-[#d4af37]/30" 
        alt={review.name} 
      />
    </div>
    <div className="flex items-center space-x-3 mb-3">
      <h4 className="text-slate-800 dark:text-white font-bold">{review.name}</h4>
      <span className="text-xs text-[#d4af37] font-semibold uppercase">{review.position}</span>
    </div>
    <div className="flex text-[#d4af37]" aria-label={`${review.rating} star rating`}>
      {[...Array(review.rating)].map((_, j) => (
        <svg key={j} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  </div>
);

export const Mentor = () => (
  <section className="py-24 bg-white dark:bg-matteBlack transition-colors duration-500 overflow-hidden">
    <div className="max-w-6xl mx-auto px-6 mb-16">
      <h2 className="text-slate-900 dark:text-white text-4xl font-black text-center uppercase tracking-tighter reveal">Community Reviews</h2>
    </div>

    <div className="review-marquee-container relative flex overflow-hidden group">
      <div className="review-marquee-inner flex gap-8 animate-marquee whitespace-nowrap py-10 px-4">
        {[...REVIEWS, ...REVIEWS].map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </div>
    </div>

    <div className="review-marquee-container relative flex overflow-hidden group mt-2">
      <div className="review-marquee-inner flex gap-8 animate-marquee-reverse whitespace-nowrap py-10 px-4">
        {[...REVIEWS, ...REVIEWS].map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </div>
    </div>
  </section>
);
