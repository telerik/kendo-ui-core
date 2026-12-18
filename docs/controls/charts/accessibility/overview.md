---
title: Overview
page_title: jQuery Charts Documentation - Charts Accessibility
description: "Get started with the jQuery Charts by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["chart"]
slug: jquery_chart_accessibility
position: 1
---

# Chart Accessibility

The Chart is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI Charts]({% slug keynav_kendoui_charts_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery Chart provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Chart is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Chart

Root element: `.k-chart`

| Attribute | Usage |
| --------- | ----- |
| `role="graphics-document document"` | Identifies the chart surface as a graphics document for assistive technology. |
| `aria-roledescription` | Provides a human-readable description of the chart type (e.g. "Sales by year"). |
| `tabindex="0"` | Makes the chart surface keyboard focusable. |

## Resources

* [WAI-ARIA Graphics Module — graphics-document role](https://www.w3.org/TR/graphics-aria-1.0/#graphics-document)
* [Accessibility Style Guide: SVGs](https://a11y-style-guide.com/style-guide/section-media.html#kssref-media-svgs)
* [WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

## Section 508

The Chart is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Chart has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Chart has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

## WCAG 2.2 Customization

Meeting some of the Success Criteria in WCAG 2.2 may require additional customization:
* ***1.4.3** Contrast (Minimum)*

  The color of chart elements may need to be customized to meet the minimum required contrast level. Some [Theme Swatches]({% slug sassbasedthemes_kendoui %}) like the [Ocean Blue A11y Accessibility Swatch]({%slug sassbasedthemes_kendoui%}#swatch) meet and exceed this criteria.
* ***2.5.8:** Target Size (Minimum)*

  The size of [Series Markers](https://www.telerik.com/kendo-jquery-ui/documentation/api/dataviz/ui/chart/configuration/series#seriesmarkers) and the font size of [Legend Items](https://www.telerik.com/kendo-jquery-ui/documentation/api/dataviz/ui/chart/configuration/legend#legenditem) may need to be customized to meet the minimum size of 24x24px required by this criteria.

### Test Example

For a live test example, see the [Chart accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/chart).

## See Also

* [WCAG 2.2 Support by the Chart (Demo)](https://demos.telerik.com/kendo-ui/charts/index)
* [Keyboard Navigation by the Chart (Demo)](https://demos.telerik.com/kendo-ui/charts/keyboard-navigation)
* [Keyboard Navigation by the Chart]({% slug keynav_kendoui_charts_widget %})
* [Keyboard Support in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}#keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
