import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export type PageId = 'home' | 'database' | 'schedule' | 'gallery' | 'course';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'หน้าแรก' },
  { id: 'database', label: 'ฐานข้อมูลโครงงาน' },
  { id: 'schedule', label: 'แจ้งข่าวสาร' },
  { id: 'gallery', label: 'ภาพกิจกรรม' },
  { id: 'course', label: 'รายวิชาโครงงาน' },
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-brand-950 via-brand-900 to-brand-700 border-b border-blue-400/30 shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-14 sm:min-h-16 py-2 flex items-center justify-between gap-3 lg:gap-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label={SITE_INFO.shortBrand}
          className="font-display flex flex-col leading-tight text-white hover:text-blue-100 transition-colors min-w-0 shrink"
        >
          <span className="text-[12.5px] sm:text-[14px] lg:text-[15.5px] font-bold tracking-tight">
            ระบบจัดเก็บข้อมูลผลงานนักเรียน นักศึกษา{' '}
          </span>
          <span className="text-[11px] sm:text-[12px] lg:text-[13px] font-medium text-blue-100/90 mt-0.5">
            แผนกช่างไฟฟ้ากำลัง วิทยาลัยเทคนิคขอนแก่น
          </span>
        </a>

        <nav
          aria-label="เมนูหลัก"
          className="hidden md:flex items-center gap-0.5 lg:gap-1.5 xl:gap-2 text-[14.5px] lg:text-[16.25px] xl:text-[17.5px] font-medium overflow-x-auto no-scrollbar shrink-0"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`px-2 lg:px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-brand-950 font-semibold shadow-sm'
                    : 'text-blue-50/95 hover:text-white hover:bg-white/15'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="responsive-nav-drawer"
          aria-label={mobileOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-white bg-white/15 hover:bg-white/25 border border-white/25 transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="responsive-nav-drawer"
          aria-label="เมนูมือถือ"
          className="md:hidden bg-white border-t border-slate-200 px-4 sm:px-6 py-3 shadow-lg max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center min-h-[48px] px-3 rounded-xl text-base border-b border-slate-100 last:border-b-0 transition-colors ${
                    isActive
                      ? 'font-semibold text-brand-700 bg-brand-50'
                      : 'font-medium text-slate-700 hover:text-brand-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
