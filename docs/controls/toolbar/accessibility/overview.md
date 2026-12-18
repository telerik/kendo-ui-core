---
title: Wai-Aria Support
page_title: jQuery ToolBar Documentation | ToolBar Accessibility
description: "Get started with the jQuery ToolBar by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["toolbar"]
slug: jquery_toolbar_accessibility
position: 1
---

# ToolBar Accessibility

The ToolBar is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery ToolBar provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ToolBar is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ToolBar

Root element: `.k-toolbar`

| Attribute | Usage |
| --------- | ----- |
| `role="toolbar"` | The component role. |
| `aria-label` or `aria-labelledby` | Must be supplied when multiple toolbars exist. |
| `aria-haspopup="menu"` | The overflow button opens a menu popup. |
| `aria-expanded="true"` or `aria-expanded="false"` | Announces popup visibility state. |
| `aria-controls=".k-toolbar-popup .k-menu-group id"` | Indicates the connection between the toggle button and the menu popup. |
| `aria-label` or `title` | Icon-only button must have accessible text. |
| `aria-expanded="true"` or `aria-expanded="false"` | Announces section popup visibility state. |
| `aria-controls=".k-toolbar-popup .k-toolbar-items-list id"` | Indicates the connection between the toggle button and the section popup. |

### ToolBar Popup

Root element: `.k-toolbar-popup`

| Attribute | Usage |
| --------- | ----- |
| `role="menu"` | The role of the tools wrapper in the overflow section. |
| `aria-labelledby=".k-toolbar-overflow-button id"` | Associates the title of the menu toggle button. |
| `role="toolbar"` | The role of the tools wrapper in the overflow section. |
| `aria-labelledby=".k-toolbar-overflow-button id"` | Associates the title of the section toggle button. |

## Resources

* [WAI-ARIA Specification for the ToolBar](https://www.w3.org/TR/wai-aria-1.2/#toolbar)

## Section 508

The ToolBar is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ToolBar has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ToolBar has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The ToolBar has been tested with [axe-core](https://github.com/dequelabs/axe-core).

 ### Test Example

For a live test example, see the [ToolBar accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/toolbar).

## See Also

* [Keyboard Navigation by the ToolBar (Demo)](https://demos.telerik.com/kendo-ui/toolbar/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
