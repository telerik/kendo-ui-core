---
title: Commands
page_title: Commands
description: "Learn how to execute client-side commands in the Telerik UI ImageEditor component for {{ site.framework }}."
components: ["imageeditor"]
slug: htmlhelpers_imageeditor_commands_aspnetcore
position: 5
---

# Commands

The Telerik UI ImageEditor for {{ site.framework }} wraps the Kendo UI for jQuery ImageEditor. Run editing commands in JavaScript by calling the client-side `executeCommand` method. Use commands to apply edits, open a tool pane, or build custom controls.

For command names and their options, refer to the [Kendo UI for jQuery ImageEditor commands reference](https://www.telerik.com/kendo-jquery-ui/documentation/controls/imageeditor/commands). The reference covers widget commands, image editing, annotations, redaction, and export settings.

## Execute a Command

The following example initializes the ImageEditor and enables a button when the image is rendered. When clicked, the button obtains the client-side component instance, rotates the image, and applies a filter. The commands return promises, so the example waits for the rotation before applying the filter.

```HtmlHelper
@(Html.Kendo().ImageEditor()
    .Name("imageEditor")
    .Height(600)
    .ImageUrl("https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg")
    .Events(events => events.ImageRendered("onImageRendered").Error("onImageError"))
)
```
{% if site.core %}
```TagHelper
<kendo-imageeditor name="imageEditor" height="600"
                   image-url="https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
                   on-image-rendered="onImageRendered" on-error="onImageError">
</kendo-imageeditor>
```
{% endif %}
```JS script
<button id="applyPreset" type="button" disabled>Apply preset</button>
<script>
    function onImageRendered() {
        $("#applyPreset").prop("disabled", false);
    }

    function onImageError(e) {
        console.error(e.message);
    }

    $("#applyPreset").on("click", async function() {
        var editor = $("#imageEditor").data("kendoImageEditor");
        try {
            await editor.executeCommand({ command: "rotate", options: 90 });
            await editor.executeCommand({ command: "filter", options: "sepia" });
        } catch (error) {
            console.error("Could not apply the preset:", error);
        }
    });
</script>
```

Editing commands require a loaded image. The `execute` event fires before a command runs and can prevent it. For details about undo history, errors, and return values, see the [jQuery commands reference](https://www.telerik.com/kendo-jquery-ui/documentation/controls/imageeditor/commands) and the [client-side `executeCommand` API](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/imageeditor/methods/executecommand).

## See Also

* [ImageEditor Tools]({% slug htmlhelpers_imageeditor_tools_aspnetcore %})
* [ImageEditor Events]({% slug events_imageeditor_aspnetcore %})
* [ImageEditor Client-Side API](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/imageeditor)
