import { useState } from 'react';
import {
  BACHELOR_COURSES,
  COURSE_INFO,
  EducationLevel,
  VOC_COURSE_INFO,
} from '../data/siteData';

type SyllabusTab = 'outcome' | 'objectives' | 'competencies' | 'description';

const LEVEL_OPTIONS: { id: EducationLevel; label: string }[] = [
  { id: 'ปวช.', label: 'ระดับ ปวช.' },
  { id: 'ปวส.', label: 'ระดับ ปวส.' },
  { id: 'ป.ตรี', label: 'ระดับ ป.ตรี' },
];

export default function CourseSyllabusSection() {
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel>('ปวช.');
  const [selectedBachelorCode, setSelectedBachelorCode] = useState<string>(
    BACHELOR_COURSES[0].code
  );
  const [activeTab, setActiveTab] = useState<SyllabusTab>('objectives');

  const handleLevelChange = (level: EducationLevel) => {
    setSelectedLevel(level);
    if (level === 'ปวส.' && activeTab === 'outcome') {
      setActiveTab('objectives');
    } else if (
      level === 'ป.ตรี' &&
      activeTab !== 'competencies' &&
      activeTab !== 'description'
    ) {
      setActiveTab('competencies');
    }
  };

  const activeBachelorCourse =
    BACHELOR_COURSES.find((c) => c.code === selectedBachelorCode) ??
    BACHELOR_COURSES[0];

  const vocSpecs = [
    { label: 'รหัสวิชา', value: VOC_COURSE_INFO.code, mono: true },
    { label: 'รายวิชา', value: VOC_COURSE_INFO.name, mono: false },
    { label: 'ชื่อภาษาอังกฤษ', value: VOC_COURSE_INFO.nameEn, mono: false },
    { label: 'ท-ป-น', value: VOC_COURSE_INFO.structure, mono: true },
    { label: 'จำนวนหน่วยกิต', value: VOC_COURSE_INFO.credits, mono: false },
    { label: 'จำนวนคาบ', value: VOC_COURSE_INFO.hoursPerWeek, mono: false },
    { label: 'ระดับชั้น', value: VOC_COURSE_INFO.level, mono: false },
    { label: 'สาขาวิชา', value: VOC_COURSE_INFO.major, mono: false },
    { label: 'อ้างอิงมาตรฐาน', value: VOC_COURSE_INFO.standardRef, mono: false },
  ];

  const highVocSpecs = [
    { label: 'รหัสวิชา', value: COURSE_INFO.code, mono: true },
    { label: 'รายวิชา', value: COURSE_INFO.name, mono: false },
    { label: 'จำนวนหน่วยกิต', value: COURSE_INFO.credits, mono: false },
    { label: 'จำนวนคาบ', value: COURSE_INFO.hoursPerWeek, mono: false },
    { label: 'หมวดวิชา', value: COURSE_INFO.category, mono: false },
    { label: 'กลุ่มวิชา', value: COURSE_INFO.group, mono: false },
    { label: 'ระดับชั้น', value: COURSE_INFO.level, mono: false },
    { label: 'สาขาวิชา', value: COURSE_INFO.major, mono: false },
  ];

  const bachelorSpecs = [
    { label: 'รหัสวิชา', value: activeBachelorCourse.code, mono: true },
    { label: 'รายวิชา', value: activeBachelorCourse.name, mono: false },
    { label: 'ชื่อภาษาอังกฤษ', value: activeBachelorCourse.nameEn, mono: false },
    { label: 'น (ท-ป-ศ)', value: activeBachelorCourse.structure, mono: true },
    { label: 'จำนวนหน่วยกิต', value: activeBachelorCourse.credits, mono: false },
    {
      label: 'การจัดการเรียนรู้',
      value: activeBachelorCourse.hoursBreakdown,
      mono: false,
    },
    { label: 'ระดับชั้น', value: activeBachelorCourse.level, mono: false },
    { label: 'สาขาวิชา', value: activeBachelorCourse.major, mono: false },
  ];

  const activeSpecs =
    selectedLevel === 'ปวช.'
      ? vocSpecs
      : selectedLevel === 'ปวส.'
        ? highVocSpecs
        : bachelorSpecs;

  const activeHeading =
    selectedLevel === 'ปวช.'
      ? `${VOC_COURSE_INFO.code} ${VOC_COURSE_INFO.name}`
      : selectedLevel === 'ปวส.'
        ? `${COURSE_INFO.code} ${COURSE_INFO.name}`
        : `${activeBachelorCourse.code} ${activeBachelorCourse.name}`;

  const activeLevelLabel =
    selectedLevel === 'ปวช.'
      ? VOC_COURSE_INFO.level
      : selectedLevel === 'ปวส.'
        ? COURSE_INFO.level
        : `ระดับปริญญาตรี · สาขาวิชา${activeBachelorCourse.major}`;

  const activeObjectives =
    selectedLevel === 'ปวช.' ? VOC_COURSE_INFO.objectives : COURSE_INFO.objectives;

  const activeCompetencies =
    selectedLevel === 'ปวช.'
      ? VOC_COURSE_INFO.competencies
      : selectedLevel === 'ปวส.'
        ? COURSE_INFO.competencies
        : activeBachelorCourse.competencies;

  const activeDescriptionParagraphs =
    selectedLevel === 'ปวช.'
      ? [VOC_COURSE_INFO.description]
      : selectedLevel === 'ปวส.'
        ? [COURSE_INFO.description]
        : activeBachelorCourse.descriptionParagraphs;

  const contentTabs: { id: SyllabusTab; label: string }[] =
    selectedLevel === 'ปวช.'
      ? [
          { id: 'outcome', label: 'ผลลัพธ์การเรียนรู้' },
          { id: 'objectives', label: 'จุดประสงค์รายวิชา' },
          { id: 'competencies', label: 'สมรรถนะรายวิชา' },
          { id: 'description', label: 'คำอธิบายรายวิชา' },
        ]
      : selectedLevel === 'ปวส.'
        ? [
            { id: 'objectives', label: 'จุดประสงค์รายวิชา' },
            { id: 'competencies', label: 'สมรรถนะรายวิชา' },
            { id: 'description', label: 'คำอธิบายรายวิชา' },
          ]
        : [
            { id: 'competencies', label: 'สมรรถนะรายวิชา' },
            { id: 'description', label: 'คำอธิบายรายวิชา' },
          ];

  return (
    <section id="course" className="scroll-mt-20 bg-slate-50 border-b border-slate-200/80">
      <div className="hero-pattern text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              ข้อมูลรายวิชาโครงงาน
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              รายละเอียดมาตรฐานหลักสูตรรายวิชาโครงงานและโครงการ ระดับ ปวช., ปวส.
              และระดับปริญญาตรี สาขาวิชาเทคโนโลยีไฟฟ้า
            </p>
          </div>

          <div
            role="tablist"
            aria-label="เลือกระดับหลักสูตรรายวิชาโครงงาน"
            className="flex md:inline-flex items-center p-1 bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl w-full md:w-auto"
          >
            {LEVEL_OPTIONS.map((option) => {
              const isActive = selectedLevel === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleLevelChange(option.id)}
                  className={`flex-1 md:flex-none min-h-[40px] sm:min-h-[38px] px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-brand-900 shadow-sm'
                      : 'text-blue-50 hover:bg-white/10'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-8 lg:pb-16 space-y-6">
        {selectedLevel === 'ป.ตรี' && (
          <div className="overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="เลือกรายวิชาโครงการระดับปริญญาตรี"
              className="flex sm:inline-flex items-center gap-2 min-w-max"
            >
              {BACHELOR_COURSES.map((course) => {
                const isActive = selectedBachelorCode === course.code;
                return (
                  <button
                    key={course.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedBachelorCode(course.code)}
                    className={`min-h-[44px] px-4 py-2 text-sm rounded-xl border transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                      isActive
                        ? 'bg-gradient-to-br from-brand-700 to-brand-600 text-white border-brand-700 font-semibold shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200/80 hover:border-brand-300 hover:text-brand-700 shadow-sm'
                    }`}
                  >
                    <span className="font-mono text-xs sm:text-sm tabular-nums">
                      {course.code}
                    </span>
                    <span aria-hidden="true" className="opacity-50">
                      ·
                    </span>
                    <span>{course.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="font-display text-lg sm:text-xl font-bold text-brand-950">
                {activeHeading}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-brand-700">
                {activeLevelLabel}
              </p>
            </div>

            <dl className="divide-y divide-slate-200/80 border-t border-slate-200/80">
              {activeSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3.5 last:pb-0 grid grid-cols-1 min-[420px]:grid-cols-12 gap-1 min-[420px]:gap-4 items-baseline text-sm"
                >
                  <dt className="min-[420px]:col-span-5 text-slate-500">
                    {spec.label}
                  </dt>
                  <dd
                    className={`min-[420px]:col-span-7 text-brand-950 font-medium ${
                      spec.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto no-scrollbar border-b border-slate-200/80 px-4 sm:px-6">
              <div
                role="tablist"
                aria-label="รายละเอียดหลักสูตรรายวิชาโครงงาน"
                className="flex flex-nowrap gap-1 sm:gap-2 min-w-max"
              >
                {contentTabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[48px] px-3.5 sm:px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 -mb-px ${
                        isActive
                          ? 'border-brand-600 text-brand-700'
                          : 'border-transparent text-slate-500 hover:text-brand-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 sm:p-8 min-h-[260px] sm:min-h-[300px]">
              {activeTab === 'outcome' && selectedLevel === 'ปวช.' && (
                <div className="space-y-4">
                  <h4 className="font-display text-base sm:text-lg font-bold text-brand-950">
                    ผลลัพธ์การเรียนรู้ระดับรายวิชา
                  </h4>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.9] max-w-prose">
                    {VOC_COURSE_INFO.learningOutcome}
                  </p>
                </div>
              )}

              {activeTab === 'objectives' && selectedLevel !== 'ป.ตรี' && (
                <div className="space-y-4 sm:space-y-5">
                  <h4 className="font-display text-base sm:text-lg font-bold text-brand-950">
                    จุดประสงค์รายวิชา (เพื่อให้)
                  </h4>
                  <ol className="divide-y divide-slate-200/80">
                    {activeObjectives.map((text, index) => (
                      <li
                        key={index}
                        className="py-4 first:pt-0 last:pb-0 flex gap-3 sm:gap-4"
                      >
                        <span className="font-mono text-sm font-semibold text-brand-600 tabular-nums shrink-0 mt-0.5">
                          0{index + 1}
                        </span>
                        <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.75]">
                          {text}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === 'competencies' && (
                <div className="space-y-4 sm:space-y-5">
                  <h4 className="font-display text-base sm:text-lg font-bold text-brand-950">
                    สมรรถนะรายวิชา
                  </h4>
                  <ol className="divide-y divide-slate-200/80">
                    {activeCompetencies.map((text, index) => (
                      <li
                        key={index}
                        className="py-3.5 first:pt-0 last:pb-0 flex gap-3 sm:gap-4"
                      >
                        <span className="font-mono text-sm font-semibold text-brand-600 tabular-nums shrink-0 mt-0.5">
                          0{index + 1}
                        </span>
                        <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.75]">
                          {text}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === 'description' && (
                <div className="space-y-4">
                  <h4 className="font-display text-base sm:text-lg font-bold text-brand-950">
                    คำอธิบายรายวิชา
                  </h4>
                  <div className="space-y-4 max-w-prose">
                    {activeDescriptionParagraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm sm:text-[15px] text-slate-700 leading-[1.9]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
