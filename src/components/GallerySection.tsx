import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/siteData';

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const visibleItems = GALLERY_ITEMS;

  const activeItem: GalleryItem | null =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visibleItems.length]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || visibleItems.length < 2) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) {
      setActiveIndex((prev) =>
        prev === null ? null : (prev + 1) % visibleItems.length
      );
    } else {
      setActiveIndex((prev) =>
        prev === null
          ? null
          : (prev - 1 + visibleItems.length) % visibleItems.length
      );
    }
  };

  return (
    <section id="gallery" className="scroll-mt-20 bg-slate-50 border-b border-slate-200/80">
      <div className="hero-pattern text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
            ภาพรวมบรรยากาศและนวัตกรรม
          </h2>
          <p className="mt-2 text-sm sm:text-base text-blue-100/90 max-w-2xl">
            ภาพประกอบบรรยากาศการเรียนการสอนและโครงงานไฟฟ้ากำลัง
            สามารถเปลี่ยนเป็นภาพถ่ายกิจกรรมจริงของแผนกได้ตามต้องการ
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-8 lg:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {visibleItems.map((item, idx) => {
            const hasFailed = Boolean(failedImages[item.id]);
            return (
              <figure
                key={item.id}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`เปิดดูภาพขนาดใหญ่: ${item.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-offset-[-2px]"
                >
                  {!hasFailed ? (
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center">
                      <ImageIcon className="w-8 h-8 mb-2 opacity-60" />
                      <span className="text-sm font-medium text-slate-700">
                        {item.title}
                      </span>
                    </div>
                  )}
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-brand-950/75 text-white text-xs font-medium opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                    ขยายดูภาพ
                  </span>
                </button>

                <figcaption className="p-5 sm:p-6 space-y-2">
                  <p className="text-xs font-medium text-brand-700">{item.category}</p>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-brand-950">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-brand-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 lg:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[92dvh] bg-white rounded-2xl overflow-y-auto shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-200 shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-brand-700">{activeItem.category}</p>
                <h3 className="font-display text-sm sm:text-base font-semibold text-brand-950 truncate">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="ปิดหน้าต่างแสดงภาพ"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative bg-slate-900 aspect-[4/3] max-h-[65dvh] w-full flex items-center justify-center shrink-0 select-none"
            >
              <img
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="ภาพก่อนหน้า"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-brand-950/70 hover:bg-brand-900 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % visibleItems.length)
                    }
                    aria-label="ภาพถัดไป"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-brand-950/70 hover:bg-brand-900 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 sm:px-6 py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-600">
              <p className="leading-relaxed">{activeItem.caption}</p>
              <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                {activeIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
