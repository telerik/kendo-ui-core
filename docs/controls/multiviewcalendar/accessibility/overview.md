---
title: Wai-Aria Support
page_title: jQuery MultiViewCalendar Documentation | MultiViewCalendar Accessibility
description: "Get started with the jQuery MultiViewCalendar by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["multiviewcalendar"]
slug: jquery_multiviewcalendar_accessibility
position: 1
---

# MultiViewCalendar Accessibility

The MultiViewCalendar is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI MultiViewCalendar]({% slug keyboard_navigation_multiviewcalendar %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery MultiViewCalendar provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The MultiViewCalendar is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### MultiViewCalendar

Root element: `.k-calendar-range`

| Attribute | Usage |
| --------- | ----- |
| `role="grid"` | Specifies the role of the multi-view calendar wrapper. |
| `aria-labelledby` | Pointing to the k-calendar-title element. |
| `tabindex="0"` | Makes the grid focusable. |
| `role="none"` | Inner tables have role removed — content belongs to single grid. |
| `role="rowgroup"` | Explicit rowgroup role. |
| `role="row"` | Explicit row role. |
| `role="columnheader"` | Column header for day names. |
| `scope="col"` | Specifies the header applies to a column. |
| `aria-label` | Full name of the day of the week. |
| `role="gridcell"` | Date cells in the calendar body. |
| `aria-selected="true"` | Indicates the selected date. |
| `aria-disabled="true"` | Indicates a disabled date. |
| `tabindex="-1"` | Navigation buttons are not focusable. |
| `tabindex="-1"` | Title button is not focusable. |
| `tabindex="-1"` | Today link is not focusable. |

## Resources

* [ARIA practices Date Picker Dialog Example](https://www.w3.org/WAI/ARIA/apg/example-index/dialog-modal/datepicker-dialog.html)

## Section 508

The MultiViewCalendar is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The MultiViewCalendar has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The MultiViewCalendar has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The MultiViewCalendar has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [MultiViewCalendar accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/multiviewcalendar).

## See Also

* [Keyboard Navigation by the MultiViewCalendar (Demo)](https://demos.telerik.com/kendo-ui/multiviewcalendar/keyboard-navigation)
* [Keyboard Navigation by the MultiViewCalendar]({% slug keyboard_navigation_multiviewcalendar %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
