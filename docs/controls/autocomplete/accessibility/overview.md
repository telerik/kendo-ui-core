---
title: Wai-Aria Support
page_title: jQuery AutoComplete Documentation | AutoComplete Accessibility
description: "Get started with the jQuery AutoComplete by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["autocomplete"]
slug: jquery_autocomplete_accessibility
position: 1
---

# AutoComplete Accessibility

The AutoComplete is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.1, and keyboard support.

> According to [WAI-ARIA 1.1](https://www.w3.org/TR/wai-aria/#combobox) specification *"Authors must ensure an element with role combobox contains or owns a text input element with role textbox or searchbox..."*. Note, that in our implementation, the text input element is the one that has role="combobox", and does not contain another text input element. **This approach is valid for the [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/#combobox) specification and also for the [WAI-ARIA 1.0](https://www.w3.org/TR/wai-aria/#combobox) specification .**
>
> As it is stated in [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/#combobox) *"The Guidance for combobox has changed significantly in ARIA 1.2 due to problems with implementation of the previous patterns"*. Therefore, we will keep the current state, even if it contradicts the WAI-ARIA 1.1 specification.

For more information, refer to:
* [Keyboard navigation by the Kendo UI AutoComplete]({% slug keynav_kendoui_autocomplete_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery AutoComplete provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The AutoComplete is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### AutoComplete

Root element: `.k-autocomplete`

| Attribute | Usage |
| --------- | ----- |
| `role="combobox"` | Announces the autocomplete input. |
| `aria-haspopup="listbox"` | Indicates the component has a listbox popup. |
| `aria-expanded` | Announces the popup visibility. |
| `aria-label` | Accessible name for the autocomplete. |
| `aria-disabled="true"` | Rendered when the autocomplete is disabled. |
| `role="listbox"` | Popup list has listbox role. |
| `aria-label` or `aria-labelledby` | The popup listbox takes its accessible name from the component's `aria-label` or, if that is not set, from its associated label via `aria-labelledby`. |
| `role="option"` | Each list item is an option. |
| `id` | Referenced by aria-controls on the input. |
| `aria-autocomplete` | Indicates autocomplete type |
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

* [WAI-ARIA Authoring Practices: Editable Combobox With Both List and Inline Autocomplete Example](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-autocomplete-both.html)
* [WAI-ARIA Authoring Practices: Editable Combobox With List Autocomplete Example](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-autocomplete-list.html)

## Section 508

The AutoComplete is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The AutoComplete has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The AutoComplete has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The AutoComplete has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [AutoComplete accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/autocomplete).

## See Also

* [Keyboard Navigation by the AutoComplete (Demo)](https://demos.telerik.com/kendo-ui/autocomplete/keyboard-navigation)
* [Keyboard Navigation by the AutoComplete]({% slug keynav_kendoui_autocomplete_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
