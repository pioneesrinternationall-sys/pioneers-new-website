import React from 'react';
import { useI18n } from '@/lib/i18n';
import { TrendingUp, Target, BookOpen, Users, CalendarCheck, Award } from 'lucide-react';

/* Illustrative product UI, drawn in HTML/CSS so it stays crisp and bilingual. */

const Bar: React.FC<{ pct: number; tone?: 'gold' | 'teal' | 'blue' }> = ({ pct, tone = 'gold' }) => (
  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
    <div
      className={`grow-bar h-full rounded-full ${
        tone === 'gold'
          ? 'bg-gradient-to-r from-[#EF8616] to-[#FFB460]'
          : tone === 'teal'
          ? 'bg-gradient-to-r from-teal-500 to-emerald-300'
          : 'bg-gradient-to-r from-sky-500 to-indigo-300'
      }`}
      style={{ ['--w' as string]: `${pct}%` } as React.CSSProperties}
    />
  </div>
);

const WindowChrome: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({
  title,
  children,
  className = '',
}) => (
  <div className={`glass-dark overflow-hidden rounded-2xl ${className}`}>
    <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
      <span className="ms-3 truncate text-[11px] font-medium text-slate-400">{title}</span>
    </div>
    {children}
  </div>
);

/** Strategic-planning dashboard used in the hero. */
export const StrategyDashboard: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const objectives = [
    { name: ar ? 'تعزيز رضا المتعاملين' : 'Elevate customer satisfaction', pct: 86, tone: 'gold' as const },
    { name: ar ? 'الحصول على اعتماد ISO 9001' : 'Achieve ISO 9001 certification', pct: 100, tone: 'teal' as const },
    { name: ar ? 'رقمنة الخدمات الرئيسية' : 'Digitise core services', pct: 64, tone: 'blue' as const },
    { name: ar ? 'تطوير كفاءات القيادات' : 'Develop leadership capability', pct: 72, tone: 'gold' as const },
  ];
  const spark = [22, 30, 28, 38, 35, 46, 44, 55, 52, 63, 68, 74];
  const max = 80;
  const pts = spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${40 - (v / max) * 38}`).join(' ');

  return (
    <WindowChrome title={ar ? 'منصة رواد الفكر للتخطيط الاستراتيجي' : 'Pioneers Strategy Platform'} className={className}>
      <div className="grid grid-cols-3 gap-3 p-4">
        {[
          { k: ar ? 'إنجاز الخطة' : 'Plan progress', v: '78%', icon: Target },
          { k: ar ? 'مؤشرات على المسار' : 'KPIs on track', v: '42/48', icon: TrendingUp },
          { k: ar ? 'مبادرات فعّالة' : 'Active initiatives', v: '19', icon: CalendarCheck },
        ].map(({ k, v, icon: Icon }) => (
          <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
            <Icon className="mb-2 h-3.5 w-3.5 text-[#FD9D35]" />
            <div className="font-display text-lg font-bold text-white sm:text-xl">{v}</div>
            <div className="truncate text-[10px] text-slate-400 sm:text-[11px]">{k}</div>
          </div>
        ))}
      </div>

      <div className="mx-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="font-medium text-slate-300">{ar ? 'مؤشر الأداء المؤسسي' : 'Institutional performance index'}</span>
          <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 font-semibold text-emerald-300">+18%</span>
        </div>
        <svg viewBox="0 0 100 42" preserveAspectRatio="none" className="h-16 w-full" style={{ direction: 'ltr' }}>
          <defs>
            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FD9D35" stopOpacity="0.35" />
              <stop offset="1" stopColor="#FD9D35" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,42 ${pts} 100,42`} fill="url(#sparkFill)" />
          <polyline points={pts} fill="none" stroke="#FFB460" strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="draw-line" />
        </svg>
      </div>

      <div className="space-y-3 p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {ar ? 'الأهداف الاستراتيجية' : 'Strategic objectives'}
        </div>
        {objectives.map((o) => (
          <div key={o.name}>
            <div className="mb-1.5 flex justify-between text-[11px]">
              <span className="truncate text-slate-300">{o.name}</span>
              <span className="font-semibold text-white">{o.pct}%</span>
            </div>
            <Bar pct={o.pct} tone={o.tone} />
          </div>
        ))}
      </div>
    </WindowChrome>
  );
};

