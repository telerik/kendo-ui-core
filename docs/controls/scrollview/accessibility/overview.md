---
title: Wai-Aria Support
page_title: jQuery ScrollView Documentation | ScrollView Accessibility
description: "Get started with the jQuery ScrollView by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["scrollview"]
slug: jquery_scrollview_accessibility
position: 1
---

# ScrollView Accessibility

The ScrollView is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery ScrollView provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ScrollView is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ScrollView

Root element: `.k-scrollview`

| Attribute | Usage |
| --------- | ----- |
| `role="application"` | Specifies the role of the Carousel element. |
| `aria-roledescription="carousel"` | Clarifies the role of the Carousel element. |
| `tabindex="0"` | Carousel element must be focusable. |
| `role="list"` | Clarifies the scrollview wrap as a list of items (images). |
| `role="listitem"` | Specifies the role of each Carousel item. |
| `aria-roledescription="slide"` | Clarifies the role of the Carousel item. |
| `role="button"` | Specifies the role of the Previous/Next button. |
| `aria-label` | Specifies label for the Previous/Next button. |
| `aria-controls` | Points to the id of the items container element. |
| `aria-live="polite"` | Identifies a hidden element as a live region in the polite state. |

## Resources

* [ARIA Practices: Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
* [ARIA Practices: Carousel Example with Buttons](https://www.w3.org/WAI/ARIA/apg/example-index/carousel/carousel-1-prev-next.html)

## Section 508

The ScrollView is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ScrollView has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ScrollView has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ScrollView has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [ScrollView accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/scrollview).

## Additional Notes

The ScrollView element and the ScrollView navigation buttons (when present) are part of the page tab sequence.

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
