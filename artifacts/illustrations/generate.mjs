// Generates the 160x120 "miniature real product UI" empty-state illustrations
// for every component in packages/ui/registry.json.
// Colours are scoped CSS variables; every id carries the file's own prefix.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "svg");
const icons = JSON.parse(readFileSync(join(here, "icons.json"), "utf8"));

// Remix `*-line` icons are drawn on a 24 grid; this samples one at `size`.
const icon = (name, x, y, size, variant = "icon") => {
  const d = icons[name];
  if (!d) throw new Error(`unknown icon: ${name}`);
  return `<g transform="translate(${x} ${y}) scale(${+(size / 24).toFixed(4)})" style="fill: var(--${variant})"><path d="${d}" /></g>`;
};

// Text is never typeset: titles are 5 tall, body copy 4, both fully rounded.
const title = (x, y, w, h = 5, variant = "bar-strong") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" style="fill: var(--${variant})" />`;
const line = (x, y, w, h = 4, variant = "bar") => title(x, y, w, h, variant);

const rect = (x, y, w, h, r, fill, { stroke = false } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" style="fill: var(--${fill})${stroke ? "; stroke: var(--surface-border); stroke-width: 1" : ""}" />`;

const toggle = (x, y, on) =>
  `<rect x="${x}" y="${y}" width="20" height="9" rx="4.5" style="fill: var(${on ? "--icon-2" : "--surface"}); stroke: var(--surface-border); stroke-width: 1" /><circle cx="${x + (on ? 15 : 5)}" cy="${y + 4.5}" r="3.4" style="fill: var(${on ? "--on-accent" : "--icon"})" />`;

// Slate gradient chip: keycap-like confirmations, never the accent.
const slate = (x, y, w, h, r) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" style="fill: url(#PREFIX-slate)" />`;

// Main surfaces. Both keep the bounding box centred near (80, 60) with >= 14 padding.
const BACK = (x = 40, y = 16, w = 94, h = 52) => rect(x, y, w, h, 12, "back");
const PAGE = (x = 26, y = 30, w = 108, h = 72) => rect(x, y, w, h, 12, "surface", { stroke: true });

// Browser chrome: 18 tall tab strip, one active tab, window dots.
const chrome = (x, y, w, tabW = 38) => `
    ${rect(x, y, w, 18, 10, "tabstrip")}
    ${rect(x + 5, y + 3.5, tabW, 13.5, 5, "surface")}
    ${line(x + 11, y + 7.75, tabW - 20, 5)}
    ${line(x + tabW + 12, y + 7.75, 14, 5)}
    <g style="fill: var(--icon)"><circle cx="${x + w - 13}" cy="${y + 9}" r="1.1" /><circle cx="${x + w - 8}" cy="${y + 9}" r="1.1" /><circle cx="${x + w - 3}" cy="${y + 9}" r="1.1" /></g>`;

const WINDOW = (x = 24, y = 32, w = 112, h = 66, tabW = 38) => `
    ${rect(x, y, w, h, 11, "tabstrip", { stroke: true })}
    ${chrome(x, y, w, tabW)}
    <path d="M${x + 0.5} ${y + 18}H${x + w - 0.5}V${y + h - 10}A10 10 0 0 1 ${x + w - 10.5} ${y + h - 0.5}H${x + 10.5}A10 10 0 0 1 ${x + 0.5} ${y + h - 10}Z" style="fill: var(--surface)" />`;

// Each scene returns the *contents* of the shadowed group; the card itself comes from PAGE/WINDOW.
// Rules: 2-3 objects, bounding box centred on (80, 60), >= 14 padding, no text, exactly one accent.
const scenes = {
  frame: {
    aria: "An empty framed container with a header, stacked panels and a footer",
    back: () => BACK(38, 14, 98, 54),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${rect(32, 36, 96, 22, 7, "cell")}
    ${title(37, 41, 26)}
    ${line(37, 50, 46, 3.5)}
    <g class="PREFIX-cta">${rect(100, 41.5, 22, 12, 6, "accent")}${icon("add", 107, 44.5, 6, "on-accent")}</g>
    ${rect(32, 61, 96, 14, 6, "surface", { stroke: true })}
    ${line(37, 66, 32)}
    ${rect(32, 77, 96, 14, 6, "surface", { stroke: true })}
    ${line(37, 82, 46)}`,
  },

  "layer-card": {
    aria: "An empty layered card with a secondary layer peeking out behind it",
    back: () => BACK(42, 14, 90, 50),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${rect(32, 36, 96, 28, 8, "cell")}
    ${icon("layers", 74, 43, 14)}
    ${title(32, 70, 30)}
    ${line(32, 78, 66)}
    ${line(32, 86, 50)}
    ${icon("arrow-right", 118, 76, 8, "icon-2")}`,
  },

  "layer-dialog": {
    aria: "An empty dialog with a fixed title and an action footer over a dimmed panel",
    back: () => BACK(26, 30, 108, 72),
    surface: () => rect(38, 30, 84, 64, 11, "surface", { stroke: true }),
    content: () => `
    ${title(44, 37, 30)}
    ${line(44, 50, 64)}
    ${line(44, 57, 46)}
    ${rect(44, 66, 72, 0.8, 0, "surface-border")}
    ${rect(44, 72, 22, 12, 6, "surface", { stroke: true })}
    ${line(49, 76, 12)}
    <g class="PREFIX-cta">${rect(96, 72, 20, 12, 6, "accent")}${icon("check", 101.5, 74.5, 7, "on-accent")}</g>`,
  },

  "inline-tip": {
    aria: "A page with an informational tip and no content below it",
    back: () => BACK(40, 16, 94, 52),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${title(32, 36, 26)}
    ${rect(32, 46, 96, 22, 8, "cell", { stroke: true })}
    ${icon("info", 37, 51, 11, "accent")}
    ${line(52, 50.5, 60)}
    ${line(52, 58.5, 40, 3.5)}
    ${line(32, 78, 74)}
    ${line(32, 86.5, 52)}`,
  },

  "status-badge": {
    aria: "A resource list where every status badge is idle",
    back: () => BACK(40, 16, 94, 52),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${title(32, 36, 28)}
    ${[0, 1, 2]
      .map(
        (i) => `
      ${rect(32, 46 + i * 17, 96, 13, 6.5, "surface", { stroke: true })}
      ${line(37, 50.5 + i * 17, 26)}
      ${i === 0 ? `<g class="PREFIX-pulse"><circle cx="105" cy="${52.5 + i * 17}" r="2.2" style="fill: var(--accent)" /></g>` : ""}
      <circle cx="105" cy="${52.5 + i * 17}" r="2.2" style="fill: var(${i === 0 ? "--accent" : "--icon"})" />
      ${rect(111, 48 + i * 17, 13, 8, 4, "cell")}`,
      )
      .join("")}`,
  },

  copy: {
    aria: "A value with a copy button and a confirmation tooltip",
    back: () => BACK(40, 16, 94, 52),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${title(32, 36, 22)}
    ${rect(32, 46, 96, 20, 8, "cell", { stroke: true })}
    ${icon("folder", 37, 51, 10)}
    ${line(51, 54, 34, 5)}
    <g class="PREFIX-cta">${rect(105, 49, 18, 14, 7, "accent")}${icon("copy", 109.5, 52.5, 7, "on-accent")}</g>
    <g>${slate(96, 72, 32, 13, 6.5)}${icon("check", 101, 75, 7, "on-slate")}${line(111, 76.5, 11, 4, "on-slate")}</g>
    ${rect(127, 78.5, 0.8, 0, 0, "surface-border")}
    ${line(32, 84, 60)}`,
  },

  "inline-copy-text": {
    aria: "A list of short identifiers with inline copy controls",
    back: () => BACK(40, 16, 94, 52),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${title(32, 36, 24)}
    ${["lock", "useradd", "mail"]
      .map(
        (name, i) => `
      ${icon(name, 32, 48 + i * 17, 10, i === 0 ? "icon-2" : "icon")}
      ${line(46, 50.5 + i * 17, 34)}
      ${i === 0 ? `<g class="PREFIX-cta">${rect(108, 46 + i * 17, 14, 10, 5, "accent")}${icon("copy", 111, 48, 7, "on-accent")}</g>` : rect(108, 46 + i * 17, 14, 10, 5, "cell")}
      ${i === 0 ? "" : icon("copy", 111, 48 + i * 17, 7, "icon-2")}
      ${i < 2 ? rect(32, 62 + i * 17, 90, 0.8, 0, "surface-border") : ""}`,
      )
      .join("")}`,
  },

  filters: {
    aria: "A filter bar with applied chips and no matching results",
    back: () => BACK(40, 16, 94, 52),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${rect(32, 36, 96, 16, 8, "cell", { stroke: true })}
    ${icon("filter", 36, 39.5, 9, "icon-2")}
    ${rect(48, 38, 30, 12, 6, "surface")}
    ${line(52, 42, 16)}
    ${icon("down", 66, 44, 6, "icon-2")}
    ${icon("search", 84, 39.5, 9)}
    ${line(96, 42, 18)}
    ${rect(32, 56, 30, 11, 5.5, "cell", { stroke: true })}
    ${line(36, 59.5, 16, 4)}
    ${icon("close", 55, 59.5, 5, "icon-2")}
    ${rect(66, 56, 26, 11, 5.5, "cell", { stroke: true })}
    ${line(70, 59.5, 12, 4)}
    ${icon("close", 85, 59.5, 5, "icon-2")}
    <g class="PREFIX-cta">${rect(96, 56, 16, 11, 5.5, "accent")}${icon("add", 100.5, 58.5, 6, "on-accent")}</g>
    ${icon("search", 74, 71, 13)}
    ${title(64, 89, 32)}`,
  },

  slider: {
    aria: "A slider with value badges and nothing selected yet",
    back: () => BACK(40, 16, 94, 52),
    surface: () => PAGE(26, 30, 108, 72),
    content: () => `
    ${title(32, 36, 30)}
    ${rect(46, 46, 20, 13, 6.5, "surface", { stroke: true })}
    ${line(51, 50, 10)}
    ${rect(82, 46, 20, 13, 6.5, "surface", { stroke: true })}
    ${line(87, 50, 10)}
    <g class="PREFIX-cta">
      ${rect(50, 65, 45, 4, 2, "accent")}
      <circle cx="50" cy="67" r="4.5" style="fill: var(--surface); stroke: var(--accent); stroke-width: 1" />
    </g>
    ${rect(32, 65, 18, 4, 2, "cell")}
    ${rect(95, 65, 33, 4, 2, "cell")}
    <circle cx="95" cy="67" r="4.5" style="fill: var(--surface); stroke: var(--icon); stroke-width: 1" />
    ${rect(32, 78, 96, 0.8, 0, "surface-border")}
    ${line(32, 84, 66)}
    ${line(32, 92, 48)}`,
  },

  "delete-resource": {
    aria: "A deletion dialog waiting for a typed confirmation",
    back: () => BACK(26, 30, 108, 72),
    surface: () => rect(38, 28, 84, 68, 11, "surface", { stroke: true }),
    content: () => `
    ${icon("trash", 44, 34, 10, "icon-2")}
    ${title(58, 36.5, 30)}
    ${line(44, 50, 66, 3.5)}
    ${line(44, 57, 44, 3.5)}
    ${rect(44, 64, 72, 13, 6.5, "cell", { stroke: true })}
    ${line(48, 68.5, 28)}
    ${rect(44, 82, 20, 11, 5.5, "surface", { stroke: true })}
    ${line(49, 85.5, 10, 4)}
    <g class="PREFIX-cta">${rect(96, 82, 20, 11, 5.5, "accent")}${icon("check", 101.5, 84, 7, "on-accent")}</g>`,
  },

  "project-overview": {
    aria: "A workspace overview with empty metric cards and a deployment row",
    back: () => BACK(40, 14, 94, 52),
    surface: () => PAGE(22, 28, 116, 74),
    content: () => `
    ${title(28, 34, 30)}
    ${rect(96, 31, 36, 12, 6, "cell", { stroke: true })}
    ${line(101, 35, 18)}
    ${icon("down", 124, 36, 6, "icon-2")}
    ${[0, 1, 2]
      .map(
        (i) => `
      ${rect(28 + i * 36, 49, 32, 24, 6, "cell")}
      ${line(32 + i * 36, 53, 12, 3.5)}
      ${title(32 + i * 36, 60, 18)}`,
      )
      .join("")}
    ${rect(28, 79, 104, 16, 6, "surface", { stroke: true })}
    ${icon("server", 33, 82, 10)}
    ${line(47, 85, 26)}
    <g class="PREFIX-pulse"><circle cx="115" cy="87" r="2.2" style="fill: var(--accent)" /></g>
    <circle cx="115" cy="87" r="2.2" style="fill: var(--accent)" />
    ${rect(121, 83, 7, 8, 4, "cell")}`,
  },

  "team-members": {
    aria: "A team directory with nobody added yet",
    back: () => BACK(40, 14, 94, 52),
    surface: () => PAGE(22, 28, 116, 74),
    content: () => `
    ${title(28, 34, 26)}
    ${rect(90, 29, 14, 13, 6.5, "cell", { stroke: true })}
    ${icon("search", 93, 32, 8, "icon-2")}
    <g class="PREFIX-cta">${rect(108, 29, 24, 13, 6.5, "accent")}${icon("useradd", 112, 32.5, 7, "on-accent")}</g>
    ${[0, 1, 2]
      .map(
        (i) => `
      ${rect(28, 48 + i * 17, 104, 14, 7, "surface", { stroke: true })}
      <circle cx="37" cy="${55 + i * 17}" r="4.5" style="fill: var(--cell)" />
      ${line(46, 52.5 + i * 17, 30)}
      ${rect(102, 50.5 + i * 17, 26, 9, 4.5, "cell")}`,
      )
      .join("")}`,
  },

  "workspace-settings": {
    aria: "A settings form with notification toggles and a save action",
    back: () => BACK(40, 14, 94, 52),
    surface: () => PAGE(22, 28, 116, 74),
    content: () => `
    ${icon("settings", 28, 32, 9, "icon-2")}
    ${title(41, 34, 26)}
    ${rect(28, 44, 104, 0.8, 0, "surface-border")}
    ${rect(28, 50, 104, 14, 7, "cell", { stroke: true })}
    ${line(33, 54, 34)}
    ${toggle(106, 52.5, true)}
    ${rect(28, 68, 104, 14, 7, "cell", { stroke: true })}
    ${line(33, 72, 26)}
    ${toggle(106, 70.5, false)}
    <g class="PREFIX-cta">${rect(92, 87, 40, 12, 6, "accent")}${icon("check", 97, 89.5, 7, "on-accent")}${line(107, 91, 16, 4, "on-accent")}</g>`,
  },

  "pricing-plan": {
    aria: "A pricing card with a price, included features and a choose-plan action",
    back: () => BACK(45, 16, 76, 65),
    surface: () => PAGE(38, 26, 84, 78),
    content: () => `
    ${title(46, 34, 28)}
    ${line(46, 44, 58)}
    ${title(46, 55, 30, 8)}
    ${line(80, 59, 20)}
    ${icon("check", 46, 70, 8)}${line(58, 72, 44)}
    ${icon("check", 46, 80, 8)}${line(58, 82, 34)}
    <g class="PREFIX-cta">${rect(46, 92, 68, 8, 4, "accent")}${line(66, 94, 28, 4, "on-accent")}</g>`,
  },

  "pricing-plans": {
    aria: "Two pricing plans side by side with one recommended plan action",
    back: () => BACK(28, 18, 104, 65),
    surface: () => `${PAGE(20, 28, 57, 74)}${PAGE(83, 28, 57, 74)}`,
    content: () =>
      [26, 89]
        .map(
          (x, index) => `
    ${title(x, 36, 27)}
    ${line(x, 46, 37)}
    ${title(x, 57, 23, 7)}
    ${icon("check", x, 71, 7)}${line(x + 11, 73, 27)}
    ${icon("check", x, 80, 7)}${line(x + 11, 82, 21)}
    <g class="${index ? "PREFIX-cta" : ""}">${rect(x, 92, 45, 6, 3, index ? "accent" : "cell")}${line(x + 12, 93, 21, 4, index ? "on-accent" : "bar-strong")}</g>`,
        )
        .join(""),
  },

  "pricing-table": {
    aria: "A pricing comparison table with two tiers and included feature checkmarks",
    back: () => BACK(34, 16, 100, 60),
    surface: () => PAGE(22, 28, 116, 74),
    content: () => `
    ${rect(98, 34, 34, 62, 6, "cell")}
    ${title(68, 36, 21)}${title(104, 36, 21)}
    ${title(68, 47, 17, 7)}${title(104, 47, 17, 7)}
    ${rect(68, 59, 23, 7, 3.5, "back")}
    <g class="PREFIX-cta">${rect(104, 59, 23, 7, 3.5, "accent")}</g>
    ${[0, 1, 2].map((i) => `${line(28, 73 + i * 9, 28)}${icon("check", 75, 71 + i * 9, 8)}${icon("check", 111, 71 + i * 9, 8)}`).join("")}`,
  },

  "bookmarks-empty": {
    aria: "A browser window showing an empty bookmarks folder",
    back: () => BACK(40, 20, 100, 54),
    surface: () => WINDOW(24, 32, 112, 66, 38),
    content: () => `
    ${title(30, 56.5, 30)}
    <g class="PREFIX-cta">${rect(110, 53, 22, 12, 6, "accent")}${icon("add", 117, 56, 6, "on-accent")}</g>
    ${icon("folder", 73, 64.5, 14)}
    ${title(63, 81, 34)}
    ${line(54, 89, 52)}`,
  },

  "ui-sdk-select": {
    aria: "A select trigger with an open list and a selected option",
    back: () => BACK(44, 15, 87, 59),
    surface: () => PAGE(26, 24, 108, 78),
    content: () => `
    ${rect(35, 32, 90, 13, 5, "cell", { stroke: true })}
    ${title(41, 36, 30)}${icon("down", 113, 34, 8)}
    ${rect(35, 50, 90, 44, 6, "surface", { stroke: true })}
    <g class="PREFIX-cta">${rect(39, 54, 82, 11, 4, "accent")}${line(45, 57, 36, 4, "on-accent")}${icon("check", 108, 56, 7, "on-accent")}</g>
    ${line(45, 72, 44)}${line(45, 84, 31)}`,
  },

  "ui-sdk-switch": {
    aria: "Two settings rows, one with the switch on and one off",
    back: () => BACK(42, 22, 91, 55),
    surface: () => PAGE(25, 32, 110, 63),
    content: () => `
    ${title(33, 42, 51)}
    ${line(33, 60, 37)}<g class="PREFIX-cta">${rect(103, 57, 22, 10, 5, "accent")}${rect(116, 59, 6, 6, 3, "on-accent")}</g>
    ${line(33, 77, 42)}${toggle(104, 74, false)}`,
  },

  "ui-sdk-collapsible": {
    aria: "An expanded disclosure with a trigger and two lines of content",
    back: () => BACK(39, 18, 99, 52),
    surface: () => PAGE(25, 29, 110, 68),
    content: () => `
    ${rect(33, 38, 94, 16, 5, "cell", { stroke: true })}
    ${title(39, 43, 38)}<g class="PREFIX-cta">${rect(111, 41, 11, 10, 4, "accent")}${icon("down", 113, 43, 7, "on-accent")}</g>
    ${rect(33, 60, 94, 28, 6, "cell", { stroke: true })}
    ${line(39, 67, 66)}${line(39, 77, 49)}`,
  },

  "ui-sdk-button": {
    aria: "A primary button beside outlined and muted buttons",
    back: () => BACK(42, 20, 92, 56),
    surface: () => PAGE(23, 30, 114, 67),
    content: () => `
    ${title(33, 42, 50)}${line(33, 53, 67)}
    <g class="PREFIX-cta">${rect(33, 69, 38, 14, 5, "accent")}${line(43, 74, 18, 4, "on-accent")}</g>
    ${rect(77, 69, 27, 14, 5, "surface", { stroke: true })}${line(83, 74, 15)}
    ${rect(110, 69, 17, 14, 5, "cell")}${icon("check", 114, 72, 9)}`,
  },

  "ui-sdk-input": {
    aria: "An email form with a labelled empty text field",
    back: () => BACK(45, 17, 88, 57),
    surface: () => PAGE(26, 27, 108, 75),
    content: () => `
    ${title(35, 38, 42)}
    <g class="PREFIX-cta">${rect(35, 49, 90, 19, 6, "accent")}${rect(36, 50, 88, 17, 5, "surface")}${line(43, 57, 38)}</g>
    ${line(35, 74, 58)}
    ${rect(35, 84, 30, 10, 4, "cell")}${line(42, 87, 16)}`,
  },

  "ui-sdk-checkbox": {
    aria: "A partially selected group of checkboxes",
    back: () => BACK(42, 19, 94, 53),
    surface: () => PAGE(24, 28, 112, 72),
    content: () => `
    <g class="PREFIX-cta">${rect(35, 39, 12, 12, 3, "accent")}${line(38, 44, 6, 2, "on-accent")}</g>${title(54, 43, 53)}
    ${rect(43, 58, 11, 11, 3, "cell", { stroke: true })}${icon("check", 44, 59, 9)}${line(62, 61.5, 35)}
    ${rect(43, 77, 11, 11, 3, "surface", { stroke: true })}${line(62, 80.5, 46)}`,
  },

  "ui-sdk-tabs": {
    aria: "A selected tab above its content panel",
    back: () => BACK(40, 16, 96, 58),
    surface: () => PAGE(24, 27, 112, 75),
    content: () => `
    ${rect(33, 35, 94, 16, 6, "cell")}
    <g class="PREFIX-cta">${rect(36, 38, 40, 10, 4, "accent")}${line(46, 41, 20, 4, "on-accent")}</g>${line(87, 41, 24)}
    ${rect(33, 57, 94, 35, 6, "surface", { stroke: true })}
    ${title(41, 64, 40)}${line(41, 75, 65)}${line(41, 83, 44)}`,
  },

  "ui-sdk-separator": {
    aria: "A card divided by a horizontal separator above three items separated vertically",
    back: () => BACK(40, 18, 94, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${title(36, 38, 42)}
    ${line(36, 48, 76)}
    <g class="PREFIX-cta">${rect(36, 61, 88, 2, 1, "accent")}</g>
    ${line(36, 77, 18)}
    ${rect(62, 72, 1.5, 14, 0.75, "bar-strong")}
    ${line(71, 77, 18)}
    ${rect(97, 72, 1.5, 14, 0.75, "bar-strong")}
    ${line(106, 77, 18)}`,
  },

  "ui-sdk-label": {
    aria: "A highlighted label above an input field and a labelled checkbox row",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <g class="PREFIX-cta">${rect(36, 38, 42, 6, 3, "accent")}</g>
    ${rect(36, 48, 88, 16, 5, "surface", { stroke: true })}${line(43, 54, 46)}
    ${rect(36, 74, 11, 11, 3, "cell", { stroke: true })}${icon("check", 37, 75, 9)}${line(54, 77.5, 56)}`,
  },

  "ui-sdk-textarea": {
    aria: "A labelled multi-line text area with a focused accent border and a submit button",
    back: () => BACK(44, 17, 90, 56),
    surface: () => PAGE(26, 27, 108, 75),
    content: () => `
    ${title(35, 36, 36)}
    <g class="PREFIX-cta">${rect(35, 46, 90, 34, 6, "accent")}${rect(36, 47, 88, 32, 5, "surface")}${line(42, 54, 66)}${line(42, 62, 52)}${line(42, 70, 34)}</g>
    ${line(35, 88, 44)}
    ${rect(95, 85, 30, 10, 4, "cell")}${line(102, 88, 16)}`,
  },

  "ui-sdk-avatar": {
    aria: "A profile card with an accent circular avatar above a stacked group of fallback avatars",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <g class="PREFIX-cta">${rect(36, 39, 24, 24, 12, "accent")}<circle cx="48" cy="48" r="3.5" style="fill: var(--on-accent)" />${rect(42, 53.5, 12, 5.5, 2.75, "on-accent")}</g>
    ${title(68, 44, 42)}
    ${line(68, 54, 52)}
    ${rect(36, 70, 88, 1, 0.5, "surface-border")}
    ${rect(36, 77, 14, 14, 7, "cell", { stroke: true })}<circle cx="43" cy="82.5" r="2.2" style="fill: var(--icon)" />${rect(39.5, 86, 7, 3, 1.5, "icon")}
    ${rect(46, 77, 14, 14, 7, "surface", { stroke: true })}${line(49.5, 82.5, 7, 3, "bar-strong")}
    ${rect(56, 77, 14, 14, 7, "cell", { stroke: true })}${line(59.5, 82.5, 7, 3, "icon")}
    ${line(78, 82, 42)}`,
  },

  "ui-sdk-progress": {
    aria: "A progress card with a primary accent progress bar and a secondary muted progress bar",
    back: () => BACK(40, 18, 94, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${title(36, 40, 44)}
    ${rect(104, 39, 20, 7, 3.5, "cell")}
    ${rect(36, 54, 88, 8, 4, "cell")}
    <g class="PREFIX-cta">${rect(36, 54, 58, 8, 4, "accent")}</g>
    ${line(36, 72, 34)}
    ${rect(36, 80, 88, 6, 3, "cell")}
    ${rect(36, 80, 32, 6, 3, "bar-strong")}`,
  },

  "ui-sdk-toggle": {
    aria: "A formatting toolbar with one pressed accent toggle button beside two unpressed buttons",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <g class="PREFIX-cta">${rect(36, 38, 22, 20, 6, "accent")}${line(42, 46, 10, 4, "on-accent")}</g>
    ${rect(63, 38, 22, 20, 6, "surface", { stroke: true })}${line(69, 46, 10, 4, "bar-strong")}
    ${rect(90, 38, 22, 20, 6, "cell")}${line(96, 46, 10, 4, "bar-strong")}
    ${title(36, 68, 56)}
    ${line(36, 79, 78)}
    ${line(36, 87, 48)}`,
  },

  "ui-sdk-toggle-group": {
    aria: "A joined three-button toggle group with the middle option selected above centered content",
    back: () => BACK(40, 18, 94, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${rect(35, 38, 90, 20, 6, "surface", { stroke: true })}
    ${line(44, 46, 12, 4, "bar-strong")}
    <g class="PREFIX-cta">${rect(65, 39, 30, 18, 4, "accent")}${line(74, 46, 12, 4, "on-accent")}</g>
    ${line(104, 46, 12, 4, "bar-strong")}
    ${title(56, 68, 48)}
    ${line(44, 79, 72)}
    ${line(54, 87, 52)}`,
  },

  "ui-sdk-radio-group": {
    aria: "Three radio options with the first option selected in accent",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <g class="PREFIX-cta">${rect(36, 40, 12, 12, 6, "accent")}<circle cx="42" cy="46" r="2.5" style="fill: var(--on-accent)" /></g>${title(55, 43.5, 48)}
    ${rect(36, 58, 12, 12, 6, "surface", { stroke: true })}${line(55, 62, 58)}
    ${rect(36, 76, 12, 12, 6, "surface", { stroke: true })}${line(55, 80, 42)}`,
  },

  "ui-sdk-slider": {
    aria: "A slider card with an accent single-thumb track above a muted dual-thumb range track",
    back: () => BACK(40, 18, 94, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${title(36, 40, 42)}
    ${rect(104, 39, 20, 7, 3.5, "cell")}
    ${rect(36, 56, 88, 4, 2, "cell")}
    <g class="PREFIX-cta">${rect(36, 56, 52, 4, 2, "accent")}<circle cx="88" cy="58" r="6" style="fill: var(--surface); stroke: var(--accent); stroke-width: 2" /></g>
    ${line(36, 73, 34)}
    ${rect(36, 82, 88, 4, 2, "cell")}
    ${rect(52, 82, 44, 4, 2, "bar-strong")}
    <circle cx="52" cy="84" r="4.5" style="fill: var(--surface); stroke: var(--bar-strong); stroke-width: 1.5" />
    <circle cx="96" cy="84" r="4.5" style="fill: var(--surface); stroke: var(--bar-strong); stroke-width: 1.5" />`,
  },

  "ui-sdk-accordion": {
    aria: "Three stacked accordion rows with the first item expanded and highlighted by an accent chevron",
    back: () => BACK(42, 17, 92, 56),
    surface: () => PAGE(26, 27, 108, 75),
    content: () => `
    ${title(35, 38, 44)}
    <g class="PREFIX-cta">${rect(114, 35.5, 11, 10, 4, "accent")}<g transform="rotate(180 119.5 40.5)">${icon("down", 116, 37, 7, "on-accent")}</g></g>
    ${line(35, 49, 74)}
    ${line(35, 57, 52)}
    ${rect(35, 66, 90, 1, 0.5, "surface-border")}
    ${title(35, 73, 52)}${icon("down", 116, 72, 7)}
    ${rect(35, 83, 90, 1, 0.5, "surface-border")}
    ${title(35, 89, 38)}${icon("down", 116, 88, 7)}`,
  },

  "ui-sdk-scroll-area": {
    aria: "A scrollable list container with stacked rows beside a vertical scrollbar track and accent thumb",
    back: () => BACK(42, 17, 92, 56),
    surface: () => PAGE(26, 27, 108, 75),
    content: () => `
    ${title(35, 38, 34)}
    ${rect(35, 48, 76, 1, 0.5, "surface-border")}
    ${line(35, 54, 62)}
    ${rect(35, 63, 76, 1, 0.5, "surface-border")}
    ${line(35, 69, 48)}
    ${rect(35, 78, 76, 1, 0.5, "surface-border")}
    ${line(35, 84, 56)}
    ${rect(120, 36, 5, 56, 2.5, "cell")}
    <g class="PREFIX-cta">${rect(120, 46, 5, 24, 2.5, "accent")}</g>`,
  },

  "ui-sdk-resizable": {
    aria: "A split layout with a sidebar panel, an accent vertical drag handle, and two vertically stacked panels",
    back: () => BACK(40, 17, 94, 56),
    surface: () => PAGE(26, 27, 108, 75),
    content: () => `
    ${rect(34, 35, 32, 58, 6, "cell")}
    ${title(40, 44, 18)}${line(40, 54, 20)}
    ${rect(71.5, 35, 1, 58, 0.5, "surface-border")}
    <g class="PREFIX-cta">${rect(68.5, 56, 7, 16, 3.5, "accent")}${rect(71, 60.5, 2, 7, 1, "on-accent")}</g>
    ${rect(78, 35, 48, 24, 6, "surface", { stroke: true })}${title(84, 44, 26)}
    ${rect(78, 63, 48, 1, 0.5, "surface-border")}${rect(96, 61.5, 12, 4, 2, "bar-strong")}
    ${rect(78, 68, 48, 25, 6, "cell")}${line(84, 76, 34)}${line(84, 84, 22)}`,
  },

  "ui-sdk-pagination": {
    aria: "A paginated list card with previous and next controls, an accent active page button, and ellipsis dots",
    back: () => BACK(40, 18, 94, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${title(36, 40, 46)}
    ${line(36, 51, 78)}
    ${rect(36, 62, 89, 1, 0.5, "surface-border")}
    ${rect(36, 72, 12, 14, 4, "cell")}<g transform="rotate(180 42 79)">${icon("arrow-right", 38.5, 75.5, 7)}</g>
    ${rect(51, 72, 13, 14, 4, "surface", { stroke: true })}${line(55, 77, 5, 4, "bar-strong")}
    <g class="PREFIX-cta">${rect(67, 72, 13, 14, 4, "accent")}${line(71, 77, 5, 4, "on-accent")}</g>
    <circle cx="85" cy="79" r="1.1" style="fill: var(--icon)" />
    <circle cx="89" cy="79" r="1.1" style="fill: var(--icon)" />
    <circle cx="93" cy="79" r="1.1" style="fill: var(--icon)" />
    ${rect(97, 72, 13, 14, 4, "surface", { stroke: true })}${line(101, 77, 5, 4, "bar-strong")}
    ${rect(113, 72, 12, 14, 4, "cell")}${icon("arrow-right", 115.5, 75.5, 7)}`,
  },

  "ui-sdk-field": {
    aria: "A form field set with a labelled focused input, helper line, divider, and horizontal checkbox field",
    back: () => BACK(42, 17, 92, 56),
    surface: () => PAGE(26, 27, 108, 75),
    content: () => `
    ${title(35, 37, 36)}
    <g class="PREFIX-cta">${rect(35, 46, 90, 16, 5, "accent")}${rect(36, 47, 88, 14, 4, "surface")}${line(42, 52, 42)}</g>
    ${line(35, 67, 64)}
    ${rect(35, 76, 90, 1, 0.5, "surface-border")}
    ${rect(35, 83, 10, 10, 3, "cell", { stroke: true })}${icon("check", 36, 84, 8)}${line(51, 86, 54)}`,
  },

  "ui-sdk-pin-input": {
    aria: "A verification code card with two filled slots, a separator dash, an active accent slot with a caret, and an empty slot",
    back: () => BACK(40, 18, 94, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${title(56, 40, 48)}
    ${rect(36, 54, 18, 20, 5, "cell", { stroke: true })}<circle cx="45" cy="64" r="2.5" style="fill: var(--bar-strong)" />
    ${rect(56, 54, 18, 20, 5, "cell", { stroke: true })}<circle cx="65" cy="64" r="2.5" style="fill: var(--bar-strong)" />
    ${rect(77, 63, 6, 2, 1, "icon")}
    <g class="PREFIX-cta">${rect(86, 54, 18, 20, 5, "accent")}${rect(87.2, 55.2, 15.6, 17.6, 4, "surface")}${rect(94.2, 59, 1.6, 10, 0.8, "accent")}</g>
    ${rect(106, 54, 18, 20, 5, "surface", { stroke: true })}
    ${line(50, 84, 60)}`,
  },

  "ui-sdk-number-field": {
    aria: "A labelled numeric stepper input with a minus button, centered value bar, and an accent plus button",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${title(36, 40, 34)}
    ${rect(36, 51, 88, 22, 6, "surface", { stroke: true })}
    ${rect(39, 54, 16, 16, 4, "cell")}${rect(44, 61.2, 6, 1.6, 0.8, "icon-2")}
    ${line(68, 60, 24, 4, "bar-strong")}
    <g class="PREFIX-cta">${rect(105, 54, 16, 16, 4, "accent")}${icon("add", 109, 58, 8, "on-accent")}</g>
    ${line(36, 81, 56)}`,
  },

  "ui-sdk-tooltip": {
    aria: "A floating dark tooltip bubble with a downward pointer above a highlighted accent trigger button",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${slate(48, 36, 64, 18, 6)}
    <path d="M76 53.5L80 58.5L84 53.5Z" style="fill: var(--slate-2)" />
    ${title(58, 43, 44, 4, "on-slate")}
    <g class="PREFIX-cta">${rect(58, 63, 44, 16, 6, "accent")}${line(68, 69, 24, 4, "on-accent")}</g>
    ${line(48, 86, 64)}`,
  },

  "ui-sdk-popover": {
    aria: "An accent trigger button above an open floating popover panel with a title and two labelled input rows",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <g class="PREFIX-cta">${rect(36, 35, 38, 13, 5, "accent")}${line(44, 39.5, 22, 4, "on-accent")}</g>
    ${rect(36, 53, 88, 40, 8, "cell", { stroke: true })}
    ${title(43, 59, 30, 4.5)}
    ${line(43, 69, 20, 3.5)}${rect(69, 66.5, 48, 9, 4, "surface", { stroke: true })}
    ${line(43, 81, 16, 3.5)}${rect(69, 78.5, 48, 9, 4, "surface", { stroke: true })}`,
  },

  "ui-sdk-hover-card": {
    aria: "An accent link above a floating profile preview card with an avatar and summary lines",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <g class="PREFIX-cta">${line(36, 38, 34, 4.5, "accent")}${rect(36, 44.5, 34, 1.2, 0.6, "accent")}</g>
    ${rect(36, 51, 88, 42, 8, "cell", { stroke: true })}
    <circle cx="51" cy="67" r="7.5" style="fill: var(--surface); stroke: var(--surface-border); stroke-width: 1" />
    ${title(64, 60, 34, 4.5)}
    ${line(64, 69, 52, 3.5)}
    ${line(64, 77, 40, 3.5)}`,
  },

  "ui-sdk-dialog": {
    aria: "A centered modal dialog over a dimmed backdrop with a title, close button, form field, and cancel and accent confirm actions",
    back: () => BACK(22, 20, 116, 80),
    surface: () => rect(36, 26, 88, 68, 10, "surface", { stroke: true }),
    content: () => `
    ${title(44, 34, 32, 4.5)}
    <path d="M111 34.5l4.5 4.5m0-4.5l-4.5 4.5" style="stroke: var(--icon); stroke-width: 1.4; stroke-linecap: round" />
    ${line(44, 43, 56, 3.5)}
    ${rect(44, 52, 72, 13, 5, "cell", { stroke: true })}${line(49, 56.5, 30, 3.5)}
    ${rect(62, 74, 24, 12, 5, "surface", { stroke: true })}${line(68, 78, 12, 4)}
    <g class="PREFIX-cta">${rect(90, 74, 26, 12, 5, "accent")}${line(96, 78, 14, 4, "on-accent")}</g>`,
  },

  "ui-sdk-alert-dialog": {
    aria: "A confirmation alert dialog over a dimmed backdrop with an info icon, warning copy, and cancel and accent continue buttons",
    back: () => BACK(22, 20, 116, 80),
    surface: () => rect(36, 28, 88, 64, 10, "surface", { stroke: true }),
    content: () => `
    ${icon("info", 44, 36, 11, "icon-2")}
    ${title(59, 39, 36, 4.5)}
    ${line(44, 52, 70, 3.5)}
    ${line(44, 59, 52, 3.5)}
    ${rect(62, 72, 24, 12, 5, "surface", { stroke: true })}${line(68, 76, 12, 4)}
    <g class="PREFIX-cta">${rect(90, 72, 26, 12, 5, "accent")}${line(96, 76, 14, 4, "on-accent")}</g>`,
  },

  "ui-sdk-sheet": {
    aria: "A dimmed page with a right-docked side sheet panel containing a title, close button, two fields, and an accent save button",
    back: () => BACK(22, 22, 116, 76),
    surface: () => rect(82, 22, 56, 76, 10, "surface", { stroke: true }),
    content: () => `
    ${title(90, 31, 24, 4.5)}
    <path d="M126 31.5l4 4m0-4l-4 4" style="stroke: var(--icon); stroke-width: 1.4; stroke-linecap: round" />
    ${line(90, 40, 36, 3.5)}
    ${rect(90, 49, 40, 10, 4, "cell", { stroke: true })}
    ${rect(90, 63, 40, 10, 4, "cell", { stroke: true })}
    <g class="PREFIX-cta">${rect(90, 79, 40, 11, 5, "accent")}${line(101, 82.5, 18, 4, "on-accent")}</g>`,
  },

  "ui-sdk-drawer": {
    aria: "A dimmed backdrop with a bottom-docked draggable drawer featuring a top grabber pill, summary lines, and a full-width accent submit button",
    back: () => BACK(22, 20, 116, 80),
    surface: () => rect(26, 46, 108, 54, 10, "surface", { stroke: true }),
    content: () => `
    ${rect(68, 52, 24, 3, 1.5, "icon")}
    ${title(56, 61, 48, 4.5)}
    ${line(46, 70, 68, 3.5)}
    <g class="PREFIX-cta">${rect(40, 81, 80, 11, 5, "accent")}${line(68, 84.5, 24, 4, "on-accent")}</g>`,
  },

  "ui-sdk-dropdown-menu": {
    aria: "A trigger button with a chevron above an open dropdown menu containing a highlighted accent item, a submenu item, a divider, and a checked option",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${rect(36, 33, 44, 13, 5, "cell", { stroke: true })}
    ${line(42, 37.5, 20, 4, "bar-strong")}
    ${icon("down", 67, 36.5, 7, "icon-2")}
    ${rect(36, 49, 88, 45, 7, "surface", { stroke: true })}
    <g class="PREFIX-cta">${rect(40, 53, 80, 12, 4, "accent")}${line(46, 57, 32, 4, "on-accent")}${line(104, 57.2, 10, 3.5, "on-accent")}</g>
    ${line(46, 69, 38, 4)}
    ${icon("arrow-right", 107, 67.5, 7, "icon")}
    ${rect(40, 77, 80, 0.8, 0, "surface-border")}
    ${icon("check", 44, 81.5, 7, "icon-2")}
    ${line(55, 83, 30, 4)}`,
  },

  "ui-sdk-context-menu": {
    aria: "A dashed right-click target area with a pointer cursor opening a floating context menu with a highlighted accent action, submenu item, and divider",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <rect x="34" y="36" width="92" height="56" rx="6" style="fill: var(--cell); stroke: var(--icon); stroke-width: 0.9; stroke-dasharray: 3 2.5" />
    <path d="M51 43L51 54L54.2 51.2L57.5 52.2Z" style="fill: var(--slate-1)" />
    ${rect(58, 46, 64, 44, 7, "surface", { stroke: true })}
    <g class="PREFIX-cta">${rect(62, 50, 56, 11, 4, "accent")}${line(67, 53.5, 26, 4, "on-accent")}${line(105, 53.8, 8, 3.5, "on-accent")}</g>
    ${line(67, 65.5, 28, 4)}
    ${icon("arrow-right", 107, 64, 7, "icon")}
    ${rect(62, 73.5, 56, 0.8, 0, "surface-border")}
    ${line(67, 79, 34, 4)}`,
  },

  "ui-sdk-menubar": {
    aria: "A horizontal desktop menubar with four menu items, the second item highlighted in accent above an open dropdown menu",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${rect(34, 34, 92, 14, 5, "cell", { stroke: true })}
    ${line(40, 39, 14, 4)}
    <g class="PREFIX-cta">${rect(59, 36.5, 22, 9, 3.5, "accent")}${line(63.5, 39, 13, 4, "on-accent")}</g>
    ${line(86, 39, 14, 4)}
    ${line(105, 39, 14, 4)}
    ${rect(59, 51, 62, 43, 6, "surface", { stroke: true })}
    ${rect(63, 55, 54, 10, 3.5, "cell")}
    ${line(67, 58, 22, 4, "bar-strong")}
    ${line(104, 58.2, 9, 3.5)}
    ${line(67, 70, 26, 4)}
    ${icon("arrow-right", 107, 68.5, 7, "icon")}
    ${rect(63, 77.5, 54, 0.8, 0, "surface-border")}
    ${line(67, 82.5, 30, 4)}`,
  },

  "ui-sdk-navigation-menu": {
    aria: "A site navigation bar with an active accent trigger above a wide rich dropdown viewport containing a featured card and two link entries",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    <g class="PREFIX-cta">${rect(34, 34, 32, 12, 5, "accent")}${line(39, 38, 14, 4, "on-accent")}${icon("down", 56, 36.5, 7, "on-accent")}</g>
    ${line(72, 38, 16, 4)}
    ${icon("down", 90, 36.5, 7, "icon")}
    ${line(104, 38, 18, 4)}
    ${rect(34, 50, 92, 44, 7, "surface", { stroke: true })}
    ${rect(39, 55, 32, 34, 5, "cell")}
    ${title(43, 73, 18, 4)}
    ${line(43, 81, 24, 3.5)}
    ${title(77, 57, 24, 4)}
    ${line(77, 64, 42, 3.5)}
    ${title(77, 75, 28, 4)}
    ${line(77, 82, 38, 3.5)}`,
  },

  "ui-sdk-combobox": {
    aria: "A searchable combobox input with a search icon, query bar, caret, and chevron above a filtered listbox with an accent checked option",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${rect(34, 34, 92, 14, 5, "cell", { stroke: true })}
    ${icon("search", 38, 37.5, 7, "icon")}
    ${line(48, 39, 28, 4, "bar-strong")}
    ${rect(78, 37.5, 1.4, 7, 0.7, "icon-2")}
    ${icon("down", 114, 37.5, 7, "icon-2")}
    ${rect(34, 52, 92, 42, 6, "surface", { stroke: true })}
    <g class="PREFIX-cta">${rect(38, 56, 84, 11, 4, "accent")}${line(43, 59.5, 34, 4, "on-accent")}${icon("check", 111, 58, 7, "on-accent")}</g>
    ${line(43, 72, 42, 4)}
    ${line(43, 83, 28, 4)}`,
  },

  "ui-sdk-command": {
    aria: "A command palette dialog with a top search bar, an active accent command row with keycap shortcut, a divider, and secondary command items",
    back: () => BACK(22, 20, 116, 80),
    surface: () => rect(30, 26, 100, 68, 10, "surface", { stroke: true }),
    content: () => `
    ${icon("search", 38, 33, 8, "icon-2")}
    ${line(50, 35, 38, 4, "bar-strong")}
    ${slate(108, 32, 14, 10, 3.5)}
    ${rect(30, 45, 100, 0.8, 0, "surface-border")}
    <g class="PREFIX-cta">${rect(35, 50, 90, 13, 4.5, "accent")}${line(41, 54.5, 36, 4, "on-accent")}${rect(108, 53.5, 12, 6, 2.5, "on-accent")}</g>
    ${line(41, 69, 44, 4)}
    ${rect(108, 68, 12, 6, 2.5, "cell", { stroke: true })}
    ${rect(35, 77.5, 90, 0.8, 0, "surface-border")}
    ${line(41, 83, 32, 4)}`,
  },

  "ui-sdk-carousel": {
    aria: "A carousel card flanked by circular previous and next arrow buttons above dot page indicators with an active accent pill",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 28, 108, 72),
    content: () => `
    ${rect(46, 36, 68, 44, 7, "cell", { stroke: true })}
    ${title(54, 48, 30, 5)}
    ${line(54, 58, 46, 4)}
    ${line(54, 66, 34, 4)}
    <circle cx="36" cy="58" r="6" style="fill: var(--surface); stroke: var(--surface-border); stroke-width: 1" />
    <g transform="translate(39.5 54.5) scale(-0.2917 0.2917)" style="fill: var(--icon-2)"><path d="${icons["arrow-right"]}" /></g>
    <circle cx="124" cy="58" r="6" style="fill: var(--surface); stroke: var(--surface-border); stroke-width: 1" />
    ${icon("arrow-right", 120.5, 54.5, 7, "icon-2")}
    <g class="PREFIX-cta">${rect(66, 87, 12, 4, 2, "accent")}</g>
    <circle cx="84" cy="89" r="2" style="fill: var(--icon)" />
    <circle cx="92" cy="89" r="2" style="fill: var(--icon)" />`,
  },

  "ui-sdk-calendar": {
    aria: "A monthly calendar grid with month navigation arrows, weekday headers, and an accent selected date cell",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(30, 26, 100, 74),
    content: () => `
    ${rect(38, 33, 10, 10, 3.5, "cell", { stroke: true })}
    ${title(60, 36, 40, 4.5)}
    ${rect(112, 33, 10, 10, 3.5, "cell", { stroke: true })}
    ${[0, 1, 2, 3, 4, 5, 6].map((c) => rect(39 + c * 12, 48, 8, 3, 1.5, "bar")).join("")}
    ${[0, 1, 2]
      .map((r) =>
        [0, 1, 2, 3, 4, 5, 6]
          .map((c) => {
            const x = 39 + c * 12;
            const y = 56 + r * 12;
            if (r === 1 && c === 3) {
              return `<g class="PREFIX-cta">${rect(x - 1, y - 1, 10, 10, 3.5, "accent")}</g>`;
            }
            return rect(x, y, 8, 8, 2.5, r === 1 && c > 3 && c < 6 ? "cell" : "surface", {
              stroke: true,
            });
          })
          .join(""),
      )
      .join("")}`,
  },

  "ui-sdk-date-picker": {
    aria: "A date input field with a calendar trigger button above an open calendar popover showing an accent selected date",
    back: () => BACK(42, 18, 92, 54),
    surface: () => PAGE(26, 26, 108, 74),
    content: () => `
    ${rect(34, 32, 74, 13, 5, "cell", { stroke: true })}
    ${line(40, 36.5, 36, 4, "bar-strong")}
    ${rect(112, 32, 14, 13, 5, "surface", { stroke: true })}
    ${icon("calendar", 115, 34.5, 8, "icon-2")}
    ${rect(34, 49, 92, 45, 6, "surface", { stroke: true })}
    ${title(60, 54, 40, 4)}
    ${[0, 1, 2]
      .map((r) =>
        [0, 1, 2, 3, 4, 5, 6]
          .map((c) => {
            const x = 40 + c * 11.5;
            const y = 63 + r * 9.5;
            if (r === 1 && c === 4) {
              return `<g class="PREFIX-cta">${rect(x - 0.5, y - 0.5, 8, 8, 2.5, "accent")}</g>`;
            }
            return rect(x, y, 7, 7, 2, "cell");
          })
          .join(""),
      )
      .join("")}`,
  },

  "ui-sdk-toast": {
    aria: "Stacked toast notifications in the bottom-right corner with a status icon, message lines, and an accent action pill",
    back: () => BACK(22, 20, 116, 80),
    surface: () => rect(42, 60, 88, 30, 8, "surface", { stroke: true }),
    content: () => `
    ${rect(48, 52, 76, 10, 6, "cell", { stroke: true })}
    ${icon("notif", 50, 69, 10, "icon-2")}
    ${title(64, 68, 32, 4)}
    ${line(64, 76, 40, 3.5)}
    <g class="PREFIX-cta">${rect(104, 68, 20, 11, 4.5, "accent")}${line(109, 71.8, 10, 3.5, "on-accent")}</g>`,
  },
  "custom-domains": {
    aria: "Custom domain manager showing connected hostnames, DNS verification rows, and an accent add domain button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("server", 34, 30, 11, "icon-2")}
    ${title(48, 32, 42)}
    <g class="PREFIX-cta">${rect(102, 29, 24, 12, 5, "accent")}${line(108, 33.2, 12, 3.5, "on-accent")}</g>
    ${rect(34, 48, 92, 18, 6, "cell")}
    ${line(40, 54, 44)}
    ${icon("copy", 112, 52, 9, "icon")}
    ${rect(34, 72, 92, 18, 6, "cell")}
    ${line(40, 78, 52)}
    ${icon("check", 112, 76, 9, "icon-2")}`,
  },
  deployments: {
    aria: "Deployment history list with filter chips, commit rows, and an accent rollback action",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${rect(34, 30, 34, 11, 5, "cell")}
    ${icon("filter", 38, 31.5, 8, "icon-2")}
    ${line(49, 34, 14, 3)}
    <g class="PREFIX-cta">${rect(100, 30, 26, 11, 5, "accent")}${line(106, 33.8, 14, 3.2, "on-accent")}</g>
    ${rect(34, 48, 92, 18, 6, "cell")}
    ${icon("check", 40, 52.5, 9, "icon-2")}
    ${title(53, 52, 38, 4)}
    ${line(53, 59, 28, 3)}
    ${rect(34, 72, 92, 18, 6, "cell")}
    ${icon("refresh", 40, 76.5, 9, "icon")}
    ${title(53, 76, 34, 4)}
    ${line(53, 83, 24, 3)}`,
  },
  "roles-permissions": {
    aria: "Roles and permissions matrix with a role sidebar, permission checkboxes, and an accent new role button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${rect(32, 30, 30, 60, 6, "cell")}
    ${title(37, 36, 20, 4)}
    ${line(37, 46, 18, 3.5)}
    ${line(37, 56, 16, 3.5)}
    ${title(68, 32, 30, 4.5)}
    <g class="PREFIX-cta">${rect(104, 29, 22, 11, 5, "accent")}${line(110, 32.8, 10, 3.2, "on-accent")}</g>
    ${rect(68, 46, 58, 16, 5, "cell")}
    ${line(73, 52, 22, 3.5)}
    ${icon("checkbox", 102, 49.5, 9, "icon-2")}
    ${icon("checkbox", 114, 49.5, 9, "icon")}
    ${rect(68, 68, 58, 16, 5, "cell")}
    ${line(73, 74, 24, 3.5)}
    ${icon("checkbox", 102, 71.5, 9, "icon-2")}
    ${icon("checkbox", 114, 71.5, 9, "icon-2")}`,
  },
  integrations: {
    aria: "Third-party integration cards showing connected services and an accent connect button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${rect(34, 30, 44, 60, 7, "cell", { stroke: true })}
    ${icon("layers", 40, 37, 10, "icon-2")}
    ${title(40, 52, 26, 4)}
    ${line(40, 60, 32, 3)}
    ${rect(40, 72, 26, 10, 4.5, "bar")}
    ${rect(82, 30, 44, 60, 7, "cell", { stroke: true })}
    ${icon("settings", 88, 37, 10, "icon-2")}
    ${title(88, 52, 26, 4)}
    ${line(88, 60, 32, 3)}
    <g class="PREFIX-cta">${rect(88, 72, 28, 10, 4.5, "accent")}${line(94, 75.5, 16, 3, "on-accent")}</g>`,
  },
  "alert-rules": {
    aria: "Alert rules list with threshold slider bars, toggle switches, and an accent new rule button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("notif", 34, 30, 11, "icon-2")}
    ${title(48, 32, 38)}
    <g class="PREFIX-cta">${rect(102, 29, 24, 12, 5, "accent")}${line(108, 33.2, 12, 3.5, "on-accent")}</g>
    ${rect(34, 48, 92, 19, 6, "cell")}
    ${line(40, 53, 36, 3.5)}
    ${rect(40, 60, 52, 3, 1.5, "bar-strong")}
    ${toggle(102, 52, true)}
    ${rect(34, 72, 92, 19, 6, "cell")}
    ${line(40, 77, 42, 3.5)}
    ${rect(40, 84, 36, 3, 1.5, "bar-strong")}
    ${toggle(102, 76, false)}`,
  },
  "feature-flags": {
    aria: "Feature flag list with rollout percentage tracks, switches, and an accent new flag button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${rect(34, 30, 26, 10, 4.5, "cell")}
    ${rect(64, 30, 26, 10, 4.5, "cell")}
    <g class="PREFIX-cta">${rect(102, 29, 24, 12, 5, "accent")}${line(108, 33.2, 12, 3.5, "on-accent")}</g>
    ${rect(34, 47, 92, 19, 6, "cell")}
    ${title(40, 52, 34, 4)}
    ${rect(40, 59, 44, 3, 1.5, "bar-strong")}
    ${toggle(102, 51, true)}
    ${rect(34, 72, 92, 19, 6, "cell")}
    ${title(40, 77, 40, 4)}
    ${rect(40, 84, 24, 3, 1.5, "bar-strong")}
    ${toggle(102, 76, false)}`,
  },
  "account-security": {
    aria: "Account security screen showing two-factor recovery codes, active sessions, and an accent verify action",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("shield", 34, 30, 11, "icon-2")}
    ${title(48, 32, 42)}
    <g class="PREFIX-cta">${rect(102, 29, 24, 12, 5, "accent")}${line(108, 33.2, 12, 3.5, "on-accent")}</g>
    ${rect(34, 47, 44, 18, 5, "cell")}
    ${line(40, 54, 24, 3.5)}
    ${rect(82, 47, 44, 18, 5, "cell")}
    ${line(88, 54, 24, 3.5)}
    ${rect(34, 71, 92, 19, 6, "cell")}
    ${icon("lock", 40, 76, 9, "icon")}
    ${line(53, 79, 44, 3.5)}`,
  },
  "sso-settings": {
    aria: "SAML SSO configuration panel with copyable metadata endpoints, enforcement toggles, and an accent save button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("lock", 34, 30, 10, "icon-2")}
    ${title(48, 32, 38)}
    ${rect(34, 45, 92, 14, 5, "cell")}
    ${line(40, 50, 56, 3.5)}
    ${icon("copy", 112, 47.5, 9, "icon")}
    ${rect(34, 63, 92, 14, 5, "cell")}
    ${line(40, 68, 40, 3.5)}
    ${toggle(102, 65, true)}
    <g class="PREFIX-cta">${rect(88, 81, 38, 11, 5, "accent")}${line(96, 84.8, 22, 3.2, "on-accent")}</g>`,
  },
  "danger-zone": {
    aria: "Danger zone frame listing destructive workspace actions with an accent confirmation button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("warn", 34, 30, 11, "icon-2")}
    ${title(48, 32, 44)}
    ${rect(34, 48, 92, 18, 6, "cell")}
    ${line(40, 55, 44, 3.5)}
    ${rect(98, 52, 22, 10, 4.5, "bar")}
    ${rect(34, 72, 92, 18, 6, "cell")}
    ${line(40, 79, 40, 3.5)}
    <g class="PREFIX-cta">${rect(96, 76, 24, 10, 4.5, "accent")}${icon("trash", 104, 77, 8, "on-accent")}</g>`,
  },
  "auth-login": {
    aria: "Authentication card with email and password fields and a full-width accent sign-in button",
    back: () => BACK(32, 16, 96, 88),
    surface: () => PAGE(42, 20, 76, 80),
    content: () => `
    ${icon("lock", 74, 28, 12, "icon-2")}
    ${title(60, 44, 40, 4.5)}
    ${rect(50, 54, 60, 11, 5, "cell")}
    ${rect(50, 68, 60, 11, 5, "cell")}
    <g class="PREFIX-cta">${rect(50, 83, 60, 11, 5, "accent")}${line(68, 86.8, 24, 3.2, "on-accent")}</g>`,
  },
  "onboarding-wizard": {
    aria: "Multi-step onboarding wizard with progress track, step options, and an accent continue button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${rect(34, 31, 92, 4, 2, "bar")}
    ${rect(34, 31, 54, 4, 2, "bar-strong")}
    ${title(34, 42, 46, 4.5)}
    ${rect(34, 52, 92, 12, 5, "cell")}
    ${rect(34, 67, 92, 12, 5, "cell")}
    <g class="PREFIX-cta">${rect(92, 83, 34, 10, 4.5, "accent")}${icon("arrow-right", 114, 84, 8, "on-accent")}${line(98, 86.5, 12, 3, "on-accent")}</g>`,
  },
  "notification-center": {
    aria: "Notification inbox with filter tabs, unread activity rows, and an accent action button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("notif", 34, 30, 10, "icon-2")}
    ${title(48, 32, 36)}
    <g class="PREFIX-cta">${rect(98, 29, 28, 11, 5, "accent")}${line(104, 32.8, 16, 3.2, "on-accent")}</g>
    ${rect(34, 47, 92, 18, 6, "cell")}
    ${title(40, 52, 44, 4)}
    ${line(40, 59, 60, 3)}
    ${rect(34, 71, 92, 18, 6, "cell")}
    ${title(40, 76, 38, 4)}
    ${line(40, 83, 52, 3)}`,
  },
  "data-exports": {
    aria: "Data exports panel with dataset checkboxes, export job rows, and an accent request export button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("folder", 34, 30, 11, "icon-2")}
    ${title(48, 32, 38)}
    <g class="PREFIX-cta">${rect(98, 29, 28, 12, 5, "accent")}${line(104, 33.2, 16, 3.5, "on-accent")}</g>
    ${rect(34, 47, 44, 16, 5, "cell")}
    ${icon("checkbox", 39, 50.5, 9, "icon-2")}
    ${line(51, 53.5, 22, 3)}
    ${rect(82, 47, 44, 16, 5, "cell")}
    ${icon("checkbox", 87, 50.5, 9, "icon-2")}
    ${line(99, 53.5, 22, 3)}
    ${rect(34, 70, 92, 20, 6, "cell")}
    ${line(40, 78, 46, 3.5)}
    ${icon("copy", 112, 75.5, 9, "icon")}`,
  },
  "ai-usage": {
    aria: "AI model usage screen with budget progress bar, provider switches, and an accent save button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("chart", 34, 30, 11, "icon-2")}
    ${title(48, 32, 38)}
    <g class="PREFIX-cta">${rect(100, 29, 26, 12, 5, "accent")}${line(106, 33.2, 14, 3.5, "on-accent")}</g>
    ${rect(34, 48, 92, 14, 5, "cell")}
    ${rect(40, 53.5, 76, 3.5, 1.8, "bar")}
    ${rect(40, 53.5, 52, 3.5, 1.8, "bar-strong")}
    ${rect(34, 68, 92, 22, 6, "cell")}
    ${title(40, 74, 36, 4)}
    ${line(40, 81, 28, 3)}
    ${toggle(102, 74, true)}`,
  },
  "api-keys": {
    aria: "API keys manager with masked token prefixes, copy icons, and an accent create key button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("lock", 34, 30, 11, "icon-2")}
    ${title(48, 32, 38)}
    <g class="PREFIX-cta">${rect(100, 29, 26, 12, 5, "accent")}${line(106, 33.2, 14, 3.5, "on-accent")}</g>
    ${rect(34, 48, 92, 18, 6, "cell")}
    ${line(40, 55, 44, 3.5)}
    ${icon("copy", 112, 52.5, 9, "icon")}
    ${rect(34, 72, 92, 18, 6, "cell")}
    ${line(40, 79, 36, 3.5)}
    ${icon("copy", 112, 76.5, 9, "icon")}`,
  },
  "audit-log": {
    aria: "Audit log screen with filter pills, event rows, and copyable event identifiers",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${rect(34, 30, 34, 11, 5, "cell")}
    ${icon("filter", 38, 31.5, 8, "icon-2")}
    ${line(49, 34, 14, 3)}
    <g class="PREFIX-cta">${rect(72, 30, 26, 11, 5, "accent")}${line(78, 33.8, 14, 3.2, "on-accent")}</g>
    ${rect(34, 48, 92, 18, 6, "cell")}
    ${title(40, 53, 46, 4)}
    ${line(40, 60, 34, 3)}
    ${rect(34, 72, 92, 18, 6, "cell")}
    ${title(40, 77, 40, 4)}
    ${line(40, 84, 30, 3)}`,
  },
  "billing-usage": {
    aria: "Billing and usage screen with quota progress bars, spend threshold track, and an accent upgrade button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("chart", 34, 30, 11, "icon-2")}
    ${title(48, 32, 38)}
    <g class="PREFIX-cta">${rect(100, 29, 26, 12, 5, "accent")}${line(106, 33.2, 14, 3.5, "on-accent")}</g>
    ${rect(34, 48, 92, 16, 6, "cell")}
    ${rect(40, 54, 76, 4, 2, "bar")}
    ${rect(40, 54, 54, 4, 2, "bar-strong")}
    ${rect(34, 70, 92, 20, 6, "cell")}
    ${line(40, 78, 52, 3.5)}`,
  },
  "env-variables": {
    aria: "Environment variables manager with environment tabs, masked secret rows, and an accent add button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${rect(34, 30, 24, 10, 4.5, "cell")}
    ${rect(62, 30, 24, 10, 4.5, "cell")}
    <g class="PREFIX-cta">${rect(100, 29, 26, 12, 5, "accent")}${line(106, 33.2, 14, 3.5, "on-accent")}</g>
    ${rect(34, 47, 92, 18, 6, "cell")}
    ${line(40, 54, 40, 3.5)}
    ${icon("eyeoff", 99, 51.5, 9, "icon")}
    ${icon("copy", 112, 51.5, 9, "icon")}
    ${rect(34, 71, 92, 18, 6, "cell")}
    ${line(40, 78, 46, 3.5)}
    ${icon("eyeoff", 99, 75.5, 9, "icon")}
    ${icon("copy", 112, 75.5, 9, "icon")}`,
  },
  webhooks: {
    aria: "Webhook endpoints list with signing secret copy controls and an accent add endpoint button",
    back: () => BACK(20, 18, 120, 84),
    surface: () => PAGE(26, 22, 108, 76),
    content: () => `
    ${icon("server", 34, 30, 11, "icon-2")}
    ${title(48, 32, 38)}
    <g class="PREFIX-cta">${rect(100, 29, 26, 12, 5, "accent")}${line(106, 33.2, 14, 3.5, "on-accent")}</g>
    ${rect(34, 48, 92, 18, 6, "cell")}
    ${title(40, 53, 44, 4)}
    ${icon("copy", 112, 52.5, 9, "icon")}
    ${rect(34, 72, 92, 18, 6, "cell")}
    ${title(40, 77, 38, 4)}
    ${icon("check", 112, 76.5, 9, "icon-2")}`,
  },
};

const theme = (
  name,
  prefix,
  { aria, back, surface, content },
) => `<!-- Generated by generate.mjs — edit templates there, not this file. -->
<svg
  id="${prefix}"
  data-theme="${name}"
  viewBox="0 0 160 120"
  width="160"
  height="120"
  role="img"
  aria-label="${aria}"
  xmlns="http://www.w3.org/2000/svg"
>
  <style>
    #${prefix} {
      --plate: #fafafa;
      --stripes: rgba(15, 23, 42, 0.05);
      --inner-border: rgba(15, 23, 42, 0.07);
      --tabstrip: #eef1f5;
      --surface: #ffffff;
      --surface-border: rgba(47, 42, 34, 0.08);
      --back: #f3f3f4;
      --cell: #f1f3f6;
      --bar: #e5e9ef;
      --bar-strong: #cdd4de;
      --icon: #a3abb7;
      --icon-2: #6b7280;
      --accent: #3462ad;
      --on-accent: #ffffff;
      --slate-1: #404859;
      --slate-2: #273042;
      --on-slate: #ffffff;
      --shadow: rgb(47, 42, 34);
      --shadow-alpha: 0.13;
    }
    #${prefix}[data-theme="dark"] {
      --plate: #26262b;
      --stripes: rgba(255, 255, 255, 0.035);
      --inner-border: rgba(255, 255, 255, 0.06);
      --tabstrip: #2a2a2f;
      --surface: #323238;
      --surface-border: rgba(255, 255, 255, 0.08);
      --back: #2e2e34;
      --cell: #3a3a41;
      --bar: #3f3f47;
      --bar-strong: #52525b;
      --icon: #7d828c;
      --icon-2: #9a9ea8;
      --accent: #7ea6ea;
      --on-accent: #1c1c21;
      --slate-1: #454e60;
      --slate-2: #2b3444;
      --on-slate: #ffffff;
      --shadow: #000000;
      --shadow-alpha: 0.36;
    }
    @media (prefers-color-scheme: dark) {
      #${prefix}[data-theme="auto"] {
        --plate: #26262b;
        --stripes: rgba(255, 255, 255, 0.035);
        --inner-border: rgba(255, 255, 255, 0.06);
        --tabstrip: #2a2a2f;
        --surface: #323238;
        --surface-border: rgba(255, 255, 255, 0.08);
        --back: #2e2e34;
        --cell: #3a3a41;
        --bar: #3f3f47;
        --bar-strong: #52525b;
        --icon: #7d828c;
        --icon-2: #9a9ea8;
        --accent: #7ea6ea;
        --on-accent: #1c1c21;
        --slate-1: #454e60;
        --slate-2: #2b3444;
        --shadow: #000000;
        --shadow-alpha: 0.36;
      }
    }
    #${prefix} .${prefix}-flood {
      flood-color: var(--shadow);
      flood-opacity: var(--shadow-alpha);
    }
    #${prefix} .${prefix}-cta {
      transform-box: fill-box;
      transform-origin: center;
    }
    #${prefix} .${prefix}-pulse {
      transform-box: fill-box;
      transform-origin: center;
    }
    @keyframes ${prefix}-pop {
      0% { transform: scale(0.8); }
      65% { transform: scale(1.06); }
      100% { transform: scale(1); }
    }
    @keyframes ${prefix}-ping {
      0% { transform: scale(1); opacity: 0.45; }
      70%, 100% { transform: scale(2.4); opacity: 0; }
    }
    @media (prefers-reduced-motion: no-preference) {
      #${prefix} .${prefix}-cta {
        animation: ${prefix}-pop 0.4s cubic-bezier(0.34, 1.4, 0.64, 1) 0.2s both;
      }
      #${prefix} .${prefix}-pulse {
        animation: ${prefix}-ping 2s ease-out 0.6s infinite;
      }
    }
  </style>

  <defs>
    <pattern
      id="${prefix}-stripes"
      width="7"
      height="7"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(45)"
    >
      <line x1="3.5" y1="0" x2="3.5" y2="7" style="stroke: var(--stripes); stroke-width: 1" />
    </pattern>
    <linearGradient id="${prefix}-slate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" style="stop-color: var(--slate-1)" />
      <stop offset="1" style="stop-color: var(--slate-2)" />
    </linearGradient>
    <filter
      id="${prefix}-shadow"
      x="-25%"
      y="-25%"
      width="150%"
      height="170%"
      color-interpolation-filters="sRGB"
    >
      <feFlood class="${prefix}-flood" result="flood" />
      <feComposite in="flood" in2="SourceAlpha" operator="in" result="tint" />
      <feGaussianBlur in="tint" stdDeviation="4.5" result="blur" />
      <feOffset in="blur" dx="0" dy="5" result="drop" />
      <feMerge>
        <feMergeNode in="drop" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <rect width="160" height="120" rx="18" style="fill: var(--plate)" />
  <rect x="0.5" y="0.5" width="159" height="119" rx="17.5" fill="url(#${prefix}-stripes)" />
  <rect
    x="0.5"
    y="0.5"
    width="159"
    height="119"
    rx="17.5"
    style="fill: none; stroke: var(--inner-border); stroke-width: 1"
  />

  ${back()}
  <g filter="url(#${prefix}-shadow)">
    ${surface()}
    ${content().trimStart().replaceAll("PREFIX", prefix)}
  </g>
