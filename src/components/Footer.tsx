import { ArrowUpRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import type { PageId } from './Navbar';
import VisitorStats from './VisitorStats';

interface FooterProps {
  onNavigate?: (page: PageId, scrollTargetId?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    scrollTargetId?: string
  ) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(page, scrollTargetId);
  };

  return (
    <footer className="bg-brand-950 text-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/15">
          <div className="sm:col-span-2 lg:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold text-white">
              {SITE_INFO.departmentName}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {SITE_INFO.collegeName}
              <br />
              {SITE_INFO.venue}
            </p>
            <VisitorStats />
          </div>

          <div className="lg:col-span-4 space-y-3 text-sm">
            <p className="font-display font-semibold text-white">ข้อมูลติดต่อ</p>
            <p className="text-slate-300">
              ผู้ดูแลระบบ: {SITE_INFO.contact.author}
            </p>
            <p>
              <a
                href={`mailto:${SITE_INFO.contact.email}`}
                className="inline-block py-0.5 text-slate-200 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors break-all"
              >
                {SITE_INFO.contact.email}
              </a>
            </p>
            <div className="text-slate-300 tabular-nums leading-relaxed flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>โทร.</span>
              <a
                href="tel:043221290"
                className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white"
              >
                043-221290
              </a>
              <span aria-hidden="true">,</span>
              <a
                href="tel:043222738"
                className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white"
              >
                043-222738
              </a>
              <span aria-hidden="true">,</span>
              <a
                href="tel:043222065,8002"
                className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white"
              >
                043-222065 ต่อ 8002
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm">
            <p className="font-display font-semibold text-white">เมนูนำทาง</p>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleNav(e, 'home')}
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  หน้าแรก
                </a>
              </li>
              <li>
                <a
                  href="#database"
                  onClick={(e) => handleNav(e, 'database')}
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  ฐานข้อมูลโครงงาน
                </a>
              </li>
              <li>
                <a
                  href="#submit"
                  onClick={(e) => handleNav(e, 'home', 'submit')}
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  ส่งโครงงาน
                </a>
              </li>
              <li>
                <a
                  href="#schedule"
                  onClick={(e) => handleNav(e, 'schedule')}
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  แจ้งข่าวสาร
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => handleNav(e, 'gallery')}
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  ภาพกิจกรรม
                </a>
              </li>
              <li>
                <a
                  href="#course"
                  onClick={(e) => handleNav(e, 'course')}
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  รายวิชาโครงงาน (ปวช. / ปวส. / ป.ตรี)
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.originalSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-0.5 hover:text-white transition-colors"
                >
                  เว็บไซต์ Google Sites ต้นฉบับ
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>{SITE_INFO.contact.copyright}</p>
          <p>ปรับปรุงการแสดงผลสำหรับทุกอุปกรณ์ (PC, Tablet, Smartphone)</p>
        </div>
      </div>
    </footer>
  );
}
