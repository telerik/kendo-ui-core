---
title: Commands
page_title: jQuery ImageEditor Documentation - Commands
description: "Learn how to execute ImageEditor commands and edit images programmatically with Kendo UI for jQuery."
components: ["imageeditor"]
slug: commands_kendoui_imageeditor_widget
position: 4
---

# Commands

The ImageEditor exposes the [`executeCommand`](/api/ui/imageeditor/methods/executecommand) method for running commands from JavaScript. Use it to apply edits, build custom controls, or open an editing pane. The method accepts an object with a `command` name and, when needed, an `options` value.

The ImageEditor supports two kinds of commands:

* **Widget commands** perform widget actions, such as opening a pane, changing the zoom level, or applying a crop.
* **Editing commands** change the image document, such as cropping the image or adding an annotation.

Editing commands require a loaded image. When no tool pane draft is active, commands that change the document are recorded in the undo history. If a pane has an active draft, commands run as part of that draft; applying or discarding the draft also applies or discards those changes. Use the [`undo`](/api/ui/imageeditor/methods/undo) and [`redo`](/api/ui/imageeditor/methods/redo) methods to revert and reapply committed changes. The [`execute`](/api/ui/imageeditor/events/execute) event fires before a command runs and can prevent it.

## Execute a Command

The following example enables a button when the image is rendered. The button rotates the image and applies a filter. The commands return promises, so the example waits for the rotation before applying the filter.

