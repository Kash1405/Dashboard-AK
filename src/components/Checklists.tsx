import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "./ui";
import {
  addChild, indent, insertAfter, mapItem, newChecklist, newItem, outdent, removeItem, tally, useChecklists,
  type CheckItem, type Checklist,
} from "../lib/checklists";

// How long a just-checked item stays on screen before it is hidden.
const LINGER_MS = 900;

export default function Checklists() {
  const [lists, setLists] = useChecklists();
  const [fresh, setFresh] = useState(""); // first item of a list just created, to put the cursor in

  const create = () => {
    const count = lists.filter((l) => l.name.startsWith("New list")).length;
    const list = newChecklist(`New list${count ? ` ${count + 1}` : ""}`);
    setLists((all) => [...all, list]);
    setFresh(list.items[0].id);
  };
  const update = (id: string, fn: (list: Checklist) => Checklist) => setLists((all) => all.map((l) => (l.id === id ? fn(l) : l)));
  const remove = (id: string) => setLists((all) => all.filter((l) => l.id !== id));

  return (
    <section className="checklists">
      <div className="checklists-head">
        <div><p className="eyebrow">CHECKLISTS</p><h2>Lists</h2></div>
        <button className="primary-button" onClick={create}><Icon name="plus" size={15}/>New list</button>
      </div>
      {lists.length === 0 ? (
        <div className="checklists-empty">
          <p>Break a plan into steps and sub-steps, then tick them off. Finished items tuck themselves away.</p>
          <button className="secondary-button" onClick={create}><Icon name="plus" size={14}/>Start a list</button>
        </div>
      ) : (
        <div className="checklist-grid">
          {lists.map((list) => (
            <ChecklistCard key={list.id} list={list} initialFocus={fresh} onChange={(fn) => update(list.id, fn)} onDelete={() => remove(list.id)}/>
          ))}
        </div>
      )}
    </section>
  );
}

function ChecklistCard({ list, initialFocus, onChange, onDelete }: { list: Checklist; initialFocus: string; onChange: (fn: (list: Checklist) => Checklist) => void; onDelete: () => void }) {
  const [showDone, setShowDone] = useState(false);
  const [lingering, setLingering] = useState<Set<string>>(() => new Set());
  const [focusId, setFocusId] = useState("");
  useEffect(() => {
    if (initialFocus && list.items.some((i) => i.id === initialFocus)) setFocusId(initialFocus);
  }, [initialFocus]); // eslint-disable-line react-hooks/exhaustive-deps
  const [confirm, setConfirm] = useState(false);
  const timers = useRef(new Map<string, number>());
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const { done, total } = tally(list.items);
  const visible = (item: CheckItem) => showDone || !item.done || lingering.has(item.id);
  const setItems = (fn: (items: CheckItem[]) => CheckItem[]) => onChange((l) => ({ ...l, items: fn(l.items) }));

  const toggle = (item: CheckItem) => {
    const next = !item.done;
    setItems((items) => mapItem(items, item.id, (i) => ({ ...i, done: next })));
    window.clearTimeout(timers.current.get(item.id));
    if (next && !showDone) {
      setLingering((s) => new Set(s).add(item.id));
      timers.current.set(item.id, window.setTimeout(() => {
        setLingering((s) => {
          const copy = new Set(s);
          copy.delete(item.id);
          return copy;
        });
      }, LINGER_MS));
    }
  };

  // The visible items in reading order, for moving focus up after a delete.
  const order: string[] = [];
  const walk = (items: CheckItem[]) => items.filter(visible).forEach((i) => {
    order.push(i.id);
    walk(i.children);
  });
  walk(list.items);

  const addAfter = (id: string) => {
    const item = newItem();
    setItems((items) => insertAfter(items, id, item));
    setFocusId(item.id);
  };
  const addSub = (id: string) => {
    const item = newItem();
    setItems((items) => addChild(items, id, item));
    setFocusId(item.id);
  };
  const addTop = () => {
    const item = newItem();
    setItems((items) => [...items, item]);
    setFocusId(item.id);
  };
  const del = (id: string) => {
    const prev = order[order.indexOf(id) - 1];
    setItems((items) => removeItem(items, id));
    if (prev) setFocusId(prev);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>, item: CheckItem) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      addAfter(item.id);
    } else if (e.key === "Tab") {
      e.preventDefault();
      setItems((items) => (e.shiftKey ? outdent(items, item.id) : indent(items, item.id, visible)));
      setFocusId(item.id);
    } else if (e.key === "Backspace" && !item.text && !item.children.length) {
      e.preventDefault();
      del(item.id);
    } else if (e.key === "Escape") {
      e.currentTarget.blur();
    }
  };

  const shown = list.items.filter(visible);

  return (
    <article className="checklist-card">
      <div className="checklist-head">
        <input className="checklist-title" value={list.name} onChange={(e) => onChange((l) => ({ ...l, name: e.target.value }))} onKeyDown={(e) => {
          if (e.key !== "Enter") return;
          e.preventDefault();
          const first = list.items.find(visible);
          if (first) setFocusId(first.id);
          else addTop();
        }} aria-label="List name" placeholder="List name"/>
        <span className="checklist-count">{done}/{total}</span>
        {confirm ? (
          <span className="checklist-confirm">
            <button className="text-button strong" onClick={onDelete}>Delete</button>
            <button className="text-button" onClick={() => setConfirm(false)}>Keep</button>
          </span>
        ) : (
          <button className="row-delete" onClick={() => setConfirm(true)} aria-label={`Delete ${list.name}`} title="Delete list"><Icon name="trash" size={14}/></button>
        )}
      </div>
      <div className="task-progress"><span style={{ width: `${total ? (done / total) * 100 : 0}%` }}/></div>
      <ul className="check-tree" role="tree">
        {shown.map((item) => (
          <ItemRow key={item.id} item={item} visible={visible} focusId={focusId} clearFocus={() => setFocusId("")}
            onToggle={toggle} onText={(id, text) => setItems((items) => mapItem(items, id, (i) => ({ ...i, text })))}
            onKey={onKey} onAddSub={addSub} onDelete={del}/>
        ))}
      </ul>
      {total > 0 && shown.length === 0 && <p className="empty checklist-clear">All clear.</p>}
      <div className="checklist-foot">
        <button className="text-button" onClick={addTop}><Icon name="plus" size={14}/>Add item</button>
        {done > 0 && (
          <button className="text-button" onClick={() => setShowDone((s) => !s)} aria-pressed={showDone}>{showDone ? "Hide done" : `Show ${done} done`}</button>
        )}
      </div>
    </article>
  );
}

