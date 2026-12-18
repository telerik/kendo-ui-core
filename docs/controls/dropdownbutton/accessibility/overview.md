---
title: Wai-Aria Support
page_title: jQuery DropDownButton Documentation | DropDownButton Accessibility
description: "Get started with the jQuery DropDownButton by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["dropdownbutton"]
slug: jquery_dropdownbutton_accessibility
position: 1
---

# DropDownButton Accessibility

The DropDownButton is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI DropDownButton]({% slug keynav_kendoui_dropdownbutton_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery DropDownButton provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The DropDownButton is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### DropDownButton

Root element: `.k-menu-button`

| Attribute | Usage |
| --------- | ----- |
| `role="button"` | Omitted if the button DOM element is used. |
| `aria-label` | Required when no text is visible in the button. |
| `aria-controls=".k-menu-group id"` | Points to the popup element. Builds a relationship between the button and the popup. |
| `aria-disabled="true"` | Rendered only when the button is disabled. |
| `role="list"` | Announces the list role of the popup. |
| `role="listitem"` | Announces the listitem role of the popup items. |
| `aria-expanded` | state for the popup |

## Resources

* [WAI-ARIA Authoring Practices: Menu Button Pattern.](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)

## Section 508

The DropDownButton is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The DropDownButton has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The DropDownButton has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The DropDownButton has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [DropDownButton accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/dropdownbutton).

## See Also

* [Keyboard Navigation by the DropDownButton (Demo)](https://demos.telerik.com/kendo-ui/dropdownbutton/keyboard-navigation)
* [Keyboard Navigation by the DropDownButton]({% slug keynav_kendoui_dropdownbutton_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