```dojo
    <button id="applyPreset" disabled>Apply preset</button>
    <div id="imageEditor"></div>
    <script>
        $("#imageEditor").kendoImageEditor({
            imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
            imageRendered: function() {
                $("#applyPreset").prop("disabled", false);
            },
            error: function(e) {
                console.error(e.message);
            }
        });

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

Command names are case-sensitive. An unknown command or a failed editing command rejects the returned promise and fires the [`error`](/api/ui/imageeditor/events/error) event. If the `execute` event is prevented or an editing command runs without an image, the promise resolves without applying the command. Some widget command failures are reported through the `error` event while their promises resolve. See the [`executeCommand` API reference](/api/ui/imageeditor/methods/executecommand) for details.

## Widget Commands

| Command | `options` | Description |
| --- | --- | --- |
| `OpenImageEditorCommand` | None | Opens the file picker. |
| `OpenPaneImageEditorCommand` | A pane name string, or `{ value: "crop" }`. | Opens an editing pane. |
| `ZoomImageEditorCommand` | A positive scale factor or `"zoomIn"`, `"zoomOut"`, `"fitToScreen"`, `"fillScreen"`, or `"actualSize"`. | Changes the view without changing the image. A factor of `1` means 100%. |
| `UndoImageEditorCommand`, `RedoImageEditorCommand` | None | Reverts or reapplies an edit. |
| `ExportImageEditorCommand`, `Export` | None | Opens the Export Image dialog. |
| `SaveImageEditorCommand`, `Save` | Optional export settings: `format`, `quality`, and `fileName`. | Downloads the image without opening the dialog. |
| `CropImageEditorCommand` | `left`, `top`, `width`, and `height` in pixels. | Crops the current image output. |
| `ResizeImageEditorCommand` | `width` and `height` in pixels. | Resizes the image output. |
| `InsertShapeImageEditorCommand`, `InsertAnnotationImageEditorCommand` | Shape name or an object with `shape`, for example `"text"` or `"rectangle"`. | Inserts an annotation through the widget. |

The pane names are `"crop"`, `"resize"`, `"rotate"`, `"adjustments"`, `"filters"`, `"redaction"`, `"blur"`, `"pixelate"`, `"text"`, `"shapes"`, `"annotations"`, `"frames"`, and `"shadow"`. The `"blur"` and `"pixelate"` names open the redaction pane, and `"annotations"` opens the shapes pane. You can also use the [`openPane`](/api/ui/imageeditor/methods/openpane) method. Opening a pane programmatically discards pending changes in the current pane.

The promise returned by a widget command does not necessarily wait for the user to finish an interaction, such as choosing a file or confirming the export dialog.

You can also define a custom widget command and assign it to a toolbar button. See [Adding Custom Commands to the Toolbar]({% slug tools_kendoui_imageeditor_widget %}#adding-custom-commands-to-the-toolbar).

## Editing Command Reference

Pass the value in the `options` column as the `options` property of `executeCommand`. Omit `options` for commands marked **None**. Object properties listed as optional may be omitted.

Rectangles use `{ x, y, width, height }` and points use `{ x, y }`. For crop, annotation, and redaction commands, these coordinates are normalized relative to the source image: divide horizontal pixel values by the source width and vertical pixel values by the source height.

### Crop and Resize

| Command | `options` | Description |
| --- | --- | --- |
| `crop` | A normalized rectangle. | Crops to the specified source-image rectangle. |
| `cropToRatio` | `{ ratio, orientation?, bounds? }` | Crops to a ratio, such as `"16:9"` or a number. `orientation` is `"portrait"` or `"landscape"`; `bounds` is a normalized rectangle. |
| `setCropDimensions` | `{ width?, height?, lockAspectRatio? }` | Sets crop dimensions in pixels. |
| `resetCrop` | None | Restores the full crop area. |
| `resize` | `{ width?, height?, unit?, lockAspectRatio? }` | Sets output dimensions. `unit` is `"pixel"` or `"percentage"`. |
| `scale` | A positive number. | Scales the current output dimensions, for example `0.5` for half size. |
| `resetSize` | None | Resets the output size. |

### Transform

| Command | `options` | Description |
| --- | --- | --- |
| `rotate` | A number in degrees, such as `90` or `-90`. | Rotates relative to the current rotation, rounded to the nearest 90 degrees. |
| `rotateTo` | A number in degrees. | Sets the rotation, rounded to the nearest 90 degrees. |
| `setAngle` | A number in degrees. | Sets the straighten angle, clamped to `-45` through `45`. |
| `flip` | `"horizontal"` or `"vertical"`. | Toggles the image flip in the selected direction. |
| `setTransform` | `{ rotation?, angle?, flipHorizontal?, flipVertical? }` | Sets the supplied transform properties. Rotation and angle use the same rounding and limits as `rotateTo` and `setAngle`. |
| `resetTransform` | None | Resets rotation, straightening, and flips. |

### Color

| Command | `options` | Description |
| --- | --- | --- |
| `filter` | `"none"`, `"blackAndWhite"`, `"grayscale"`, `"sepia"`, `"warm"`, `"cold"`, `"chrome"`, or `"invert"`. | Applies a filter preset. |
| `adjust` | `{ name, value }` | Changes one adjustment, for example `{ name: "brightness", value: 0.2 }`. |
| `adjustMany` | An object containing adjustment names and values. | Changes several adjustments in one step. |
| `resetAdjustments` | None | Resets all adjustments. |
| `resetColor` | None | Resets the filter and adjustments. |

Adjustment names are `brightness`, `exposure`, `contrast`, `saturation`, `hue`, `blur`, and `opacity`. Values are `-1` to `1` for brightness, contrast, and saturation; `-2` to `2` for exposure; `-180` to `180` degrees for hue; and `0` to `1` for blur and opacity. These values differ from the percentages displayed in the tool pane.

### Blur and Pixelate

| Command | `options` | Description |
| --- | --- | --- |
| `addRedaction` | `{ rect, id?, mode?, shape?, intensity?, rotation? }` | Adds a region. |
| `addRedactions` | An array of `addRedaction` objects. | Adds several regions in one step. |
| `updateRedaction` | `{ id, rect?, mode?, shape?, intensity?, rotation? }` | Updates a region by ID. |
| `replaceRedaction` | `{ redaction, index }` | Inserts or replaces a complete region at the specified index. |
| `removeRedaction` | The region ID as a string. | Removes the region. |
| `clearRedactions` | None | Removes all regions. |

For redactions, `rect` is a normalized rectangle, `mode` is `"blur"`, `"pixelate"`, or `"solid"`, `shape` is `"rectangle"` or `"ellipse"`, `intensity` is from `0` to `100`, and `rotation` is in degrees. Supply an `id` when adding a region to refer to it in later commands.

### Annotations

| Command | `options` | Description |
| --- | --- | --- |
| `addText` | `{ text, rect, id?, style?, rotation? }` | Adds a text annotation. |
| `addShape` | `{ shape, rect?, from?, to?, id?, stroke?, fill?, text?, textStyle?, startCap?, endCap?, rotation? }` | Adds a shape. Use `rect` for shapes, or `from` and `to` for lines and arrows. |
| `updateAnnotation` | `{ id, rect?, rotation?, text?, from?, to?, stroke?, fill?, style?, textStyle?, startCap?, endCap? }` | Updates the specified annotation. |
| `replaceAnnotation` | `{ annotation, index }` | Inserts or replaces a complete annotation at the specified index. |
| `alignAnnotation` | `{ id, horizontal?, vertical?, target? }` | Aligns an annotation to the `"crop"` or `"image"` using `"left"`, `"center"`, or `"right"`, and `"top"`, `"middle"`, or `"bottom"`. |
| `nudgeAnnotation` | `{ id, deltaX, deltaY }` | Moves an annotation by source-image pixel offsets. |
| `reorderAnnotation` | `{ id, index }` | Moves an annotation to a position in the annotation list. |
| `duplicateAnnotation`, `flipAnnotation`, `removeAnnotation` | The annotation ID as a string. | Duplicates, flips horizontally, or removes an annotation. |
| `clearAnnotations` | None | Removes all annotations. |

Shape names are `"square"`, `"rectangle"`, `"circle"`, `"ellipse"`, `"triangle"`, `"star"`, `"heart"`, `"diamond"`, `"hexagon"`, `"pentagon"`, `"arrow"`, and `"line"`. Line endpoints use `"none"`, `"circle"`, `"diamond"`, `"arrow"`, or `"rectangle"`. Text `style` can include `fontFamily`, `fontSize`, `fontWeight`, `fontStyle`, `color`, `align`, `opacity`, `underline`, and `strikethrough`. `stroke` can include `color`, `width`, and `opacity`; `fill` can include `color` and `opacity`.

The widget also exposes methods such as [`selectAnnotation`](/api/ui/imageeditor/methods/selectannotation), [`duplicateAnnotation`](/api/ui/imageeditor/methods/duplicateannotation), [`flipAnnotation`](/api/ui/imageeditor/methods/flipannotation), and [`nudgeAnnotation`](/api/ui/imageeditor/methods/nudgeannotation).

The following example adds text near the bottom-right corner of a loaded image and then moves it by ten source-image pixels:

```javascript
    async function addLabel(editor) {
        await editor.executeCommand({
            command: "addText",
            options: {
                id: "label",
                text: "Sample",
                rect: { x: 0.6, y: 0.85, width: 0.3, height: 0.1 },
                style: { color: "#ffffff", fontSize: 24 }
            }
        });
        await editor.executeCommand({
            command: "nudgeAnnotation",
            options: { id: "label", deltaX: 10, deltaY: 0 }
        });
    }
