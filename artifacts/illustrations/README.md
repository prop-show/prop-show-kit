# Empty-state illustrations for the registry

One 160×120 inline SVG per component in `packages/ui/registry.json`, drawn as a
reduced real product screen rather than an abstract symbol.

The art direction lives in `prompt.md`, the workflow in `SKILL.md` (an agent skill that
ships with the repo), and the per-component summary in the table below.

```sh
node generate.mjs                       # rewrite every svg/*.svg + names.json
node generate.mjs filters inline-tip    # rewrite only these scenes
node check.mjs                          # spec + coverage assertions
```

`index.html` is a local gallery (light / dark / auto side by side); open it through
a static server, e.g. `python3 -m http.server`.

**Adding a component?** Add its scene here in the same change, then run both scripts.
`check.mjs` fails with `no illustration for registry item "<name>"` if a
`packages/ui/registry.json` item has no scene, and with
`illustration "<name>" has no registry item` for a stale scene.

## Component summaries and the scene each one gets

| Component                | What it is                                                                                                      | Scene                                                                        |
| :----------------------- | :-------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| `frame`                  | Composable framed container: header, stacked panels, footer. Used for panels, notifications, framed dialogs.    | Header panel with a `+` action above two stacked empty panels.               |
| `layer-card`             | Card with a primary surface and a secondary visual layer behind it, for navigation and grouped content.         | Card over a receding layer, layers icon, title bars, trailing chevron.       |
| `layer-dialog`           | Responsive dialog with a persistent title, scrollable body and fixed action footer.                             | Dialog sheet over a dimmed panel: title, two body bars, Cancel + confirm.    |
| `inline-tip`             | Compact inline callout with semantic variants (`default`, `info`, `destructive`).                               | Page with an info tip panel (accent rail + info icon) and no content below.  |
| `status-badge`           | Badge with an animated status dot, for row-level state.                                                         | Resource rows, first dot pulsing in accent, the rest idle grey.              |
| `copy`                   | Accessible copy button with clipboard feedback and a tooltip.                                                   | Value field with an accent copy button plus the slate confirmation chip.     |
| `inline-copy-text`       | Borderless inline copy control for IDs and short values.                                                        | Three key/value rows, first copy affordance in accent, dividers between.     |
| `filters`                | Controlled, typed filter list with keyboard navigation, validation and async options.                           | Filter bar, two applied chips, and an empty search result area.              |
| `slider`                 | Slider with value badges, range selection and formatted min/max values.                                         | Two value badges above a single-thumb track with an accent fill.             |
| `delete-resource`        | Deletion dialog requiring the resource name, with async error feedback.                                         | Dialog with trash icon, warning bars, typed-confirmation field, confirm.     |
| `project-overview`       | Block: reporting-period switcher, metric cards, deployment status.                                              | Period picker, three empty metric cards, one deployment row with status.     |
| `team-members`           | Block: searchable team directory plus an invite dialog.                                                         | Search + accent invite button above three empty member rows.                 |
| `workspace-settings`     | Block: settings form with toggles, save feedback, discard action.                                               | Two toggle rows (one on, one off) and a slate save bar.                      |
| `pricing-plan`           | A pricing card with price, billing details, features and an action.                                             | Single card with price bars, feature checks and an accent CTA.               |
| `pricing-plans`          | Responsive collection of pricing cards.                                                                         | Two side-by-side cards with one accent plan action.                          |
| `pricing-table`          | Tiered pricing with grouped feature comparisons.                                                                | Two plan columns above feature rows with checkmarks.                         |
| `bookmarks-empty`        | Not a component — the browser-extension bookmark empty state this set started from.                             | Browser window with a tab strip, empty folder and an accent add button.      |
| `ui-sdk-select`          | Select with keyboard navigation and typeahead.                                                                  | Open option list with a highlighted selection.                               |
| `ui-sdk-switch`          | Switch with controlled or uncontrolled state.                                                                   | Settings rows with one switch on and one off.                                |
| `ui-sdk-collapsible`     | Accessible disclosure with a styled trigger.                                                                    | Trigger above its expanded panel.                                            |
| `ui-sdk-button`          | Button with configurable variants and sizes.                                                                    | Primary, outlined, and muted actions.                                        |
| `ui-sdk-input`           | Text field with native form constraints.                                                                        | Label, focused empty input, and a helper line.                               |
| `ui-sdk-checkbox`        | Individual and grouped checkboxes with a mixed state.                                                           | Parent checkbox above checked and unchecked options.                         |
| `ui-sdk-tabs`            | Keyboard-navigable tab list with composable panels.                                                             | Selected tab and its visible content panel.                                  |
| `ui-sdk-separator`       | Horizontal and vertical visual or semantic content divider.                                                     | Horizontal accent divider above three items separated vertically.            |
| `ui-sdk-label`           | Accessible label that names and activates native or custom form controls.                                       | Highlighted accent label above a text field and a labelled checkbox row.     |
| `ui-sdk-textarea`        | Multi-line text input with auto-resize and keyboard submit shortcuts.                                           | Label, focused multi-line textarea with three lines, and a submit action.    |
| `ui-sdk-avatar`          | Image element with a delayed fallback for representing a user or workspace.                                     | Accent circular profile avatar above a stacked group of fallback avatars.    |
| `ui-sdk-progress`        | Task completion progress bar with determinate and indeterminate states.                                         | Accent progress bar with percentage pill above a secondary muted bar.        |
| `ui-sdk-toggle`          | Two-state button with default and outline variants.                                                             | Pressed accent toggle button beside two unpressed controls above text bars.  |
| `ui-sdk-toggle-group`    | Group of toggles supporting single or multiple selection and arrow-key navigation.                              | Joined three-segment toggle group with middle accent selection.              |
| `ui-sdk-radio-group`     | Mutually exclusive radio buttons with form submission and arrow-key navigation.                                 | Three radio rows with the first option checked in accent.                    |
| `ui-sdk-slider`          | Single-value and range slider with pointer, keyboard, and form support.                                         | Accent single-thumb slider above a muted dual-thumb range track.             |
| `ui-sdk-accordion`       | Vertically stacked interactive headings that expand and collapse content sections.                              | Three stacked accordion items with the first expanded and an accent chevron. |
| `ui-sdk-scroll-area`     | Custom cross-browser scrollbars layered over native scrolling.                                                  | Stacked list rows beside a vertical scrollbar track with an accent thumb.    |
| `ui-sdk-resizable`       | Accessible resizable panel groups and layouts with keyboard and pointer support.                                | Sidebar panel, accent vertical drag handle, and two stacked right panels.    |
| `ui-sdk-pagination`      | Pagination with page navigation, next and previous links, and ellipsis ranges.                                  | List rows above a pagination bar with an accent active page and ellipsis.    |
| `ui-sdk-field`           | Accessible form field layout combining labels, controls, descriptions, and validation errors.                   | Labelled focused input with helper line, divider, and horizontal checkbox.   |
| `ui-sdk-pin-input`       | One-time code and PIN input with single-input paste, autofill, and slot formatting.                             | Two filled code slots, dash separator, active accent caret slot, empty slot. |
| `ui-sdk-number-field`    | Numeric input with increment and decrement buttons, Intl formatting, and keyboard stepping.                     | Labelled stepper input with minus button, value bar, and accent plus button. |
| `ui-sdk-tooltip`         | Floating label or hint that appears when hovering or focusing its trigger.                                      | Floating slate tooltip bubble with pointer above an accent trigger button.   |
| `ui-sdk-popover`         | Floating panel anchored to a trigger for rich interactive content and forms.                                    | Accent trigger button above an open popover panel with two input rows.       |
| `ui-sdk-hover-card`      | Floating preview card revealed when hovering or focusing a link trigger.                                        | Accent underlined link above a profile preview card with avatar and lines.   |
| `ui-sdk-dialog`          | Modal window overlaid on the primary page with focus trapping and async close actions.                          | Centered modal dialog with close icon, field, cancel, and accent save CTA.   |
| `ui-sdk-alert-dialog`    | Modal confirmation dialog that requires an explicit choice before closing.                                      | Alert dialog with info icon, warning bars, cancel, and accent continue CTA.  |
| `ui-sdk-sheet`           | Side panel extending Dialog from the top, right, bottom, or left edge.                                          | Dimmed page with a right-docked sheet panel, two fields, and accent action.  |
| `ui-sdk-drawer`          | Draggable bottom or edge sheet with spring physics, snap points, and keyboard stepping.                         | Dimmed backdrop with a bottom drawer, grabber pill, and full-width accent.   |
| `ui-sdk-dropdown-menu`   | Floating menu of actions, submenus, and checkable options triggered by a button.                                | Chevron trigger button above an open menu with accent item, submenu, check.  |
| `ui-sdk-context-menu`    | Pointer-anchored menu revealed on right-click, long press, or Shift+F10.                                        | Dashed right-click target with cursor and floating menu with accent action.  |
| `ui-sdk-menubar`         | Persistent horizontal or vertical menu bar with roving focus and nested menus.                                  | Horizontal menubar with active accent trigger above an open dropdown menu.   |
| `ui-sdk-navigation-menu` | Site navigation bar with rich dropdown panels, animated viewport, and active links.                             | Nav bar with active accent trigger above a wide panel with card and links.   |
| `ui-sdk-combobox`        | Autocomplete input and filterable listbox supporting single selection, multi-select chips, and creatable items. | Search input with caret above an open listbox with an accent checked item.   |
| `ui-sdk-command`         | Fast, composable command menu and palette with fuzzy search, shortcuts, nested pages, and dialog mode.          | Command palette with search bar, keycap chip, and accent active command row. |
| `ui-sdk-carousel`        | Native scroll-snap carousel with previous/next controls, indicators, autoplay toggle, and keyboard support.     | Centered slide card flanked by arrow buttons above an accent indicator pill. |
| `ui-sdk-calendar`        | Accessible date calendar supporting single, multiple, and range selection with keyboard grid navigation.        | Monthly calendar grid with nav buttons, weekday headers, and accent day.     |
| `ui-sdk-date-picker`     | Date and date-range picker combining localized text inputs, presets, and a floating calendar popup.             | Date input and calendar button above an open popover with an accent day.     |
| `ui-sdk-toast`           | Succinct notification queue with swipe dismissal, action buttons, promise states, and keyboard focus.           | Stacked corner toast card with bell icon, message lines, and accent action.  |
| `custom-domains`         | Custom domain manager with DNS verification records, TLS status, and primary domain switching.                  | Domain list with copyable DNS rows, check badge, and accent add button.      |
| `deployments`            | Filterable deployment history with commit copy actions, log inspection, and production rollback.                | Filter bar above build rows with status icons and accent action pill.        |
| `roles-permissions`      | Role-based access control screen with resource permission matrix and custom role creation.                      | Role sidebar beside permission matrix rows and accent new-role button.       |
| `integrations`           | Third-party integration directory with connection status, configuration dialog, and disconnect flow.            | Two side-by-side provider cards with scope icons and accent connect button.  |
| `alert-rules`            | Telemetry alert policy manager with threshold sliders, notification channels, and mute toggles.                 | Alert rule rows with threshold slider tracks, toggles, and accent button.    |
| `feature-flags`          | Feature flag registry with environment tabs, rollout percentage sliders, and kill switches.                     | Environment tabs above flag rows with rollout bars, toggles, and accent CTA. |
| `account-security`       | Account security screen with password updates, 2FA recovery codes, and active session revocation.               | Recovery code tiles above active session list with accent verify button.     |
| `sso-settings`           | Enterprise SAML SSO configuration with copyable SP metadata, enforcement switches, and connection test.         | Copyable metadata row, enforcement toggle, and accent save button.           |
| `danger-zone`            | Destructive actions panel with ownership transfer, workspace archiving, and typed deletion confirmation.        | Warning header above destructive action rows and accent delete button.       |
| `auth-login`             | Sign-in and sign-up card with social providers and a 6-digit OTP email verification step.                       | Centered auth card with lock icon, input rows, and full-width accent button. |
| `onboarding-wizard`      | Multi-step workspace setup wizard with progress indicator, blueprint selection, and team invites.               | Progress bar above selectable step rows and accent continue button.          |
| `notification-center`    | Workspace inbox with unread filtering, multi-field typed filters, severity badges, and quick actions.           | Inbox header above notification rows with accent triage action.              |
| `data-exports`           | Compliance data export screen with dataset checkboxes, CSV/JSON format selection, and export history.           | Dataset checkboxes above copyable export job row and accent export button.   |
| `ai-usage`               | AI model gateway screen with default model routing, monthly budget cap slider, and provider token usage.        | Budget progress bar above provider toggle row and accent save button.        |

