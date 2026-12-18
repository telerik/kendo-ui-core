---
title: Wai-Aria Support
page_title: jQuery ColorPicker Documentation | ColorPicker Accessibility
description: "Get started with the jQuery ColorPicker by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["colorpicker"]
slug: jquery_colorpicker_accessibility
position: 1
---

# ColorPicker Accessibility

The ColorPicker is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery ColorPicker provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ColorPicker is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ColorPicker

Root element: `.k-colorpicker`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | The focusable element should have role combobox (input with popup). |
| `aria-label` or `aria-labelledby` | The component needs an accessible name including the currently selected value. |
| `aria-haspopup="dialog"` | Indicates the component has a Dialog Popup. |
| `aria-expanded="true"` or `aria-expanded="false"` | Announces the visibility state of the popup. |
| `aria-controls` | Points to the popup element. |
| `tabindex="0"` | The element must be focusable. |
| `aria-disabled="true"` | Rendered only when the picker is disabled. |
| `tabindex="-1"` | The inner ColorGradient must be removed from the page tab sequence. |

## Section 508

The ColorPicker is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ColorPicker has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ColorPicker has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ColorPicker has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ColorPicker accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/colorpicker).

## See Also

* [Keyboard Navigation by the ColorPicker (Demo)](https://demos.telerik.com/kendo-ui/colorpicker/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
