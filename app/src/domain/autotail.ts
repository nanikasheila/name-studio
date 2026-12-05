// しっぽを付ける: tails for speech that has none, aimed at whoever is
// speaking. A panel's rough drawing is grouped into figures (strokes whose
// boxes touch); speakers take figures in reading order (the first to speak
// is the rightmost figure in a manga, the leftmost in a left-bound book), and a tail points at the top of its figure, the
// head. A speaker who already has a tail in the panel keeps that direction.
// With nothing drawn, the tail points down into the panel.
import { balloonExtent, defaultTailStyle, resolvedShape } from "./balloon";
import { bounds, boxCenter, centroid, insidePolygon } from "../model/geometry";
import type { Binding, BoxMm, Line, Page, Panel, Point } from "../model/model";
import { panelContents } from "./panels";

/** How far past the balloon a tail reaches (mm), at most. */
const REACH = 12;
/** Strokes this close (mm) belong to the same figure. */
const TOUCH = 4;

/** Speech that wants a tail: a balloon, no tail, not joined to another balloon. */
export function wantsTail(page: Page, line: Line): boolean {
  return (
    line.kind === "speech" &&
    resolvedShape(line) !== "none" &&
    !line.tails?.length &&
    !line.linkTo &&
    !page.lines.some((other) => other.linkTo === line.id)
  );
}

/** The figures drawn in a panel: strokes grouped where they come within TOUCH of each other (their lines, not
 * their boxes: a speed line's box is most of the panel), right to left. With `within` (the panel's box, mm), the
 * background sketched with the people is left out first: a long straight stroke that is not upright (a wall's top,
 * a road's edge, the horizon, a speed line), and a straight one aimed at a vanishing point of the panel's ruler
 * (`vanishing`, mm: the perspective lines drawn by hand), so the people it runs past are not taken together as one
 * figure the size of the panel (第4話 p14: two people, a van and its stairs, joined by speed lines into one). */
export function figures(page: Page, panel: Panel, within?: BoxMm, vanishing: readonly Point[] = []): BoxMm[] {
  const ids = new Set(panelContents(page, panel).strokes);
  const strokes = page.strokes.filter((stroke) => ids.has(stroke.id) && !(within && backgroundLine(stroke.points, within, vanishing)));
  // Dialogue boxes are not figures; strokes under a balloon (its text drawn by hand) are left out.
  const balloons = page.lines.filter((line) => line.panel === panel.id).map(balloonExtent);
  const lines = strokes
    .map((stroke) => {
      const points = stroke.points.map(([x, y]) => [x, y] as Point);
      return { points, box: bounds(points) };
    })
    .filter(({ box }) => !balloons.some((b) => contains(b, box)));
  // Join strokes that come close (union-find over pairs whose boxes are near, then their points).
  const parent = lines.map((_, i) => i);
  const root = (i: number): number => (parent[i] === i ? i : (parent[i] = root(parent[i])));
  for (let i = 0; i < lines.length; i++)
    for (let j = i + 1; j < lines.length; j++)
      if (root(i) !== root(j) && touches(lines[i].box, lines[j].box) && near(lines[i].points, lines[j].points)) parent[root(i)] = root(j);
  const groups = new Map<number, BoxMm>();
  lines.forEach(({ box }, i) => {
    const r = root(i);
    const was = groups.get(r);
    groups.set(r, was ? union(was, box) : box);
  });
  // Specks (a stray dot, a short dash) are not figures.
  return [...groups.values()].filter(([x0, y0, x1, y1]) => Math.max(x1 - x0, y1 - y0) >= 6).sort((a, b) => b[2] + b[0] - (a[2] + a[0]));
}

/** A stroke at least this share of the panel's shorter side long, … */
const LONG_SHARE = 0.25;
/** …straight (no point farther than this share of its length from the line between its ends) … */
const STRAIGHT_SHARE = 0.08;
/** …and leaning more than this (degrees) from upright is a line of the background, not a figure's. */
const UPRIGHT_DEG = 20;
/** A straight stroke this share of the shorter side long or more whose line passes this near a vanishing point
 * (share of the shorter side) is a perspective line, whichever way it leans. */
const AIMED_LONG_SHARE = 0.1;
const AIMED_NEAR_SHARE = 0.04;

function backgroundLine(points: readonly (readonly number[])[], [px0, py0, px1, py1]: BoxMm, vanishing: readonly Point[]): boolean {
  if (points.length < 2) return false;
  const [ax, ay] = points[0];
  const [bx, by] = points[points.length - 1];
  const length = Math.hypot(bx - ax, by - ay);
  const short = Math.min(px1 - px0, py1 - py0);
  if (length < AIMED_LONG_SHARE * short) return false;
  const straight = points.every(([x, y]) => Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / length <= STRAIGHT_SHARE * length);
  if (!straight) return false;
  const aimed = vanishing.some(([vx, vy]) => Math.abs((bx - ax) * (ay - vy) - (ax - vx) * (by - ay)) / length <= AIMED_NEAR_SHARE * short);
  if (aimed) return true;
  if (length < LONG_SHARE * short) return false;
  return (Math.atan2(Math.abs(bx - ax), Math.abs(by - ay)) * 180) / Math.PI > UPRIGHT_DEG;
}

