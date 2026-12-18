---
title: Wai-Aria Support
page_title: jQuery DropDownList Documentation | DropDownList Accessibility
description: "Get started with the jQuery DropDownList by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["dropdownlist"]
slug: jquery_dropdownlist_accessibility
position: 1
---

# DropDownList Accessibility

The DropDownList is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI DropDownList]({% slug keynav_kendoui_ddl_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery DropDownList provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The DropDownList is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### DropDownList

Root element: `.k-dropdownlist`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | Announces the dropdown element. |
| `aria-haspopup="listbox"` | Indicates the presence of a listbox popup. |
| `aria-expanded` | Announces the visibility state of the popup. |
| `aria-label` | Accessible name for the dropdown. |
| `tabindex="0"` | The element must be focusable. |
| `aria-disabled="true"` | Rendered when the dropdown is disabled. |
| `aria-label` | Accessible name for the dropdown button. |
| `tabindex="-1"` | The button must not be focusable. |
| `role="listbox"` | Popup list has listbox role. |
| `aria-label` or `aria-labelledby` | The popup listbox takes its accessible name from the component's `aria-label` or, if that is not set, from its associated label via `aria-labelledby`. |
| `role="option"` | Each list item is an option. |
| `id` | Referenced by aria-controls and aria-activedescendant on the input. |
| `aria-activedescendant` | Points to focused item when popup is open |
| `role="region"` | Popup container landmark; required because the popup is appended to the document body. |
| `aria-label` or `aria-labelledby` | Popup container must have an accessible name. |
| `aria-selected="true"` | Set on the selected popup list option. |
| `aria-live="polite"` | Popup list no-data message is announced at the next available opportunity. |
| `role="group"` | Each ListUl of a grouped popup list; the listbox role moves to the list content element. |
| `aria-labelledby` | Grouped ListUl references the id of its group header. |
| `role="presentation"` | Group header items and the list item icon wrapper are decorative. |
| `aria-hidden="true"` | Popup list item icons are decorative. |

## Resources

* [WAI-ARIA Authoring Practices: Select-Only Combobox Example](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-select-only.html)

## Section 508

The DropDownList is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The DropDownList has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The DropDownList has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The DropDownList has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [DropDownList accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/dropdownlist).

## See Also

* [Keyboard Navigation by the DropDownList (Demo)](https://demos.telerik.com/kendo-ui/dropdownlist/keyboard-navigation)
* [Keyboard Navigation by the DropDownList]({% slug keynav_kendoui_ddl_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