function ItemRow({ item, visible, focusId, clearFocus, onToggle, onText, onKey, onAddSub, onDelete }: {
  item: CheckItem; visible: (item: CheckItem) => boolean; focusId: string; clearFocus: () => void;
  onToggle: (item: CheckItem) => void; onText: (id: string, text: string) => void;
  onKey: (e: KeyboardEvent<HTMLInputElement>, item: CheckItem) => void; onAddSub: (id: string) => void; onDelete: (id: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focusId === item.id && ref.current) {
      ref.current.focus();
      clearFocus();
    }
  }, [focusId, item.id, clearFocus]);

  const kids = item.children.filter(visible);
  const sub = item.children.length ? tally(item.children, item.done) : null;

  return (
    <li role="treeitem" aria-expanded={kids.length ? true : undefined}>
      <div className={`check-row ${item.done ? "done" : ""}`}>
        <button className="checkbox" onClick={() => onToggle(item)} aria-label={`${item.done ? "Uncheck" : "Check"} ${item.text || "item"}`}>{item.done && <Icon name="check" size={13}/>}</button>
        <input ref={ref} className="check-text" value={item.text} placeholder="New item" onChange={(e) => onText(item.id, e.target.value)} onKeyDown={(e) => onKey(e, item)} aria-label="Item"/>
        {sub && <span className="check-sub">{sub.done}/{sub.total}</span>}
        <span className="check-actions">
          <button className="icon-mini" onClick={() => onAddSub(item.id)} aria-label="Add sub-item" title="Add sub-item"><Icon name="plus" size={13}/></button>
          <button className="icon-mini" onClick={() => onDelete(item.id)} aria-label="Delete item" title="Delete item"><Icon name="x" size={13}/></button>
        </span>
      </div>
      {kids.length > 0 && (
        <ul role="group">
          {kids.map((child) => (
            <ItemRow key={child.id} item={child} visible={visible} focusId={focusId} clearFocus={clearFocus}
              onToggle={onToggle} onText={onText} onKey={onKey} onAddSub={onAddSub} onDelete={onDelete}/>
          ))}
        </ul>
      )}
    </li>
  );
}

