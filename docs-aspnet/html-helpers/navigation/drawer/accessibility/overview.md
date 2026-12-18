---
title: Overview
page_title: Drawer Documentation | Drawer Accessibility
description: "Get started with the {{ site.product }} Drawer and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["drawer"]
slug: htmlhelpers_drawer_accessibility
position: 1
---

# Drawer Accessibility

Out of the box, the {{ site.product }} Drawer provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Drawer is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Drawer

Root element: `.k-drawer`

| Attribute | Usage |
| --------- | ----- |
| `role="menubar"` | Indicates that the list of drawer items is a menubar. |
| `aria-orientation="vertical"` | Indicates that the orientation of the drawer is vertical. |

## Section 508

The Drawer is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Drawer has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Drawer has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Drawer accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/drawer).

## Keyboard Navigation

For details on how the Drawer keyboard navigation works, refer to the [Drawer Keyboard Navigation]({%slug htmlhelpers_actionsheet_keyboardnavigation_aspnetcore%}) article.

## See Also

* [Keyboard Navigation by the Drawer for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/drawer/keyboard-navigation)
* [Keyboard Navigation by the Drawer for {{ site.framework }}]({% slug htmlhelpers_actionsheet_keyboardnavigation_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
