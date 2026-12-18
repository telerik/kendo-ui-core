---
title: Overview
page_title: jQuery Rating Documentation - Rating Accessibility
description: "Get started with the jQuery Rating by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["rating"]
slug: jquery_rating_accessibility
position: 1
---

# Rating Accessibility

The Rating is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:

* [Keyboard navigation by the Kendo UI Rating]({% slug keynav_kendoui_rating_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery Rating provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Rating is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Rating

Root element: `.k-rating`

| Attribute | Usage |
| --------- | ----- |
| `role="slider"` | Announces the slider role of the Rating element. |
| `aria-label` or `aria-labelledby` or `title` | The Rating needs an accessible name to be assigned to it. |
| `aria-valuenow` | Specifies the currently selected value in the Rating. |
| `aria-valuemin` | Specifies the minimum available value in the Rating. |
| `aria-valuemax` | Specifies the maximum available value in the Rating. |
| `tabindex="0"` | The element must be focusable. Disabled ratings are removed from tab order. |
| `aria-disabled="true"` | Rendered only when the Rating is disabled. |
| `aria-readonly="true"` | Rendered only when the Rating is readonly. Readonly ratings remain focusable but their value cannot be changed. |

## Resources

* [WAI-ARIA specification for slider](https://www.w3.org/TR/wai-aria-1.2/#slider)
* [WCAG 4.1.2 Name, Role, Value — slider must have accessible name and value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

## Section 508

The Rating is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Rating has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Rating has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Rating accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/rating).

## See Also

* [Keyboard Navigation by the Rating (Demo)](https://demos.telerik.com/kendo-ui/rating/keyboard-navigation)
* [Keyboard Navigation by the Rating]({% slug keynav_kendoui_rating_widget %})
* [Keyboard Support in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}#keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
