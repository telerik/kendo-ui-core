---
title: Overview
page_title: jQuery PivotGridV2 Documentation - PivotGridV2 Accessibility
description: "Get started with the jQuery PivotGridV2 by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["pivotgridv2"]
slug: jquery_pivotgridv2_accessibility
position: 1
---

# PivotGridV2 Accessibility

The PivotGridV2 is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI PivotGridV2]({% slug keynav_kendoui_pivotgridv2 %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery PivotGridV2 provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The PivotGridV2 is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### PivotGridV2

Root element: `.k-pivotgrid`

| Attribute | Usage |
| --------- | ----- |
| `role="grid"` | The role specifies the element is a Data Grid. |
| `id` | Sets a unique identifier for the cell to be referenced from the first column header row aria-owns attribute. |

## Resources

* [WAI-ARIA specification for grid](https://www.w3.org/TR/wai-aria-1.2/#grid)
* [WAI-ARIA specification for dialog](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/dialog_role)

## Section 508

The PivotGridV2 is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The PivotGridV2 has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The PivotGridV2 has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [PivotGridV2 accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/pivotgrid).

## See Also

* [WCAG 2.2 support by the PivotGridV2 (demo)](https://demos.telerik.com/kendo-ui/pivotgridv2/keyboard-navigation)
* [Keyboard Navigation by the PivotGridV2]({% slug keynav_kendoui_pivotgridv2 %})
* [Keyboard Support in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}#keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
