---
title: Wai-Aria Support
page_title: jQuery ColorPalette Documentation | ColorPalette Accessibility
description: "Get started with the jQuery ColorPalette by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["colorpalette"]
slug: jquery_colorpalette_accessibility
position: 1
---

# ColorPalette Accessibility

The ColorPalette is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI ColorPalette]({% slug keynav_colorpalette_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery ColorPalette provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ColorPalette is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ColorPalette

Root element: `.k-colorpalette`

| Attribute | Usage |
| --------- | ----- |
| `role="grid"` | The focusable wrapper announces its role as a grid. |
| `aria-label` or `aria-labelledby` | The component needs an accessible name including the currently selected value. |
| `aria-activedescendant` | Points to the focused cell in the table. |
| `tabindex="0"` | The element must be focusable. |
| `aria-disabled="true"` | Rendered only when the ColorPalette is disabled. |
| `role="none"` or `role="presentation"` | Negates the default role of the table element. |
| `role="row"` | Required as the semantic role of the parent table has been removed. |

## Section 508

The ColorPalette is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ColorPalette has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ColorPalette has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ColorPalette has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ColorPalette accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/colorpalette).

## See Also

* [Keyboard Navigation by the ColorPalette (Demo)](https://demos.telerik.com/kendo-ui/colorpalette/keyboard-navigation)
* [Keyboard Navigation by the ColorPalette]({% slug keynav_colorpalette_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
