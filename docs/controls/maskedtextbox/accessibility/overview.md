---
title: Wai-Aria Support
page_title: jQuery MaskedTextBox Documentation | MaskedTextBox Accessibility
description: "Get started with the jQuery MaskedTextBox by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["maskedtextbox"]
slug: jquery_maskedtextbox_accessibility
position: 1
---

# MaskedTextBox Accessibility

The MaskedTextBox is accessible by screen readers and provides [`WAI-ARIA`](https://www.w3.org/WAI/ARIA/apg/), [`Section 508`](https://www.section508.gov/), [`WCAG 2.2`](https://www.w3.org/TR/WCAG22/), and keyboard support.

For more information, refer to:
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery MaskedTextBox provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The MaskedTextBox is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### MaskedTextBox

Root element: `.k-maskedtextbox`

| Attribute | Usage |
| --------- | ----- |
| `role="textbox"` | Describes the role of the component. |
| `aria-label` or `aria-labelledby` | Provide an accessible name with an associated label, which you can configure using `label`. |
| `aria-placeholder` | Announces the mask or placeholder for the component. |
| `aria-invalid="true"` | Rendered when the MaskedTextBox is in an invalid state. |
| `aria-describedby` | Points to the hint or error message. |
| `aria-disabled="true"` | Rendered when the MaskedTextBox is disabled. |

## Section 508

The MaskedTextBox is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The MaskedTextBox has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The MaskedTextBox has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The MaskedTextBox has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [MaskedTextBox accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/maskedtextbox).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
