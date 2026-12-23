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
      if (window.innerWidth >= 1024) setMobileOpen(false);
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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-brand-950 whitespace-nowrap shrink-0"
        >
          {SITE_INFO.shortBrand}
        </a>

        <nav
          aria-label="เมนูหลัก"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-brand-700 border-brand-600 font-semibold'
                    : 'text-slate-600 border-transparent hover:text-brand-700 hover:border-brand-300'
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
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="responsive-nav-drawer"
          aria-label="เมนูมือถือและแท็บเล็ต"
          className="lg:hidden bg-white border-t border-slate-200 px-4 sm:px-6 py-3 shadow-lg max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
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
