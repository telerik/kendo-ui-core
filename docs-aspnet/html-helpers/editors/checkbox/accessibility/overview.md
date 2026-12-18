---
title: Overview
page_title: CheckBox Documentation | CheckBox Accessibility
description: "Get started with the {{ site.product }} CheckBox and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["checkbox"]
slug: htmlhelpers_checkbox_accessibility
position: 1
---

# CheckBox Accessibility

Out of the box, the {{ site.product }} CheckBox provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The CheckBox is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### CheckBox

Root element: `.k-checkbox`

| Attribute | Usage |
| --------- | ----- |
| `aria-label` or `aria-labelledby` | The input requires an accessible name to which it will be assigned. |
| `aria-checked="true"` or `aria-checked="false"` or `aria-checked="mixed"` | For native checkboxes the checked state is handled by the browser. aria-checked is used for custom implementations. |
| `aria-describedby` | Points to the hint or error message for the checkbox. |
| `aria-disabled="true"` | For native checkboxes use the HTML disabled attribute. aria-disabled for custom implementations. |
| `role` | override for the wrapper span (e.g., role="none" in Treeview context) |

### CheckBox Group

Root element: `.k-checkbox-list`

| Attribute | Usage |
| --------- | ----- |
| `aria-invalid="true"` | Rendered only when the CheckBox is in a form and announces the invalid state. |

## Resources

* [WAI-ARIA Authoring Practices: CheckBox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/)

## Section 508

The CheckBox is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The CheckBox has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The CheckBox has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [CheckBox accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/checkbox).

## Keyboard Navigation

For details on how the CheckBox keyboard navigation works, refer to the [Accessibility Overview]({%slug overview_accessibility%}#keyboard-navigation) article.

## See Also

* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
