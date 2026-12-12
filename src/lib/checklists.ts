import { useStored } from "./store";
import { uid } from "./utils";

// Checklists for the Planner tab: named lists of items, each of which can hold sub-items to any depth.
// Stored under "checklists" (synced to the "Checklists" tab of Dashboard Data).

export type CheckItem = { id: string; text: string; done: boolean; children: CheckItem[] };
export type Checklist = { id: string; name: string; items: CheckItem[]; createdAt: string };

export const CHECKLISTS_KEY = "checklists";
export const useChecklists = () => useStored<Checklist[]>(CHECKLISTS_KEY, []);

export const newItem = (text = ""): CheckItem => ({ id: uid(), text, done: false, children: [] });
export const newChecklist = (name: string): Checklist => ({ id: uid(), name, items: [newItem()], createdAt: new Date().toISOString() });

// ---------- Tree helpers (all return new arrays; untouched branches keep their identity) ----------

export function mapItem(items: CheckItem[], id: string, fn: (item: CheckItem) => CheckItem): CheckItem[] {
  let changed = false;
  const next = items.map((item) => {
    if (item.id === id) {
      changed = true;
      return fn(item);
    }
    const children = mapItem(item.children, id, fn);
    if (children !== item.children) {
      changed = true;
      return { ...item, children };
    }
    return item;
  });
  return changed ? next : items;
}

export function removeItem(items: CheckItem[], id: string): CheckItem[] {
  const i = items.findIndex((item) => item.id === id);
  if (i >= 0) return [...items.slice(0, i), ...items.slice(i + 1)];
  let changed = false;
  const next = items.map((item) => {
    const children = removeItem(item.children, id);
    if (children !== item.children) changed = true;
    return children !== item.children ? { ...item, children } : item;
  });
  return changed ? next : items;
}

// Where an item sits: the list it is in, its index there, and its parent (null at the top).
type Place = { siblings: CheckItem[]; index: number; parent: CheckItem | null };
export function locate(items: CheckItem[], id: string, parent: CheckItem | null = null): Place | null {
  const index = items.findIndex((item) => item.id === id);
  if (index >= 0) return { siblings: items, index, parent };
  for (const item of items) {
    const found = locate(item.children, id, item);
    if (found) return found;
  }
  return null;
}

// Replaces the list that holds `parentId`'s children (or the top level when parentId is null).
function setChildren(items: CheckItem[], parentId: string | null, fn: (children: CheckItem[]) => CheckItem[]) {
  return parentId === null ? fn(items) : mapItem(items, parentId, (p) => ({ ...p, children: fn(p.children) }));
}

export function insertAfter(items: CheckItem[], afterId: string, item: CheckItem): CheckItem[] {
  const place = locate(items, afterId);
  if (!place) return [...items, item];
  return setChildren(items, place.parent?.id ?? null, (list) => [...list.slice(0, place.index + 1), item, ...list.slice(place.index + 1)]);
}

export const addChild = (items: CheckItem[], parentId: string, item: CheckItem) => mapItem(items, parentId, (p) => ({ ...p, children: [...p.children, item] }));

// Tab: becomes the last sub-item of the visible item just above it at the same level.
export function indent(items: CheckItem[], id: string, isVisible: (item: CheckItem) => boolean): CheckItem[] {
  const place = locate(items, id);
  if (!place) return items;
  const above = place.siblings.slice(0, place.index).reverse().find(isVisible);
  if (!above) return items;
  const item = place.siblings[place.index];
  return addChild(removeItem(items, id), above.id, item);
}

// Shift+Tab: moves out one level, just below its old parent.
export function outdent(items: CheckItem[], id: string): CheckItem[] {
  const place = locate(items, id);
  if (!place?.parent) return items;
  const item = place.siblings[place.index];
  return insertAfter(removeItem(items, id), place.parent.id, item);
}

// Counts every item; a done item counts all of its sub-items as done too.
export function tally(items: CheckItem[], parentDone = false): { done: number; total: number } {
  return items.reduce((acc, item) => {
    const isDone = parentDone || item.done;
    const sub = tally(item.children, isDone);
    return { done: acc.done + (isDone ? 1 : 0) + sub.done, total: acc.total + 1 + sub.total };
  }, { done: 0, total: 0 });
}

// ---------- Sheet rows: one row per item, in order, with its parent's ID ----------

export type FlatRow = { listId: string; listName: string; itemId: string; parentId: string; text: string; done: boolean; level: number };

export function flatten(lists: Checklist[]): FlatRow[] {
  const out: FlatRow[] = [];
  for (const list of lists) {
    const walk = (items: CheckItem[], parentId: string, level: number) => items.forEach((item) => {
      out.push({ listId: list.id, listName: list.name, itemId: item.id, parentId, text: item.text, done: item.done, level });
      walk(item.children, item.id, level + 1);
    });
    if (!list.items.length) out.push({ listId: list.id, listName: list.name, itemId: "", parentId: "", text: "", done: false, level: 0 });
    walk(list.items, "", 0);
  }
  return out;
}

export function unflatten(rows: FlatRow[], previous: Checklist[]): Checklist[] {
  const lists = new Map<string, Checklist>();
  const nodes = new Map<string, CheckItem>();
  for (const row of rows) {
    let list = lists.get(row.listId);
    if (!list) {
      list = { id: row.listId, name: row.listName || "Untitled list", items: [], createdAt: previous.find((l) => l.id === row.listId)?.createdAt ?? new Date().toISOString() };
      lists.set(row.listId, list);
    }
    if (!row.itemId && !row.text) continue;
    const item: CheckItem = { id: row.itemId || uid(), text: row.text, done: row.done, children: [] };
    if (nodes.has(item.id)) item.id = uid();
    nodes.set(item.id, item);
    const parent = row.parentId ? nodes.get(row.parentId) : undefined;
    (parent ? parent.children : list.items).push(item); // unknown parent: goes to the top level
  }
  return [...lists.values()];
}
