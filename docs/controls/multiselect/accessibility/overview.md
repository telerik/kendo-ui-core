---
title: Wai-Aria Support
page_title: jQuery MultiSelect Documentation | MultiSelect Accessibility
description: "Get started with the jQuery MultiSelect by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["multiselect"]
slug: jquery_multiselect_accessibility
position: 1
---

# MultiSelect Accessibility

The MultiSelect is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI MultiSelect]({% slug keynav_multiselect %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery MultiSelect provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The MultiSelect is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### MultiSelect

Root element: `.k-multiselect`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | Announces the multiselect input. |
| `aria-haspopup="listbox"` | Indicates the component has a listbox popup. |
| `aria-expanded` | Announces the popup visibility. |
| `aria-label` | Accessible name for the multiselect. |
| `aria-autocomplete="list"` | Indicates list filtering capability. |
| `aria-describedby` | Points to the taglist element that contains the selected items. |
| `aria-disabled="true"` | Rendered when the multiselect is disabled. |
| `role="listbox"` | The taglist has listbox role for selected items. |
| `aria-label` or `aria-labelledby` | The taglist needs an accessible name. |
| `aria-orientation="horizontal"` | Specifies horizontal orientation of the taglist. |
| `role="option"` | Each tag chip is an option within the taglist listbox. |
| `aria-selected="true"` | Tags represent selected items and must have aria-selected=true. |
| `role="listbox"` | Popup list has listbox role. |
| `aria-label` or `aria-labelledby` | The popup listbox takes its accessible name from the component's `aria-label` or, if that is not set, from its associated label via `aria-labelledby`. |
| `role="option"` | Each list item is an option. |
| `id` | Referenced by aria-controls on the input. |
| `aria-activedescendant` | Points to focused item when popup is open |
| `role="region"` | Popup container landmark; required because the popup is appended to the document body. |
| `aria-label` or `aria-labelledby` | Popup container must have an accessible name. |
| `aria-selected="true"` | Set on the selected popup list option. |
| `aria-live="polite"` | Popup list no-data message is announced at the next available opportunity. |
| `role="group"` | Each ListUl of a grouped popup list; the listbox role moves to the list content element. |
| `aria-labelledby` | Grouped ListUl references the id of its group header. |
| `role="presentation"` | Group header items and the list item icon wrapper are decorative. |
| `aria-hidden="true"` | Popup list item icons are decorative. |
| `aria-multiselectable="true"` | Set on the popup listbox because multiple items can be selected. |

## Resources

* [WAI-ARIA Authoring Practices: Select-Only Combobox Example](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-select-only.html)
* [WAI-ARIA Authoring Practices: Scrollable Listbox Example](https://www.w3.org/WAI/ARIA/apg/example-index/listbox/listbox-scrollable.html)

## Section 508

The MultiSelect is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The MultiSelect has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The MultiSelect has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The MultiSelect has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [MultiSelect accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/multiselect).

## See Also

* [Keyboard Navigation by the MultiSelect (Demo)](https://demos.telerik.com/kendo-ui/multiselect/keyboard-navigation)
* [Keyboard Navigation by the MultiSelect]({% slug keynav_multiselect %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
