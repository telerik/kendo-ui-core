---
title: Wai-Aria Support
page_title: jQuery DropDownTree Documentation | DropDownTree Accessibility
description: "Get started with the jQuery DropDownTree by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["dropdowntree"]
slug: jquery_dropdowntree_accessibility
position: 1
---

# DropDownTree Accessibility

The DropDownTree is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery DropDownTree provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The DropDownTree is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### DropDownTree

Root element: `.k-dropdowntree`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | Announces the dropdown tree element. |
| `aria-haspopup="tree"` | Indicates the presence of a tree popup. |
| `aria-expanded` | Announces the popup visibility state. |
| `aria-label` | Accessible name for the dropdown tree. |
| `tabindex="0"` | The element must be focusable. |
| `aria-disabled="true"` | Rendered when the dropdown tree is disabled. |
| `aria-label` | Accessible name for the dropdown button. |
| `tabindex="-1"` | The button must not be focusable. |
| `id` | Referenced by aria-controls on the input. |
| `aria-controls` | Points to treeview when popup is open |

## Resources

* [WAI-ARIA Authoring Practices: TreeView Example](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/examples/treeview-navigation/)
* [WAI-ARIA Authoring Practices: Select-Only Combobox Example](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-select-only.html)

## Section 508

The DropDownTree is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The DropDownTree has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The DropDownTree has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The DropDownTree has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [DropDownTree accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/dropdowntree).

## See Also

* [Keyboard Navigation by the DropDownTree (Demo)](https://demos.telerik.com/kendo-ui/dropdowntree/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
