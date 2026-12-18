---
title: Overview
page_title: TabStrip Documentation | TabStrip Accessibility
description: "Get started with the {{ site.product }} TabStrip and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["tabstrip"]
slug: htmlhelpers_tabstrip_accessibility
position: 1
---

# TabStrip Accessibility

Out of the box, the {{ site.product }} TabStrip provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The TabStrip is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### TabStrip

Root element: `.k-tabstrip`

| Attribute | Usage |
| --------- | ----- |
| `aria-hidden="true"` | Scroll buttons are hidden from assistive technologies. |
| `id` | Optional; applied to the TabStripItems element, referenced by tab aria-controls. |

### TabStrip Items

Root element: `.k-tabstrip-items`

| Attribute | Usage |
| --------- | ----- |
| `aria-orientation="vertical"` | Set on the tablist when the tabstrip is vertical. |

## Resources

* [WAI-ARIA specification for tablist](https://www.w3.org/TR/wai-aria-1.2/#tablist)
* [WAI-ARIA practices: TabList example](https://www.w3.org/WAI/ARIA/apg/example-index/tabs/tabs-automatic.html)

## Section 508

The TabStrip is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The TabStrip has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The TabStrip has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [TabStrip accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/tabstrip).

## Keyboard Navigation

For details on how the TabStrip keyboard navigation works, refer to the [TabStrip Keyboard Navigation]({%slug keynav_aspnetcore_tabstrip%}) article.

## See Also

* [Keyboard Navigation by the TabStrip for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/tabstrip/keyboard-navigation)
* [Keyboard Navigation by the TabStrip for {{ site.framework }}]({% slug keynav_aspnetcore_tabstrip %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
