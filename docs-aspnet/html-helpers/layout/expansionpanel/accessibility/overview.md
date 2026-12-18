---
title: Overview
page_title: ExpansionPanel Documentation | ExpansionPanel Accessibility
description: "Get started with the {{ site.product }} ExpansionPanel and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["expansionpanel"]
slug: htmlhelpers_expansionpanel_accessibility
position: 1
---

# ExpansionPanel Accessibility

Out of the box, the {{ site.product }} ExpansionPanel provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ExpansionPanel is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### ExpansionPanel

Root element: `.k-expander`

| Attribute | Usage |
| --------- | ----- |
| `role="button"` | Sets the proper role for the ExpansionPanel header. |
| `aria-controls` | Points to the controlled content wrapper element. |
| `aria-expanded="true"` or `aria-expanded="false"` | Indicates the expanded state of the ExpansionPanel. |
| `tabindex="0"` | The element should be focusable. |
| `aria-disabled="true"` | Rendered only when the ExpansionPanel is disabled. |
| `id` | Referenced via aria-controls on the header button to link it to the content panel. |

## Resources

* [ARIA Practices: Accordion Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)

## Section 508

The ExpansionPanel is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The ExpansionPanel has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The ExpansionPanel has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [ExpansionPanel accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/expansionpanel).

## Keyboard Navigation

For details on how the ExpansionPanel keyboard navigation works, refer to the [ExpansionPanel Keyboard Navigation]({% slug keynav_htmlhelpers_expansionpanel_aspnetcore %}) article.

## See Also

* [Keyboard Navigation by the ExpansionPanel for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/expansionpanel/keyboard-navigation)
* [Keyboard Navigation by the ExpansionPanel for {{ site.framework }}]({% slug keynav_htmlhelpers_expansionpanel_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
