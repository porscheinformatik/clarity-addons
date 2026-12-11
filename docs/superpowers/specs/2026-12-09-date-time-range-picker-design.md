# ClrDateTimeRangePicker – Design (C3DEV-746653)

## Goal

New standalone `<clr-date-time-range-picker>` in clarity-addons: Clarity-look date range calendar plus
time selection (H:M[:S], optional AM/PM, analog clock) with staged Apply/Cancel semantics.
The existing `clr-daterangepicker` stays untouched. Communicator adoption (apply button on
absolute/relative switch, button-group fix on distributions page) is a **follow-up** in `communicator-client`.

## Constraint / approach

Clarity's range popover is internal to `clr-date-container`, so a time panel cannot be injected.
We build our own popover (Clarity popover module) hosting Clarity's exported `ClrCalendar` with its
range providers, plus a time panel and footer.

## Public API

- Location: `src/clr-addons/date-time-range-picker/`, exported from the library `index.ts`; website demo added.
- ControlValueAccessor; value `{ start: Date | null; end: Date | null }`.
- Inputs: `showSeconds` (default `false`), `hour12` (default: auto from locale, 12h+AM/PM for en-US, else 24h), `min`, `max`, `label`.

## UI (per screenshot-5)

- Input row: formatted range text (typed input parsed on blur/enter) + calendar icon opening the popover.
- Popover: calendar left; right "From time" / "To time" panels, each with H:M[:S] number fields, AM/PM toggle (12h),
  remove button, and an SVG analog clock showing hour, minute or second depending on the last focused field
  (click/drag to set). Footer: staged range summary, Cancel and Apply.

## Behaviour

- All edits go to a draft; Apply commits and emits via the CVA, Cancel/Escape discards.
- Keyboard tab order: date range → from H/M/S → remove → to H/M/S → remove → Cancel → Apply. Clock is `tabindex=-1`, mouse only.
- Validation: end ≥ start; min/max respected; Apply disabled for an invalid draft.

## Testing

Jest specs: time model/parsing, clock angle↔value math, draft/apply/cancel semantics, CVA integration.
