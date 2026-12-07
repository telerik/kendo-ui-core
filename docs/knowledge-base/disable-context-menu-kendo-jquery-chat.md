---
title: Disabling Message Actions in Kendo UI for jQuery Chat Component  
description: Learn how to disable the right-click context menu for chat bubbles in the Kendo UI for jQuery Chat component.  
type: how-to  
page_title: How to Disable Context Menu in Kendo UI for jQuery Chat Component  
meta_title: Disable Context Menu in Kendo UI for jQuery Chat  
slug: disable-context-menu-kendo-jquery-chat  
tags:  
  - kendo-ui  
  - jquery  
  - chat  
  - messageactions  
  - context-menu  
res_type: kb  
ticketid: 1721016
---

## Environment

<table>
<tbody>
<tr>
<td> Product </td>
<td>Kendo UI for jQuery Chat</td>
</tr>
<tr>
<td> Version </td>
<td>Current</td>
</tr>
</tbody>
</table>

## Description  

I want to completely disable the right-click context menu on chat bubbles in the [Kendo UI for jQuery Chat](https://docs.telerik.com/kendo-ui/api/javascript/ui/chat/overview) component. Attempts to set `messageActions` to an empty array, `false`, or `null` were unsuccessful.  

This knowledge base article also answers the following questions:  
- How do I turn off the context menu in Kendo UI for jQuery Chat?  
- Can I disable right-click on messages in Kendo Chat?  
- How to configure the Chat component to remove context menu options?  

## Solution  

To disable the context menu for both sent and received messages in the Kendo UI for jQuery Chat component, adjust the `authorMessageSettings` and `receiverMessageSettings` properties as follows:

```javascript
$("#chat").kendoChat({
    authorMessageSettings: {
        enableContextMenuActions: false // Disables the context menu for sent messages
    },
    receiverMessageSettings: {
        enableContextMenuActions: false // Disables the context menu for received messages
    }
});
```

### Example

The following example demonstrates the difference between the default behavior and the disabled context menu:

[Dojo Example: Disable Context Menu in Chat](https://dojo.telerik.com/GCgYnrmW)  

Run the example and right-click on any chat bubble to test the behavior.

## See Also  

- [Kendo UI for jQuery Chat Documentation](https://www.telerik.com/kendo-jquery-ui/documentation/controls/chat/overview)  
- [Chat API Reference](https://docs.telerik.com/kendo-ui/api/javascript/ui/chat)  
