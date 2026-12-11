---
title: Tools
page_title: jQuery ImageEditor Documentation - Tools
description: "Get started with the jQuery ImageEditor by Kendo UI and use its tools."
components: ["imageeditor"]
slug: tools_kendoui_imageeditor_widget
position: 3
---

# Tools

The ImageEditor provides a predefined collection of tools that are used to interact with the widget. The toolbar above the canvas hosts the file, history, and zoom tools, and the sidebar next to the canvas hosts the editing tools.

## Default Tools

The ImageEditor creates a set of default tools for image editing. For a runnable example, refer to the [demo of the ImageEditor](https://demos.telerik.com/kendo-ui/editor/index).

The following example demonstrates how to instantiate an ImageEditor with predefined set of tools and define a custom button on the ImageEditor Toolbar.

```javascript
    $(document).ready(function(){
        $("#imageEditor").kendoImageEditor({
            toolbar: {
                items: [
                    "open",
                    "save",
                    "crop",
                    "resize",
                    "undo",
                    "redo",
                    "zoomIn",
                    "zoomOut",
                    "zoomDropdown",
                    {
                        type: "button",
                        text: "Custom Button",
                        icon: "info-circle",
                        enable: true,
                        click:function(){
                            alert('button clicked')
                        }
                    }
                ]
            }
        });
    });
```

## Sidebar Tools

By default, the sidebar displays the Resize, Crop, Rotate, Text, Shapes, Blur, Adjustments, Filters, Frame, and Shadow tools. The sidebar tools are disabled until an image is loaded. Clicking a tool opens its pane next to the canvas. Clicking the tool of the open pane again closes the pane in the same way as the close button of the pane. To change the available tools, use the [`sidebar.items`](/api/ui/imageeditor/configuration/sidebar#sidebaritems) option. To open a pane programmatically, use the [`openPane`](/api/ui/imageeditor/methods/openpane) method.

```dojo
    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        sidebar: {
            items: ["crop", "rotate", "text", "shapes", "redaction", "filters"]
        }
    });
    </script>
```

## Pane Actions

Each tool pane has a header with a close button and a footer with two action buttons. In adaptive mode, the pane header displays a confirm button instead of the footer.

* In the Text and the Shapes and Lines panes opened from the sidebar, the footer displays **Remove** and **Insert**. **Insert** adds the new annotations and all other changes made in the pane as a single undo step and closes the pane. **Remove** discards these changes and keeps the pane open.
* In the Text and the Shapes and Lines panes opened through the **Edit** button of the [floating toolbar](#floating-toolbar), the footer displays **Reset** and **Apply**. **Apply** saves the changes of the selected annotation as a single undo step and closes the pane. **Reset** reverts these changes and keeps the pane open.
* In the Blur and Pixelate pane, **Apply** adds all regions drawn in the pane as a single undo step and closes the pane. **Reset** removes the regions drawn in the pane and keeps the pane open.
* In the Crop, Resize, Rotate, Adjustments, Filters, Frame, and Shadow panes, **Apply** saves the changes as a single undo step and closes the pane. **Reset** previews the default settings of the tool, for example, the image without rotation and flipping in the Rotate pane, and keeps the pane open. The Resize, Rotate, Adjustments, Filters, Frame, and Shadow panes also preview the changes on the canvas while you edit them.

In the Text, Shapes and Lines, and Blur and Pixelate panes, both footer buttons are enabled only while the pane has pending changes. In the other panes, **Reset** is enabled when the pane has changes or the current image does not use the default settings of the tool, and **Apply** is enabled when the pane has changes or the previewed image differs from the image at the time the pane opened, for example, after **Reset** on an edited image. Such a preview also counts as [unsaved changes](#unsaved-changes).

To localize the button texts, use the `insert`, `remove`, `apply`, and `reset` keys of the [`messages.common`](/api/ui/imageeditor/configuration/messages#messagescommon) option.

## Unsaved Changes

If the open pane has pending changes and the user clicks a sidebar tool, including the tool of the open pane, or the close button of the pane, the ImageEditor displays the **Unsaved changes** dialog:

* **Confirm** applies the pending changes in the same way as the **Apply** or **Insert** button, and then opens the selected tool or closes the pane.
* **Discard** discards the pending changes, and then opens the selected tool or closes the pane.
* Closing the dialog through its close button or the `Esc` key keeps the pane open with its pending changes.

A pane without pending changes switches or closes without the dialog. The [`openPane`](/api/ui/imageeditor/methods/openpane) and [`closePane`](/api/ui/imageeditor/methods/closepane) methods and the `Esc` key in the pane discard the pending changes without the dialog. When an annotation is selected, the first `Esc` press only clears the selection.

To localize the dialog, use the [`messages.unsavedChanges`](/api/ui/imageeditor/configuration/messages#messagesunsavedchanges) option.

## Text Tool

The Text tool adds text annotations to the image.

* Clicking the image while the Text pane is open inserts a text annotation with the **Add your text** content, centered at the click point, and selects it. If an annotation is selected, the click only clears the selection.
* Pressing `T` while no input is focused inserts a text annotation with the **Add your text** content, selects it, and opens the inline text editor with the whole text selected, so typing replaces the content. `Enter` or a click outside the editor applies the text, and `Esc` keeps the **Add your text** content.
* Double-clicking a text annotation or a shape, except lines and arrows, opens an inline text editor. `Enter` applies the text, `Shift`+`Enter` adds a new line, and `Esc` cancels the editing.

The Text pane provides the following fields:

* **Font Family**&mdash;Arial, Courier New, Georgia, Impact, Tahoma, Times New Roman, Trebuchet MS (default), or Verdana.
* **Font Size** (default 48) and **Alignment**&mdash;The size of the text and its alignment inside the annotation (Align Left, Align Center (default), or Align Right).
* **Format**&mdash;Bold, Italic, Underline, Strikethrough, Uppercase, and Lowercase toggle buttons. Uppercase and Lowercase are mutually exclusive.
* **Fill Color** (default black) and **Text Opacity** in percent (default 100).
* **Align Horizontal** and **Align Vertical**&mdash;Align the selected text to an edge or to the center of the image.
* **Rotation**&mdash;A slider and a numeric input for the angle of the selected text from 0 to 360 degrees.
* **Rotate Options** and **Flip Options**&mdash;Rotate the selected text by 90 degrees, or flip it horizontally or vertically.

When no text is selected, the style fields set the style of the next inserted text, and the align, rotation, rotate, and flip fields are disabled. Selecting a text annotation loads its style into the fields, and changing a field updates the selected text.

## Shapes and Lines Tool

The Shapes and Lines tool draws shapes and lines on the image. The **Shape** and **Line** buttons at the top of the pane switch between the two modes.

* In Shape mode, drag on an empty area of the image to draw the shape that is selected in the **Type** field: Square, Rectangle, Circle, Oval (default), Triangle, Star, Heart, Diamond, Hexagon, Pentagon, or Arrow.
* In Line mode, drag from the start point to the end point of the line.
* A click without dragging does not insert an annotation.

In Shape mode, the pane provides the **Type**, **Stroke Color**, **Stroke Width** (default 2), **Fill Color** (default none), **Text Color**, **Font Family**, **Font Size**, **Alignment**, and **Format** fields. The text fields style the text inside the selected shape and are disabled while no shape is selected. Changing the **Type** of a selected shape replaces the shape.

In Line mode, the pane provides the **Stroke Color**, **Stroke Width** (default 4), **Stroke Type** (Solid, Dashed, or Dotted (default)), **Start Point** and **End Point** (None (default), Circle, Diamond, or Arrow), and **Opacity** fields.

In both modes, the pane also provides the **Align Horizontal**, **Align Vertical**, **Rotation**, **Rotate Options**, and **Flip Options** fields, which are enabled while a shape or line is selected. Selecting a line or an arrow switches the pane to Line mode, and selecting another shape switches it to Shape mode.

## Floating Toolbar

When you select an annotation, the ImageEditor displays a floating toolbar with the following icon buttons:

* **Duplicate**&mdash;Creates a copy of the selected annotation.
* **Edit**&mdash;Opens the Text pane for a text annotation, or the Shapes and Lines pane in Shape or Line mode for a shape or a line. The button is disabled while a tool pane is open.
* **Flip horizontal** and **Flip vertical**&mdash;Mirror the selected annotation.
* **Delete**&mdash;Removes the selected annotation. For a saved annotation, the button and the `Delete` key open the **Delete annotation** dialog. **Delete** removes the annotation as a single undo step, and **Cancel** or the close button of the dialog keeps it.

While the selected annotation exists only in the open Text or Shapes and Lines pane and is not inserted yet, the **Duplicate**, **Edit**, and **Delete** buttons are disabled, and the `Delete` key removes the annotation without the dialog. After **Insert**, all buttons are enabled.

To localize the labels and tooltips of the buttons, use the [`messages.floatingToolbar`](/api/ui/imageeditor/configuration/messages#messagesfloatingtoolbar) option. To localize the Delete annotation dialog, use the [`messages.deleteAnnotation`](/api/ui/imageeditor/configuration/messages#messagesdeleteannotation) option.

## Crop Tool

The Crop pane provides the **Orientation** (Landscape or Portrait), **Aspect Ratio**, **Width**, **Height**, and **Lock Aspect Ratio** fields. The aspect ratio presets are Original, 1:1, 3:2, 4:3, 5:4, 7:5, 16:9, and Custom. In Portrait orientation, the presets display the swapped ratio, for example, 9:16 instead of 16:9. To localize the preset texts, use the [`messages.panes.crop.aspectRatioItems`](/api/ui/imageeditor/configuration/messages#messagespanescropaspectratioitems) option.

## Resize Tool

The Resize pane sets the width and the height of the image in **Pixel** or **Percentage** units of the current size. Both dimensions are at least 10 pixels. With the Percentage unit, the minimum is the percentage that equals 10 pixels. When **Lock Aspect Ratio** is enabled, changing one dimension updates the other one, and if the updated dimension would fall below the minimum, the ImageEditor sets it to the minimum and recalculates the changed dimension from the aspect ratio.

While the Resize pane is open, the image displays a frame with resize handles and a tooltip at its top-left corner that shows the output size in pixels, for example, `W: 960` and `H: 640`. Dragging a corner handle scales the image uniformly. Dragging an edge handle stretches the image in one direction while **Lock Aspect Ratio** is disabled and scales it uniformly while the option is enabled. The **Width** and **Height** fields, the tooltip, and the image update while you drag, and changing the fields resizes the frame. To localize the tooltip labels, use the [`messages.panes.resize.widthShort`](/api/ui/imageeditor/configuration/messages#messagespanesresizewidthshort) and [`messages.panes.resize.heightShort`](/api/ui/imageeditor/configuration/messages#messagespanesresizeheightshort) options.

Below the image, the Resize pane displays a toolbar with the following icon buttons:

* **Flip horizontal** and **Flip vertical**&mdash;Toggle the flip of the image. **Apply** saves the flip together with the new size, and **Reset** reverts it.
* **Download**&mdash;Opens the [Export Image](#exporting-the-image) dialog.
* **Delete image**&mdash;Opens the **Delete image** dialog. **Delete** removes the image, closes the pane, clears the undo history, and displays the upload placeholder. **Cancel** or the close button of the dialog keeps the image.

To localize the buttons, use the `download` and `deleteImage` keys of the [`messages.floatingToolbar`](/api/ui/imageeditor/configuration/messages#messagesfloatingtoolbar) option. To localize the dialog, use the [`messages.deleteImage`](/api/ui/imageeditor/configuration/messages#messagesdeleteimage) option.

## Rotate Tool

The Rotate pane provides the following fields:

* **Rotation**&mdash;A slider and a numeric input that straighten the image by -45 to 45 degrees.
* **Rotate Options**&mdash;Rotate Right and Rotate Left buttons that rotate the image by 90 degrees.
* **Flip Options**&mdash;Flip Horizontal and Flip Vertical toggle buttons that indicate whether the image is flipped.

While the Rotate pane is open, the image displays a frame with a rule-of-thirds grid and a rotate handle below the image. The badge next to the handle shows the current straighten angle. Dragging the rotate handle straightens the image by -45 to 45 degrees and updates the **Rotation** slider and numeric input.

## Adjustments Tool

The Adjustments pane provides a slider and a numeric input for each setting: Brightness, Contrast, Saturation, Hue, and Exposure (from -100 to 100, default 0), Blur (from 0 to 100, default 0), and Opacity (from 0 to 100, default 100). The slider and the numeric input of a setting stay synchronized.

## Blur and Pixelate Tool

The **Blur** and **Pixelate** buttons at the top of the pane switch the redaction mode, and the pane title follows the selected mode. To blur or pixelate a part of the image, drag on the image to draw a region. The pane provides the following fields:

* **Marquee Tool Shape**&mdash;Rectangular (default) or Elliptical regions.
* **Blur Intensity** or **Pixelate Intensity**&mdash;A slider and a numeric input from 0 to 100. The default intensity is 16 for Blur and 24 for Pixelate.
* **Rotation**&mdash;A slider and a numeric input that rotate the active region from 0 to 360 degrees. The field is enabled only while a region is active.

Switching between Blur and Pixelate changes the mode of the active region.

## Filters Tool

The Filters pane displays a thumbnail preview of each filter in the following groups:

* None
* **Monochrome**&mdash;Black and White, Greyscale, and Sepia.
* **Color Temperature & Mood**&mdash;Warm, Cold, and Chrome.
* **Color Reversal**&mdash;Invert.

Clicking a thumbnail, or pressing `Enter` or `Space` while the thumbnail is focused, selects the filter and previews it on the image.

## Frame Tool

The Frame pane provides the following fields:

* **Frame Style**&mdash;None (default), Single, or Multiple, displayed as thumbnail previews.
* **Image Roundness**&mdash;A slider and a numeric input for the roundness of the image corners.

When the Single or the Multiple frame style is selected, the pane also displays the **Frame Thickness** and **Frame Roundness** fields with a slider and a numeric input, the **Stroke Type** (Solid or Dashed), the **Offset** in percent, and the **Stroke Color**. The Multiple frame style also displays the **Frames Amount** field (from 1 to 10, default 3).

## Shadow Tool

The Shadow pane provides numeric inputs for the **Position** (X and Y offsets), **Blur**, **Spread**, and **Opacity** (in percent) of the shadow, and a color picker for the shadow **Color**.

## Exporting the Image

The **Save** tool in the toolbar opens the **Export Image** dialog. The dialog displays a thumbnail of the edited image with its estimated file size, and the following fields:

* **File Name**&mdash;The name of the downloaded file.
* **File Format**&mdash;JPEG, PNG, or WebP.

The estimated file size updates when you change the format. The JPEG and WebP formats use the quality that is set in the [`saveAs.quality`](/api/ui/imageeditor/configuration/saveas#saveasquality) option. To localize the dialog, use the [`messages.export`](/api/ui/imageeditor/configuration/messages#messagesexport) option. To set the default values of the fields, use the [`saveAs`](/api/ui/imageeditor/configuration/saveas) option.

## Zooming

The zoom input in the toolbar offers the **Fit**, **Fill**, **25%**, **50%**, **100%**, and **200%** options, and you can also type a percentage, for example `150%`, and press `Enter`. The input displays **Fit** or **Fill** while the respective zoom is active, and the current zoom as a percentage after you zoom in, zoom out, or select or type a percentage.

When an image is loaded and it is larger than the canvas area, the ImageEditor fits it to the canvas area. While the **Fit** zoom is active, the whole image stays visible, and while the **Fill** zoom is active, the image fills the canvas area. In both cases, the ImageEditor fits or fills the image again when a tool pane opens or closes, when the ImageEditor is resized, and when an operation such as crop, resize, or rotation changes the image size. While the Resize pane is open, the zoom level stays the same when the size changes, so the resize handles follow the pointer, and the ImageEditor fits or fills the image again after the pane closes. After you zoom in, zoom out, or select a percentage, the zoom level stays the same and the canvas area scrolls when the image does not fit.

## Setting an Initial Zoom Level

To apply an initial zoom level when an image is loaded, handle the `imageRendered` event and execute the `ZoomImageEditorCommand` with a numeric value.

In the following example, `1` sets the image to its actual size, while values such as `0.8` and `1.25` set the zoom to 80% and 125%.

```javascript
    <div id="imageEditor"></div>
    <script>
      $(document).ready(function() {
        $("#imageEditor").kendoImageEditor({
          imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
          imageRendered: function(e) {
            e.sender.executeCommand({
              command: "ZoomImageEditorCommand",
              options: 1.25
            });
          }
        });
      });
    </script>
```

## Adding Custom Commands to the Toolbar

The kendo.ui.imageeditor namespace exposes the ImageEditorCommand class that could be extended to implement a custom ImageEditor command. The example below demonstrates how to create a custom command that creates a thumbnail from the loaded image.

```javascript
    <div id="imageEditor"></div>

    <script>
      $("#imageEditor").kendoImageEditor({
        toolbar: {
          items: [
            {
              type: "button",
              text: "Make Thumbnail",
              icon: "launch",
              enable: true,
              command:"MakeThumbnailImageEditorCommand"
            }
          ]
        }
      });

      $(document).ready(function () {

        var imageEditorNS = kendo.ui.imageeditor;

        imageEditorNS.commands.MakeThumbnailImageEditorCommand = imageEditorNS.ImageEditorCommand.extend({
          exec: function () {
            var that = this,
                options = that.options,
                imageeditor = that.imageeditor,
                canvas = imageeditor.getCanvasElement(),
                ctx = imageeditor.getCurrent2dContext(),
                image = imageeditor.getCurrentImage();

            var origWidth = canvas.width;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            if((canvas.width / canvas.height) < 0){
              canvas.width = 200;
              canvas.height = origWidth*(200 / canvas.height);
            } else {
              canvas.width = origWidth/(canvas.height/200);
              canvas.height = 200
            }

            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

            imageeditor.drawImage(canvas.toDataURL()).done(function(image){
              imageeditor.drawCanvas(image);
            }).fail(function (ev) {
              imageeditor.trigger("error", ev);
            });
          }
        });
      })
    </script>
```

## Loading Images in the ImageEditor

The ImageEditor requests the images that the [imageUrl](/api/ui/imageeditor/configuration/imageurl) configuration option or the [open](/api/ui/imageeditor/methods/open) method loads from a URL with CORS (`crossOrigin="anonymous"`), so images that are hosted on another domain which allows cross-origin access can be edited and exported. If the other domain does not allow cross-origin access, the image is loaded without CORS, the canvas cannot be read, and the Save, Crop, and Resize toolbar tools are disabled. The commands that read the image pixels, such as the filters and the adjustments, fail and trigger the [`error`](/api/ui/imageeditor/events/error) event. If loading of an image from such a domain is required, provide the image as base64string. When the image is loaded from the same domain make sure a relative path to the image is used or the image is provided as base64string.

## See Also

* [Overview of the ImageEditor (Demo)](https://demos.telerik.com/kendo-ui/imageeditor/index)
* [Keyboard Navigation of the ImageEditor]({% slug keynav_kendoui_imageeditor_widget %})
* [JavaScript API Reference of the ImageEditor](/api/ui/imageeditor)
