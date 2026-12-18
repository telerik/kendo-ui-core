---
title: Overview
page_title: jQuery ContextMenu Documentation - ContextMenu Accessibility
description: "Get started with the jQuery ContextMenu and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["menu", "contextmenu"]
slug: jquery_contextmenu_accessibility
position: 1
---

# ContextMenu Accessibility

The ContextMenu is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI ContextMenu]({% slug keynav_contextmenu_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery ContextMenu provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ContextMenu is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ContextMenu

Root element: `.k-context-menu`

| Attribute | Usage |
| --------- | ----- |
| `role="menu"` | The context menu implements the menu role. |
| `role="menuitem"` | Announces the Menu item role. |
| `aria-haspopup="menu"` | Indicates a popup menu is associated with the item. |
| `aria-expanded="true"` or `aria-expanded="false"` | Indicates whether the submenu is expanded. |
| `aria-disabled="true"` | Informs assistive technologies that a Menu item is disabled. |
| `aria-hidden="true"` | Expand arrow elements are hidden from assistive technologies. |
| `tabindex="0"` | The focused item has tabindex 0. |
| `aria-controls="ul.k-menu-group id"` | Points to the ID of the submenu. |
| `id` | Each nested menu has an id linked to parent aria-controls. |

## Resources

* [ARIA patterns Menu](https://www.w3.org/WAI/ARIA/apg/patterns/menu/)

## Section 508

The ContextMenu is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ContextMenu has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ContextMenu has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [ContextMenu accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/contextmenu).

## See Also

* [Keyboard Navigation by the ContextMenu (Demo)](https://demos.telerik.com/kendo-ui/menu/context-menu-keyboard-navigation)
* [Keyboard Navigation by the ContextMenu]({% slug keynav_contextmenu_jquery %})
* [Keyboard Support in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}#keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
