---
title: Overview
page_title: jQuery FloatingToolBar Documentation - Accessibility
description: "Configure accessible names and keyboard movement for the jQuery FloatingToolBar by Kendo UI."
components: ["floatingtoolbar"]
slug: accessibility_kendoui_floatingtoolbar_widget
position: 1
---

# FloatingToolBar Accessibility

The FloatingToolBar hosts the accessible Kendo UI ToolBar component.

Out of the box, the Kendo UI for jQuery FloatingToolBar provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The FloatingToolBar is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 AA](https://www.w3.org/TR/WCAG22/) standards and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the keyboard navigation, provides options for managing its focus and is tested against the most popular screen readers.

## WAI-ARIA

This section lists the attributes and behavior patterns supported by the component and its composite elements, if any.

### FloatingToolBar

Root element: `.k-floating-toolbar`

| Attribute | Usage |
| --------- | ----- |
| `role="button"` | The drag handle is a non-semantic element exposed as a button; it is a Tab stop independent of the Toolbar's own roving-tabindex group. |
| `aria-label="Drag to reposition"` | The drag handle is named "Drag to reposition" by default; change it with `messages.dragHandle`. |
| `aria-pressed="true"` or `aria-pressed="false"` | The drag handle sets `aria-pressed` to `true` while Move mode is active and to `false` otherwise. |
| `aria-live="polite"` | A polite live region announces each position change made with the arrow keys in Move mode. |

## Section 508

The FloatingToolBar is fully compliant with the [Section 508 requirements](http://www.section508.gov/).

## Testing

The FloatingToolBar has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

> To report any accessibility issues, contact the team through the [Telerik Support System](https://www.telerik.com/account/support-center).

### Screen Readers

The FloatingToolBar has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| ----------- | ---- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

## Accessible Name

Give the toolbar a purpose-specific accessible name with `ariaLabel`, especially when its tools are icon-only.

```js
$("#floatingtoolbar").kendoFloatingToolBar({
    ariaLabel: "Call controls",
    items: [
            { type: "button", text: "Chat", showText: "overflow", icon: "comment" },
            { type: "button", text: "Mute microphone", showText: "overflow", icon: "microphone-outline" }
    ]
});
```

## Drag Handle

When `draggable` is enabled, the drag handle is exposed as a keyboard-operable button and uses a polite live region to announce keyboard movement. Customize the handle label and movement announcements with `messages.dragHandle`, `messages.movedUp`, `messages.movedDown`, `messages.movedLeft`, and `messages.movedRight`.

```js
$("#floatingtoolbar").kendoFloatingToolBar({
    draggable: true,
    ariaLabel: "Document actions",
    messages: {
        dragHandle: "Reposition document actions",
        movedUp: "Toolbar moved up",
        movedDown: "Toolbar moved down",
        movedLeft: "Toolbar moved left",
        movedRight: "Toolbar moved right"
    },
    items: [{ type: "button", text: "Save", icon: "save" }]
});
```

## Keyboard Navigation

See the [keyboard navigation guide]({% slug keyboard_navigation_kendoui_floatingtoolbar_widget %}) for the keys used to navigate commands and move the toolbar.

### Test Example

For a live test example, see the [FloatingToolBar accessibility demo](https://demos.telerik.com/kendo-ui/accessibility/floatingtoolbar).

## See Also

* [Kendo UI for jQuery Accessibility Overview]({% slug overview_accessibility_support_kendoui %})
