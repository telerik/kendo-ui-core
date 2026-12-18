---
title: Overview
page_title: TreeView Documentation | TreeView Accessibility
description: "Get started with the {{ site.product }} TreeView and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["treeview"]
slug: htmlhelpers_treeview_accessibility
position: 1
---

# TreeView Accessibility

Out of the box, the {{ site.product }} TreeView provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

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

### Test Example

For a live test example, see the [TreeView accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/treeview).

## Keyboard Navigation

For details on how the TreeView keyboard navigation works, refer to the [TreeView Keyboard Navigation]({%slug keynav_aspnetcore_treeview%}) article.

## See Also

* [Keyboard Navigation by the TreeView for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/treeview/keyboard-navigation)
* [Keyboard Navigation by the TreeView for {{ site.framework }}]({% slug keynav_aspnetcore_treeview %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
