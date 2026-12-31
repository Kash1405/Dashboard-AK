import { lazy, Suspense, useEffect, useRef } from "react";
import LockScreen from "./components/LockScreen";
import SyncChip from "./components/SyncChip";
import { Icon } from "./components/ui";
import { legacyDefaultTasks, refreshScheduleTasks, SCHEDULE_TASKS_VERSION, timerRemaining, useDailyReset, useScheduleTasksVersion, useDailyTasks, useFocusDraft, useFocusFlash, useFocusTimer, useSettings, type Tab } from "./lib/data";
import { useCompleteSession } from "./lib/focus";
import { hasToken, syncGoogle, useGcalSettings } from "./lib/gcal";
import { useDriveSync, useSyncMeta } from "./lib/sync";
import { useStored } from "./lib/store";
import { isOverdue, useGoalTable, useSchedule } from "./lib/vault";
import { dateKey, formatDuration, pad, playChime, useNow } from "./lib/utils";
import Advisor from "./tabs/Advisor";
import Experience from "./tabs/Experience";
import Planner from "./tabs/Planner";
import Focus from "./tabs/Focus";
import Goals from "./tabs/Goals";
import Overview from "./tabs/Overview";

// Loaded on first visit: the card library is large.
const Logic = lazy(() => import("./tabs/Logic"));

const tabs: { tab: Tab; icon: string }[] = [
  { tab: "Overview", icon: "grid" },
  { tab: "Focus", icon: "focus" },
  { tab: "Goals", icon: "flag" },
  { tab: "Experience", icon: "briefcase" },
  { tab: "Planner", icon: "flow" },
  { tab: "Logic", icon: "bulb" },
  { tab: "Advisor", icon: "heart" },
];

function Header({ active, setActive, onLock }: { active: Tab; setActive: (tab: Tab) => void; onLock: () => void }) {
  const now = useNow(1000);
  const [settings] = useSettings();
  const [timer] = useFocusTimer();
  const remaining = timerRemaining(timer, now.getTime());
  const initials = settings.name.trim().split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "AK";

  const menu = useRef<HTMLDialogElement>(null);
  const go = (tab: Tab) => {
    menu.current?.close();
    setActive(tab);
  };

  return (
    <>
    <header className="topbar">
      <button className="menu-button" onClick={() => menu.current?.showModal()} aria-label="Open menu" aria-haspopup="dialog"><Icon name="menu" size={22}/></button>
      <div className="brand" onClick={() => setActive("Overview")}>
        <div className="brand-mark"><span>12</span></div>
        <div><strong>KASH</strong><small>PERSONAL COMMAND</small></div>
      </div>
      <span className="current-tab">{active}</span>
      <div className="header-actions">
        {timer.endsAt !== null && active !== "Focus" && (
          <button className="timer-chip" onClick={() => setActive("Focus")}><i/>{pad(Math.floor(remaining / 60))}:{pad(remaining % 60)}</button>
        )}
        <SyncChip/>
        <button className="icon-button" onClick={onLock} aria-label="Lock the dashboard" title="Lock"><Icon name="lock"/></button>
        <div className="avatar" title={settings.name || "Set your name on the Overview tab"}>{initials}</div>
      </div>
    </header>
    <dialog className="menu" ref={menu} aria-label="Menu" onClick={(event) => event.target === event.currentTarget && menu.current?.close()}>
      <div className="menu-body">
        <button className="menu-item" onClick={() => menu.current?.close()}><Icon name="x"/>Close</button>
        <nav aria-label="Dashboard sections">
          {tabs.map(({ tab, icon }) => (
            <button key={tab} className={`menu-item ${active === tab ? "active" : ""}`} aria-current={active === tab ? "page" : undefined} onClick={() => go(tab)}><Icon name={icon}/>{tab}</button>
          ))}
        </nav>
        <button className="menu-item" onClick={onLock}><Icon name="lock"/>Lock dashboard</button>
      </div>
    </dialog>
    </>
  );
}

