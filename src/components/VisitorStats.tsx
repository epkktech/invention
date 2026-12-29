import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

interface StatsData {
  today: number | null;
  month: number | null;
  total: number | null;
}

const API_BASE = 'https://countapi.mileshilliard.com/api/v1';
const NAMESPACE = 'kktech-ep-invention';
const CACHE_KEY = 'kktech_ep_visitor_stats_cache_v1';

function getBangkokDateKeys(): { dayKey: string; monthKey: string } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';

  return {
    dayKey: `${year}-${month}-${day}`,
    monthKey: `${year}-${month}`,
  };
}

async function fetchCounter(
  key: string,
  action: 'hit' | 'get',
  signal: AbortSignal
): Promise<number | null> {
  try {
    const res = await fetch(`${API_BASE}/${action}/${encodeURIComponent(key)}`, {
      signal,
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: number | string };
    const parsed = Number(data?.value);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function readCachedStats(): StatsData | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StatsData>;
    return {
      today: typeof parsed.today === 'number' ? parsed.today : null,
      month: typeof parsed.month === 'number' ? parsed.month : null,
      total: typeof parsed.total === 'number' ? parsed.total : null,
    };
  } catch {
    return null;
  }
}

function writeCachedStats(stats: StatsData) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage errors (e.g., private browsing quota)
  }
}

function formatCount(value: number | null, loading: boolean): string {
  if (value !== null) return value.toLocaleString('th-TH');
  return loading ? '...' : '—';
}

export default function VisitorStats() {
  const [stats, setStats] = useState<StatsData>({
    today: null,
    month: null,
    total: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const { dayKey, monthKey } = getBangkokDateKeys();
    const sessionFlag = `kktech_ep_visit_counted_${dayKey}`;

    const alreadyCounted = (() => {
      try {
        return window.sessionStorage.getItem(sessionFlag) === '1';
      } catch {
        return false;
      }
    })();

    const action: 'hit' | 'get' = alreadyCounted ? 'get' : 'hit';

    (async () => {
      const [today, month, total] = await Promise.all([
        fetchCounter(`${NAMESPACE}-day-${dayKey}`, action, controller.signal),
        fetchCounter(`${NAMESPACE}-month-${monthKey}`, action, controller.signal),
        fetchCounter(`${NAMESPACE}-total-visits`, action, controller.signal),
      ]);

      if (controller.signal.aborted) return;

      const hasAnyLive = today !== null || month !== null || total !== null;
      if (hasAnyLive) {
        if (action === 'hit') {
          try {
            window.sessionStorage.setItem(sessionFlag, '1');
          } catch {
            // Ignore storage errors
          }
        }
        const next: StatsData = { today, month, total };
        setStats(next);
        writeCachedStats(next);
      } else {
        const cached = readCachedStats();
        if (cached) setStats(cached);
      }
      setLoading(false);
    })();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="mt-5 max-w-sm rounded-xl bg-white/[0.06] border border-white/15 px-4 py-3.5">
      <div className="flex items-center gap-2 text-xs font-medium text-blue-100/90 mb-3">
        <Eye className="w-4 h-4 text-blue-300 shrink-0" />
        <span>สถิติการเข้าชมเว็บไซต์</span>
      </div>
      <div className="grid grid-cols-3 divide-x divide-white/15 text-center">
        <div className="pr-2">
          <p className="font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
            {formatCount(stats.today, loading)}
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5">วันนี้</p>
        </div>
        <div className="px-2">
          <p className="font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
            {formatCount(stats.month, loading)}
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5">เดือนนี้</p>
        </div>
        <div className="pl-2">
          <p className="font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
            {formatCount(stats.total, loading)}
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5">ทั้งหมด</p>
        </div>
      </div>
    </div>
  );
}
