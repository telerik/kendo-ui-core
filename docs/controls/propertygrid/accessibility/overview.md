---
title: Overview
page_title: jQuery PropertyGrid Documentation - PropertyGrid Accessibility
description: "Get started with the jQuery PropertyGrid by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["propertygrid"]
slug: jquery_propertygrid_accessibility
position: 1
---

# PropertyGrid Accessibility

The PropertyGrid is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI PropertyGrid]({% slug keynav_propertygrid_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery PropertyGrid provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The PropertyGrid is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### PropertyGrid

Root element: `.k-property-grid`

| Attribute | Usage |
| --------- | ----- |
| `role="toolbar"` | The toolbar is a collection of command buttons and inputs. |
| `aria-label` | Clarifies the purpose of the toolbar. |
| `aria-controls=".k-grid-aria-root id"` | Points to the id of the element with role=treegrid. |
| `role="treegrid"` | Sets the proper role for the PropertyGrid component. |
| `aria-colcount` | The total number of columns. |
| `aria-rowcount` | The total number of rows in the table. |
| `role="none"` | Negates the default semantic role of the `<table>` element. |
| `role="rowgroup"` | Required as the owner `<table>` element has its semantic role removed. |
| `role="row"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-rowindex` | Row number. |
| `role="gridcell"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-colindex` | Col number. |
| `aria-expanded` | Set on the currently expanded row(s). |
| `aria-hidden="true"` | Removes the expand/collapse icon from the accessibility tree. |

## Resources

* [WAI-ARIA specification for tree grid](https://www.w3.org/TR/wai-aria-1.2/#treegrid)

## Section 508

The PropertyGrid is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The PropertyGrid has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The PropertyGrid has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [PropertyGrid accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/propertygrid).

## See Also

* [Keyboard Navigation by the PropertyGrid (Demo)](https://demos.telerik.com/kendo-ui/propertygrid/keyboard-navigation)
* [Keyboard Navigation by the PropertyGrid]({% slug keynav_propertygrid_jquery %})
* [Keyboard Support in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}#keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
