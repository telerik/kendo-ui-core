---
title: Overview
page_title: FlatColorPicker Documentation | FlatColorPicker Accessibility
description: "Get started with the {{ site.product }} FlatColorPicker and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["flatcolorpicker"]
slug: htmlhelpers_flatcolorpicker_accessibility
position: 1
---

# FlatColorPicker Accessibility

Out of the box, the {{ site.product }} FlatColorPicker provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The FlatColorPicker is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### FlatColorPicker

Root element: `.k-coloreditor`

| Attribute | Usage |
| --------- | ----- |
| `role="textbox"` | The focusable wrapper should be considered a textbox with a submittable value. |
| `aria-label` or `aria-labelledby` | The component needs an accessible name including the currently selected value. |
| `tabindex="0"` | The element must be focusable. |
| `aria-disabled="true"` | Rendered only when the FlatColorPicker is disabled. |
| `role="none"` | The inner ColorGradient must have its role removed. |
| `tabindex="-1"` | The inner ColorGradient must be removed from the page tab sequence. |

## Section 508

The FlatColorPicker is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The FlatColorPicker has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The FlatColorPicker has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [FlatColorPicker accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/flatcolorpicker).

## Keyboard Navigation

For details on how the FlatColorPicker keyboard navigation works, refer to the [FlatColorPicker Keyboard Navigation]({%slug keyboard_navigation_flatcolorpickerhelper_aspnetcore%}) article.

## See Also

* [Keyboard Navigation by the FlatColorPicker for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/flatcolorpicker/keyboard-navigation)
* [Keyboard Navigation by the FlatColorPicker for {{ site.framework }}]({% slug keyboard_navigation_flatcolorpickerhelper_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
