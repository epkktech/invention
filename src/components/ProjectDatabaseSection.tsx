import { useEffect, useState } from 'react';
import { ExternalLink, Mail, RefreshCw } from 'lucide-react';
import {
  EducationLevel,
  PROJECT_DATABASES,
  SITE_INFO,
} from '../data/siteData';

const LEVELS: EducationLevel[] = ['ปวช.', 'ปวส.', 'ป.ตรี'];

export default function ProjectDatabaseSection() {
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel>('ปวช.');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const activeDb =
    PROJECT_DATABASES.find(
      (item) => item.year === SITE_INFO.currentAcademicYear && item.level === selectedLevel
    ) ?? PROJECT_DATABASES[0];

  const hasLiveUrl = Boolean(activeDb.scriptUrl);
  const displayTitle = `รายละเอียดโครงงาน · ${activeDb.levelFull}`;

  useEffect(() => {
    setIframeLoaded(false);
  }, [selectedLevel, reloadKey]);

  return (
    <section id="database" className="scroll-mt-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 sm:pt-6 sm:pb-12 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-brand-950 whitespace-nowrap">
              รายชื่อโครงงานนักเรียน นักศึกษา
            </h2>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                ระดับชั้น
              </span>
              <div
                role="tablist"
                aria-label="เลือกระดับชั้น"
                className="flex sm:inline-flex items-center p-1 bg-slate-100 border border-slate-200/80 rounded-xl w-full sm:w-auto"
              >
                {LEVELS.map((level) => {
                  const isActive = selectedLevel === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedLevel(level)}
                      className={`flex-1 sm:flex-none min-h-[40px] sm:min-h-[36px] px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-gradient-to-br from-brand-700 to-brand-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-brand-700'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {hasLiveUrl && (
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-4 h-4 shrink-0" />
                รีเฟรชข้อมูล
              </button>
              <a
                href={activeDb.scriptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">เปิดเต็มจอ</span>
                <span className="hidden sm:inline">เปิดตารางเต็มในแท็บใหม่</span>
              </a>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          {hasLiveUrl ? (
            <div className="relative w-full h-[296vh] min-h-[2160px] sm:h-[312vh] lg:h-[328vh] lg:min-h-[2720px] bg-slate-50">
              {!iframeLoaded && (
                <div className="absolute inset-x-0 top-0 h-[50vh] min-h-[320px] flex flex-col items-center justify-center bg-slate-50 text-slate-600 gap-3 px-6 text-center z-10 pointer-events-none">
                  <div className="w-8 h-8 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
                  <p className="text-sm font-semibold text-brand-950">
                    กำลังเชื่อมต่อฐานข้อมูลโครงงานระดับ {selectedLevel}
                  </p>
                  <p className="text-xs text-slate-500">
                    อาจใช้เวลาสักครู่ในการโหลดรายชื่อจาก Google Sheets
                  </p>
                </div>
              )}

              <iframe
                key={`${activeDb.scriptUrl}-${reloadKey}`}
                src={activeDb.scriptUrl}
                title={displayTitle}
                onLoad={() => setIframeLoaded(true)}
                className="w-full h-full border-0"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-downloads"
              />
            </div>
          ) : (
            <div className="px-6 py-16 sm:py-20 text-center space-y-4 bg-white">
              <p className="font-display text-lg font-semibold text-brand-950">
                พื้นที่สำหรับฐานข้อมูลโครงงานระดับ {selectedLevel}
              </p>
              <a
                href={`mailto:${SITE_INFO.contact.email}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                ติดต่อผู้ดูแลระบบ
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