/** Floating mini-cards that orbit the hero dashboard. */
export const FloatingBadge: React.FC<{
  icon: React.ElementType;
  title: string;
  sub: string;
  className?: string;
}> = ({ icon: Icon, title, sub, className = '' }) => (
  <div className={`glass-dark absolute flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl ${className}`}>
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FD9D35] to-[#FFB460]">
      <Icon className="h-[18px] w-[18px] text-[#022B47]" />
    </div>
    <div>
      <div className="text-[13px] font-semibold text-white">{title}</div>
      <div className="text-[11px] text-slate-400">{sub}</div>
    </div>
  </div>
);

/** Education-system mock used in the products showcase. */
export const EducationMock: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const rows = [
    { c: ar ? 'الصف العاشر - أ' : 'Grade 10 - A', a: 96, g: 'A' },
    { c: ar ? 'الصف التاسع - ب' : 'Grade 9 - B', a: 91, g: 'B+' },
    { c: ar ? 'الصف الثامن - ج' : 'Grade 8 - C', a: 88, g: 'B' },
  ];
  return (
    <WindowChrome title={ar ? 'نظام إدارة التعليم' : 'Education Management System'} className={className}>
      <div className="grid grid-cols-3 gap-3 p-4">
        {[
          { icon: Users, v: '1,240', k: ar ? 'طالب' : 'Students' },
          { icon: BookOpen, v: '86', k: ar ? 'مساق إلكتروني' : 'Courses' },
          { icon: Award, v: '412', k: ar ? 'شهادة صادرة' : 'Certificates' },
        ].map(({ icon: Icon, v, k }) => (
          <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
            <Icon className="mb-2 h-3.5 w-3.5 text-sky-300" />
            <div className="font-display text-lg font-bold text-white">{v}</div>
            <div className="text-[11px] text-slate-400">{k}</div>
          </div>
        ))}
      </div>
      <div className="px-4 pb-4">
        <div className="overflow-hidden rounded-xl border border-white/[0.06]">
          <div className="grid grid-cols-3 bg-white/[0.04] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            <span>{ar ? 'الشعبة' : 'Class'}</span>
            <span>{ar ? 'الحضور' : 'Attendance'}</span>
            <span className="text-end">{ar ? 'المعدل' : 'Average'}</span>
          </div>
          {rows.map((r) => (
            <div key={r.c} className="grid grid-cols-3 items-center border-t border-white/[0.05] px-3 py-2.5 text-[12px]">
              <span className="text-slate-300">{r.c}</span>
              <div className="pe-4">
                <Bar pct={r.a} tone="blue" />
              </div>
              <span className="text-end font-semibold text-white">{r.g}</span>
            </div>
          ))}
        </div>
      </div>
    </WindowChrome>
  );
};

/** Phone + browser frames for the web & app design card. */
export const DevicesMock: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative ${className}`} dir="ltr">
    <div className="glass-dark overflow-hidden rounded-xl">
      <div className="flex gap-1.5 border-b border-white/[0.06] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <div className="space-y-2.5 p-4">
        <div className="h-2 w-1/3 rounded bg-[#FD9D35]/70" />
        <div className="h-4 w-3/4 rounded bg-white/25" />
        <div className="h-4 w-2/3 rounded bg-white/15" />
        <div className="flex gap-2 pt-2">
          <div className="h-6 w-20 rounded-full bg-gradient-to-r from-[#FD9D35] to-[#FFB460]" />
          <div className="h-6 w-16 rounded-full border border-white/20" />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-3">
          <div className="h-12 rounded-lg bg-white/[0.06]" />
          <div className="h-12 rounded-lg bg-white/[0.06]" />
          <div className="h-12 rounded-lg bg-white/[0.06]" />
        </div>
      </div>
    </div>
    <div className="glass-dark absolute -bottom-6 -right-3 w-24 overflow-hidden rounded-[18px] border-2 border-white/15 p-2 shadow-2xl">
      <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/25" />
      <div className="space-y-1.5">
        <div className="h-10 rounded-lg bg-gradient-to-br from-sky-400/50 to-indigo-400/30" />
        <div className="h-1.5 w-3/4 rounded bg-white/25" />
        <div className="h-1.5 w-1/2 rounded bg-white/15" />
        <div className="h-5 rounded-md bg-gradient-to-r from-[#FD9D35] to-[#FFB460]" />
      </div>
    </div>
  </div>
);


