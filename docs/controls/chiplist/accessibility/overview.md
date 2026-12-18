---
title: Wai-Aria Support
page_title: jQuery ChipList Documentation | ChipList Accessibility
description: "Get started with the jQuery ChipList by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["chiplist"]
slug: jquery_chiplist_accessibility
position: 1
---

# ChipList Accessibility

The ChipList is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery ChipList provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ChipList is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ChipList

Root element: `.k-chip-list`

| Attribute | Usage |
| --------- | ----- |
| `role="listbox"` | Announces the list role of the chip list. |
| `aria-orientation="horizontal"` | Specifies the horizontal orientation of the chiplist. |
| `role="option"` | Announces the chip is an option inner component of the chip list. |
| `aria-selected="true"` | Announces the chip is selected. |
| `aria-selected="false"` | Announces the chip is not selected. |
| `aria-keyshortcuts="Enter Delete"` | Announces the Delete action along with the default Enter key. |
| `aria-multiselectable="true"` | Indicates multiple selections are allowed. |
| `aria-label` | Accessible name for the chip list; required when role="listbox". |

## Resources

* [WAI-ARIA Authoring Practices: Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

## Section 508

The ChipList is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ChipList has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ChipList has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ChipList has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ChipList accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/chiplist).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
