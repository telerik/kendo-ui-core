---
title: Overview
page_title: OTPInput Documentation | OTPInput Accessibility
description: "Get started with the {{ site.product }} OTPInput and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["otpinput"]
slug: htmlhelpers_otpinput_accessibility
position: 1
---

# OTPInput Accessibility

Out of the box, the {{ site.product }} OTPInput provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The OTPInput is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### OneTimePassword

Root element: `.k-otp`

| Attribute | Usage |
| --------- | ----- |
| `role="group"` | Sets the proper role for the OTP. |
| `type="hidden"` | The hidden input holding the OTP inputs value. |
| `aria-hidden="true"` | Hides the hidden input from assistive technologies. |

## Resources

* [WAI-ARIA Specification for the TextBox](https://www.w3.org/TR/wai-aria-1.2/#textbox)

## Section 508

The OTPInput is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The OTPInput has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The OTPInput has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [OTPInput accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/otpinput).

## Keyboard Navigation

For details on how the OTPInput keyboard navigation works, refer to the [OTPInput Keyboard Navigation]({%slug keynav_otpinputhelper %}) article.

## See Also

* [Keyboard Navigation by the OTPInput for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/otpinput/keyboard-navigation)
* [Keyboard Navigation by the OTPInput for {{ site.framework }}]({% slug keynav_otpinputhelper %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
