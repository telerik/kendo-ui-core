---
title: Wai-Aria Support
page_title: jQuery ComboBox Documentation | ComboBox Accessibility
description: "Get started with the jQuery ComboBox by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["combobox"]
slug: jquery_combobox_accessibility
position: 1
---

# ComboBox Accessibility

The ComboBox is accessible by screen readers and provides [`WAI-ARIA`](https://www.w3.org/WAI/ARIA/apg/), [`Section 508`](https://www.section508.gov/), [`WCAG 2.2`](https://www.w3.org/TR/WCAG22/), and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI ComboBox]({% slug keynav_kendoui_combobox_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery ComboBox provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ComboBox is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ComboBox

Root element: `.k-combobox`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | Identifies the input as a combobox. |
| `aria-haspopup="listbox"` | Indicates the combobox has a listbox popup. |
| `aria-expanded` | Indicates whether the popup is open. |
| `aria-invalid="true"` | Rendered when the combobox is in an invalid state. |
| `aria-busy="true"` | Rendered when the combobox is loading data. |
| `aria-label` or `aria-labelledby` | Provide an accessible name with an associated label, which you can configure using `label`. |
| `aria-disabled="true"` | Rendered when the combobox is disabled. |
| `role="button"` | The dropdown toggle button. |
| `aria-label` | Accessible name for the dropdown button. |
| `tabindex="-1"` | Dropdown button is not in the tab order. |
| `role="listbox"` | The popup list container has the listbox role. |
| `aria-label` or `aria-labelledby` | The popup listbox takes its accessible name from the component's `aria-label` or, if that is not set, from its associated label via `aria-labelledby`. |
| `role="option"` | Each list item is an option. |
| `aria-selected` | Indicates the selected state. |
| `aria-live="polite"` | Announces no-data state to screen readers. |
| `id` | Referenced by aria-controls and aria-activedescendant on the input. |
| `aria-autocomplete` | Indicates autocomplete behavior to assistive technologies |
| `aria-activedescendant` | Points to focused item when popup is open |
| `role="region"` | Popup container landmark; required because the popup is appended to the document body. |
| `aria-label` or `aria-labelledby` | Popup container must have an accessible name. |
| `role="group"` | Each ListUl of a grouped popup list; the listbox role moves to the list content element. |
| `aria-labelledby` | Grouped ListUl references the id of its group header. |
| `role="presentation"` | Group header items and the list item icon wrapper are decorative. |
| `aria-hidden="true"` | Popup list item icons are decorative. |

## Resources

* [WAI-ARIA Authoring Practices: Editable Combobox With Both List and Inline Autocomplete Example](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-autocomplete-both.html)
* [WAI-ARIA Authoring Practices: Editable Combobox With List Autocomplete Example](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-autocomplete-list.html)

## Section 508

The ComboBox is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ComboBox has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ComboBox has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ComboBox has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ComboBox accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/combobox).

## See Also

* [Keyboard Navigation by the ComboBox (Demo)](https://demos.telerik.com/kendo-ui/combobox/keyboard-navigation)
* [Keyboard Navigation by the ComboBox]({% slug keynav_kendoui_combobox_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
