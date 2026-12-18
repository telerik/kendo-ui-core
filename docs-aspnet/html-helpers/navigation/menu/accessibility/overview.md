---
title: Overview
page_title: Menu Documentation | Menu Accessibility
description: "Get started with the {{ site.product }} Menu and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["menu"]
slug: htmlhelpers_menu_accessibility
position: 1
---

# Menu Accessibility

Out of the box, the {{ site.product }} Menu provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Menu is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Menu

Root element: `.k-menu`

| Attribute | Usage |
| --------- | ----- |
| `aria-orientation="vertical"` | Announces the Menu orientation when vertical. |
| `aria-hidden="true"` | Expand arrow elements are hidden from assistive technologies. |
| `tabindex="-1"` | Scroll buttons are removed from the tab sequence. |
| `aria-label` | Scroll buttons have an accessible label. |
| `role="menu"` or `role="menubar"` | The Menu root uses `role="menubar"`; the separate ContextMenu uses `role="menu"`. |

### Menu Item

Root element: `.k-menu-item`

| Attribute | Usage |
| --------- | ----- |
| `role="menuitem"` | Announces the Menu item role. |
| `aria-haspopup="menu"` | Indicates a popup menu is associated with the item. |
| `aria-disabled="true"` | Informs assistive technologies that a Menu item is disabled. |
| `tabindex="0"` | The focused item has tabindex 0. |
| `aria-controls="ul.k-menu-group id"` | Points to the ID of the submenu. Only present when the item controls a submenu element. |
| `aria-expanded` | state for expandable items |

### Menu List

Root element: `.k-menu-group`

| Attribute | Usage |
| --------- | ----- |
| `role="menu"` | The role of the nested menu displayed in a popup. |
| `id` | Each nested menu has a deterministic id linked to the parent aria-controls. |

### Menu List Item

Root element: `.k-menu-item`

| Attribute | Usage |
| --------- | ----- |
| `aria-expanded` | state for expandable items |

## Resources

* [ARIA patterns Menu](https://www.w3.org/WAI/ARIA/apg/patterns/menu/)

## Section 508

The Menu is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Menu has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Menu has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Menu accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/menu).

## Keyboard Navigation

For details on how the Menu keyboard navigation works, refer to the [Menu Keyboard Navigation]({%slug htmlhelpers_menu_keyboardnavigation_aspnetcore%}) article.

## See Also

* [Keyboard Navigation by the Menu for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/menu/keyboard-navigation)
* [Keyboard Navigation by the Menu for {{ site.framework }}]({% slug htmlhelpers_menu_keyboardnavigation_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
