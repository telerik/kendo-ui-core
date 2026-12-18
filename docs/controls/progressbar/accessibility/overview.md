---
title: Wai-Aria Support
page_title: jQuery ProgressBar Documentation | ProgressBar Accessibility
description: "Get started with the jQuery ProgressBar by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["progressbar"]
slug: jquery_progressbar_accessibility
position: 1
---

# ProgressBar Accessibility

The ProgressBar is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery ProgressBar provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ProgressBar is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ChunkProgressBar

Root element: `.k-chunk-progressbar`

| Attribute | Usage |
| --------- | ----- |
| `aria-label` | accessible name for the progressbar |

### ProgressBar

Root element: `.k-progressbar`

| Attribute | Usage |
| --------- | ----- |
| `role="progressbar"` | Sets the proper role for ProgressBar. |
| `aria-valuenow` | Required if the value is not indeterminate. Decimal value between aria-valuemin and aria-valuemax. |
| `aria-valuemin` | Minimum value. Defaults to 0. |
| `aria-valuemax` | Maximum value. Defaults to 100. |
| `aria-label` | accessible name for the progressbar |

## Resources

* [WAI-ARIA specification for progressbar](https://www.w3.org/TR/wai-aria-1.2/#progressbar)
* [MDN reference for the progressbar role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role#associated_wai-aria_roles_states_and_properties)

## Section 508

The ProgressBar is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ProgressBar has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ProgressBar has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ProgressBar has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ProgressBar accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/progressbar).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
