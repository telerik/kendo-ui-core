---
title: Overview
page_title: Wizard Documentation | Wizard Accessibility
description: "Get started with the {{ site.product }} Wizard and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["wizard"]
slug: htmlhelpers_wizard_accessibility
position: 1
---

# Wizard Accessibility

Out of the box, the {{ site.product }} Wizard provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Wizard is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Wizard Step

Root element: `.k-wizard-step`

| Attribute | Usage |
| --------- | ----- |
| `aria-label` | for the tabpanel, e.g. "Step 2 of 3" |

## Resources

* [WAI-ARIA specification for tablist](https://www.w3.org/TR/wai-aria-1.2/#tablist)

## Section 508

The Wizard is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Wizard has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Wizard has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Wizard accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/wizard).

## Keyboard Navigation

For details on how the Wizard keyboard navigation works, refer to the [Wizard Keyboard Navigation]({%slug keynav_aspnetcore_wizard%}) article.

## See Also

* [Keyboard Navigation by the Wizard for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/wizard/keyboard-navigation)
* [Keyboard Navigation by the Wizard for {{ site.framework }}]({% slug keynav_aspnetcore_wizard %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
