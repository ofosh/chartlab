# Design system

The tokens are defined once, in `apps/web/src/styles/globals.css`. Tailwind turns each one into classes, such as `bg-panel` and `text-accent`.

| Token                   | Value                 | Use                                                         |
| ----------------------- | --------------------- | ----------------------------------------------------------- |
| `navy`                  | `#101B2A`             | Page and chart background                                   |
| `panel`                 | `#172B45`             | Toolbars and secondary surfaces                             |
| `line`                  | `#263B57`             | Borders and chart grid (added to the brand palette)         |
| `accent`                | `#38BDF8`             | Links, main actions, selected controls. Use navy text on it |
| `positive` / `negative` | `#16A34A` / `#EF4444` | Price movement and status only, never decoration            |
| `ink` / `muted`         | `#F8FAFC` / `#94A3B8` | Main and secondary text                                     |

- Typeface: Geist Sans, served from our own site. Use `tabular-nums` for prices.
- Put red and green text on `navy`. On `panel` the contrast is too low for small text.
- Show price direction with a plus or minus sign as well as colour.
- Place `DataStatusBadge` beside every chart, and state the data status beside every price list.
- Keep the TradingView logo on charts and the notice in the footer. The Lightweight Charts licence requires attribution.
- The light theme is planned but not built.
