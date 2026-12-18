---
title: Wai-Aria Support
page_title: jQuery ColorGradient Documentation | ColorGradient Accessibility
description: "Get started with the jQuery ColorGradient by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["colorgradient"]
slug: jquery_colorgradient_accessibility
position: 1
---

# ColorGradient Accessibility

The ColorGradient is accessible by screen readers and provides [`WAI-ARIA`](https://www.w3.org/WAI/ARIA/apg/), [`Section 508`](https://www.section508.gov/), [`WCAG 2.2`](https://www.w3.org/TR/WCAG22/), and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI ColorGradient]({% slug keynav_colorgradient_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery ColorGradient provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ColorGradient is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ColorGradient

Root element: `.k-colorgradient`

| Attribute | Usage |
| --------- | ----- |
| `role="textbox"` | The focusable wrapper should be considered a textbox with a value that could be submitted. |
| `aria-label` or `aria-labelledby` | The component needs an accessible name including the currently selected value. |
| `tabindex="0"` | The element must be focusable. |
| `aria-disabled="true"` | Rendered only when the ColorGradient is disabled. |
| `role="slider"` | The 2D draghandle must have slider role for ARIA-allowed attributes. |
| `aria-orientation="undefined"` | The implicit orientation for the slider must be removed for the 2D handle. |
| `aria-label` | Must provide information about the purpose of the slider and the currently selected color. |
| `aria-valuetext` | Must specify the values on both X and Y axis. |
| `aria-valuenow` | Required by the slider role. |
| `aria-valuemin` | Required by the slider role. |
| `aria-valuemax` | Required by the slider role. |
| `aria-label` | Must provide the name of the channel (red, green, blue, or alpha). |

## Section 508

The ColorGradient is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ColorGradient has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ColorGradient has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ColorGradient has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ColorGradient accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/colorgradient).

## See Also

* [Keyboard Navigation by the ColorGradient (Demo)](https://demos.telerik.com/kendo-ui/colorgradient/keyboard-navigation)
* [Keyboard Navigation by the ColorGradient]({% slug keynav_colorgradient_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
