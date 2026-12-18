---
title: Overview
page_title: DateRangePicker Documentation | DateRangePicker Accessibility
description: "Get started with the {{ site.product }} DateRangePicker and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["daterangepicker"]
slug: htmlhelpers_daterangepicker_accessibility
position: 1
---

# DateRangePicker Accessibility

Out of the box, the {{ site.product }} DateRangePicker provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The DateRangePicker is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### DateRangePicker

Root element: `.k-daterangepicker`

| Attribute | Usage |
| --------- | ----- |
| `aria-label` or `aria-labelledby` | Each date input needs an accessible name. |

## Resources

* [WAI ARIA specification for combobox](https://www.w3.org/TR/wai-aria-1.2/#combobox)
* [ARIA practices Date Picker Dialog Example](https://www.w3.org/WAI/ARIA/apg/example-index/dialog-modal/datepicker-dialog.html)

## Section 508

The DateRangePicker is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The DateRangePicker has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The DateRangePicker has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [DateRangePicker accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/daterangepicker).

## Keyboard Navigation

For details on how the DateRangePicker keyboard navigation works, refer to the [DateRangePicker Keyboard Navigation]({%slug keynav_daterangepicker_aspnetcore%}) article.

## See Also

* [Keyboard Navigation by the DateRangePicker for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/daterangepicker/keyboard-navigation)
* [Keyboard Navigation by the DateRangePicker for {{ site.framework }}]({% slug keynav_daterangepicker_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
