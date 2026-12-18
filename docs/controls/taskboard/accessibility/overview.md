---
title: Wai-Aria Support
page_title: jQuery TaskBoard Documentation | TaskBoard Accessibility
description: "Get started with the jQuery TaskBoard by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["taskboard"]
slug: jquery_taskboard_accessibility
position: 1
---

# TaskBoard Accessibility

The TaskBoard is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to:
* [Keyboard navigation by the Kendo UI TaskBoard]({% slug keynav_kendoui_taskboard_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})

Out of the box, the Kendo UI for jQuery TaskBoard provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The TaskBoard is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### TaskBoard

Root element: `.k-taskboard`

| Attribute | Usage |
| --------- | ----- |
| `role="application"` | The TaskBoard has role=application as its inner navigation requires the use of arrows. |
| `aria-label="Task board"` | The TaskBoard has an accessible name. |
| `aria-label="Search"` | The toolbar search input has an accessible name. |
| `role="form"` | The edit Form needs the appropriate role. |
| `aria-labelledby` | The TaskBoard edit form must be labeled by the header text of the pane. |

### TaskBoard Card

Root element: `.k-taskboard-card`

| Attribute | Usage |
| --------- | ----- |
| `aria-disabled="true"` | Rendered on a disabled card. |
| `aria-label="Card menu"` | The icon-only card menu button is named "Card menu". |
| `aria-haspopup="menu"` | The card menu button opens a menu. |
| `aria-expanded="true"` or `aria-expanded="false"` | Reflects whether the card menu is open. |

## Resources

* [WAI-ARIA spec: Role List](https://www.w3.org/TR/wai-aria-1.2/#listt)

## Section 508

The TaskBoard is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The TaskBoard has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The TaskBoard has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The TaskBoard has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [TaskBoard accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/taskboard).

## See Also

* [Keyboard Navigation by the TaskBoard (Demo)](https://demos.telerik.com/kendo-ui/taskboard/keyboard-navigation)
* [Keyboard Navigation by the TaskBoard]({% slug keynav_kendoui_taskboard_widget %})
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
