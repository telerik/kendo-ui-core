---
title: Overview
page_title: Accessibility
description: "Get started with the Telerik UI Loader HtmlHelper for {{ site.framework }} and learn about its accessibility support for WAI-ARIA, Section 508 and WCAG 2.2."
components: ["loader"]
slug: htmlhelpers_loader_accessibility
position: 1
---

# Loader Accessibility

The Loader is accessible by screen readers and provides WAI-ARIA, Section 508 and WCAG 2.2.

For more information, refer to:
* [Accessibility in {{ site.product }}]({% slug compliance_accessibility %})

Out of the box, the {{ site.product }} Loader provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Loader is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### Loader

Root element: `.k-loader`

| Attribute | Usage |
| --------- | ----- |
| `role="status"` | Live region that announces the loading state to assistive technologies. |
| `aria-label` | Accessible name for the loader (default: "Loading"). |
| `aria-live="polite"` | Polite announcements of loading state changes. |

### Loader Container

Root element: `.k-loader-container`

| Attribute | Usage |
| --------- | ----- |
| `role="status"` | Live region for loading state. |
| `aria-live="polite"` | Polite announcements of loading state changes. |
| `aria-label` | Accessible name for the loader container. |

## Resources

* [WCAG 4.1.3 Status Messages — loading states announced via live region](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Section 508

The Loader is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Loader has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Loader has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

## Announcing the Loader State

If the component is initially visible, you can add `aria-busy="true"` to the container so that its aria-label text would be read:

```Razor
<div id="test" aria-busy="true">
    @(Html.Kendo().Loader()
        .Name("loader")
    )
</div>
```

If the text should be read while dynamically showing/hiding the loader, you can add `aria-live="polite"`:

```Razor
<div id="test" aria-live="polite">
    @(Html.Kendo().Loader()
        .Name("loader")
    )
</div>
```

### Test Example

For a live test example, see the [Loader accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/loader).

## See Also

* [Accessibility in {{ site.product }}]({% slug compliance_accessibility %})
