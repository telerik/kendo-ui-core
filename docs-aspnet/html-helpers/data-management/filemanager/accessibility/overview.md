---
title: Overview
page_title: FileManager Documentation | FileManager Accessibility
description: "Get started with the {{ site.product }} FileManager and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["filemanager"]
slug: htmlhelpers_filemanager_accessibility
position: 1
---

# FileManager Accessibility

Out of the box, the {{ site.product }} FileManager provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The FileManager is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### FileManager

Root element: `.k-filemanager`

| Attribute | Usage |
| --------- | ----- |
| `tabindex="0"` | The element must be focusable, so that its content would be communicated to the users. |

## Section 508

The FileManager is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The FileManager has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The FileManager has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [FileManager accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/filemanager).

## Keyboard Navigation

For details on how the FileManager keyboard navigation works, refer to the [FileManager Keyboard Navigation]({%slug keynav_aspnetcore_filemanager%}) article.

## See Also

* [Keyboard Navigation by the FileManager for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/filemanager/keyboard-navigation)
* [Keyboard Navigation by the FileManager for {{ site.framework }}]({% slug keynav_aspnetcore_filemanager %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