</svg>
`;

const names = Object.keys(scenes);
mkdirSync(outDir, { recursive: true });

// `node generate.mjs copy inline-tip` rewrites only those files (prefixes stay stable because
// the index comes from the full scene order).
const only = process.argv.slice(2);
for (const [index, name] of names.entries()) {
  if (only.length && !only.includes(name)) continue;
  // one shared prefix per file, so several illustrations can share a page
  const prefix = `es${String(index + 1).padStart(2, "0")}${name.replace(/[^a-z]/g, "").slice(0, 3)}`;
  const markup = theme("auto", prefix, scenes[name]).replaceAll("PREFIX", prefix);
  writeFileSync(join(outDir, `${name}.svg`), markup);
}
for (const name of only) {
  if (!scenes[name]) throw new Error(`unknown scene: ${name}`);
}

// Gallery markup and the illustration list live in index.html (kept as a normal file).
writeFileSync(join(here, "names.json"), `${JSON.stringify(names, null, 2)}\n`);

// Coverage: every registry item needs a scene; a new component fails loudly here instead of
// shipping without a preview. `bookmarks-empty` is the illustration set's origin, not a component.
const registry = JSON.parse(readFileSync(join(here, "../../packages/ui/registry.json"), "utf8"));
const components = registry.items.map((item) => item.name);
const missing = components.filter((name) => !scenes[name]);
const extra = Object.keys(scenes).filter(
  (name) => name !== "bookmarks-empty" && !components.includes(name),
);
if (missing.length) console.warn(`missing scenes for: ${missing.join(", ")}`);
if (extra.length) console.warn(`scenes without a component: ${extra.join(", ")}`);
console.log(`wrote ${only.length || names.length} illustrations to ${outDir}`);
