import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Icon, Panel, PanelTitle } from "../components/ui";
import { useHeroCars } from "../lib/cars";
import { googleClientId, hasEnvClientId, useGoogleClientId } from "../lib/google";
import { authorize, createGoogleEvent, deleteGoogleEvent, disconnectGoogle, hasToken, preloadGoogle, syncGoogle, useGcalEvents, useGcalSettings, useGcalStatus } from "../lib/gcal";
import { currentBlock } from "../lib/schedule";
import { inFocus, isOverdue, useGoalTable, useSchedule, type GoalRow } from "../lib/vault";
import { isClosedToday, quotes, useDailyTasks, useEvents, useGoals, useLinks, useNotes, usePitCrew, useSettings, type Person, type QuickLink } from "../lib/data";
import { RECHECK_MS, refreshNews, useNewsFeed, useNewsStatus } from "../lib/news";
import { useStored } from "../lib/store";
import { addDays, atTime, dateKey, pad, parseDateKey, relativeDay, submitOnEnter, timeLabel, uid, useNow } from "../lib/utils";


export default function Overview() {
  const now = useNow(1000);
  return (
    <main className="page">
      <Welcome now={now}/>
      <QuotePanel/>
      <div className="overview-grid">
        <div className="main-column">
          <NextUp now={now}/>
          <RunPlan/>
          <PitCrewPanel/>
        </div>
        <aside className="side-column">
          <LinksPanel/>
          <CalendarPanel/>
          <NotesPanel/>
        </aside>
      </div>
      <NewsPanel/>
    </main>
  );
}

function Welcome({ now }: { now: Date }) {
  const [settings, setSettings] = useSettings();
  const [editing, setEditing] = useState(false);
  const hour = now.getHours();
  const greeting = hour < 5 ? "Late night" : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace(/_/g, " ");
  return (
    <div className="welcome">
      <div>
        <p className="eyebrow red">{now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).toUpperCase()}</p>
        {editing ? (
          <form className="name-form" onSubmit={(event) => { event.preventDefault(); setEditing(false); }}>
            <input autoFocus value={settings.name} onChange={(event) => setSettings({ ...settings, name: event.target.value })} onBlur={() => setEditing(false)} placeholder="Your name" aria-label="Your name"/>
          </form>
        ) : (
          <h1>
            {greeting}{settings.name ? `, ${settings.name}` : ""}.
            <button className="inline-edit" onClick={() => setEditing(true)} aria-label="Edit your name" title="Edit your name"><Icon name="edit" size={16}/></button>
          </h1>
        )}
        <p>Everything you need for a fast, focused day.</p>
      </div>
      <div className="time-block">
        <strong>{pad(now.getHours())}:{pad(now.getMinutes())}<small>:{pad(now.getSeconds())}</small></strong>
        <span>{zone}</span>
      </div>
    </div>
  );
}

type Upcoming = { key: string; kind: "Calendar event" | "Daily task"; title: string; at: Date; allDay: boolean };

function useUpcoming(now: Date) {
  const [localEvents] = useEvents();
  const [googleEvents] = useGcalEvents();
  const [gcal] = useGcalSettings();
  const [allTasks] = useDailyTasks();
  const tasks = useMemo(() => allTasks.filter((task) => !isClosedToday(task)), [allTasks]);
  const events = useMemo(() => [...localEvents, ...(gcal.enabled ? googleEvents : [])], [localEvents, googleEvents, gcal.enabled]);
  const minute = Math.floor(now.getTime() / 60000);
  return useMemo(() => {
    const current = new Date();
    const today = dateKey(current);
    const items: Upcoming[] = [];
    for (const event of events) {
      if (event.date < today) continue;
      const at = atTime(event.date, event.time || undefined);
      if (event.time && at <= current) continue;
      items.push({ key: `e${event.id}`, kind: "Calendar event", title: event.title, at, allDay: !event.time });
    }
    for (const task of tasks) {
      if (!task.time) continue;
      let at = atTime(today, task.time);
      if (at <= current || task.done) at = addDays(at, 1);
      items.push({ key: `t${task.id}`, kind: "Daily task", title: task.text, at, allDay: false });
    }
    return items.sort((a, b) => a.at.getTime() - b.at.getTime());
    // Recompute once a minute, or whenever events/tasks change.
  }, [events, tasks, minute]);
}

