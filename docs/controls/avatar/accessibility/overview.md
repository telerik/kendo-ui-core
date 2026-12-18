---
title: Wai-Aria Support
page_title: jQuery Avatar Documentation | Avatar Accessibility
description: "Get started with the jQuery Avatar by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["avatar"]
slug: jquery_avatar_accessibility
position: 1
---

# Avatar Accessibility

The Avatar is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery Avatar provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Avatar is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Avatar

Root element: `.k-avatar`

| Attribute | Usage |
| --------- | ----- |
| `alt` | Images inside Avatar must have alt text for screen readers. |

## Resources

* [WCAG 1.1.1 Non — text Content - images must have text alternatives](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)

## Section 508

The Avatar is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Avatar has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Avatar has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The Avatar has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [Avatar accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/avatar).

## See Also

* [Keyboard Navigation by the Avatar]({% slug keynav_avatar_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
