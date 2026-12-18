---
title: Wai-Aria Support
page_title: jQuery OrgChart Documentation | OrgChart Accessibility
description: "Get started with the jQuery OrgChart by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["orgchart"]
slug: jquery_orgchart_accessibility
position: 1
---

# OrgChart Accessibility

The OrgChart is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI OrgChart]({% slug keynav_kendoui_orgchart_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery OrgChart provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The OrgChart is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### OrgChart

Root element: `.k-orgchart`

| Attribute | Usage |
| --------- | ----- |
| `role="tree"` | The root div element of the OrgChart. Contains all its top level items. |
| `aria-orientation="horizontal"` | Specifies the orientation of the OrgChart tree. |
| `role="group"` | The element that groups nodes visually with a title and expand/collapse button. |
| `role="presentation"` | The node container must not break the tree-treeitem relationship. |
| `role="treeitem"` | The node wrapper representing the treeitem in the hierarchical structure. |
| `aria-level` | Announces the level of the tree node item. The value of level is number-based (>=1). |
| `aria-keyshortcuts="Enter"` | Announces that the edit menu of the OrgChart can be activated via the Enter key. |
| `aria-expanded="true"` or `aria-expanded="false"` | Present when a node has subitems. Announces the expanded state of the node. |
| `aria-owns` | Present when a node has subitems. The value is the id of the group containing child nodes. |
| `aria-selected="true"` | Announces the selected (focused) item in the OrgChart. |
| `aria-selected="false"` | Announces the not selected (focused) items in the OrgChart. |
| `role="button"` | Specifies the menu icon of the item is a button. |
| `aria-label="Edit menu"` | Provides an accessible name for the edit button. |
| `tabindex="-1"` | The Edit menu button must not be part of the page tab sequence. |
| `role="presentation"` | The expand/collapse button is decorative. |
| `aria-hidden="true"` | Hides the button from assistive technology. |
| `tabindex="-1"` | The expand/collapse button must not be part of the page tab sequence. |

### OrgChart Group

Root element: `.k-orgchart-group`

| Attribute | Usage |
| --------- | ----- |
| `role="tree"` | Applied when level=1. |

## Resources

* [ARIA practices File Directory Treeview Example](https://www.w3.org/WAI/ARIA/apg/example-index/treeview/treeview-1/treeview-1a.html)

## Section 508

The OrgChart is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The OrgChart has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The OrgChart has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The OrgChart has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [OrgChart accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/orgchart).

## See Also

* [Keyboard Navigation by the OrgChart (Demo)](https://demos.telerik.com/kendo-ui/orgchart/keyboard-navigation)
* [Keyboard Navigation by the OrgChart]({% slug keynav_kendoui_orgchart_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
