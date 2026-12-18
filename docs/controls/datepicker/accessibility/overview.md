---
title: Wai-Aria Support
page_title: jQuery DatePicker Documentation | DatePicker Accessibility
description: "Get started with the jQuery DatePicker by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["datepicker"]
slug: jquery_datepicker_accessibility
position: 1
---

# DatePicker Accessibility

The DatePicker is accessible by screen readers and provides [`WAI-ARIA`](https://www.w3.org/WAI/ARIA/apg/), [`Section 508`](https://www.section508.gov/), [`WCAG 2.2`](https://www.w3.org/TR/WCAG22/), and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI DatePicker]({% slug keynav_datepicker %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery DatePicker provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The DatePicker is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### DatePicker

Root element: `.k-datepicker`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | The input element follows the combobox specification. |
| `aria-haspopup="grid"` | Indicates the component has a Calendar Popup that implements role=grid. |
| `aria-expanded="true"` or `aria-expanded="false"` | Announces whether the Popup is visible or not. |
| `aria-controls` | Points to the popup element. |
| `aria-label` or `aria-labelledby` | The input needs an accessible name. |
| `aria-invalid="true"` | Rendered only when the picker is in form and announces invalid state. |
| `aria-disabled="true"` | Rendered only when the picker is disabled. |
| `tabindex="-1"` | Button element must not be focusable. |
| `aria-label` | The button needs an accessible name. |
| `aria-disabled` | Rendered only when the picker is disabled. |

## Resources

* [WAI ARIA specification for combobox](https://www.w3.org/TR/wai-aria-1.2/#combobox)
* [ARIA practices Date Picker Dialog Example](https://www.w3.org/WAI/ARIA/apg/example-index/dialog-modal/datepicker-dialog.html)

## Section 508

The DatePicker is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The DatePicker has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The DatePicker has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The DatePicker has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [DatePicker accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/datepicker).

## See Also

* [Keyboard Navigation by the DatePicker (Demo)](https://demos.telerik.com/kendo-ui/datepicker/keyboard-navigation)
* [Keyboard Navigation by the DatePicker]({% slug keynav_datepicker %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
