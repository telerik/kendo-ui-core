---
title: Overview
page_title: Timeline Documentation | Timeline Accessibility
description: "Get started with the {{ site.product }} Timeline and learn about its accessibility support for WAI-ARIA, Section 508, and WCAG 2.2."
components: ["timeline"]
slug: htmlhelpers_timeline_accessibility
position: 1
---

# Timeline Accessibility

Out of the box, the {{ site.product }} Timeline provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Timeline is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### HorizontalTimelineEvent

Root element: `.k-timeline-event`

| Attribute | Usage |
| --------- | ----- |
| `aria-label` | for the tabpanel |
| `tabindex` | Tab index for the active tabpanel. |

### Timeline

Root element: `.k-timeline`

| Attribute | Usage |
| --------- | ----- |
| `role="tabpanel"` | The card serves as the tab panel content. |
| `aria-label` | Refers to the tab element that controls the panel. |
| `aria-hidden="true"` | Arrow buttons are hidden from the accessibility tree. |
| `role="button"` | Items in the vertical timeline are buttons. |
| `aria-describedby` | Vertical timeline cards are described by their date elements. |
| `aria-live="polite"` | Vertical timeline cards are live regions. |
| `tabindex="0"` | Vertical timeline cards are focusable. |
| `aria-expanded="false"` | Collapsed cards announce their collapsed state. |
| `aria-expanded="true"` | Expanded cards announce their expanded state. |

### Timeline Flag Wrap

Root element: `.k-timeline-flag-wrap`

| Attribute | Usage |
| --------- | ----- |
| `role="none"` | The flag-wrap items have semantics removed. |
| `aria-hidden="true"` | Flag-wrap items are hidden from the accessibility tree. |

### Timeline Track Item

Root element: `.k-timeline-track-item`

| Attribute | Usage |
| --------- | ----- |
| `role="tab"` | Individual tab element on the track. |
| `aria-selected="true"` | when tab is selected/focused |
| `aria-describedby` | points to the tabpanel |

### Timeline Track Wrap

Root element: `.k-timeline-track-wrap`

| Attribute | Usage |
| --------- | ----- |
| `role="tablist"` | Indicates the tablist role for the scrollable wrap element. |

### VerticalTimelineEvent

Root element: `.k-timeline-event`

| Attribute | Usage |
| --------- | ----- |
| `id` | Unique id; referenced via aria-describedby by the associated content. |

## Resources

* [WAI-ARIA specification for tablist](https://www.w3.org/TR/wai-aria-1.2/#tablist)
* [WAI-ARIA practices: TabList example](https://www.w3.org/WAI/ARIA/apg/example-index/tabs/tabs-automatic.html)

## Section 508

The Timeline is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The Timeline has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The Timeline has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Test Example

For a live test example, see the [Timeline accessibility demo](https://demos.telerik.com/{{ site.platform }}/accessibility/timeline-vertical).

## Keyboard Navigation

For details on how the Timeline keyboard navigation works, refer to the [Timeline Keyboard Navigation]({%slug htmlhelpers_timeline_keyboardnavigation_aspnetcore%}) article.

## See Also

* [Keyboard Navigation by the Timeline for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/timeline/keyboard-navigation)
* [Keyboard Navigation by the Timeline for {{ site.framework }}]({% slug htmlhelpers_timeline_keyboardnavigation_aspnetcore %})
* [Accessibility in {{ site.product }}]({%slug overview_accessibility%})