function NextUp({ now }: { now: Date }) {
  const upcoming = useUpcoming(now);
  const cars = useHeroCars();
  const [picked, setImage] = useState(0);
  const image = picked % cars.length;
  useEffect(() => {
    const rotation = window.setInterval(() => setImage((current) => (current + 1) % cars.length), 7000);
    return () => window.clearInterval(rotation);
  }, [cars.length]);
  const [schedule] = useSchedule();
  const block = currentBlock(schedule, now).current;
  const next = upcoming[0];
  const nextDiff = next ? Math.max(0, next.at.getTime() - now.getTime()) : 0;
  // The big countdown tracks what you should be doing now: time left in the current block,
  // or, with nothing on, the time until the next item.
  const blockEnd = block ? atTime(dateKey(now), block.end) : null;
  const diff = blockEnd ? Math.max(0, blockEnd.getTime() - now.getTime()) : nextDiff;
  const days = Math.floor(diff / 86400000);
  const units: [number, string][] = days > 0
    ? [[days, "DAYS"], [Math.floor(diff / 3600000) % 24, "HRS"], [Math.floor(diff / 60000) % 60, "MIN"]]
    : [[Math.floor(diff / 3600000), "HRS"], [Math.floor(diff / 60000) % 60, "MIN"], [Math.floor(diff / 1000) % 60, "SEC"]];
  const showCountdown = block ? true : !!next;

  return (
    <Panel className="hero-card">
      {cars.map((car, index) => (
        <img key={car.src} className={`hero-image ${index === image ? "active" : ""}`} src={car.src} alt="" aria-hidden="true" style={{ objectPosition: car.position }} loading={index < 2 ? "eager" : "lazy"}/>
      ))}
      <div className="hero-shade"/>
      <div className="hero-copy">
        {block ? (
          <>
            <span className="live-pill now"><i/> ON TRACK NOW · UNTIL {block.end}</span>
            <h2 className="hero-current">{block.activity}</h2>
            {block.description && <p className="hero-detail">{block.description}</p>}
            {next && (
              <p className="hero-next">
                <b>NEXT</b> {next.title} <span>·</span> {relativeDay(next.at)} {next.allDay ? "all day" : timeLabel(next.at)} <span>·</span> in {shortSpan(nextDiff)}
              </p>
            )}
          </>
        ) : (
          <>
            <span className="live-pill"><i/> UP NEXT · {next ? next.kind.toUpperCase() : "TRACK CLEAR"}</span>
            <h2 className="hero-current">{next ? next.title : "Nothing on the grid"}</h2>
            <p className="hero-detail">
              {next ? <>{relativeDay(next.at)} <span>·</span> {next.allDay ? "All day" : timeLabel(next.at)}</> : "Add a calendar event, a timed daily task or a Daily Schedule block to see it here."}
            </p>
          </>
        )}
      </div>
      {showCountdown && (
        <div className="countdown" aria-label={block ? "Time left in this block" : "Countdown to next"}>
          <em>{block ? "TIME LEFT" : "STARTS IN"}</em>
          <div className="countdown-units">
            {!block && next?.allDay && diff === 0 ? (
              <div><strong>TODAY</strong><span>ALL DAY</span></div>
            ) : (
              units.map(([value, label], index) => (
                <Fragment key={label}>
                  {index > 0 && <b>:</b>}
                  <div><strong>{pad(value)}</strong><span>{label}</span></div>
                </Fragment>
              ))
            )}
          </div>
        </div>
      )}
      <div className="hero-dots">
        {cars.map((car, index) => <button key={car.src} className={image === index ? "active" : ""} onClick={() => setImage(index)} aria-label={`Show ${car.car}`}/>)}
      </div>
      <a className="hero-credit" href={cars[image].source} target="_blank" rel="noreferrer">{cars[image].car} · Photo: {cars[image].author}, {cars[image].license}</a>
    </Panel>
  );
}

// "2d 4h", "1h 20m", "12m" for the small Next line.
function shortSpan(ms: number) {
  const mins = Math.max(1, Math.round(ms / 60000));
  const d = Math.floor(mins / 1440);
  const h = Math.floor((mins % 1440) / 60);
  const m = mins % 60;
  return d ? `${d}d ${h}h` : h ? `${h}h ${pad(m)}m` : `${m}m`;
}

