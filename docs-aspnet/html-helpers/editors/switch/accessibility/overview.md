---
title: Overview
page_title: Switch Documentation | Switch Accessibility
description: "Get started with the {{ site.product }} Switch and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["switch"]
slug: htmlhelpers_switch_accessibility
position: 1
---

# Switch Accessibility

Out of the box, the {{ site.product }} Switch provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Switch is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Switch

Root element: `.k-switch`

| Attribute | Usage |
| --------- | ----- |
| `role="switch"` | Announces the switch role of the element. |
| `aria-label` or `aria-labelledby` | The input requires an accessible name to which it will be assigned. |
| `aria-required="true"` | Rendered only when the Switch is in a form. Required because `<span role="switch">` does not support the native required attribute. |
| `aria-checked` | Announces the checked state of the Switch. |
| `aria-describedby` | Points to the hint or error message for the switch. |
| `aria-invalid="true"` | Rendered only when the Switch is in a form and announces the invalid state. |
| `tabindex="0"` | The element must be focusable. Disabled switches are removed from tab order. |
| `aria-disabled="true"` | Rendered only when the Switch is disabled. |
| `aria-readonly="true"` | Rendered only when the Switch is readonly. Readonly switches remain focusable but their value cannot be changed. |

## Resources

* [WAI-ARIA Specification for the Switch](https://www.w3.org/TR/wai-aria-1.2/#switch)
* [WCAG 4.1.2 Name, Role, Value — switch must have accessible name and proper role](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

## Section 508

The Switch is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Switch has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Switch has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Switch accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/switch).

## Keyboard Navigation

For details on how the Switch keyboard navigation works, refer to the [Switch Keyboard Navigation]({%slug keynav_aspnetcore_switch%}) article.

## See Also

* [Keyboard Navigation by the Switch for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/switch/keyboard-navigation)
* [Keyboard Navigation by the Switch for {{ site.framework }}]({% slug keynav_aspnetcore_switch %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
