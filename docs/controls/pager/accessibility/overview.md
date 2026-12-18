---
title: Wai-Aria Support
page_title: jQuery Pager Documentation | Pager Accessibility
description: "Get started with the jQuery Pager by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["pager"]
slug: jquery_pager_accessibility
position: 1
---

# Pager Accessibility

The Pager is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI Pager]({% slug keynav_pager_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery Pager provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Pager is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Pager

Root element: `.k-pager`

| Attribute | Usage |
| --------- | ----- |
| `role="application"` | Indicates that the pager has its own keyboard navigation implemented. |
| `aria-roledescription="pager"` | Clarifies the role of the Pager. |
| `aria-keyshortcuts="Enter ArrowRight ArrowLeft"` | Announces the available keyboard shortcuts. |
| `aria-label` | Announces the currently selected page and the number of available pages. |
| `role="button"` | Specifies the role of the navigation element. |
| `aria-disabled="true"` | Present when the navigation button is non-interactive. |
| `title` | Specifies the purpose of each navigation button. |
| `aria-label` or `title` | Specifies the purpose of each page link, e.g., Page 6. |
| `aria-current="page"` | Present on the currently selected page element. |
| `aria-label` or `aria-labelledby` | The DropDownList requires a label to specify its purpose. |
| `aria-label` | The input requires a label to specify its purpose. |

## Resources

* [WAI-ARIA Specification for Navigation](https://www.w3.org/TR/wai-aria-1.2/#navigation)
* [Accessibility Style Guide: Pagination](https://a11y-style-guide.com/style-guide/section-navigation.html#kssref-navigation-pagination)

## Section 508

The Pager is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Pager has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Pager has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The Pager has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [Pager accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/pager).

## See Also

* [Keyboard Navigation by the Pager (Demo)](https://demos.telerik.com/kendo-ui/pager/keyboard-navigation)
* [Keyboard Navigation by the Pager]({% slug keynav_pager_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
