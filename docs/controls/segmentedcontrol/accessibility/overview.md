---
title: Wai-Aria Support
page_title: jQuery SegmentedControl Documentation | SegmentedControl Accessibility
description: "Get started with the jQuery SegmentedControl by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["segmentedcontrol"]
slug: jquery_segmentedcontrol_accessibility
position: 1
---

# SegmentedControl Accessibility

The SegmentedControl is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI SegmentedControl]({% slug keynav_segmentedcontrol_jquery %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery SegmentedControl provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The SegmentedControl is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### SegmentedControl

Root element: `.k-segmented-control`

| Attribute | Usage |
| --------- | ----- |
| `role="group"` | Sets the proper role for the group of buttons. |
| `aria-hidden="true"` | The thumb is purely decorative and should be hidden from screen readers. |

### SegmentedControl Button

Root element: `.k-segmented-control-button`

| Attribute | Usage |
| --------- | ----- |
| `role="button"` | Each button must have the appropriate button role. |
| `aria-pressed="true"` | Only the selected button within the group will have this attribute set to true. |
| `aria-disabled="true"` | Indicates that the button is disabled and cannot be interacted with. |
| `tabindex` | Roving tabindex: the focused button has tabindex="0"; all others have tabindex="-1". |

## Resources

* [WAI-ARIA `button` Role Specification](https://www.w3.org/TR/wai-aria-1.2/#button)
* [WAI-ARIA `group` Role Specification](https://www.w3.org/TR/wai-aria-1.2/#group)

## Section 508

The SegmentedControl is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The SegmentedControl has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The SegmentedControl has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [SegmentedControl accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/segmentedcontrol).

## See Also

* [Keyboard Navigation by the SegmentedControl (Demo)](https://demos.telerik.com/kendo-ui/segmentedcontrol/keyboard-navigation)
* [Keyboard Navigation by the SegmentedControl]({% slug keynav_segmentedcontrol_jquery %})