function RunPlan() {
  const [allTasks, setTasks] = useDailyTasks();
  // Daily Schedule items live in the Focus tab; the Run Plan shows only tasks added by hand.
  const tasks = allTasks.filter((task) => !task.scheduleId && !isClosedToday(task));
  const [goals, setGoals] = useGoals();
  const [plan, setPlan] = useGoalTable();
  const today = dateKey();
  const focused = plan.filter((row) => inFocus(row, today)).sort((a, b) => Number(isOverdue(b, today)) - Number(isOverdue(a, today)) || (a.end || "9").localeCompare(b.end || "9"));
  const [taskText, setTaskText] = useState("");
  const [taskTime, setTaskTime] = useState("");
  const [goalText, setGoalText] = useState("");
  const [goalTag, setGoalTag] = useState("");
  const [editing, setEditing] = useState<{ id: string; text: string; time: string } | null>(null);
  const [showDone, setShowDone] = useStored("tasks.showDone", false);
  const [showDoneGoals, setShowDoneGoals] = useStored("overview.showDoneGoals", false);
  const goalsDone = focused.filter((row) => row.status === "Done").length + goals.filter((goal) => goal.done).length;
  const shownFocused = focused.filter((row) => showDoneGoals || row.status !== "Done");
  const shownGoals = goals.filter((goal) => showDoneGoals || !goal.done);
  const doneCount = tasks.filter((task) => task.done).length;
  // Checked-off tasks are hidden unless "Show completed" is on.
  const sortedTasks = tasks.filter((task) => showDone || !task.done).sort((a, b) => (a.time || "99").localeCompare(b.time || "99"));

  const addTask = () => {
    if (!taskText.trim()) return;
    setTasks([...allTasks, { id: uid(), text: taskText.trim(), time: taskTime, done: false }]);
    setTaskText("");
    setTaskTime("");
  };
  const addGoal = () => {
    if (!goalText.trim()) return;
    setGoals([...goals, { id: uid(), text: goalText.trim(), tag: goalTag.trim(), progress: 0, done: false }]);
    setGoalText("");
    setGoalTag("");
  };
  const saveTask = () => {
    if (editing?.text.trim()) setTasks(allTasks.map((task) => (task.id === editing.id ? { ...task, text: editing.text.trim(), time: editing.time } : task)));
    setEditing(null);
  };
  // Schedule tasks are hidden for today (they return tomorrow); tasks added by hand are removed.
  const closeTask = (id: string) => setTasks(allTasks.flatMap((task) => (task.id !== id ? [task] : task.scheduleId ? [{ ...task, closedOn: dateKey() }] : [])));
  const toggleTask = (id: string) => setTasks(allTasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  const togglePlan = (row: GoalRow) => setPlan(plan.map((r) => (r.id === row.id ? { ...r, status: r.status === "Done" ? (r.end && r.end < today ? "Overdue" : "In Progress") : "Done" } : r)));
  const toggleGoal = (id: string) => setGoals(goals.map((goal) => (goal.id === id ? { ...goal, done: !goal.done, progress: goal.done ? goal.progress : 100 } : goal)));

  return (
    <Panel className="plan-panel">
      <PanelTitle eyebrow="01 / RUN PLAN" title="Tasks" action={<span className="progress-label">{doneCount} of {tasks.length} tasks done</span>}/>
      <div className="plan-grid">
        <section className="plan-section">
          <div className="subhead">
            <h3>Daily Tasks</h3>
            <div className="subhead-actions">
              {doneCount > 0 && <button className="text-button done-toggle" onClick={() => setShowDone(!showDone)} aria-pressed={showDone}>{showDone ? "Hide completed" : `Show ${doneCount} completed`}</button>}
            </div>
          </div>
          <div className="task-progress"><span style={{ width: `${tasks.length ? (doneCount / tasks.length) * 100 : 0}%` }}/></div>
          <div className="task-list">
            {sortedTasks.map((task) => editing?.id === task.id ? (
              <form className="task-edit" key={task.id} onSubmit={(event) => { event.preventDefault(); saveTask(); }} onKeyDown={(event) => { if (event.key === "Escape") setEditing(null); }}>
                <input autoFocus value={editing.text} onChange={(event) => setEditing({ ...editing, text: event.target.value })} aria-label="Task"/>
                <input type="time" value={editing.time} onChange={(event) => setEditing({ ...editing, time: event.target.value })} aria-label="Time (optional)" title="Time (optional)"/>
                <button type="submit" className="text-button strong">Save</button>
                <button type="button" className="text-button" onClick={() => setEditing(null)}>Cancel</button>
              </form>
            ) : (
              <div className={`task-row with-edit ${task.done ? "done" : ""}`} key={task.id}>
                <button className="checkbox" onClick={() => toggleTask(task.id)} aria-label={`${task.done ? "Uncheck" : "Check"} ${task.text}`}>{task.done && <Icon name="check" size={13}/>}</button>
                <span className="task-name" onClick={() => toggleTask(task.id)} onDoubleClick={() => !task.scheduleId && setEditing({ id: task.id, text: task.text, time: task.time })}>{task.text}</span>
                <time>{task.time || "Anytime"}</time>
                {task.scheduleId ? <span className="row-delete-spacer"/> : <button className="row-delete" onClick={() => setEditing({ id: task.id, text: task.text, time: task.time })} aria-label={`Edit ${task.text}`} title="Edit task"><Icon name="edit" size={13}/></button>}
                <button className="row-delete" onClick={() => closeTask(task.id)} aria-label={`Close ${task.text}`} title={task.scheduleId ? "Close for today (back tomorrow)" : "Close task"}><Icon name="x" size={13}/></button>
              </div>
            ))}
            {tasks.length === 0 && <p className="empty">No tasks yet. Add one below.</p>}
            {tasks.length > 0 && sortedTasks.length === 0 && <p className="empty">All done for today.</p>}
          </div>
          <form className="quick-add with-extra" onKeyDown={submitOnEnter} onSubmit={(event) => { event.preventDefault(); addTask(); }}>
            <input value={taskText} onChange={(event) => setTaskText(event.target.value)} placeholder="Add a task (stays until you close it)..." aria-label="New task"/>
            <input type="time" value={taskTime} onChange={(event) => setTaskTime(event.target.value)} aria-label="Time (optional)" title="Time (optional)"/>
            <button type="submit"><Icon name="plus" size={14}/> Add</button>
          </form>
        </section>

        <section className="plan-section">
          <div className="subhead">
            <h3>Overall Focused Goals</h3>
            <div className="subhead-actions">
              <span>{goalsDone} of {focused.length + goals.length} achieved</span>
              {goalsDone > 0 && <button className="text-button done-toggle" onClick={() => setShowDoneGoals(!showDoneGoals)} aria-pressed={showDoneGoals}>{showDoneGoals ? "Hide completed" : `Show ${goalsDone} completed`}</button>}
            </div>
          </div>
          <div className="goal-list">
            {shownFocused.map((row) => {
              const done = row.status === "Done";
              const overdue = isOverdue(row, today);
              return (
                <div className={`goal-row ${done ? "done" : ""}`} key={row.id}>
                  <button className="checkbox" onClick={() => togglePlan(row)} aria-label={`${done ? "Uncheck" : "Check"} ${row.skill}`}>{done && <Icon name="check" size={13}/>}</button>
                  <div className="goal-body">
                    <div className="goal-top">
                      <span className="task-name" onClick={() => togglePlan(row)}>{row.skill || "Untitled"}{overdue && <b className="overdue-label">Overdue</b>}</span>
                      {row.type && <em>{row.type}</em>}
                    </div>
                    <p className="goal-dates">{shortDate(row.start)} → {shortDate(row.end)} · {row.status}</p>
                  </div>
                  <span/>
                </div>
              );
            })}
            {shownGoals.map((goal) => (
              <div className={`goal-row ${goal.done ? "done" : ""}`} key={goal.id}>
                <button className="checkbox" onClick={() => toggleGoal(goal.id)} aria-label={`${goal.done ? "Uncheck" : "Check"} ${goal.text}`}>{goal.done && <Icon name="check" size={13}/>}</button>
                <div className="goal-body">
                  <div className="goal-top"><span className="task-name" onClick={() => toggleGoal(goal.id)}>{goal.text}</span>{goal.tag && <em>{goal.tag}</em>}</div>
                  <div className="goal-progress">
                    <input className="goal-slider" type="range" min="0" max="100" step="5" value={goal.progress} aria-label={`${goal.text} progress`}
                      onChange={(event) => setGoals(goals.map((item) => (item.id === goal.id ? { ...item, progress: Number(event.target.value), done: Number(event.target.value) === 100 } : item)))}/>
                    <b>{goal.progress}%</b>
                  </div>
                </div>
                <button className="row-delete" onClick={() => setGoals(goals.filter((item) => item.id !== goal.id))} aria-label={`Delete ${goal.text}`}><Icon name="x" size={13}/></button>
              </div>
            ))}
            {goals.length === 0 && focused.length === 0 && <p className="empty">No goals yet. What are you chasing this season?</p>}
            {goals.length + focused.length > 0 && shownGoals.length + shownFocused.length === 0 && <p className="empty">Every goal here is complete.</p>}
          </div>
          <form className="quick-add with-extra" onKeyDown={submitOnEnter} onSubmit={(event) => { event.preventDefault(); addGoal(); }}>
            <input value={goalText} onChange={(event) => setGoalText(event.target.value)} placeholder="Add a long-term goal..." aria-label="New goal"/>
            <input className="tag-input" value={goalTag} onChange={(event) => setGoalTag(event.target.value)} placeholder="Tag / deadline" aria-label="Goal tag or deadline"/>
            <button type="submit"><Icon name="plus" size={14}/> Add</button>
          </form>
        </section>
      </div>
    </Panel>
  );
}

const shortDate = (key?: string) => (key ? parseDateKey(key).toLocaleDateString(undefined, { day: "numeric", month: "short" }) : "Open");

type AgendaEvent = { id: string; title: string; date: string; time: string; source: "local" | "google"; link?: string };

function CalendarPanel() {
  const [localEvents, setLocalEvents] = useEvents();
  const [googleEvents] = useGcalEvents();
  const [gcal] = useGcalSettings();
  const [gstatus] = useGcalStatus();
  const [storedClientId, setClientId] = useGoogleClientId();
  const clientId = googleClientId() || storedClientId;
  const today = dateKey();
  const [selected, setSelected] = useState(today);
  const [view, setView] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [showSetup, setShowSetup] = useState(false);
  const [message, setMessage] = useState("");
  const year = view.getFullYear();
  const month = view.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const events: AgendaEvent[] = [
    ...localEvents.map((e) => ({ ...e, source: "local" as const })),
    ...(gcal.enabled ? googleEvents.map((e) => ({ ...e, source: "google" as const })) : []),
  ];
  const eventDays = new Set(events.map((event) => event.date));
  const dayEvents = events.filter((event) => event.date === selected).sort((a, b) => (a.time || "").localeCompare(b.time || ""));
  const live = gcal.enabled && gstatus.authed;

  useEffect(() => {
    if (clientId) preloadGoogle().catch(() => undefined);
  }, [clientId]);

  const report = (error: unknown) => setMessage(error instanceof Error ? error.message : "Something went wrong.");
  // Gets a token if needed. Call only from a click handler so Google's popup is allowed.
  const ensureGoogle = async () => {
    if (!hasToken()) await authorize();
  };

  const connect = async () => {
    setMessage("");
    try {
      await ensureGoogle();
      await syncGoogle();
      setShowSetup(false);
    } catch (error) {
      report(error);
    }
  };

  const addEvent = async () => {
    if (!title.trim()) return;
    setMessage("");
    const name = title.trim();
    if (gcal.enabled) {
      try {
        await ensureGoogle();
        await createGoogleEvent(name, selected, time);
      } catch (error) {
        report(error);
        return;
      }
    } else {
      setLocalEvents([...localEvents, { id: uid(), title: name, date: selected, time }]);
    }
    setTitle("");
    setTime("");
  };

  const removeEvent = async (event: AgendaEvent) => {
    if (event.source === "local") {
      setLocalEvents(localEvents.filter((item) => item.id !== event.id));
      return;
    }
    if (!window.confirm(`Delete “${event.title}” from your Google Calendar?`)) return;
    try {
      await ensureGoogle();
      await deleteGoogleEvent(event.id);
    } catch (error) {
      report(error);
    }
  };

  const goToday = () => {
    setView(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    setSelected(today);
  };

  return (
    <Panel className="calendar-panel">
      <PanelTitle
        eyebrow={view.toLocaleDateString(undefined, { month: "long", year: "numeric" }).toUpperCase()}
        title="Calendar"
        action={
          <div className="month-arrows">
            <button onClick={() => setView(new Date(year, month - 1, 1))} aria-label="Previous month">‹</button>
            <button className="today-button" onClick={goToday}>Today</button>
            <button onClick={() => setView(new Date(year, month + 1, 1))} aria-label="Next month">›</button>
          </div>
        }
      />
      <div className="gcal-bar">
        {gcal.enabled ? (
          <>
            <span className={`gcal-dot ${live ? "on" : ""}`}/>
            <span>{live ? "Google Calendar linked" : "Google Calendar: reconnect to sync"}{gcal.lastSync ? ` · synced ${timeLabel(new Date(gcal.lastSync))}` : ""}</span>
            <button className="text-button strong" onClick={connect} disabled={gstatus.busy}><Icon name="refresh" size={13}/> {gstatus.busy ? "Syncing…" : "Sync"}</button>
            <button className="text-button" onClick={() => setShowSetup(!showSetup)}>Settings</button>
          </>
        ) : (
          <>
            <span className="gcal-dot"/>
            <span>Local calendar</span>
            <button className="text-button strong" onClick={() => setShowSetup(!showSetup)}>Link Google Calendar</button>
          </>
        )}
      </div>
      {showSetup && (
        <div className="gcal-setup">
          {!hasEnvClientId() && <label>Google OAuth Client ID<input value={clientId} onChange={(event) => setClientId(event.target.value.trim())} placeholder="xxxxxxxx.apps.googleusercontent.com" autoComplete="off"/></label>}
          <details>
            <summary>How to get a Client ID (one-time, ~5 minutes; the same ID also powers Drive sync)</summary>
            <ol>
              <li>Open <a href="https://console.cloud.google.com/apis/library/calendar-json.googleapis.com" target="_blank" rel="noreferrer">Google Cloud Console</a>, create a project, and enable the <b>Google Calendar API</b> and <b>Google Drive API</b>.</li>
              <li>Under <b>OAuth consent screen</b>, choose External, fill in the app name, and add your own Google account as a <b>test user</b>.</li>
              <li>Under <b>Credentials → Create credentials → OAuth client ID</b>, pick <b>Web application</b>.</li>
              <li>In <b>Authorised JavaScript origins</b>, add <code>{window.location.origin}</code> (and your published dashboard address).</li>
              <li>Copy the Client ID into the box above, then click Connect.</li>
            </ol>
          </details>
          <div className="gcal-actions">
            <button className="primary-button" onClick={connect} disabled={!clientId || gstatus.busy}>{gcal.enabled ? "Reconnect & sync" : "Connect"}</button>
            {gcal.enabled && <button className="secondary-button" onClick={() => { disconnectGoogle(); setShowSetup(false); }}>Unlink</button>}
          </div>
        </div>
      )}
      {(message || gstatus.error) && <p className="gcal-error">{message || gstatus.error}</p>}
      <div className="calendar">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => <b key={i}>{day}</b>)}
        {Array.from({ length: offset }, (_, i) => <span key={`blank${i}`}/>)}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const key = `${year}-${pad(month + 1)}-${pad(i + 1)}`;
          const classes = [key === today && "today", key === selected && "selected", eventDays.has(key) && "event"].filter(Boolean).join(" ");
          return <button key={key} className={classes} onClick={() => setSelected(key)} aria-label={`${key}${eventDays.has(key) ? ", has events" : ""}`}>{i + 1}</button>;
        })}
      </div>
      <div className="agenda">
        <div className="agenda-head"><small>{relativeDay(parseDateKey(selected)).toUpperCase()}</small><span>{dayEvents.length} {dayEvents.length === 1 ? "event" : "events"}</span></div>
        {dayEvents.map((event) => (
          <div className={`agenda-item ${event.source}`} key={`${event.source}${event.id}`}>
            <i/>
            <div>
              <strong>{event.link ? <a href={event.link} target="_blank" rel="noreferrer">{event.title}</a> : event.title}</strong>
              <span>{event.time || "All day"}{event.source === "google" ? " · Google" : ""}</span>
            </div>
            <button className="row-delete" onClick={() => removeEvent(event)} aria-label={`Delete ${event.title}`}><Icon name="x" size={13}/></button>
          </div>
        ))}
        {dayEvents.length === 0 && <p className="empty">Nothing scheduled. Add an event for this day.</p>}
        <form className="quick-add with-extra" onKeyDown={submitOnEnter} onSubmit={(event) => { event.preventDefault(); addEvent(); }}>
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder={gcal.enabled ? "New Google event..." : "New event..."} aria-label="New event title"/>
          <input type="time" value={time} onChange={(event) => setTime(event.target.value)} aria-label="Event time (optional)" title="Leave empty for all day"/>
          <button type="submit"><Icon name="plus" size={14}/> Add</button>
        </form>
      </div>
    </Panel>
  );
}

