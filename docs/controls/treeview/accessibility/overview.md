---
title: Wai-Aria Support
page_title: jQuery TreeView Documentation | TreeView Accessibility
description: "Get started with the jQuery TreeView by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["treeview"]
slug: jquery_treeview_accessibility
position: 1
---

# TreeView Accessibility

The TreeView is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery TreeView provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The TreeView is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### TreeView

Root element: `.k-treeview`

| Attribute | Usage |
| --------- | ----- |
| `role="tree"` | The root list element of the treeview. |
| `role="group"` | The ul element that wraps child nodes. |

### TreeView Item

Root element: `.k-treeview-item`

| Attribute | Usage |
| --------- | ----- |
| `role="treeitem"` | The li element rendered for a tree node. |
| `aria-expanded="true"` or `aria-expanded="false"` | Announces the expanded state of the node. |
| `aria-checked="true"` or `aria-checked="false"` | Announces the checked state of the node when checkboxes are enabled. |
| `aria-label` | The checkbox input must have an accessible name matching the treeview item text. |
| `tabindex="-1"` | The checkbox input must not be in the tab order. Keyboard interaction is handled by the treeitem. |
| `aria-selected="true"` | when node is selected |

## Resources

* [WAI-ARIA Authoring Practices: File Directory Treeview Example](https://www.w3.org/WAI/ARIA/apg/example-index/treeview/treeview-1/treeview-1a.html)

## Section 508

The TreeView is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The TreeView has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The TreeView has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The TreeView has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [TreeView accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/treeview).

## See Also

* [Keyboard Navigation by the TreeView (Demo)](https://demos.telerik.com/kendo-ui/treeview/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
