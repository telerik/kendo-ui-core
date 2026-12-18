---
title: Wai-Aria Support
page_title: jQuery TextArea Documentation | TextArea Accessibility
description: "Get started with the jQuery TextArea by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["textarea"]
slug: jquery_textarea_accessibility
position: 1
---

# TextArea Accessibility

The TextArea is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery TextArea provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The TextArea is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### TextArea

Root element: `.k-textarea`

| Attribute | Usage |
| --------- | ----- |
| `role="textbox"` | Describes the role of the component. |
| `aria-label` or `aria-labelledby` | Provide an accessible name with an associated label, which you can configure using `label`. |
| `aria-multiline="true"` | Required on role=textbox to indicate multi-line behavior. Implicit on native `<textarea>`, so not needed there. |
| `aria-invalid="true"` | Rendered only when the TextArea is in a form and announces the invalid state. |
| `aria-describedby` | Points to the hint or error message for the textarea. |
| `aria-disabled="true"` | Rendered only when the TextArea is disabled. |

## Resources

* [WAI-ARIA Specification for the TextBox](https://www.w3.org/TR/wai-aria-1.2/#textbox)

## Section 508

The TextArea is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The TextArea has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The TextArea has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The TextArea has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [TextArea accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/textarea).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
