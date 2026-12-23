import { ArrowUpRight, FileSpreadsheet, Mail } from 'lucide-react';
import { SITE_INFO, SUBMISSION_FORMS_2569 } from '../data/siteData';

export default function SubmissionAndOverviewSection() {
  return (
    <section id="submit" className="scroll-mt-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-950 leading-snug">
                แบบฟอร์มส่งโครงงาน
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600 max-w-prose">
                นักเรียน นักศึกษา สามารถเลือกรายการแบบฟอร์มตามระดับชั้นของตนเองเพื่อบันทึกข้อมูลโครงงาน
                รายชื่อสมาชิก และแนบเอกสารที่เกี่ยวข้องผ่าน Google Forms อย่างเป็นทางการของแผนก
              </p>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">
              {SUBMISSION_FORMS_2569.map((form) => (
                <div
                  key={form.level}
                  className="py-5 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-md">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-brand-950">
                      {form.level === 'ป.ตรี'
                        ? `ส่งข้อมูลโครงการ ระดับ ${form.level}`
                        : `ส่งข้อมูลโครงงาน ระดับ ${form.level}`}
                    </h3>
                    <p className="text-xs font-medium text-brand-700">
                      {form.fullLabel}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed pt-1">
                      {form.description}
                    </p>
                  </div>
                  {form.url ? (
                    <a
                      href={form.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 sm:self-center"
                    >
                      <FileSpreadsheet className="w-4 h-4 shrink-0" />
                      เปิดแบบฟอร์ม
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                  ) : (
                    <a
                      href={`mailto:${SITE_INFO.contact.email}?subject=${encodeURIComponent(`สอบถามลิงก์ส่งโครงงานระดับ ${form.level}`)}`}
                      className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-medium text-brand-700 bg-brand-50 border border-brand-200 hover:bg-brand-100 rounded-xl transition-colors whitespace-nowrap shrink-0 sm:self-center"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      รอแนบลิงก์ฟอร์ม
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-3">
              <h3 className="font-display text-xl font-bold text-brand-950">
                ภาพรวมของการจัดกิจกรรมรายวิชาโครงงาน
              </h3>
              <p className="text-[15px] leading-[1.8] text-slate-600 max-w-prose">
                {SITE_INFO.overviewText}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-5">
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-brand-950">
                  จุดประสงค์ของการจัดทำโครงงาน
                </h3>
                <p className="text-[15px] leading-[1.8] text-slate-600 max-w-prose">
                  {SITE_INFO.objectiveText}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-medium text-brand-700 mb-1">สถานที่จัดแสดง</p>
                  <p className="font-semibold text-brand-950">{SITE_INFO.venue}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-brand-700 mb-1">หลักสูตรที่ครอบคลุม</p>
                  <p className="font-semibold text-brand-950">
                    ระดับ ปวช., ปวส. และ ป.ตรี (เทคโนโลยีไฟฟ้า)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
