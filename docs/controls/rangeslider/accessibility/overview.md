---
title: Wai-Aria Support
page_title: jQuery RangeSlider Documentation | RangeSlider Accessibility
description: "Get started with the jQuery RangeSlider by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["rangeslider"]
slug: jquery_rangeslider_accessibility
position: 1
---

# RangeSlider Accessibility

The RangeSlider is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery RangeSlider provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The RangeSlider is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### RangeSlider

Root element: `.k-slider`

| Attribute | Usage |
| --------- | ----- |
| `role="slider"` | Sets the proper role for Slider. |
| `aria-label` or `aria-labelledby` or `title` | The Slider needs an accessible name to be assigned to it. |
| `aria-invalid="true"` | Rendered only when the Slider is in a form and announces the invalid state. |
| `aria-valuenow` | Specifies the currently selected value in the Slider. |
| `aria-valuemin` | Specifies the minimum available value in the Slider. |
| `aria-valuemax` | Specifies the maximum available value in the Slider. |
| `aria-valuetext` | Specifies a human-readable text alternative to the numeric value. Provided by consuming applications. |
| `tabindex="0"` | The element must be focusable. Disabled sliders are removed from tab order. |
| `aria-orientation="vertical"` | Present only when slider is vertical. |
| `aria-disabled="true"` | Rendered only when the Slider is disabled. |
| `aria-readonly="true"` | Rendered only when the Slider is readonly. Readonly sliders remain focusable but their value cannot be changed. |
| `tabindex="-1"` | Excludes the buttons from the natural tab order. Keyboard users use arrow keys on the drag handle. |
| `title` | Provides a tooltip describing the button action (e.g., "Decrease" or "Increase"). |
| `aria-hidden="true"` | Hides the tick list from assistive technologies. Tick values are redundant with the drag handle value attributes. |
| `role="presentation"` | Removes semantic meaning from individual tick elements. Ticks are visual-only markers. |
| `title` | Represents the value associated with the respective tick. |

## Resources

* [WAI-ARIA specification for slider](https://www.w3.org/TR/wai-aria-1.2/#slider)
* [WCAG 4.1.2 Name, Role, Value — slider must have accessible name and value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

## Section 508

The RangeSlider is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The RangeSlider has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The RangeSlider has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The RangeSlider has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [RangeSlider accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/slider).

## See Also

* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
