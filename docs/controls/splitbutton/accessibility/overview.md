---
title: Overview
page_title: jQuery SplitButton Documentation - Accessibility
description: "Get started with the jQuery SplitButton by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["splitbutton"]
slug: jquery_splitbutton_accessibility
position: 1
---

# SplitButton Accessibility

The SplitButton is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Keyboard navigation by the Kendo UI SplitButton]({% slug keynav_kendoui_splitbutton_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery SplitButton provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The SplitButton is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### SplitButton

Root element: `.k-split-button`

| Attribute | Usage |
| --------- | ----- |
| `role="button"` | Omitted if the `<button>` DOM element is used. |
| `aria-label` | The attribute must be present when no text is initially visible in the button. |
| `tabindex="-1"` | The arrow button is removed from the tab sequence. |
| `aria-disabled="true"` | Rendered only when the button is disabled. |
| `role="list"` | Announces the list role of the popup. |
| `role="listitem"` | Announces the listitem role of the popup items. |
| `aria-expanded="true"` | when popup is visible |
| `aria-controls` | references the popup menu group id |

## Section 508

The SplitButton is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The SplitButton has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The SplitButton has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [SplitButton accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/splitbutton).

## See Also

* [Keyboard Navigation by the SplitButton (Demo)](https://demos.telerik.com/kendo-ui/splitbutton/keyboard-navigation)
* [Keyboard Navigation by the SplitButton]({% slug keynav_kendoui_splitbutton_widget %})
* [Keyboard Support in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}#keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
