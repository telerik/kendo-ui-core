---
title: Wai-Aria Support
page_title: jQuery Filter Documentation | Filter Accessibility
description: "Get started with the jQuery Filter by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["filter"]
slug: jquery_filter_accessibility
position: 1
---

# Filter Accessibility

The Filter is accessible by screen readers and provides [`WAI-ARIA`](https://www.w3.org/WAI/ARIA/apg/), [`Section 508`](https://www.section508.gov/), [`WCAG 2.2`](https://www.w3.org/TR/WCAG22/), and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI Filter]({% slug keynav_filter_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery Filter provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Filter is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Filter

Root element: `.k-filter`

| Attribute | Usage |
| --------- | ----- |
| `role="tree"` | Describes the hierarchical structure of the Filter component. |
| `aria-label` | Specifies a label for the Filter component. |
| `role="treeitem"` | Each FilterGroup and FilterExpression represent a separate treeitem in the Filter component structure. |
| `role="group"` | Represents a group of items in the Filter component. |
| `role="toolbar"` | The role represents a collection of tools. |
| `aria-label` | Specifies a label for the toolbar. |

## Resources

* [WAI-ARIA specification for toolbar](https://www.w3.org/TR/wai-aria-1.2/#toolbar)

## Section 508

The Filter is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Filter has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Filter has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The Filter has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [Filter accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/filter).

## See Also

* [Keyboard Navigation by the Filter (Demo)](https://demos.telerik.com/kendo-ui/filter/keyboard-navigation)
* [Keyboard navigation by the Filter]({% slug keynav_filter_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
