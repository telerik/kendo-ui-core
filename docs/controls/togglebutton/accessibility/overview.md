---
title: Wai-Aria Support
page_title: jQuery ToggleButton Documentation | ToggleButton Accessibility
description: "Get started with the jQuery ToggleButton by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["togglebutton"]
slug: jquery_togglebutton_accessibility
position: 1
---

# ToggleButton Accessibility

The ToggleButton is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery ToggleButton provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ToggleButton is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ToggleButton

Root element: `.k-button`

| Attribute | Usage |
| --------- | ----- |
| `role="button"` | The button role is implicit from the native `<button>` element. |
| `aria-label` | Required for icon-only buttons that have no visible text. |
| `disabled` | Rendered when the button is disabled. |
| `aria-pressed="true"` or `aria-pressed="false"` | Indicates the pressed state; "true" when selected, "false" otherwise. |
| `aria-disabled="true"` | Announces as disabled to AT while keeping it in the tab sequence. |

## Resources

* [WAI-ARIA Authoring Practices: Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

## Section 508

The ToggleButton is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ToggleButton has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ToggleButton has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ToggleButton has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ToggleButton accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/togglebutton).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
