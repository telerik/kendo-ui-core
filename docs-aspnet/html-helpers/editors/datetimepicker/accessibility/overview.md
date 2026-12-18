---
title: Overview
page_title: DateTimePicker Documentation | DateTimePicker Accessibility
description: "Get started with the {{ site.product }} DateTimePicker and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["datetimepicker"]
slug: htmlhelpers_datetimepicker_accessibility
position: 1
---

# DateTimePicker Accessibility

Out of the box, the {{ site.product }} DateTimePicker provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The DateTimePicker is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### DateTimeContainer

Root element: `.k-datetime-container`

| Attribute | Usage |
| --------- | ----- |
| `aria-invalid="true"` | Rendered only when the picker is in form and announces invalid state. |
| `aria-disabled="true"` | Rendered only when the picker is disabled. |

### DateTimePicker

Root element: `.k-datetimepicker`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | The input element follows the combobox specification. |
| `aria-haspopup="dialog"` | Indicates the component has a Dialog Popup. |
| `aria-expanded="true"` or `aria-expanded="false"` | Announces whether the Popup is visible or not. |
| `aria-controls` | Points to the popup element containing the calendar or time selector. |
| `aria-activedescendant` | Points to the focused item in the Calendar or Time Popup. |
| `aria-label` or `aria-labelledby` | The input needs an accessible name. |
| `tabindex="-1"` | Button element must not be focusable. |
| `aria-label` | The button needs an accessible name. |
| `aria-disabled` | Rendered only when the picker is disabled. |

## Resources

* [WAI ARIA specification for combobox](https://www.w3.org/TR/wai-aria-1.2/#combobox)
* [WAI ARIA specification for spinbutton](https://www.w3.org/TR/wai-aria-1.2/#spinbutton)
* [ARIA practices Date Picker Dialog Example](https://www.w3.org/WAI/ARIA/apg/example-index/dialog-modal/datepicker-dialog.html)

## Section 508

The DateTimePicker is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The DateTimePicker has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The DateTimePicker has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [DateTimePicker accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/datetimepicker).

## Keyboard Navigation

For details on how the DateTimePicker keyboard navigation works, refer to the [DateTimePicker Keyboard Navigation]({%slug keynav_datetimepicker_aspnetcore%}) article.

## See Also

* [Keyboard Navigation by the DateTimePicker for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/datetimepicker/keyboard-navigation)
* [Keyboard Navigation by the DateTimePicker for {{ site.framework }}]({% slug keynav_datetimepicker_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
