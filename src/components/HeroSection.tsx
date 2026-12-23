import { useState } from 'react';
import { ArrowUpRight, Zap } from 'lucide-react';
import { HERO_IMAGE, SITE_INFO, SUBMISSION_FORMS_2569 } from '../data/siteData';
import type { PageId } from './Navbar';

interface HeroSectionProps {
  onNavigate?: (page: PageId, scrollTargetId?: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="scroll-mt-20 hero-pattern text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-9 sm:pt-9 sm:pb-11 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-7 sm:gap-8">
            <div className="space-y-4 sm:space-y-5">
              <p className="text-xs sm:text-sm font-medium text-blue-100 leading-relaxed">
                {SITE_INFO.departmentName}
                <span className="mx-2 text-blue-300/70" aria-hidden="true">
                  ·
                </span>
                {SITE_INFO.collegeName}
              </p>

              <h1 className="font-display font-bold text-white leading-[1.18] tracking-tight text-[clamp(1.875rem,4vw,3.25rem)]">
                {SITE_INFO.title}
                <span className="block text-blue-100 mt-2 text-[clamp(1.25rem,2.4vw,2rem)] font-semibold">
                  สิ่งประดิษฐ์และนวัตกรรมไฟฟ้ากำลัง
                </span>
              </h1>

              <p className="text-[15px] sm:text-base leading-relaxed text-blue-100/90 max-w-xl">
                ศูนย์รวมข้อมูลโครงงาน ฐานข้อมูลรายชื่อโครงงาน แบบฟอร์มส่งผลงาน
                กำหนดการนำเสนอ และรายละเอียดรายวิชาโครงงาน สำหรับนักเรียน นักศึกษา ระดับ ปวช.
                ปวส. และปริญญาตรี
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  href="#database"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('database');
                    }
                  }}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm font-semibold text-brand-900 bg-white hover:bg-brand-50 rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  สืบค้นรายชื่อโครงงาน
                </a>
                <a
                  href={SUBMISSION_FORMS_2569[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 sm:px-5 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  ส่งข้อมูลโครงงาน ระดับ ปวช.
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={SUBMISSION_FORMS_2569[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 sm:px-5 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  ส่งข้อมูลโครงงาน ระดับ ปวส.
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={SUBMISSION_FORMS_2569[2].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 sm:px-5 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  ส่งข้อมูลโครงการ ระดับ ป.ตรี
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <p className="text-xs text-blue-100/80">
                แบบฟอร์มส่งผลงานเชื่อมต่อโดยตรงกับ Google Forms ของแผนกวิชาไฟฟ้ากำลัง
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[380px] rounded-2xl overflow-hidden bg-brand-950 border border-white/20 shadow-lg">
              {!imgError ? (
                <img
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-bottom"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-950 to-brand-700 text-white p-8 text-center">
                  <Zap className="w-10 h-10 mb-3 opacity-80" />
                  <p className="font-display text-lg font-semibold">{SITE_INFO.departmentName}</p>
                  <p className="text-sm text-blue-100 mt-1">{SITE_INFO.collegeName}</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 via-brand-950/40 to-transparent px-4 sm:px-6 py-4 sm:py-5">
                <p className="text-[11px] sm:text-xs text-blue-50 leading-relaxed">
                  ภาพประกอบบรรยากาศการจัดแสดงผลงานทางวิชาการ · {SITE_INFO.venue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
