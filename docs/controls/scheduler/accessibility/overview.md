---
title: Wai-Aria Support
page_title: jQuery Scheduler Documentation | Scheduler Accessibility
description: "Get started with the jQuery Scheduler by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["scheduler"]
slug: jquery_scheduler_accessibility
position: 1
---

# Scheduler Accessibility

The Scheduler is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery Scheduler provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Scheduler is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Scheduler

Root element: `.k-scheduler`

| Attribute | Usage |
| --------- | ----- |
| `role="application"` | Specifies the role of the component. |
| `aria-label` | Required as the previous navigation button contains only an icon (no text). |
| `aria-label` | Required as the next navigation button contains only an icon (no text). |
| `aria-label` | Required for the "New Event" button. When collapsed to icon-only at narrow widths, this is the only accessible name. |
| `aria-label` | Required as the Open calendar button contains only an icon (no text). |
| `aria-label` | Required as the Create event button contains only an icon (no text). |
| `aria-live="polite"` | The new date of the Scheduler view will be announced upon navigation to a new time span or view type. |
| `role="group"` | Follows SegmentedControl spec: sets the proper role for the group of view buttons. |
| `aria-pressed` | Follows SegmentedControl spec: specifies the current state of the view SegmentedControl. Only the selected button within the group will have this attribute set to true. |
| `role="grid"` | The main table of the Agenda view must indicate it is a Data Grid. |
| `role="none"` or `role="presentation"` | The `<tbody>` element must have its semantics removed. |
| `role="none"` or `role="presentation"` | All `<table>` elements within the Scheduler must have their semantic role removed. |
| `role="button"` | Indicating that the event element is interactive. |
| `aria-label` | Label containing the title, start, and end date of the appointment. |
| `aria-disabled="true"` | Read-only events cannot be edited or dragged; aria-disabled signals this to assistive technologies. |
| `aria-label` | When the date cell shows a short day abbreviation and a date number separately, aria-label should combine both so the link has a descriptive accessible name. |
| `aria-label` | The "N more" button text is ambiguous; aria-label should read "N more events" to clarify what the button reveals. |
| `role="list"` | The tooltip events container acts as a list of event summaries. |
| `role="listitem"` | Each tooltip event is a non-interactive list item. |
| `role="group"` | Groups the day-of-week toggle buttons into a logical set. |
| `aria-label` | Labels the weekday picker group (e.g. "Repeat on days"). |
| `aria-label` | Full day name for each abbreviated day button in the weekday picker (e.g. "Monday"). |
| `aria-pressed` | Indicates whether the day is currently selected in the weekday picker. |
| `tabindex` | Roving tabindex: only one weekday picker button has tabindex="0", the rest have tabindex="-1". |
| `tabindex="0"` | Scrollable non-agenda content must be focusable to ensure keyboard scrolling is available. |

### Scheduler Body

Root element: `.k-scheduler-body`

| Attribute | Usage |
| --------- | ----- |
| `aria-live="polite"` | The new date of the Scheduler view will be announced upon navigation to a new time span or view type. |
| `aria-label` | The `<select>` element visible on the toolbar on small screens must have its aria-label set. |

### Scheduler Content

Root element: `.k-scheduler-content`

| Attribute | Usage |
| --------- | ----- |
| `aria-selected` | Used to signify the currently selected row in Agenda view. |
| `role="rowheader"` | Must have role explicitly set as it has been removed by the `<table>` role set (none/presentation). |
| `role="gridcell"` | Must have role explicitly set as it has been removed by the `<table>` role set (none/presentation). |
| `tabindex="0"` | Scrollable elements need to be focusable to ensure scrolling with arrow keys is available (does not apply to agenda view). |

### Scheduler Event

Root element: `.k-event`

| Attribute | Usage |
| --------- | ----- |
| `role="button"` | Indicating that the event element is interactive. |
| `aria-label` | Label containing the title, start, and end date of the appointment. |

### Scheduler Table

Root element: `.k-scheduler-table`

| Attribute | Usage |
| --------- | ----- |
| `role="none"` or `role="presentation"` | Inner `<table>` elements within the Agenda Scheduler must have their semantic role removed. |
| `role="rowgroup"` | Must have role explicitly set as it has been removed by the `<table>` role set (none/presentation). |
| `role="row"` | Must have role explicitly set as it has been removed by the `<table>` role set (none/presentation). |
| `role="columnheader"` | Must have role explicitly set as it has been removed by the `<table>` role set (none/presentation). |

### Scheduler Times

Root element: `.k-scheduler-times`

| Attribute | Usage |
| --------- | ----- |
| `role="none"` or `role="presentation"` | Times sidebar tables must have their semantics removed. The role propagates to child th/tr elements, resolving empty-table-header violations. |

### Scheduler Toolbar

Root element: `.k-scheduler-toolbar`

| Attribute | Usage |
| --------- | ----- |
| `role="toolbar"` | Follows Toolbar spec: sets the component role. |
| `aria-label` or `title` | Follows Toolbar spec: each toolbar must have a label specifying its purpose. |

## Resources

* [WAI-ARIA specification for grid](https://www.w3.org/TR/wai-aria-1.2/#grid)
* [WAI-ARIA specification for application](https://www.w3.org/TR/wai-aria-1.2/#application)

## Section 508

The Scheduler is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Scheduler has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Scheduler has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The Scheduler has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [Scheduler accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/scheduler).

## See Also

* [Keyboard Navigation by the Scheduler (Demo)](https://demos.telerik.com/kendo-ui/scheduler/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
