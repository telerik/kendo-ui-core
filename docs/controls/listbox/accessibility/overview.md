---
title: Wai-Aria Support
page_title: jQuery ListBox Documentation | ListBox Accessibility
description: "Get started with the jQuery ListBox by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["listbox"]
slug: jquery_listbox_accessibility
position: 1
---

# ListBox Accessibility

The ListBox is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery ListBox provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ListBox is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ListBox

Root element: `.k-listbox`

| Attribute | Usage |
| --------- | ----- |
| `role="listbox"` | Specifies the role of the ListBox list element. |
| `role="option"` | Specifies the role of the ListBox item element. |
| `aria-selected="true"` or `aria-selected="false"` | Set to true if the item is selected. |
| `tabindex` | The focused listbox item should have tabindex 0, all others -1. |
| `role="toolbar"` | The toolbar is a collection of command buttons. |
| `aria-controls` | Points to the id of the listbox element being controlled. |
| `aria-multiselectable` | when multiple selection is enabled |
| `id` | ID for the listbox element; referenced by the toolbar aria-controls. |

## Resources

* [WAI-ARIA Authoring Practices: ListBox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/)

## Section 508

The ListBox is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ListBox has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ListBox has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ListBox has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ListBox accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/listbox).

## See Also

* [Keyboard Navigation by the ListBox (Demo)](https://demos.telerik.com/kendo-ui/listbox/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