const withScheme = (url: string) => (/^[a-z][a-z0-9+.-]*:/i.test(url) ? url : `https://${url}`);
const hostOf = (url: string) => {
  try {
    return new URL(withScheme(url)).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

function LinksPanel() {
  const [links, setLinks] = useLinks();
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [editing, setEditing] = useState<QuickLink | null>(null);
  const [managing, setManaging] = useState(false);

  const addLink = () => {
    if (!url.trim()) return;
    setLinks([...links, { id: uid(), name: name.trim() || hostOf(url.trim()), url: withScheme(url.trim()) }]);
    setName("");
    setUrl("");
  };
  const saveLink = () => {
    if (editing?.url.trim()) setLinks(links.map((link) => (link.id === editing.id ? { ...editing, name: editing.name.trim() || hostOf(editing.url.trim()), url: withScheme(editing.url.trim()) } : link)));
    setEditing(null);
  };

  return (
    <Panel className="links-panel">
      <PanelTitle eyebrow="QUICK ACCESS" title="Links" action={<button className="text-button strong" onClick={() => { setManaging(!managing); setEditing(null); }}>{managing ? "Done" : "Edit"}</button>}/>
      {!managing ? (
        <div className="link-chips">
          {links.map((link) => (
            <a key={link.id} className="link-chip" href={withScheme(link.url)} target="_blank" rel="noreferrer" title={link.url}>
              <i aria-hidden="true">{(link.name.trim()[0] ?? "•").toUpperCase()}</i>
              <span>{link.name}</span>
            </a>
          ))}
          {links.length === 0 && <p className="empty">No links yet. Press <b>Edit</b> to add the sites you open every day.</p>}
        </div>
      ) : (
        <>
          <div className="link-list">
            {links.map((link) => editing?.id === link.id ? (
              <form className="link-edit" key={link.id} onSubmit={(event) => { event.preventDefault(); saveLink(); }} onKeyDown={(event) => { if (event.key === "Escape") setEditing(null); }}>
                <input autoFocus value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} placeholder="Display name" aria-label="Display name"/>
                <input value={editing.url} onChange={(event) => setEditing({ ...editing, url: event.target.value })} placeholder="https://…" aria-label="URL"/>
                <span><button type="submit" className="text-button strong">Save</button><button type="button" className="text-button" onClick={() => setEditing(null)}>Cancel</button></span>
              </form>
            ) : (
              <div className="link-row" key={link.id}>
                <div><strong>{link.name}</strong><small>{link.url}</small></div>
                <button className="icon-mini" onClick={() => setEditing(link)} aria-label={`Edit ${link.name}`}><Icon name="edit" size={13}/></button>
                <button className="icon-mini" onClick={() => setLinks(links.filter((item) => item.id !== link.id))} aria-label={`Remove ${link.name}`}><Icon name="trash" size={13}/></button>
              </div>
            ))}
          </div>
          <form className="link-add" onKeyDown={submitOnEnter} onSubmit={(event) => { event.preventDefault(); addLink(); }}>
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Display name" aria-label="New link display name"/>
            <input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="Address, e.g. mail.google.com" aria-label="New link address"/>
            <button type="submit" className="secondary-button" disabled={!url.trim()}><Icon name="plus" size={14}/> Add link</button>
          </form>
        </>
      )}
    </Panel>
  );
}

// Pit Crew: the people closest to you. Works like the Links panel, with people instead of sites.
const emptyPerson = { name: "", birthday: "", since: "", livesIn: "", whatsapp: "", note: "" };
const waLink = (num: string) => {
  const digits = num.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
};
const birthdayLabel = (iso: string) => (iso ? parseDateKey(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" }) : "");
// Days until the next birthday (0 = today), or null when no birthday is set.
const daysToBirthday = (iso: string) => {
  if (!iso) return null;
  const today = parseDateKey(dateKey());
  const born = parseDateKey(iso);
  let next = new Date(today.getFullYear(), born.getMonth(), born.getDate());
  if (next < today) next = new Date(today.getFullYear() + 1, born.getMonth(), born.getDate());
  return Math.round((next.getTime() - today.getTime()) / 86400000);
};
type PersonDraft = typeof emptyPerson;
function PersonFields({ value, onChange, autoFocus }: { value: PersonDraft; onChange: (next: PersonDraft) => void; autoFocus?: boolean }) {
  const set = (field: keyof PersonDraft) => (event: { target: { value: string } }) => onChange({ ...value, [field]: event.target.value });
  return (
    <>
      <input autoFocus={autoFocus} value={value.name} onChange={set("name")} placeholder="Name" aria-label="Name"/>
      <div className="person-fields">
        <label><small>Birthday</small><input type="date" value={value.birthday} onChange={set("birthday")} aria-label="Birthday"/></label>
        <label><small>Known since</small><input value={value.since} onChange={set("since")} placeholder="e.g. 2009" aria-label="Known since"/></label>
        <label><small>Lives in</small><input value={value.livesIn} onChange={set("livesIn")} placeholder="e.g. Bengaluru" aria-label="Lives in"/></label>
        <label><small>WhatsApp</small><input type="tel" value={value.whatsapp} onChange={set("whatsapp")} placeholder="With country code" aria-label="WhatsApp number"/></label>
      </div>
      <input value={value.note} onChange={set("note")} placeholder="Notes" aria-label="Notes"/>
    </>
  );
}

function PitCrewPanel() {
  const [people, setPeople] = usePitCrew();
  const [draft, setDraft] = useState<PersonDraft>(emptyPerson);
  const [editing, setEditing] = useState<Person | null>(null);
  const [managing, setManaging] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const openPerson = people.find((person) => person.id === openId);

  const clean = (p: PersonDraft) => ({ name: p.name.trim(), birthday: p.birthday, since: p.since.trim(), livesIn: p.livesIn.trim(), whatsapp: p.whatsapp.trim(), note: p.note.trim() });
  const addPerson = () => {
    if (!draft.name.trim()) return;
    setPeople([...people, { id: uid(), ...clean(draft) }]);
    setDraft(emptyPerson);
  };
  const savePerson = () => {
    if (editing?.name.trim()) setPeople(people.map((person) => (person.id === editing.id ? { id: person.id, ...clean(editing) } : person)));
    setEditing(null);
  };

  return (
    <Panel className="links-panel pitcrew-panel">
      <PanelTitle eyebrow="IN MY CORNER" title="Pit Crew" action={<button className="text-button strong" onClick={() => { setManaging(!managing); setEditing(null); }}>{managing ? "Done" : "Edit"}</button>}/>
      {!managing && (
        <div className="link-chips">
          {people.map((person) => {
            const days = daysToBirthday(person.birthday ?? "");
            return (
              <button key={person.id} type="button" className={`link-chip person-chip ${openId === person.id ? "active" : ""}`} aria-expanded={openId === person.id} onClick={() => setOpenId(openId === person.id ? null : person.id)}>
                <i aria-hidden="true">{(person.name.trim()[0] ?? "•").toUpperCase()}</i>
                <span>{person.name}</span>
                {days !== null && days <= 7 && <b className="birthday-soon">{days === 0 ? "Birthday today" : `Birthday in ${days}d`}</b>}
              </button>
            );
          })}
          {people.length === 0 && <p className="empty">No one here yet. Press <b>Edit</b> to add the people in your corner.</p>}
        </div>
      )}
      {!managing && openPerson && (
        <dl className="person-card">
          <div><dt>Birthday</dt><dd>{openPerson.birthday ? birthdayLabel(openPerson.birthday) : "—"}</dd></div>
          <div><dt>Known since</dt><dd>{openPerson.since || "—"}</dd></div>
          <div><dt>Lives in</dt><dd>{openPerson.livesIn || "—"}</dd></div>
          <div><dt>WhatsApp</dt><dd>{openPerson.whatsapp ? <a href={waLink(openPerson.whatsapp)} target="_blank" rel="noreferrer">{openPerson.whatsapp}</a> : "—"}</dd></div>
          <div className="wide"><dt>Notes</dt><dd>{openPerson.note || "—"}</dd></div>
        </dl>
      )}
      {managing && (
        <>
          <div className="link-list">
            {people.map((person) => editing?.id === person.id ? (
              <form className="link-edit" key={person.id} onSubmit={(event) => { event.preventDefault(); savePerson(); }} onKeyDown={(event) => { if (event.key === "Escape") setEditing(null); }}>
                <PersonFields autoFocus value={editing} onChange={(next) => setEditing({ ...editing, ...next })}/>
                <span><button type="submit" className="text-button strong">Save</button><button type="button" className="text-button" onClick={() => setEditing(null)}>Cancel</button></span>
              </form>
            ) : (
              <div className="link-row" key={person.id}>
                <div><strong>{person.name}</strong></div>
                <button className="icon-mini" onClick={() => setEditing({ ...emptyPerson, ...person })} aria-label={`Edit ${person.name}`}><Icon name="edit" size={13}/></button>
                <button className="icon-mini" onClick={() => setPeople(people.filter((item) => item.id !== person.id))} aria-label={`Remove ${person.name}`}><Icon name="trash" size={13}/></button>
              </div>
            ))}
          </div>
          <form className="link-add" onKeyDown={submitOnEnter} onSubmit={(event) => { event.preventDefault(); addPerson(); }}>
            <PersonFields value={draft} onChange={setDraft}/>
            <button type="submit" className="secondary-button" disabled={!draft.name.trim()}><Icon name="plus" size={14}/> Add person</button>
          </form>
        </>
      )}
    </Panel>
  );
}

const sinceLabel = (iso: string) => {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (!iso || Number.isNaN(mins)) return "";
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  if (mins < 48 * 60) return `${Math.round(mins / 60)}h ago`;
  return `${Math.round(mins / 1440)}d ago`;
};

function NewsPanel() {
  const [feed] = useNewsFeed();
  const [status] = useNewsStatus();
  const [topic, setTopic] = useState("All");
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState({ first: 0, last: 0 });
  const track = useRef<HTMLDivElement>(null);
  const items = feed.items ?? [];
  const order = ["Top Stories", "World", "Business", "Technology", "Science", "Sport"];
  const rank = (topic: string) => order.indexOf(topic) + 1 || order.length + 1;
  const topics = ["All", ...Array.from(new Set(items.map((item) => item.topic).filter(Boolean))).sort((a, b) => rank(a) - rank(b))];
  const shown = items.filter((item) => topic === "All" || item.topic === topic);

  // Load on open and look for a newer file every half hour (the site rebuilds it every 2 hours).
  useEffect(() => {
    refreshNews();
    const timer = window.setInterval(refreshNews, RECHECK_MS);
    return () => window.clearInterval(timer);
  }, []);

  // Which cards are in view, for the "3–6 of 20" counter.
  const measure = () => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const card = (el.children[0] as HTMLElement).offsetWidth + 14;
    const first = Math.round(el.scrollLeft / card);
    setView({ first, last: Math.min(shown.length, first + Math.max(1, Math.floor((el.clientWidth + 14) / card))) });
  };
  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    measure();
  }, [topic, shown.length]);

  const step = (direction: 1 | -1) => {
    const el = track.current;
    if (!el || !el.children.length) return;
    // Move a whole page of cards, wrapping around at either end.
    const card = (el.children[0] as HTMLElement).offsetWidth + 14;
    const perPage = Math.max(1, Math.floor((el.clientWidth + 14) / card));
    const lastStart = Math.max(0, el.children.length - perPage);
    const current = Math.round(el.scrollLeft / card);
    const next = direction === 1 ? (current >= lastStart ? 0 : Math.min(lastStart, current + perPage)) : current <= 0 ? lastStart : Math.max(0, current - perPage);
    el.scrollTo({ left: next * card, behavior: "smooth" });
    setView({ first: next, last: Math.min(el.children.length, next + perPage) });
  };

  // Glide on its own every few seconds; pause while the pointer or focus is on it.
  useEffect(() => {
    if (paused || shown.length < 2) return;
    const timer = window.setInterval(() => step(1), 8000);
    return () => window.clearInterval(timer);
  }, [paused, shown.length]);

  return (
    <Panel className="news-panel">
      <PanelTitle
        eyebrow={feed.generatedAt ? `UPDATED ${sinceLabel(feed.generatedAt).toUpperCase()} · BBC · NYT · GUARDIAN · NPR` : "TOP STORIES"}
        title="Latest News"
        action={
          <div className="news-actions">
            {shown.length > 0 && <span className="news-count">{view.first + 1}–{view.last} of {shown.length}</span>}
            <button className="icon-button" onClick={() => step(-1)} aria-label="Previous stories">‹</button>
            <button className="icon-button" onClick={() => step(1)} aria-label="Next stories">›</button>
            <button className="secondary-button" onClick={() => refreshNews()} disabled={status.busy}><Icon name="refresh" size={14}/> {status.busy ? "Loading…" : "Refresh"}</button>
          </div>
        }
      />
      {status.error && <p className="gcal-error">{status.error}</p>}
      {topics.length > 2 && (
        <div className="news-topics">
          {topics.map((name) => <button key={name} className={name === topic ? "active" : ""} onClick={() => setTopic(name)}>{name}</button>)}
        </div>
      )}
      <div className="news-track" ref={track} onScroll={measure} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        {shown.map((item) => (
          <article className="news-card" key={item.url}>
            <a className="news-image" href={item.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
              {item.image ? <img src={item.image} alt="" loading="lazy" referrerPolicy="no-referrer"/> : <span>{item.topic}</span>}
            </a>
            <small>{item.topic}{item.published ? ` · ${sinceLabel(item.published)}` : ""}{(item.coverage ?? 0) > 1 && <b className="news-coverage" title="Outlets carrying this story">{item.coverage} outlets</b>}</small>
            <h3><a href={item.url} target="_blank" rel="noreferrer">{item.headline}</a></h3>
            {item.summary && <p>{item.summary}</p>}
            <a className="news-source" href={item.url} target="_blank" rel="noreferrer">{item.source || hostOf(item.url)} <Icon name="external" size={12}/></a>
          </article>
        ))}
      </div>
      {items.length === 0 && !status.busy && !status.error && <p className="empty">No news yet.</p>}
    </Panel>
  );
}

function NotesPanel() {
  const [notes, setNotes] = useNotes();
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const addNote = () => {
    if (!draft.trim()) return;
    setNotes([{ id: uid(), text: draft.trim(), createdAt: new Date().toISOString() }, ...notes]);
    setDraft("");
  };
  const startEdit = (id: string, text: string) => {
    setEditingId(id);
    setEditText(text);
  };
  const saveEdit = () => {
    if (editText.trim()) setNotes(notes.map((note) => (note.id === editingId ? { ...note, text: editText.trim() } : note)));
    setEditingId(null);
  };

  return (
    <Panel className="notes-panel">
      <PanelTitle eyebrow="QUICK CAPTURE" title="Pit Wall Notes" action={<span className="progress-label">{notes.length} {notes.length === 1 ? "note" : "notes"}</span>}/>
      <textarea value={draft} onChange={(event) => setDraft(event.target.value)} aria-label="New note" placeholder="Jot something down... (⌘/Ctrl + Enter to save)"
        onKeyDown={(event) => { if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); addNote(); } }}/>
      <div className="notes-actions"><button className="primary-button" onClick={addNote} disabled={!draft.trim()}><Icon name="plus" size={14}/> Add note</button></div>
      <div className="note-list">
        {notes.map((note) => (
          <article className="note" key={note.id}>
            {editingId === note.id ? (
              <>
                <textarea autoFocus value={editText} onChange={(event) => setEditText(event.target.value)} aria-label="Edit note"
                  onKeyDown={(event) => { if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) saveEdit(); if (event.key === "Escape") setEditingId(null); }}/>
                <div className="note-foot"><span/><span><button className="text-button" onClick={() => setEditingId(null)}>Cancel</button><button className="text-button strong" onClick={saveEdit}>Save</button></span></div>
              </>
            ) : (
              <>
                <p onDoubleClick={() => startEdit(note.id, note.text)}>{note.text}</p>
                <div className="note-foot">
                  <time>{relativeDay(new Date(note.createdAt))} · {timeLabel(new Date(note.createdAt))}</time>
                  <span>
                    <button className="icon-mini" onClick={() => startEdit(note.id, note.text)} aria-label="Edit note"><Icon name="edit" size={13}/></button>
                    <button className="icon-mini" onClick={() => setNotes(notes.filter((item) => item.id !== note.id))} aria-label="Delete note"><Icon name="trash" size={13}/></button>
                  </span>
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </Panel>
  );
}

function QuotePanel() {
  // A random quote every 5 hours (seeded by the 5-hour slot, so it stays put until the slot changes).
  // "Next quote" jumps to another random one. The Overview re-renders every second, so it rolls over on its own.
  const slot = Math.floor(Date.now() / (5 * 60 * 60 * 1000));
  const [picked, setPicked] = useState<{ slot: number; index: number } | null>(null);
  const seeded = Math.imul(slot ^ 0x9e3779b9, 2654435761) >>> 0;
  const index = picked?.slot === slot ? picked.index : seeded % quotes.length;
  const quote = quotes[index];
  const next = () => {
    let i = index;
    while (i === index && quotes.length > 1) i = Math.floor(Math.random() * quotes.length);
    setPicked({ slot, index: i });
  };
  return (
    <Panel className="quote-panel">
      <span className="quote-mark">“</span>
      <blockquote>“{quote.text}”</blockquote>
      <div className="quote-foot">
        <p>— {quote.by}</p>
        <button className="text-button" onClick={next}>Next quote <Icon name="arrow" size={13}/></button>
      </div>
    </Panel>
  );
}
