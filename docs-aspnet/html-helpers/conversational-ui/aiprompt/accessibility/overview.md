---
title: Overview
page_title: AIPrompt Documentation | AIPrompt Accessibility
description: "Get started with the {{ site.product }} AIPrompt and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["aiprompt"]
slug: htmlhelpers_aiprompt_accessibility
position: 1
---

# AIPrompt Accessibility

Out of the box, the {{ site.product }} AIPrompt provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The AIPrompt is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### AIPrompt

Root element: `.k-prompt`

| Attribute | Usage |
| --------- | ----- |
| `aria-controls` | Points to the controlled element based on the given id. |
| `aria-expanded` | Indicates the expanded state of the prompt expander content. |
| `role="group"` | Indicates that the suggestion container element is a group. |
| `role="button"` | Indicates that the suggestion element is a button. |
| `aria-label` or `title` | The suggestion elements must be properly labelled. |
| `tabindex="0"` | The suggestion element should be focusable. |

## Section 508

The AIPrompt is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The AIPrompt has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The AIPrompt has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [AIPrompt accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/aiprompt).

## Keyboard Navigation

For details on how the AIPrompt keyboard navigation works, refer to the [AIPrompt Keyboard Navigation]({%slug keynav_aspnetcore_aiprompt%}) article.

## See Also

* [Keyboard Navigation by the AIPrompt for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/aiprompt/keyboard-navigation)
* [Keyboard Navigation by the AIPrompt for {{ site.framework }}]({% slug keynav_aspnetcore_aiprompt %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
