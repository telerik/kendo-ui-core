---
title: Overview
page_title: Upload Documentation | Upload Accessibility
description: "Get started with the {{ site.product }} Upload and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["upload"]
slug: htmlhelpers_upload_accessibility
position: 1
---

# Upload Accessibility

Out of the box, the {{ site.product }} Upload provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Upload is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Upload

Root element: `.k-upload`

| Attribute | Usage |
| --------- | ----- |
| `aria-disabled` | Announces the disabled state of the upload button. |
| `aria-controls` | Creates the relationship between the button and the list of selected files when the list is present. |
| `tabindex="-1"` | Assures that the input element inside the upload is not focusable. |
| `aria-hidden="true"` | The input needs to be hidden from screen readers. |
| `role="list"` | Explicitly sets the UL role to list. |
| `id` | Unique and deterministic id linked to the button aria-controls attribute. |
| `role="listitem"` | Explicitly sets the LI role to listitem. |
| `aria-live="polite"` | Announces the change in the upload status of the file. |
| `aria-label` | Provides accessible names for the file action buttons. |
| `tabindex="-1"` | The list file action buttons are not focusable elements. |

## Resources

* [WAI-ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)

## Section 508

The Upload is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Upload has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Upload has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Upload accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/upload).

## Keyboard Navigation

For details on how the Upload keyboard navigation works, refer to the [Upload Keyboard Navigation]({%slug keynav_aspnetcore_upload%}) article.

## See Also

* [Keyboard Navigation by the Upload for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/upload/keyboard-navigation)
* [Keyboard Navigation by the Upload for {{ site.framework }}]({% slug keynav_aspnetcore_upload %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