/** Two strokes come within TOUCH of each other somewhere (the distance between their segments). */
function near(a: readonly Point[], b: readonly Point[]): boolean {
  if (a.length === 1 || b.length === 1) {
    const one = a.length === 1 ? a : b;
    const other = a.length === 1 ? b : a;
    return other.length === 1
      ? Math.hypot(one[0][0] - other[0][0], one[0][1] - other[0][1]) <= TOUCH
      : other.slice(1).some((q, k) => toSegment(one[0], other[k], q) <= TOUCH);
  }
  for (let i = 1; i < a.length; i++) for (let j = 1; j < b.length; j++) if (segments(a[i - 1], a[i], b[j - 1], b[j]) <= TOUCH) return true;
  return false;
}

function toSegment([px, py]: Point, [ax, ay]: Point, [bx, by]: Point): number {
  const dx = bx - ax;
  const dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len > 0 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function segments(a: Point, b: Point, c: Point, d: Point): number {
  const cross = (p: Point, q: Point, r: Point) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const d1 = cross(c, d, a);
  const d2 = cross(c, d, b);
  const d3 = cross(a, b, c);
  const d4 = cross(a, b, d);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return 0;
  return Math.min(toSegment(a, c, d), toSegment(b, c, d), toSegment(c, a, b), toSegment(d, a, b));
}

function touches(a: BoxMm, b: BoxMm): boolean {
  return a[0] - TOUCH <= b[2] && b[0] - TOUCH <= a[2] && a[1] - TOUCH <= b[3] && b[1] - TOUCH <= a[3];
}

function union(a: BoxMm, b: BoxMm): BoxMm {
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
}

function contains(outer: BoxMm, inner: BoxMm): boolean {
  return outer[0] <= inner[0] && outer[1] <= inner[1] && inner[2] <= outer[2] && inner[3] <= outer[3];
}

/** Where a figure's head is: the middle of its top part. */
function head([x0, y0, x1, y1]: BoxMm): Point {
  return [(x0 + x1) / 2, y0 + Math.min(12, (y1 - y0) * 0.15)];
}

/** The tip of a tail from `line` towards `target`: out of the balloon, at most REACH past it, short of the target. */
function tipTowards(line: Line, target: Point): Point {
  const box = balloonExtent(line);
  const [cx, cy] = boxCenter(box);
  let [dx, dy] = [target[0] - cx, target[1] - cy];
  const distance = Math.hypot(dx, dy);
  if (distance < 1e-6) [dx, dy] = [0, 1];
  else [dx, dy] = [dx / distance, dy / distance];
  // Where the ray leaves the balloon's box.
  const halfW = (box[2] - box[0]) / 2;
  const halfH = (box[3] - box[1]) / 2;
  const exit = Math.min(Math.abs(dx) > 1e-6 ? halfW / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-6 ? halfH / Math.abs(dy) : Infinity);
  // Stop a little short of the head, but always stick out a few mm.
  const reach = Math.max(4, Math.min(REACH, distance - exit - 3));
  return [cx + dx * (exit + reach), cy + dy * (exit + reach)];
}

/** Down into the panel from the balloon, leaning towards the panel's middle. */
function fallbackTarget(line: Line, panel: Panel | undefined): Point {
  const [cx, cy] = boxCenter(balloonExtent(line));
  if (!panel) return [cx - 4, cy + 40];
  const [mx] = centroid(panel.shape);
  const [, , , py1] = bounds(panel.shape);
  const target: Point = [cx + (mx - cx) * 0.4, Math.max(cy + 20, py1 - 4)];
  return insidePolygon(panel.shape, target) ? target : [cx + (mx - cx) * 0.4, cy + 20];
}

/**
 * Give every speech line on the page that has no tail one (see the top of
 * the file). Returns how many tails were added.
 */
export function addAutoTails(page: Page, binding: Binding = "right"): number {
  let added = 0;
  const panels = new Map(page.panels.map((panel) => [panel.id, panel]));
  // Panel by panel, lines in reading order.
  const byPanel = new Map<string, Line[]>();
  for (const line of page.lines) {
    const key = line.panel ?? "";
    byPanel.set(key, [...(byPanel.get(key) ?? []), line]);
  }
  for (const [panelId, lines] of byPanel) {
    const panel = panels.get(panelId);
    // Figures in reading order: right to left, or from the left in a left-bound book.
    const found = panel ? figures(page, panel) : [];
    if (binding === "left") found.reverse();
    // Speakers in the order they first speak; no speaker counts as its own.
    const order: (string | undefined)[] = [];
    for (const line of lines) if (line.kind === "speech" && !order.includes(line.speaker)) order.push(line.speaker);
    for (const line of lines) {
      if (!wantsTail(page, line)) continue;
      // The same speaker's tail in this panel, if there is one.
      const earlier = lines.find((other) => other !== line && other.speaker && other.speaker === line.speaker && other.tails?.length);
      let target: Point;
      if (earlier?.tails?.length) target = earlier.tails[0].tip;
      else if (found.length) target = head(found[order.indexOf(line.speaker) % found.length]);
      else target = fallbackTarget(line, panel);
      line.tails = [{ tip: tipTowards(line, target), style: defaultTailStyle(line) }];
      added++;
    }
  }
  return added;
}
