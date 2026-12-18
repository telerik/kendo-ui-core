---
title: Wai-Aria Support
page_title: jQuery RadioButton Documentation | RadioButton Accessibility
description: "Get started with the jQuery RadioButton by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["radiobutton"]
slug: jquery_radiobutton_accessibility
position: 1
---

# RadioButton Accessibility

The RadioButton is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery RadioButton provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The RadioButton is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### RadioButton

Root element: `.k-radio`

| Attribute | Usage |
| --------- | ----- |
| `type="radio"` | Announces the radio type of the input. |
| `aria-label` or `aria-labelledby` | The input requires an accessible name to which it will be assigned. |
| `checked` | Boolean attribute that announces the checked state of the radio button. |
| `aria-describedby` | Points to the hint or error message for the radio. |
| `aria-disabled="true"` | Rendered only when the radio input is disabled. |
| `aria-invalid="true"` | Rendered only when the radio button is in a form and announces the invalid state. |

## Resources

* [WAI-ARIA Authoring Practices: Radio Group Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)
* [WCAG 4.1.2 Name, Role, Value — radio must have accessible name](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
* [WCAG 1.3.1 Info and Relationships — label must be programmatically associated](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)

## Section 508

The RadioButton is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The RadioButton has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The RadioButton has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The RadioButton has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [RadioButton accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/radiobutton).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
