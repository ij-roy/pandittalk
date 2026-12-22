import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { usePanditStore } from '../store/usePanditStore';
import {
  fetchPanditWeeklyAvailability,
  savePanditWeeklyAvailability,
} from '../lib/api';
import {
  applyTheme,
  DAY_LABELS,
  formatOnlineDuration,
  loadWorkspacePrefs,
  saveWorkspacePrefs,
  tickOnlineSeconds,
  type WorkspacePrefs,
} from '../lib/workspacePrefs';
import type {
  PanditWeeklyAvailability,
  PanditWeeklyAvailabilityDay,
} from '../types';
import { getISTYmd } from '../lib/format';
import styles from './Profile.module.css';

export function Profile() {
  const panditName = usePanditStore((s) => s.panditName);
  const isOnline = usePanditStore((s) => s.isOnline);
  const panditId = usePanditStore((s) => s.panditId);
  const [prefs, setPrefs] = useState<WorkspacePrefs>(() => loadWorkspacePrefs());
  const [savedFlash, setSavedFlash] = useState(false);
  const [availability, setAvailability] =
    useState<PanditWeeklyAvailability | null>(null);
  const [availabilityLoading, setAvailabilityLoading] = useState(true);
  const [availabilitySaving, setAvailabilitySaving] = useState(false);
  const [availabilityError, setAvailabilityError] = useState('');
  const [availabilitySaved, setAvailabilitySaved] = useState(false);

  useEffect(() => {
    applyTheme(prefs.theme);
  }, [prefs.theme]);

  useEffect(() => {
    const ymd = getISTYmd();
    setPrefs((prev) => {
      const next = tickOnlineSeconds(prev, ymd);
      if (isOnline && !next.onlineStartedAt) {
        return { ...next, onlineStartedAt: Date.now() };
      }
      if (!isOnline && next.onlineStartedAt) {
        const closed = tickOnlineSeconds(
          { ...next, onlineStartedAt: next.onlineStartedAt },
          ymd,
        );
        return { ...closed, onlineStartedAt: null };
      }
      return next;
    });
  }, [isOnline]);

  function updatePrefs(patch: Partial<WorkspacePrefs>) {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      saveWorkspacePrefs(next);
      setSavedFlash(true);
      window.setTimeout(() => setSavedFlash(false), 1200);
      return next;
    });
  }

  const loadAvailability = useCallback(async () => {
    setAvailabilityLoading(true);
    setAvailabilityError('');
    try {
      setAvailability(await fetchPanditWeeklyAvailability());
    } catch {
      setAvailabilityError('Could not load your booking hours. Please try again.');
    } finally {
      setAvailabilityLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAvailability();
  }, [loadAvailability]);

  function updateAvailabilityDay(
    dayOfWeek: number,
    patch: Partial<PanditWeeklyAvailabilityDay>,
  ) {
    setAvailability((current) =>
      current
        ? {
            days: current.days.map((day) =>
              day.dayOfWeek === dayOfWeek ? { ...day, ...patch } : day,
            ),
          }
        : current,
    );
    setAvailabilitySaved(false);
  }

  async function saveAvailability() {
    if (!availability) return;
    setAvailabilitySaving(true);
    setAvailabilityError('');
    setAvailabilitySaved(false);
    try {
      setAvailability(await savePanditWeeklyAvailability(availability));
      setAvailabilitySaved(true);
    } catch {
      setAvailabilityError(
        'Could not save your booking hours. Check enabled days and try again.',
      );
    } finally {
      setAvailabilitySaving(false);
    }
  }

  return (
    <AppShell>
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Profile &amp; availability</h1>
            <p className={styles.subtitle}>
              Shape how you show up for seekers and set the hours customers can
              book.
            </p>
          </div>
          {savedFlash ? <p className={styles.saved}>Saved</p> : null}
        </header>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Account</h2>
          <dl className={styles.fields}>
            <div>
              <dt>Display name</dt>
              <dd>{panditName || '—'}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className={isOnline ? styles.online : styles.offline}>
                {isOnline ? 'Online for Chat Now' : 'Offline'}
              </dd>
            </div>
            <div>
              <dt>Presence today</dt>
              <dd>{formatOnlineDuration(prefs.onlineSecondsToday)}</dd>
            </div>
            <div>
              <dt>Pandit ID</dt>
              <dd className={styles.mono}>{panditId || '—'}</dd>
            </div>
          </dl>
          <p className={styles.hint}>
            Manage clients on the{' '}
            <Link to="/clients" className={styles.link}>
              Clients
            </Link>{' '}
            page.
          </p>
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Booking availability</h2>
          <p className={styles.hint}>
            Set the recurring hours customers can book. Times use India Standard
            Time (IST). The schedule is saved to PanditTalk.
          </p>
          {availabilityLoading ? (
            <p className={styles.hint} role="status">Loading saved hours…</p>
          ) : availability ? (
            <>
              <div className={styles.hoursList}>
                {DAY_LABELS.map(({ label, dayOfWeek }) => {
                  const day = availability.days.find(
                    (item) => item.dayOfWeek === dayOfWeek,
                  );
                  if (!day) return null;
                  return (
                    <div key={dayOfWeek} className={styles.hourRow}>
                      <label className={styles.dayToggle}>
                        <input
                          type="checkbox"
                          checked={day.enabled}
                          disabled={availabilitySaving}
                          onChange={(e) =>
                            updateAvailabilityDay(dayOfWeek, {
                              enabled: e.target.checked,
                            })
                          }
                        />
                        <span>{label}</span>
                      </label>
                      <input
                        type="time"
                        className={styles.time}
                        aria-label={`${label} start time`}
                        value={day.start}
                        disabled={!day.enabled || availabilitySaving}
                        onChange={(e) =>
                          updateAvailabilityDay(dayOfWeek, {
                            start: e.target.value,
                          })
                        }
                      />
                      <span className={styles.to}>to</span>
                      <input
                        type="time"
                        className={styles.time}
                        aria-label={`${label} end time`}
                        value={day.end}
                        disabled={!day.enabled || availabilitySaving}
                        onChange={(e) =>
                          updateAvailabilityDay(dayOfWeek, {
                            end: e.target.value,
                          })
                        }
                      />
                    </div>
                  );
                })}
              </div>
              <p className={styles.hint}>
                Scheduled sessions include the platform’s 5-minute gap after each
                booking. Your Online status separately controls live Chat Now.
              </p>
              <div className={styles.availabilityActions}>
                <button
                  type="button"
                  className="btn btnPrimary"
                  disabled={availabilitySaving}
                  onClick={() => void saveAvailability()}
                >
                  {availabilitySaving ? 'Saving…' : 'Save booking hours'}
                </button>
                {availabilitySaved ? (
                  <span className={styles.saved} role="status">
                    Saved for customers
                  </span>
                ) : null}
              </div>
            </>
          ) : null}
          {availabilityError ? (
            <div className={styles.availabilityError} role="alert">
              <span>{availabilityError}</span>
              {!availability && !availabilityLoading ? (
                <button
                  type="button"
                  className="btn btnSecondary"
                  onClick={() => void loadAvailability()}
                >
                  Try again
                </button>
              ) : null}
            </div>
          ) : null}
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Reminders &amp; alerts</h2>
          <label className={styles.fieldLabel}>
            Reminder lead time
            <select
              className={styles.select}
              value={prefs.reminderLeadMinutes}
              onChange={(e) =>
                updatePrefs({ reminderLeadMinutes: Number(e.target.value) })
              }
            >
              {[5, 10, 15, 30].map((m) => (
                <option key={m} value={m}>
                  {m} minutes before
                </option>
              ))}
            </select>
          </label>
          <label className={styles.checkRow}>
            <input
              type="checkbox"
              checked={prefs.soundAlerts}
              onChange={(e) => updatePrefs({ soundAlerts: e.target.checked })}
            />
            Play a soft sound for new session requests
          </label>
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Appearance</h2>
          <div className={styles.themeRow}>
            <button
              type="button"
              className={`${styles.themeBtn} ${
                prefs.theme === 'light' ? styles.themeActive : ''
              }`}
              onClick={() => updatePrefs({ theme: 'light' })}
            >
              Light
            </button>
            <button
              type="button"
              className={`${styles.themeBtn} ${
                prefs.theme === 'dark' ? styles.themeActive : ''
              }`}
              onClick={() => updatePrefs({ theme: 'dark' })}
            >
              Dark
            </button>
          </div>
        </section>

        <p className={styles.footerLinks}>
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/contact">Contact</Link>
        </p>
      </main>
    </AppShell>
  );
}
