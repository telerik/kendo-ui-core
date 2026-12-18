---
title: Wai-Aria Support
page_title: jQuery ActionSheet Documentation | ActionSheet Accessibility
description: "Get started with the jQuery ActionSheet by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["actionsheet"]
slug: jquery_actionsheet_accessibility
position: 1
---

# ActionSheet Accessibility

The ActionSheet is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI ActionSheet]({% slug keynav_actionsheet_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery ActionSheet provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ActionSheet is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ActionSheet

Root element: `.k-actionsheet`

| Attribute | Usage |
| --------- | ----- |
| `role="dialog"` | Announces the dialog role of the component. |
| `aria-hidden="true"` or `aria-hidden="false"` | Announces the hidden state of the ActionSheet container. |
| `aria-modal="true"` | Announces that the action sheet is modal. |
| `id` | Used to associate the title with the action sheet wrapper element. |
| `aria-labelledby` | When a title is set, the dialog's `aria-labelledby` references the title element. |

## Resources

* [ARIA practices Modal Dialog Example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

## Section 508

The ActionSheet is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ActionSheet has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ActionSheet has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ActionSheet has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ActionSheet accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/actionsheet).

## See Also

* [Keyboard Navigation by the ActionSheet (Demo)](https://demos.telerik.com/kendo-ui/actionsheet/keyboard-navigation)
* [Keyboard Navigation by the ActionSheet]({% slug keynav_actionsheet_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
