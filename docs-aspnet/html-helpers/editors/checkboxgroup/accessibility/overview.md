---
title: Overview
page_title: CheckBoxGroup Documentation | CheckBoxGroup Accessibility
description: "Get started with the {{ site.product_short }} CheckBoxGroup by Telerik UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["checkboxgroup"]
slug: htmlhelpers_checkboxgroup_accessibility
position: 1
---

# CheckBoxGroup Accessibility

The CheckBoxGroup is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

For more information, refer to:
* [Keyboard navigation by the {{ site.product_short }} CheckBoxGroup]({% slug htmlhelpers_checkboxgroup_keyboardnavigation_aspnetcore %})
* [Accessibility in {{ site.product }}]({% slug overview_accessibility %})

Out of the box, the {{ site.product }} CheckBoxGroup provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The CheckBoxGroup is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### CheckBoxGroup

Root element: `.k-checkbox-list`

| Attribute | Usage |
| --------- | ----- |
| `aria-invalid="true"` | Rendered only when the CheckBox is in a form and announces the invalid state. |

## Resources

* [WAI-ARIA Authoring Practices: CheckBox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/)

## Section 508

The CheckBoxGroup is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The CheckBoxGroup has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The CheckBoxGroup has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [CheckBoxGroup accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/checkboxgroup).

## See Also

* [Keyboard Navigation by the CheckBoxGroup for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/checkboxgroup/keyboard-navigation)
* [Keyboard Navigation by the CheckBoxGroup for {{ site.framework }}]({% slug htmlhelpers_checkboxgroup_keyboardnavigation_aspnetcore %})
* [Accessibility in {{ site.product }}]({% slug overview_accessibility %})
