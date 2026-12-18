---
title: Wai-Aria Support
page_title: jQuery Gantt Documentation | Gantt Accessibility
description: "Get started with the jQuery Gantt by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["gantt"]
slug: jquery_gantt_accessibility
position: 1
---

# Gantt Accessibility

The Gantt is accessible by screen readers and provides [`WAI-ARIA`](https://www.w3.org/WAI/ARIA/apg/), [`Section 508`](https://www.section508.gov/), [`WCAG 2.2`](https://www.w3.org/TR/WCAG22/), and keyboard support.

> The described level of compliance is achievable with the [`Ocean Blue A11y Accessibility Swatch`](/accessibility/themes-swatches).

For more information, refer to:
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery Gantt provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Gantt is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Gantt

Root element: `.k-gantt`

| Attribute | Usage |
| --------- | ----- |
| `role="application"` | The Gantt uses role=application to indicate a complex interactive widget. |
| `aria-roledescription` | Provides a human-readable description of the component role. |
| `role="toolbar"` | The toolbar is a collection of command buttons and inputs. |
| `aria-label` | Clarifies the purpose of the toolbar. |
| `aria-label` | Icon-only toggle button must have accessible text. |
| `role="tree"` | The timeline content area is a tree structure. |
| `role="treeitem"` | Each task in the timeline is a tree item. |
| `aria-level` | Specifies the nesting level of the task. |
| `aria-describedby` | References the tooltip providing task details (when visible). |
| `aria-hidden="true"` | The progress indicator is decorative. |
| `aria-hidden="true"` | Task action buttons are hidden from the accessibility tree. |
| `aria-hidden="true"` | Dependency lines are decorative. |

### Gantt Columns Table

Root element: `.k-gantt-columns`

| Attribute | Usage |
| --------- | ----- |
| `aria-label` | The view selector dropdown must have an accessible name. |
| `role="presentation"` | The columns grid is presentational. |
| `aria-hidden="true"` | The current time marker is decorative. |
| `aria-hidden="true"` | Resize handles are decorative. |
| `aria-label` | Drag cells must have an accessible name. |

### Gantt Line

Root element: `.k-gantt-line`

| Attribute | Usage |
| --------- | ----- |
| `aria-hidden="true"` | Dependency connector lines are decorative. |

### Gantt Rows Table

Root element: `.k-gantt-rows`

| Attribute | Usage |
| --------- | ----- |
| `role="presentation"` | The rows grid is presentational. |

### Gantt Task

Root element: `.k-task`

| Attribute | Usage |
| --------- | ----- |
| `aria-hidden="true"` | The progress drag handle is decorative. |

### Gantt Task Dot

Root element: `.k-task-dot`

| Attribute | Usage |
| --------- | ----- |
| `aria-hidden="true"` | Task connection dots are decorative. |

### Gantt Tasks Table

Root element: `.k-gantt-tasks`

| Attribute | Usage |
| --------- | ----- |
| `role="presentation"` | The tasks table is presentational. |

## Section 508

The Gantt is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Gantt has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Gantt has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The Gantt has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [Gantt accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/gantt).

## See Also

* [Keyboard Navigation by the Gantt (Demo)](https://demos.telerik.com/kendo-ui/gantt/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
