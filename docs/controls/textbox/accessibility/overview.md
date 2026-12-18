---
title: Wai-Aria Support
page_title: jQuery TextBox Documentation | TextBox Accessibility
description: "Get started with the jQuery TextBox by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["textbox"]
slug: jquery_textbox_accessibility
position: 1
---

# TextBox Accessibility

The TextBox is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery TextBox provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The TextBox is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### TextBox

Root element: `.k-textbox`

| Attribute | Usage |
| --------- | ----- |
| `role="textbox"` | Describes the role of the component. |
| `aria-label` or `aria-labelledby` | Provide an accessible name with an associated label, which you can configure using `label`. |
| `aria-invalid="true"` | Rendered when the TextBox is in an invalid state. |
| `aria-describedby` | Points to the hint or error message for the input. |
| `aria-disabled="true"` | Rendered when the TextBox is disabled. |

## Resources

* [WAI-ARIA Specification for the TextBox](https://www.w3.org/TR/wai-aria-1.2/#textbox)

## Section 508

The TextBox is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The TextBox has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The TextBox has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The TextBox has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [TextBox accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/textbox).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
