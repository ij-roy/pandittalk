const PREFS_KEY = 'pt-workspace-prefs-v1';

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type WorkspacePrefs = {
  reminderLeadMinutes: number;
  theme: 'light' | 'dark';
  onlineStartedAt: number | null;
  onlineSecondsToday: number;
  onlineDayYmd: string;
  soundAlerts: boolean;
  celebratedMilestones: number[];
  noShowBookingIds: string[];
};

export const DAY_LABELS: { key: DayKey; label: string; dayOfWeek: number }[] = [
  { key: 'mon', label: 'Monday', dayOfWeek: 1 },
  { key: 'tue', label: 'Tuesday', dayOfWeek: 2 },
  { key: 'wed', label: 'Wednesday', dayOfWeek: 3 },
  { key: 'thu', label: 'Thursday', dayOfWeek: 4 },
  { key: 'fri', label: 'Friday', dayOfWeek: 5 },
  { key: 'sat', label: 'Saturday', dayOfWeek: 6 },
  { key: 'sun', label: 'Sunday', dayOfWeek: 0 },
];

function defaultPrefs(): WorkspacePrefs {
  return {
    reminderLeadMinutes: 10,
    theme: 'light',
    onlineStartedAt: null,
    onlineSecondsToday: 0,
    onlineDayYmd: '',
    soundAlerts: true,
    celebratedMilestones: [],
    noShowBookingIds: [],
  };
}

export function loadWorkspacePrefs(): WorkspacePrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return defaultPrefs();
    return { ...defaultPrefs(), ...(JSON.parse(raw) as Partial<WorkspacePrefs>) };
  } catch {
    return defaultPrefs();
  }
}

export function saveWorkspacePrefs(prefs: WorkspacePrefs): void {
  window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

export function applyTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme;
}

export function tickOnlineSeconds(prefs: WorkspacePrefs, ymd: string, now = Date.now()): WorkspacePrefs {
  let next = { ...prefs };
  if (next.onlineDayYmd !== ymd) {
    next = {
      ...next,
      onlineDayYmd: ymd,
      onlineSecondsToday: 0,
      onlineStartedAt: next.onlineStartedAt ? now : null,
    };
  }
  if (next.onlineStartedAt) {
    const delta = Math.max(0, Math.floor((now - next.onlineStartedAt) / 1000));
    next = {
      ...next,
      onlineSecondsToday: next.onlineSecondsToday + delta,
      onlineStartedAt: now,
    };
  }
  return next;
}

export function formatOnlineDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h <= 0) return `${m}m online today`;
  return `${h}h ${m}m online today`;
}
