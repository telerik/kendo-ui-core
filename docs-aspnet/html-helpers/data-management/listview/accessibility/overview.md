---
title: Overview
page_title: ListView Documentation | ListView Accessibility
description: "Get started with the {{ site.product }} ListView and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["listview"]
slug: htmlhelpers_listview_accessibility
position: 1
---

# ListView Accessibility

Out of the box, the {{ site.product }} ListView provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ListView is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ListView

Root element: `.k-listview`

| Attribute | Usage |
| --------- | ----- |
| `role="listbox"` | Content element role when selectable; items receive role="option". |
| `aria-label` | Accessible name for the content element; required when role="listbox". |

### ListView Item

Root element: `.k-listview-item`

| Attribute | Usage |
| --------- | ----- |
| `role` | "listitem" for non-selectable, "option" for selectable ListView |
| `aria-setsize` | Total number of items in the ListView |
| `aria-posinset` | Position of this item (1-based) |
| `tabindex` | =0 for first/focused item |

## Resources

* [WAI-ARIA Specification: List](https://www.w3.org/TR/wai-aria-1.2/#list)
* [WAI-ARIA Specification: Listitem](https://www.w3.org/TR/wai-aria-1.2/#listitem)

## Section 508

The ListView is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ListView has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ListView has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [ListView accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/listview).

## Keyboard Navigation

For details on how the ListView keyboard navigation works, refer to the [ListView Keyboard Navigation]({%slug htmlhelpers_listview_aspnetcore_navigation%}) article.

## See Also

* [Keyboard Navigation by the ListView for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/listview/keyboard-navigation)
* [Keyboard Navigation by the ListView for {{ site.framework }}]({% slug htmlhelpers_listview_aspnetcore_navigation %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