## Shared rules the generator enforces

- Plate 18 radius, `#fafafa` + 45° 1px stripes every 7, 1px inner border.
- Surfaces 10–13 radius, 1px `rgba(47,42,34,0.08)` border, shadow built from
  `feFlood` → `feComposite` → `feGaussianBlur(4.5)` → `feOffset(0 5)` → `feMerge`.
- No text: 5-bar titles (`#cdd4de`), 4-bar body (`#e5e9ef`), all fully rounded.
- Remix `*-line` icons only (`icons.json` holds the path data); one accent element
  per scene, optional slate gradient chip for key/confirm actions.
- Colours are CSS variables scoped by the file's own id prefix (`esNNxxx`), so
  several illustrations can share a page; root `data-theme="light|dark|auto"`.
- Optional motion: accent element pops once, status dot pings, both only under
  `prefers-reduced-motion: no-preference` and with `transform-box: fill-box`.

## Adding a scene

1. Add an entry to `scenes` in `generate.mjs`, in the same order as `registry.json`:
   `aria` (what the empty screen shows), `back()`, `surface()`, `content()`.
   The plate, variables, filter and animations are generated for you.
2. Compose with `BACK()` / `PAGE()` / `WINDOW()` for objects and `title()` /
   `line()` / `rect()` / `icon()` / `toggle()` / `slate()` for content, so the
   whole set stays visually consistent. Keep 2–3 objects inside x 14–146 and
   y 12–108, one accent element, no `<text>`.
3. Add a row to the table above, then run `node generate.mjs <name> && node check.mjs`.
4. Render it (`index.html` plus a static server) and look at light + dark before
   calling it done.
