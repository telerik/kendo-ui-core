---
title: Overview
page_title: Calendar Documentation | Calendar Accessibility
description: "Get started with the {{ site.product }} Calendar and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["calendar"]
slug: htmlhelpers_calendar_accessibility
position: 1
---

# Calendar Accessibility

Out of the box, the {{ site.product }} Calendar provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Calendar is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Calendar

Root element: `.k-calendar`

| Attribute | Usage |
| --------- | ----- |
| `role="gridcell"` | Date cells in the calendar body. |
| `aria-selected="true"` | Indicates the selected date. |
| `aria-disabled="true"` | Indicates a disabled date. |
| `tabindex="-1"` | Navigation buttons are not focusable. |
| `aria-label` | Describes the navigation button purpose. |
| `tabindex="-1"` | Title button is not focusable. |
| `aria-label` | Describes the title button purpose. |
| `tabindex="-1"` | Today link/button is not focusable. |

### Calendar Infinite

Root element: `.k-calendar-infinite`

| Attribute | Usage |
| --------- | ----- |
| `role="grid"` | Specifies the role of the Calendar view container. |
| `aria-labelledby` | Pointing to the current view label (e.g. March 2022 or 2020-2029). |
| `tabindex="0"` | Makes the grid focusable. |
| `role="none"` | Inner table has role removed — content belongs to the grid on the view. |

### Calendar Infinite View

Root element: `.k-calendar-view`

| Attribute | Usage |
| --------- | ----- |
| `aria-labelledby` | for the content grid table |

### Calendar Table Row

Root element: `.k-calendar-tr`

| Attribute | Usage |
| --------- | ----- |
| `role="row"` | Each row in the calendar table. |

### Calendar Tbody

Root element: `.k-calendar-tbody`

| Attribute | Usage |
| --------- | ----- |
| `role="rowgroup"` | Groups body rows. |

## Resources

* [ARIA practices Date Picker Dialog Example](https://www.w3.org/WAI/ARIA/apg/example-index/dialog-modal/datepicker-dialog.html)

## Section 508

The Calendar is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Calendar has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Calendar has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Calendar accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/calendar).

## Keyboard Navigation

For details on how the Calendar keyboard navigation works, refer to the [Calendar Keyboard Navigation]({%slug htmlhelpers_keynav_calendar_aspnetcore%}) article.

## See Also

* [Keyboard Navigation by the Calendar for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/calendar/keyboard-navigation)
* [Keyboard Navigation by the Calendar for {{ site.framework }}]({% slug htmlhelpers_keynav_calendar_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
