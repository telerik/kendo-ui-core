---
title: Wai-Aria Support
page_title: jQuery Spreadsheet Documentation | Spreadsheet Accessibility
description: "Get started with the jQuery Spreadsheet by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["spreadsheet"]
slug: jquery_spreadsheet_accessibility
position: 1
---

# Spreadsheet Accessibility

The Spreadsheet is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery Spreadsheet provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Spreadsheet is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Spreadsheet

Root element: `.k-spreadsheet`

| Attribute | Usage |
| --------- | ----- |
| `role="application"` | Indicates the Spreadsheets\' role as an application. |
| `role="combobox"` | Follows ComboBox spec: identifies the input as a combobox. |
| `role="combobox"` | The focusable element of the component should have role combobox (an input with popup). |
| `aria-haspopup="menu"` | Specifies that the formula input opens a popup. |
| `aria-controls=".k-spreadsheet-formula-list id"` | Points to the formulas list with role menu. Signifies that the formula input element controls the popup. |
| `aria-expanded="true"` or `aria-expanded="false"` | Announces the state of the popup visibility. |
| `title` | The Formula input must have a title specifying its purpose. |
| `id` | Unique and deterministic id linked to the aria-controls attribute of the corresponding formula input. |
| `role="menu"` | Announces the menu role of the popup. |
| `role="menuitem"` | Announces the menuitem role of the popup items. |
| `role="button"` | The add new sheet element is a button. |
| `aria-label` or `title` | The add new sheet element must have a label as it does not have text content. |
| `aria-controls=".k-tabstrip-items id"` | Points to the ul element of the TabStrip that contains all tabs. |
| `role="button"` | Follows DropDownButton spec: omitted if the button DOM element is used. |
| `aria-label` or `title` | Follows DropDownButton spec: required when no text is visible. |
| `role="tablist"` | Follows TabStrip spec: indicates the tablist role for the ul element. |
| `role="tab"` | Follows TabStrip spec: the tab li element. |
| `aria-label` or `title` | Follows DropDownButton spec: required when no text is visible in the tab menu button. |

## Section 508

The Spreadsheet is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Spreadsheet has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Spreadsheet has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The Spreadsheet has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [Spreadsheet accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/spreadsheet).

## See Also

* [Keyboard Navigation by the Spreadsheet (Demo)](https://demos.telerik.com/kendo-ui/spreadsheet/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
