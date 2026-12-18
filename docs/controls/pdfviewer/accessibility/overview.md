---
title: Wai-Aria Support
page_title: jQuery PDFViewer Documentation | PDFViewer Accessibility
description: "Get started with the jQuery PDFViewer by Kendo UI and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["pdfviewer"]
slug: jquery_pdfviewer_accessibility
position: 1
---

# PDFViewer Accessibility

The PDFViewer is accessible by screen readers and provides WAI-ARIA, Section 508, WCAG 2.2, and keyboard support.

 For more information, refer to [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %}).

Out of the box, the Kendo UI for jQuery PDFViewer provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The PDFViewer is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### PDFViewer

Root element: `.k-pdf-viewer`

| Attribute | Usage |
| --------- | ----- |
| `tabindex="0"` | Defines the focusable page container element. |
| `aria-label` | Describes the purpose of the focusable container. |
| `role="document"` | Defines that content should be evaluated in reader mode by assistive technologies. |
| `aria-haspopup="dialog"` | Describes that the Search tool button opens a dialog element. |
| `role="dialog"` | Describes the role of the Search panel. |
| `aria-label` | Label for the Search panel, same label as the Search tool. |

## Section 508

The PDFViewer is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The PDFViewer has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The PDFViewer has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Automated Testing

The PDFViewer has been tested with [axe-core](https://github.com/dequelabs/axe-core).

### Test Example

For a live test example, see the [PDFViewer accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/pdfviewer).

## See Also

* [Keyboard Navigation by the PDFViewer (Demo)](https://demos.telerik.com/kendo-ui/pdfviewer/keyboard-navigation)
* [Accessibility in Kendo UI for jQuery]({% slug overview_accessibility_support_kendoui %})
* [Keyboard Support in Kendo UI for jQuery]({%slug overview_accessibility_support_kendoui%}#keyboard-navigation)
