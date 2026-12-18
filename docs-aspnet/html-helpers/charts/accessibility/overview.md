---
title: Overview
page_title: Telerik UI Charts Documentation | Charts Accessibility
description: "Get started with the Telerik UI Chart component for {{ site.framework }} and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["chart"]
slug: htmlhelpers_chart_accessibility
position: 1
---

# Chart Accessibility

Out of the box, the {{ site.product }} Chart provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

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

### Test Example

For a live test example, see the [Chart accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/chart).

## Additional Notes

The Chart is an interactive [Graphics Document](https://www.w3.org/TR/graphics-aria-1.0/#graphics-document). All actions available for mouse users are also available through keyboard shortcuts.

[Accessibility Style Guide: SVGs](https://a11y-style-guide.com/style-guide/section-media.html#kssref-media-svgs)

## Keyboard Navigation

For details on how the Chart keyboard navigation works, refer to the [Chart Keyboard Navigation]({%slug keynav_aspnetcore_charts%}) article.

## See Also

* [Keyboard Navigation by the Chart for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/charts/keyboard_navigation)
* [Keyboard Navigation by the Chart for {{ site.framework }}]({% slug keynav_aspnetcore_charts %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
* [Interacting with {{ site.product }} Charts and Graphs]({%slug accessible_charts%})