// Background jobs that must keep running whichever tab is open.
function useBackgroundJobs() {
  const now = useNow(1000);
  const today = dateKey(now);
  const [timer] = useFocusTimer();
  const [draft] = useFocusDraft();
  const [, setFlash] = useFocusFlash();
  const complete = useCompleteSession();
  const [lastReset, setLastReset] = useDailyReset();
  const [tasks, setTasks] = useDailyTasks();
  const [schedule] = useSchedule();
  const [scheduleVersion, setScheduleVersion] = useScheduleTasksVersion();
  const [goalRows, setGoalRows] = useGoalTable();
  const [gcal] = useGcalSettings();

  // Focus timer finished: log it, chime, and show a message.
  useEffect(() => {
    if (timer.endsAt !== null && now.getTime() >= timer.endsAt) {
      complete(timer.duration);
      playChime();
      setFlash(`Stint complete: “${draft.task.trim() || "Untitled session"}” logged (${formatDuration(timer.duration)}).`);
    }
  });

  // Tab title shows the running timer.
  const remaining = timerRemaining(timer, now.getTime());
  useEffect(() => {
    document.title = timer.endsAt !== null ? `▶ ${pad(Math.floor(remaining / 60))}:${pad(remaining % 60)} · Focus` : "KASH · Personal Command";
  }, [timer.endsAt, remaining]);

  const rebuildPending = lastReset !== today || scheduleVersion < SCHEDULE_TASKS_VERSION;
  // New day: rebuild the tasks fetched from the Daily Schedule from scratch. Tasks added by hand stay as they are until closed.
  useEffect(() => {
    if (rebuildPending) {
      setTasks((list) => refreshScheduleTasks(list, schedule));
      setLastReset(today);
      setScheduleVersion(SCHEDULE_TASKS_VERSION);
    }
  }, [rebuildPending, today, schedule, setTasks, setLastReset, setScheduleVersion]);

  // Mirror the Daily Schedule's activities and times into the daily tasks; drop the old starter tasks.
  // Waits while the rebuild above is pending, so it never writes back the stale list.
  useEffect(() => {
    if (rebuildPending) return;
    const rows = schedule.filter((row) => row.activity.trim());
    const next = [
      ...tasks.filter((task) => (task.scheduleId ? rows.some((row) => row.id === task.scheduleId) : !legacyDefaultTasks.includes(task.text))),
      ...rows.filter((row) => !tasks.some((task) => task.scheduleId === row.id)).map((row) => ({ id: `s-${row.id}`, text: row.activity.trim(), time: row.start, done: false, scheduleId: row.id })),
    ].map((task) => {
      const row = task.scheduleId ? rows.find((r) => r.id === task.scheduleId) : undefined;
      return row && (task.text !== row.activity.trim() || task.time !== row.start) ? { ...task, text: row.activity.trim(), time: row.start } : task;
    });
    if (next.length !== tasks.length || next.some((task, i) => task !== tasks[i])) setTasks(next);
  }, [rebuildPending, schedule, tasks, setTasks]);

  // Goals past their end date that are not done become Overdue.
  useEffect(() => {
    if (goalRows.some((row) => row.status !== "Overdue" && isOverdue(row, today))) {
      setGoalRows(goalRows.map((row) => (row.status !== "Overdue" && isOverdue(row, today) ? { ...row, status: "Overdue" } : row)));
    }
  }, [goalRows, today, setGoalRows]);

  const minute = Math.floor(now.getTime() / 60000);

  // Keep Google Calendar fresh while the sign-in token is valid (about an hour per sign-in).
  useEffect(() => {
    if (gcal.enabled && hasToken() && Date.now() - gcal.lastSync > 5 * 60 * 1000) syncGoogle().catch(() => undefined);
  }, [gcal.enabled, gcal.lastSync, minute]);
}

const SESSION_DAYS = 30;

export default function App() {
  const [stored, setActive] = useStored<Tab>("ui.tab", "Overview");
  const [authUntil, setAuthUntil] = useStored<number>("auth.until", 0);
  const [session, setSession] = useStored<boolean>("~auth.session", false);
  const saved = (stored as string) === "Flows" ? "Planner" : stored; // tab was renamed
  const active: Tab = tabs.some((t) => t.tab === saved) ? saved : "Overview";
  const unlocked = session || authUntil > Date.now();
  useBackgroundJobs();
  useDriveSync(unlocked);
  const [driveMeta] = useSyncMeta();
  const driveOn = driveMeta.enabled;
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [active]);

  if (!unlocked) {
    return (
      <LockScreen onUnlock={(remember) => {
        setSession(true);
        setAuthUntil(remember ? Date.now() + SESSION_DAYS * 86400000 : 0);
      }}/>
    );
  }

  const lock = () => {
    setAuthUntil(0);
    setSession(false);
  };

  return (
    <div className="app-shell">
      <Header active={active} setActive={setActive} onLock={lock}/>
      {active === "Overview" && <Overview/>}
      {active === "Focus" && <Focus/>}
      {active === "Goals" && <Goals/>}
      {active === "Experience" && <Experience/>}
      {active === "Planner" && <Planner/>}
      {active === "Logic" && <Suspense fallback={<main className="page"/>}><Logic/></Suspense>}
      {active === "Advisor" && <Advisor/>}
      <footer><span>KASH COMMAND · PRIVATE DASHBOARD</span><span>{driveOn ? "Source of truth: Google Drive › Personal Dashboard" : "Saved in this browser · connect Google Drive to sync"} <i/></span></footer>
    </div>
  );
}