```

### Frame and Shadow

| Command | `options` | Description |
| --- | --- | --- |
| `setFrame` | `{ kind?, count?, thickness?, roundness?, offset?, position?, strokeType?, color? }` | Updates the frame. |
| `setFramePanel` | Frame properties and optional `imageRoundness`. | Updates the frame and image roundness in one step. |
| `setImageRoundness` | A number from `0` to `0.5`. | Sets the roundness of the image corners. |
| `resetFrame` | None | Resets the frame and image roundness. |
| `setShadow` | `{ enabled?, offsetX?, offsetY?, blur?, spread?, color?, opacity? }` | Updates the shadow. |
| `resetShadow` | None | Resets the shadow. |

Frame `kind` is `"none"`, `"single"`, or `"multiple"`; `position` is `"inside"`, `"center"`, or `"outside"`; and `strokeType` is `"solid"`, `"dashed"`, or `"dotted"`. Frame measurements and shadow offsets, blur, and spread are normalized values rather than pixel values.

### Export Settings

| Command | `options` | Description |
| --- | --- | --- |
| `setFormat` | `"image/png"`, `"image/jpeg"`, or `"image/webp"`. | Sets the document's export format. |
| `setQuality` | A number from `0` to `1`. | Sets the document's JPEG or WebP quality. |
| `setFileName` | A file name string. | Sets the document's export file name. |
| `setExportSettings` | `{ format?, quality?, fileName? }` | Updates document export settings in one step. |

These commands update the editing engine's document settings. The export dialog initializes its fields from [`saveAs`](/api/ui/imageeditor/configuration/saveas), not from these commands. During export, values supplied through the dialog, `saveAs`, or command options override the corresponding document settings. For explicit programmatic export settings, pass them to [`exportImage`](/api/ui/imageeditor/methods/exportimage).

## See Also

* [ImageEditor Tools]({% slug tools_kendoui_imageeditor_widget %})
* [ImageEditor Events](/api/ui/imageeditor#events)
* [ImageEditor JavaScript API Reference](/api/ui/imageeditor)
