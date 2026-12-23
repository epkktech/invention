import { CalendarDays, MapPin } from 'lucide-react';
import { ANNOUNCEMENT_EVENT } from '../data/siteData';

export default function EventScheduleSection() {
  return (
    <section id="schedule" className="scroll-mt-20 bg-slate-50 border-b border-slate-200/80">
      <div className="hero-pattern text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug max-w-3xl">
            {ANNOUNCEMENT_EVENT.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-blue-100/90">
            {ANNOUNCEMENT_EVENT.subHeading}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-8 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-5">
            <h3 className="font-display text-lg font-bold text-brand-950">
              ข้อมูลการจัดงาน
            </h3>

            <dl className="divide-y divide-slate-200/80 border-t border-slate-200/80 text-sm">
              <div className="py-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-50 border border-brand-200 text-brand-700 flex items-center justify-center shrink-0">
                  <CalendarDays className="w-4 h-4" />
                </div>
                <div>
                  <dt className="text-xs text-slate-500">วันที่จัดกิจกรรม</dt>
                  <dd className="font-semibold text-brand-950 mt-0.5">
                    {ANNOUNCEMENT_EVENT.dateLabel}
                  </dd>
                </div>
              </div>
              <div className="pt-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-50 border border-brand-200 text-brand-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <dt className="text-xs text-slate-500">สถานที่จัดงาน</dt>
                  <dd className="font-semibold text-brand-950 mt-0.5">
                    {ANNOUNCEMENT_EVENT.locationLabel}
                  </dd>
                </div>
              </div>
            </dl>

            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              {ANNOUNCEMENT_EVENT.note}
            </p>
          </div>

          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
            <ol className="divide-y divide-slate-200/80">
              {ANNOUNCEMENT_EVENT.schedule.map((item, idx) => (
                <li
                  key={`${item.time}-${idx}`}
                  className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-sm font-semibold text-brand-700 tabular-nums sm:whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                  <div className="sm:col-span-8 space-y-1">
                    <h4 className="font-display text-base sm:text-[17px] font-semibold text-brand-950">
                      {item.title}
                    </h4>
                    {item.detail && (
                      <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
