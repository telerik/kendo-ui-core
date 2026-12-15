---
title: ImageEditor
page_title: Configuration, methods and events of Kendo UI ImageEditor
description: How to initialize and configure an ImageEditor UI widget.
res_type: api
component: imageeditor
---

# kendo.ui.ImageEditor

Represents the Kendo UI ImageEditor. Inherits from [Widget](/api/ui/widget).

## Configuration

### width `Number | String` *(default: "100%")*

Configures the outer width of the ImageEditor, including its border.


<div class="meta-api-description">
How do I set the width of the image editor canvas in Kendo UI for jQuery? Adjust the horizontal dimension, size, or width of the image editor canvas or workspace to control how much area is displayed for editing images, customize or configure the editor’s layout, set the visible span or width of the editing interface to fit within containers or UI constraints, determine and control the pixel width or horizontal size available for image manipulation, resize the editor display area to optimize or limit the editing viewport for content adjustment, and manage the spatial allocation of the image editing tool’s interface during initialization or dynamically to align with design requirements or responsive layouts.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        width: 500,
        height: 400
    });
    </script>

### height `Number | String` *(default: 570)*

Configures the outer height of the ImageEditor, including its border. The content area below the toolbar fills the remaining height.


<div class="meta-api-description">
How do I set the height of an image in a Kendo UI ImageEditor? Adjust or configure the vertical dimension, height, or size of an image editing component to control how tall the editor appears within a layout or user interface, enabling dynamic resizing, responsive design adjustments, precise height settings for rendering images, and customization of vertical space usage in image manipulation workflows.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        width: 500,
        height: 400
    });
    </script>

### imageUrl `String`

Sets the url (or base64 string) for the image to open.

> The ImageEditor requests images from URLs with CORS (`crossOrigin="anonymous"`). If `imageUrl` points to an image hosted on another domain that does not allow cross-origin access, the image is loaded without CORS, the canvas cannot be read, and the Save, Crop, and Resize toolbar tools are disabled. The commands that read the image pixels, such as `filter` and the adjustments, fail and trigger the [`error`](/api/ui/imageeditor/events/error) event.


<div class="meta-api-description">
How do I set an image for editing in Kendo UI ImageEditor using a URL? Set or load the input image for editing by specifying an image source through a direct URL, base64 encoded string, or remote link, enabling image manipulation features when the source permits access. Control or configure the editable image content by providing a path or encoded data representing the picture, with awareness that using cross-origin URLs may restrict editing capabilities due to browser security policies. Enable importing images from online locations or encoded formats to populate the editor’s canvas, supporting use cases involving image upload, preview, and transformation, while managing limitations on external domain resources that impact editing interactivity.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
    });
    </script>

### imageLabel `String`

Sets the label used for the `<canvas>` element to describe the image contents.


<div class="meta-api-description">
How do I set alternative text for an image editing canvas in Kendo UI ImageEditor? Set or configure descriptive text for the image editing canvas to improve accessibility, enabling screen readers and assistive technologies to recognize and announce the content or purpose of the image area, providing alternative text or ARIA labels for better usability, discoverability, and inclusive design in image editing interfaces, supporting developers who want to enhance user experience for visually impaired users by adding meaningful descriptions to canvas elements.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/5.jpg",
        imageLabel: "Rose Field."
    });
    </script>

### adaptive `Boolean` *(default: false)*

Configures whether the ImageEditor uses responsive adaptive rendering optimized for smaller mobile screens and touch devices. When enabled, the sidebar, tool pane, and canvas are reordered for a mobile-friendly layout and the tool pane header switches to a mobile-style Close/Confirm button layout instead of the default footer buttons.


<div class="meta-api-description">
How do I enable responsive adaptive layout for Kendo UI ImageEditor on mobile screens? Enable adaptive mobile rendering mode, activate responsive layouts for compact screens and touch devices, toggle mobile friendly toolbars and bottom sheets, configure responsive behavior for handheld viewports, dock toolbars and action panes for mobile usability, reorder the sidebar, tool pane, and canvas layout for small screens, switch the tool pane header to a mobile Close and Confirm button layout, and optimize canvas manipulation controls across phones and tablets.
</div>

#### Example - enable adaptive mode

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        adaptive: true
    });
    </script>

### historyLimit `Number` *(default: 50)*

Specifies the maximum depth of the undo and redo history stacks managed by the editing engine.


<div class="meta-api-description">
How can I change the maximum number of undo steps in Kendo UI ImageEditor? Configure the history stack depth, set the undo redo capacity, control how many image editing operations can be reverted, limit memory usage by adjusting history buffer size, set the maximum command history limit, and adjust the number of reversible modifications preserved during an image editing session.
</div>

#### Example - configure the history limit

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        historyLimit: 25
    });
    </script>

### proxyMaxEdge `Number` *(default: 1600)*

Defines the maximum edge dimension in pixels used when generating downsampled proxy canvases for continuous real-time preview adjustments.


<div class="meta-api-description">
How do I adjust the proxy canvas resolution for interactive previews in Kendo UI ImageEditor? Configure the maximum proxy edge size in pixels, control preview rendering performance for large images, set the resolution boundary for live slider adjustments and interactive filters, fine-tune responsiveness during continuous transformations, and balance memory consumption against visual fidelity when scrubbing adjustment controls.
</div>

#### Example - configure the proxy max edge

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        proxyMaxEdge: 1200
    });
    </script>

### limits `Object`

Defines constraints on the maximum allowed canvas edge dimensions and surface pixel counts to protect against browser memory limits.


<div class="meta-api-description">
How can I restrict maximum canvas size and resolution in Kendo UI ImageEditor? Configure canvas dimensional boundaries, set surface pixel limits, enforce maximum edge constraints to prevent browser out-of-memory errors, control maximum editable image dimensions, and protect client performance when manipulating very large images.
</div>

#### Example - configure canvas limits

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        limits: {
            maxEdge: 3000,
            maxSurfacePixels: 9000000
        }
    });
    </script>

### limits.maxEdge `Number` *(default: 4096)*

Sets the maximum allowed pixel length for any single dimension (width or height) of the canvas surface.


<div class="meta-api-description">
How do I cap the maximum canvas width or height in Kendo UI ImageEditor? Limit the maximum edge length in pixels for the editable canvas, restrict single-axis canvas dimensions, enforce upper bounds on image width and height, prevent oversized canvas allocation, and configure edge boundaries for image editing operations.
</div>

#### Example - set maximum canvas edge

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        limits: {
            maxEdge: 2048
        }
    });
    </script>

### limits.maxSurfacePixels `Number` *(default: 16777216)*

Sets the maximum total pixel count (`width * height`) allowed for the editable image canvas surface.


<div class="meta-api-description">
How do I limit the total pixel count of the ImageEditor canvas in Kendo UI? Restrict total surface pixel capacity, prevent high-resolution canvas allocation crashes, control memory limits for image surfaces, set maximum width multiplied by height boundaries, and configure maximum allowable canvas pixel area.
</div>

#### Example - set maximum surface pixels

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        limits: {
            maxSurfacePixels: 8000000
        }
    });
    </script>

### fileLimits `Object`

Defines constraints and validation rules applied when loading images through file uploads, drag-and-drop, or the `open` method.


<div class="meta-api-description">
How do I validate and restrict uploaded files in Kendo UI ImageEditor? Configure file upload constraints, validate image dimensions, file size, and permitted formats, reject invalid or oversized files before decoding, control input file boundaries, and enforce upload safety guards in the image editing workflow.
</div>

#### Example - configure file limits

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        fileLimits: {
            allowedExtensions: [".jpg", ".png"],
            maxFileSize: 10485760,
            maxSourceDimension: 8192,
            maxSourcePixels: 20000000
        }
    });
    </script>

### fileLimits.allowedExtensions `Array` *(default: [".jpg", ".jpeg", ".png", ".webp"])*

Specifies the list of allowed file extensions for image uploads and opened files.

When the picker rejects an unsupported format before an image is loaded, the ImageEditor shows the unsupported-format error state. If an image is already open, the error appears in a modal and the current image and edits remain intact. In both cases, the `error` event fires.


<div class="meta-api-description">
How do I restrict allowed image file formats in Kendo UI ImageEditor? Restrict acceptable file extensions, permit only JPEG, PNG, or WebP files, filter imported file formats, reject unsupported file types, and configure permitted image extension lists for file upload validation.
</div>

#### Example - specify allowed extensions

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        fileLimits: {
            allowedExtensions: [".png", ".jpg"]
        }
    });
    </script>

### fileLimits.maxFileSize `Number` *(default: 20971520)*

Sets the maximum permitted file size in bytes for loaded images (defaults to 20 MiB).


<div class="meta-api-description">
How do I set the maximum upload file size in Kendo UI ImageEditor? Configure file size limits in bytes, block oversized image files, set maximum upload payload capacity, prevent uploading large image files exceeding byte thresholds, and control maximum file size for image imports.
</div>

#### Example - set maximum file size

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        fileLimits: {
            maxFileSize: 5242880
        }
    });
    </script>

### fileLimits.maxSourceDimension `Number` *(default: 16384)*

Sets the maximum allowed width or height in pixels for imported source images.


<div class="meta-api-description">
How do I limit the maximum width or height of imported images in Kendo UI ImageEditor? Restrict source image dimensions, cap maximum pixel width and height on import, reject excessively high-resolution image files, and configure dimensional guards for incoming image sources.
</div>

#### Example - set maximum source dimension

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        fileLimits: {
            maxSourceDimension: 4096
        }
    });
    </script>

### fileLimits.maxSourcePixels `Number` *(default: 40000000)*

Sets the maximum total pixel count (`width * height`) allowed for imported source images.


<div class="meta-api-description">
How do I set a total pixel limit on uploaded images in Kendo UI ImageEditor? Limit total source pixels, protect memory against massive megapixel image uploads, validate image surface area before decoding, and configure maximum allowable image resolution for imports.
</div>

#### Example - set maximum source pixels

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        fileLimits: {
            maxSourcePixels: 16000000
        }
    });
    </script>


### saveAs `Object`

Sets the default export settings. The Save tool in the toolbar opens the Export Image dialog, which is pre-populated with these settings. Confirming the dialog downloads the edited image through the [kendo.saveAs](/api/kendo/methods/saveas) method. Executing the `SaveImageEditorCommand` through the [executeCommand](/api/ui/imageeditor/methods/executecommand) method skips the dialog and downloads the edited image directly with these settings. The settings also serve as defaults for the [exportImage](/api/ui/imageeditor/methods/exportimage) method.


<div class="meta-api-description">
How do I configure file download options for edited images using Kendo UI ImageEditor's saveAs property? Control saving or exporting edited images by specifying filename, file format, output type, download behavior, or export options for images after editing, including how to save files in different formats, configure file extensions, set download prompts, enable automatic downloads, and customize image export settings using save commands and file download configurations.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        saveAs: {
            fileName: "download.png"
        }
    });
    </script>

### saveAs.fileName `String` *(default: "image.png")*

Sets the default file name displayed in the Export Image dialog and used for the downloaded file.


<div class="meta-api-description">
How do I set a default filename for images saved with Kendo UI ImageEditor? Configure or set the default filename for saved or exported images, customize the output file name when downloading or exporting image edits, control and specify the name of the image file generated after editing, define or change the saved image’s filename programmatically during initialization, preset the export file name for image downloads, customize file naming to ensure consistent, meaningful, or dynamic names for saved images, control image export file naming conventions, set a string value to rename edited images upon save or export actions, customize download filenames for better file management or automation workflows.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        saveAs: {
            fileName: "download.png"
        }
    });
    </script>

### saveAs.format `String` *(default: "png")*

Specifies the output image format when saving or exporting. Supported formats are `"png"`, `"jpeg"`, and `"webp"`.


<div class="meta-api-description">
How do I set the default export file format in Kendo UI ImageEditor? Configure the default export image format, switch between PNG, JPEG, and WebP outputs, set image file extension and encoding type for download, and control output image format when saving edited files.
</div>

#### Example - specify default export format

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        saveAs: {
            fileName: "export.webp",
            format: "webp"
        }
    });
    </script>

### saveAs.quality `Number` *(default: 0.92)*

Specifies the compression quality factor between `0` and `1` when saving images in lossy formats such as JPEG and WebP. The export dialog uses this value for the JPEG and WebP formats and does not display a quality field.


<div class="meta-api-description">
How do I adjust image compression quality when exporting in Kendo UI ImageEditor? Set export compression quality for JPEG and WebP images, configure lossy quality ratio between zero and one, control output file size and visual fidelity on export, and tune image encoding quality settings.
</div>

#### Example - set export quality

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        saveAs: {
            format: "jpeg",
            quality: 0.8
        }
    });
    </script>

### saveAs.forceProxy `Boolean` *(default: false)*

If set to true, the content will be forwarded to proxyURL even if the browser supports saving files locally.


<div class="meta-api-description">
How to force Kendo UI ImageEditor to send edited images directly to a server proxy endpoint? Control how edited images are saved by configuring whether the image data is sent directly to a server endpoint or downloaded locally, enabling options to post edited images through a proxy URL for centralized storage, server-side processing, cross-origin upload scenarios, enforced remote saving, overriding default browser download behavior, forcing backend handling of saved content, redirecting image output to a remote server, or managing image export workflows where client-side download is disabled and server upload is required.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        saveAs: {
            forceProxy: true,
            proxyURL: "/save",
            fileName: "edited-image.png"
        }
    });
    </script>

### saveAs.proxyURL `String` *(default: null)*

The URL of the server side proxy which will stream the file to the end user. A proxy will be used when the browser isn't capable of saving files locally. Such browsers are IE version 9 and lower and Safari.

The proxy URL must use the HTTP or HTTPS protocol, otherwise an error is thrown when the proxy is used. The URL is not validated further, so set it only to a trusted endpoint.


<div class="meta-api-description">
How to configure Kendo UI ImageEditor to save edited images via a proxy URL for unsupported browsers? Configure a server-side URL endpoint to proxy and stream edited images when direct browser saving is unsupported, enabling seamless file downloads through a backend proxy for browsers lacking local file save capabilities like Internet Explorer 9 and earlier or Safari, allowing image editing tools to handle saving results via a specified proxy path, facilitating fallback mechanisms to deliver processed images to users when local file operations are restricted or disabled by the browser environment.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        saveAs: {
            proxyURL: "/save-proxy",
            fileName: "image.png"
        }
    });
    </script>

### saveAs.proxyTarget `String` *(default: "_self")*

A name or keyword indicating where to display the document returned from the proxy.


<div class="meta-api-description">
How do I control where edited images save in Kendo UI ImageEditor using proxyTarget? Configure where the edited image saves or appears by setting the save target for proxy-based image saving, controlling the browsing context such as the window, tab, frame, iframe, or named target where the resulting image document is loaded or displayed after editing. Specify keywords or target names to direct the saved image output through a proxy to desired locations like new tabs, the same frame, parent windows, or custom-named targets, enabling flexible control over where and how edited images are rendered or accessed post-save in web applications.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        saveAs: {
            proxyURL: "/save-proxy",
            proxyTarget: "_blank",
            fileName: "image.png"
        }
    });
    </script>

### sidebar `Object`

Configures the tool sidebar docked alongside the ImageEditor content area. The sidebar tools are disabled until an image is loaded.


<div class="meta-api-description">
How do I configure the tool sidebar in Kendo UI ImageEditor? Configure the tool sidebar docked on the side of the editor, customize sidebar tools and actions, choose which editing panes are available, control sidebar scrolling and layout, and set up the editing tool panel next to the canvas.
</div>

#### Example - configure the sidebar

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        sidebar: {
            scrollable: true,
            items: ["crop", "resize", "rotate", "filters"]
        }
    });
    </script>

### sidebar.scrollable `Boolean` *(default: false)*

Specifies whether the tool list inside the sidebar enables vertical scrolling when items exceed the container height.


<div class="meta-api-description">
How do I make the ImageEditor sidebar scrollable in Kendo UI? Enable scrolling for sidebar tool buttons, make vertical tool list scrollable on smaller screens or with many custom tools, configure sidebar overflow scrolling, and ensure all sidebar tools remain accessible.
</div>

#### Example - enable scrollable sidebar

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        sidebar: {
            scrollable: true
        }
    });
    </script>

### sidebar.scrollingPosition `String` *(default: undefined)*

Specifies which edge of a scrollable sidebar (`sidebar.scrollable: true`) displays a scroll-shadow modifier class. Accepted values are `"start"`, `"end"`, and `"both"`. Setting it to `"start"` adds the `k-imageeditor-sidebar-scrollable-start` class, `"end"` adds the `k-imageeditor-sidebar-scrollable-end` class, while `"both"` or leaving the option unset applies only the base scrollable class without an edge-specific shadow modifier.


<div class="meta-api-description">
How do I show a scroll shadow indicator on the ImageEditor sidebar? Control or configure the scroll shadow indicator shown at the top, bottom, or both edges of a scrollable sidebar, toggle the visual cue that hints more tool buttons are available above or below the visible area, set the scrollable edge indicator to start, end, or both, enable or disable edge-specific shadow classes on a scrolling tool panel, and customize how overflow scrolling is visually signaled in the sidebar when the list of tools exceeds the container height.
</div>

#### Example - configure the sidebar scrolling position

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        sidebar: {
            scrollable: true,
            scrollingPosition: "start"
        }
    });
    </script>

### sidebar.items `Array`

Configures the items collection rendered inside the tool sidebar. Can contain tool names (e.g. `"crop"`, `"resize"`, `"rotate"`, `"text"`, `"shapes"`, `"redaction"`, `"adjustments"`, `"filters"`, `"frames"`, `"shadow"`) or tool item descriptor objects.


<div class="meta-api-description">
How do I customize the tools displayed in the Kendo UI ImageEditor sidebar? Configure the collection of tools in the editor sidebar, define which tool buttons appear, reorder sidebar items, insert separators, specify custom sidebar commands and icons, and control available image manipulation panes.
</div>

#### Example - customize sidebar tools

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        sidebar: {
            items: ["crop", "resize", "rotate", "adjustments", "filters"]
        }
    });
    </script>

### toolbar `Boolean | Object` *(default: true)*

Configures the Toolbar of the ImageEditor.


<div class="meta-api-description">
How can I customize the toolbar in Kendo UI's ImageEditor component? Customize and configure the image editing toolbar by selecting and arranging tools, controlling tool visibility, defining command bindings, applying custom templates, and adjusting layout settings during initialization to tailor the user interface for image manipulation, editing actions, drawing options, cropping, resizing, filters, and other tool functionalities in the editor environment.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: ["open", "save", "undo", "redo", "crop", "resize"]
        }
    });
    </script>

### toolbar.items `Array`

Configures the items collection of the toolbar.


<div class="meta-api-description">
How do I customize the tools available in the Kendo UI image editor toolbar? Configure and customize the image editor toolbar by specifying which tools, buttons, separators, or custom controls appear, their sequence, grouping, and visibility. Enable or disable toolbar items, set command identifiers, attach click handlers, supply custom icons or templates, add or remove controls, and control the layout and behavior of the editing toolbar during initialization or dynamically. Adjust toolbar contents to match use cases such as enabling cropping, rotating, drawing tools, or applying filters by setting the collection of toolbar elements, managing their display order, grouping, interactivity, and visibility for a tailored image editing interface.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
        $("#imageEditor").kendoImageEditor({
            toolbar: {
                items: [
                    "open",
                    "save"
                ]
            }
        });
    </script>

Apart from the built-in tools, the ImageEditor fully exposes the [ToolBar.items API](/api/ui/toolbar/configuration/items). This way you can specify any custom tools in the widget using the components available in the ToolBar itself.

### toolbar.items.type `String`
Specifies the type of the button.


<div class="meta-api-description">
How do I configure the type of buttons in the Kendo UI ImageEditor toolbar? Configure and control the kind or category of buttons displayed in the image editing toolbar, enabling selection of button type to define its behavior, function, role, and visual appearance. Set or specify toolbar button kinds such as tool selectors, action triggers, toggle buttons, dropdowns, or interactive controls to customize editing workflows and interface elements. Define button semantics and behavior in the image editor interface to optimize user interaction, enable specific editing commands, and tailor toolbar items based on function or UI role within image manipulation environments. Adjust and customize toolbar button types to influence their rendering, accessibility roles, and operational context in image editing toolbars or similar UI components.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { type: "button", text: "Custom Tool", click: function() { console.log("Custom clicked"); } }
            ]
        }
    });
    </script>

### toolbar.items.overflow `String`
Specifies the overflow of the button.


<div class="meta-api-description">
How do I handle toolbar button overflow in Kendo UI ImageEditor? Configure the behavior of toolbar buttons when the available space is limited by managing overflow handling in a responsive toolbar layout, enabling options to move buttons into an overflow menu, collapse, hide, or keep them visible based on screen size or container constraints, controlling how interface actions adapt dynamically to different display widths and user environments for optimal accessibility and usability in image editing interfaces.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Always", overflow: "always" },
                { text: "Never", overflow: "never" },
                { text: "Auto", overflow: "auto" }
            ]
        }
    });
    </script>

### toolbar.items.click `Function`
Specifies the click handler of the button.


<div class="meta-api-description">
How do I handle click events for specific toolbar items in Kendo UI Image Editor? Manage and customize toolbar button interactions in the image editing interface by setting click event handlers, allowing developers to define callback functions that respond to toolbar item clicks, execute custom code or image manipulation commands, handle user input events, override default actions, trigger specific image editor functionalities, or implement tailored workflows for editing controls and tool buttons.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    text: "Custom Action", 
                    click: function(e) { 
                        console.log("Button clicked:", e); 
                        alert("Custom action executed!"); 
                    } 
                }
            ]
        }
    });
    </script>

### toolbar.items.command `String`
Specifies the command of the button.


<div class="meta-api-description">
How to customize the actions of toolbar buttons in Kendo UI ImageEditor? Specify or configure the action triggered by toolbar buttons to perform editing commands such as crop, rotate, undo, redo, or apply filters; assign built-in or custom function identifiers, command names, or event handlers to define what operation occurs when a user clicks or taps a toolbar item within an image editor interface; customize, enable, or change button behaviors, map commands to toolbar controls, and set up command execution logic for image manipulation tools during initialization or runtime.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { command: "crop" },
                { command: "resize" },
                { command: "undo" }
            ]
        }
    });
    </script>

### toolbar.items.options `String`
Specifies the command options of the button.


<div class="meta-api-description">
How to customize toolbar button commands in Kendo UI ImageEditor? Control and customize toolbar button commands for image editing by setting parameters, configuring behavior, adjusting execution settings, passing data or options, enabling command-specific features, tailoring button actions, and managing how commands respond when triggered within the editor interface, optimizing command functionality and user interaction during runtime.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    command: "crop", 
                    options: { aspectRatio: "16:9" } 
                }
            ]
        }
    });
    </script>

### toolbar.items.name `String`
Specifies the name of the button.


<div class="meta-api-description">
How do I customize a specific button in the Kendo UI Image Editor toolbar by its unique name? Set or configure the button identifier name for toolbar items in the image editor to enable easy lookup, command binding, event handling, or template targeting by assigning a unique string that developers can reference in code, scripts, or configuration settings when customizing or extending toolbar functionality, controlling toolbar behavior, integrating with commands, or identifying specific buttons programmatically during toolbar setup or interaction.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { name: "customTool", text: "Custom Tool", click: function() { console.log("Custom tool clicked"); } }
            ]
        }
    });
    </script>

### toolbar.items.togglable `Boolean` *(default: false)*
Specifies if the button is togglable, e.g. has a selected and unselected state.


<div class="meta-api-description">
How can I make Kendo UI Image Editor toolbar buttons toggle between active and inactive states? Control whether toolbar buttons can switch between active and inactive states to toggle selection modes or tools, enabling items to function as pressable toggles that indicate enabled or disabled states, supporting user interactions for switching features on or off, activating or deactivating editing options, configuring toggle behavior for toolbar elements within the image editor interface, setting items to have pressed/unpressed or selected/unselected states for mode switching or feature toggling.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    text: "Toggle Mode", 
                    togglable: true,
                    click: function(e) { 
                        console.log("Toggle state:", e.selected); 
                    } 
                }
            ]
        }
    });
    </script>

### toolbar.items.text `String`
Sets the text of the button.


<div class="meta-api-description">
How do I customize the button labels in Kendo UI ImageEditor toolbar? Control or customize the visible label, caption, or text displayed on image editor toolbar buttons, including setting plain strings or localized messages for user interface elements, modifying button names during initialization or dynamically updating toolbar item labels, adjusting toolbar captions, titles, or tags to enhance clarity, user guidance, and accessibility in image editing toolbars.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "My Custom Tool", click: function() { console.log("Custom tool clicked"); } }
            ]
        }
    });
    </script>

### toolbar.items.template `String|Function`
Specifies what element will be added in the ToolBar wrapper. Items with template does not have a type.


<div class="meta-api-description">
How can I customize the Kendo UI image editor toolbar with my own HTML elements? Configure and customize the image editing toolbar by injecting custom elements, HTML markup, or DOM nodes directly into the toolbar area, enabling the insertion of personalized buttons, controls, or components without predefined item types, thereby allowing full control over toolbar content, appearance, and functionality, supporting scenarios such as adding custom tools, interactive widgets, or unique interface elements tailored to specific editing workflows.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    template: (data) => `<button class="k-button">Custom: ${data.text || 'Button'}</button>`,
                    click: function() { console.log("Template button clicked"); }
                }
            ]
        }
    });
    </script>

### toolbar.items.showText `String` *(default: "both")*
Specifies where the text will be displayed. Possible values are: "toolbar", "overflow" or "both" (default).


<div class="meta-api-description">
How can I configure Kendo UI ImageEditor to show toolbar button labels directly on the main toolbar? Configure the display location of text labels for toolbar items in image editing interfaces, enabling control over whether button labels appear directly on the main toolbar, only within an overflow or dropdown menu, or simultaneously in both areas to optimize UI clarity and space utilization. This setting supports toggling label visibility for tools to improve user interactions, accessibility, or compactness by showing text on primary toolbars, exclusively inside overflow menus, or across both contexts, catering to preferences for toolbar organization, interface customization, and clearer tool identification in image editors.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Toolbar Only", showText: "toolbar", icon: "crop" },
                { text: "Overflow Only", showText: "overflow", icon: "resize" },
                { text: "Both", showText: "both", icon: "save" }
            ]
        }
    });
    </script>

### toolbar.items.primary `Boolean` *(default: false)*
Specifies whether the button is primary. Primary buttons receive different styling.


<div class="meta-api-description">
How do I make a specific toolbar button primary in Kendo UI Image Editor? Configure or set a toolbar button as the main action or primary command in an image editing interface, enabling visual emphasis such as highlighted styles, primary theme colors, or distinctive CSS classes to indicate important actions like save, apply, or confirm; control which toolbar item appears as the default or dominant choice with enhanced styling for user attention, ensuring key buttons stand out from secondary options by marking them as primary during initialization or setup to influence appearance and user interaction hierarchy.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Primary Button", primary: true, click: function() { console.log("Primary clicked"); } },
                { text: "Secondary Button", primary: false, click: function() { console.log("Secondary clicked"); } }
            ]
        }
    });
    </script>

### toolbar.items.attributes `Object`
Specifies the HTML attributes of a ToolBar button.


<div class="meta-api-description">
How do I customize toolbar buttons in Kendo UI image editor with HTML attributes? Customize toolbar buttons in an image editor by setting HTML attributes such as id, class, data-* attributes, title tags, and ARIA roles to control styling, accessibility, behavior, and metadata for buttons. Configure button elements with key-value pairs to add custom identifiers, CSS classes for design, data attributes for binding or scripting, tooltips for user guidance, and ARIA labels to enhance screen reader support and overall interaction within the image editing toolbar. Enable fine-tuned control over button appearance, accessibility features, and data integration on toolbar items through customizable HTML attribute settings during initialization or runtime.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    text: "Custom Button", 
                    attributes: { 
                        "data-role": "custom-tool",
                        "title": "Custom tooltip",
                        "class": "my-custom-class"
                    },
                    click: function() { console.log("Custom button clicked"); }
                }
            ]
        }
    });
    </script>

### toolbar.items.enable `Boolean` *(default: true)*
Specifies whether the control is initially enabled or disabled. Default value is "true".


<div class="meta-api-description">
How to disable specific tools in Kendo UI ImageEditor on initialization? Control whether specific toolbar buttons or features are active, enabled, or disabled on initialization within an image editing interface, allowing you to set interactive states like toggling tools, enabling or disabling editing options, configuring toolbar item availability, customizing interface controls, activating or deactivating buttons, managing default tool states, and adjusting user access to specific image manipulation commands during setup or configuration.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Enabled Button", enable: true, click: function() { console.log("Enabled clicked"); } },
                { text: "Disabled Button", enable: false, click: function() { console.log("Disabled clicked"); } }
            ]
        }
    });
    </script>

### toolbar.items.hidden `Boolean` *(default: false)*
Determines if a button is visible or hidden. By default buttons are visible.


<div class="meta-api-description">
How do I hide specific buttons from the Kendo UI image editor toolbar? Control the visibility and display of individual toolbar buttons or actions within an image editing interface by enabling, disabling, hiding, or showing specific controls based on user interaction, conditional logic, or initialization settings; configure which editing features, buttons, or tools appear or remain hidden on the toolbar to customize accessibility, streamline the user interface, and dynamically manage tool availability according to context or user roles.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Visible Button", hidden: false, click: function() { console.log("Visible clicked"); } },
                { text: "Hidden Button", hidden: true, click: function() { console.log("Hidden clicked"); } }
            ]
        }
    });
    </script>

### toolbar.items.spriteCssClass `String`
Defines a CSS class (or multiple classes separated by spaces) which will be used for button icon.


<div class="meta-api-description">
How do I customize the icon of an image editor toolbar button in Kendo UI? Set or customize the toolbar button icon in the image editor by applying one or more CSS classes, including icon fonts, sprite CSS classes, or custom styles to control and style the button appearance, enabling flexible icon presentation, visual customization, and user interface theming through class-based icon definitions or CSS sprite usage.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    text: "Custom Icon", 
                    spriteCssClass: "my-custom-icon k-icon",
                    click: function() { console.log("Custom icon clicked"); }
                }
            ]
        }
    });
    </script>

### toolbar.items.imageUrl `String`
If set, the ToolBar will render an image with the specified URL in the button.


<div class="meta-api-description">
How to change the icon for the image URL button in Kendo UI Image Editor? Set or customize a toolbar button icon by providing a direct URL to an image, allowing control over the button’s appearance with a custom graphic loaded from a web address, enabling display of user-defined icons, external images, or hosted assets in the toolbar; configure, change, or override the button visuals by specifying the image source link, supporting scenarios such as branding, theming, or personalized toolbar item visuals in image editing interfaces.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    text: "Custom Image", 
                    imageUrl: "/images/custom-icon.png",
                    click: function() { console.log("Custom image button clicked"); }
                }
            ]
        }
    });
    </script>

### toolbar.items.showIcon `String` *(default: "both")*
Specifies where the button icon will be displayed. Possible values are: "toolbar", "overflow" or "both" (default).


<div class="meta-api-description">
How to configure icon display in Kendo UI ImageEditor toolbar? Configure the display and placement of toolbar item icons within the image editor’s user interface, enabling options to show icons directly on the main toolbar for quick access, inside the overflow or dropdown menu for cleaner layouts, or simultaneously in both locations for maximum visibility and user convenience. Control icon visibility settings to customize how action buttons appear, toggle icons between toolbar and overflow, manage icon presence in compact or expanded toolbar states, and set preferences for UI clarity and usability in image editing toolbars, including showing or hiding icons depending on menu context or available space.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Toolbar Icon", icon: "crop", showIcon: "toolbar" },
                { text: "Overflow Icon", icon: "resize", showIcon: "overflow" },
                { text: "Both", icon: "save", showIcon: "both" }
            ]
        }
    });
    </script>

### toolbar.items.icon `String|Object`
Sets icon for the item. The icon should be one of the existing in the Kendo UI theme sprite.


Set this option to an icon descriptor such as `{ name: "gear", variant: "outline" }`. The `variant` can be `outline`, `solid`, or `duotone`; it applies to SVG rendering and is ignored for font icons.

<div class="meta-api-description">
How do I customize the icon for specific toolbar buttons in a Kendo UI Image Editor? Customize or control the icon displayed on toolbar buttons in an image editing interface by selecting or setting specific sprite icons from a predefined Kendo UI theme collection; configure the toolbar item’s appearance by assigning icon names that correspond to available theme sprites, enabling developers to define, change, or specify visual symbols for editor tools such as crop, rotate, zoom, or other actions using standardized icon sets within the user interface.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Crop", icon: "crop", command: "crop" },
                { text: "Resize", icon: "resize", command: "resize" },
                { text: "Save", icon: "save", command: "save" }
            ]
        }
    });
    </script>

### toolbar.items.icon.name `String`

The name of the SVG icon.

<div class="meta-api-description">
How do I set an SVG icon name in a Kendo UI component configuration? Specify the icon identifier, name, or visual symbol to render in a button, item, command, action, or other customizable UI element, controlling which SVG graphic appears while configuring component iconography and interface actions.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Crop", icon: { name: "crop" }, command: "crop" },
                { text: "Resize", icon: { name: "resize" }, command: "resize" },
                { text: "Save", icon: { name: "save" }, command: "save" }
            ]
        }
    });
    </script>

### toolbar.items.icon.variant `String`

The SVG icon variant. Supported values are `outline`, `solid`, and `duotone`. The variant applies to SVG rendering and is ignored for font icons.

<div class="meta-api-description">
How do I choose an outline, solid, or duotone SVG icon style in a Kendo UI component? Configure the visual icon variant to render outlined, filled, or two-tone artwork for buttons, commands, items, and actions, controlling SVG icon appearance while preserving font icon behavior.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { text: "Crop", icon: { name: "crop", variant: "outline" }, command: "crop" },
                { text: "Resize", icon: { name: "resize", variant: "outline" }, command: "resize" },
                { text: "Save", icon: { name: "save", variant: "outline" }, command: "save" }
            ]
        }
    });
    </script>

### toolbar.items.id `String`
Specifies the ID of the button.


<div class="meta-api-description">
How do I assign a unique ID to each toolbar button in Kendo UI ImageEditor? Configure a unique identifier or ID for toolbar buttons within an image editing interface, enabling precise selection, referencing, or targeting of specific toolbar items through DOM queries, event handlers, CSS styling, automated testing, or scripting. This identifier helps control and manipulate individual toolbar elements programmatically, allowing customization, behavior binding, or styling by assigning a distinct ID value during the initialization or setup of the image editor’s toolbar. Whether needing a stable handle for UI automation, custom event attachment, or style overrides, setting a clear and unique button ID streamlines management and interaction with toolbar controls.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            items: [
                { 
                    id: "customTool",
                    text: "Custom Tool", 
                    click: function() { 
                        console.log("Button with ID 'customTool' clicked"); 
                    }
                }
            ]
        }
    });
    </script>

### toolbar.click `Function`

Fires when the user clicks a command button. [Toolbar Events](/api/ui/toolbar#events).


<div class="meta-api-description">
How to handle button clicks in Kendo UI ImageEditor toolbar? Capture and respond to toolbar button clicks, command activations, or user interactions within an image editing interface by attaching event handlers that trigger when toolbar buttons are pressed, clicked, or selected. Enable, set up, or configure listeners for toolbar commands to handle user input, customize responses to tool activations, intercept toolbar actions, or implement custom behavior during image editing workflows. Support event-driven handling for toolbar interactions, button press events, command triggers, and UI controls in the editing toolbar area.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            click: function(e) {
                console.log("Toolbar button clicked:", e.id);
            }
        }
    });
    </script>

### toolbar.close `Function`

Fires when the SplitButton's popup closes. [Toolbar Events](/api/ui/toolbar#events).


<div class="meta-api-description">
How can I handle close events for image editor toolbar dropdowns with Kendo UI? Detect and respond to closing actions of toolbar dropdown menus or popup panels within image editing toolbars, enabling control over user interface updates, state synchronization, and triggering follow-up logic upon closing split buttons or dropdown toolbars. Capture toolbar popup close events to execute custom functions, handle UI refreshes, manage synchronization across components, or automate subsequent processes when image editor toolbar menus or split button dropdowns are dismissed. Enable event handling for the closure of expandable toolbar menus to facilitate state management, interface adjustments, and responsive behavior in image editing environments.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            close: function(e) {
                console.log("Toolbar popup closed:", e.target);
            }
        }
    });
    </script>

### toolbar.open `Function`

Fires when the Split Button's popup opens. [Toolbar Events](/api/ui/toolbar#events).


<div class="meta-api-description">
How can I dynamically update the image editor's toolbar when its popup opens? Detect, respond to, or execute custom code when the image editor’s toolbar split-button menu or popup becomes visible or opens, enabling dynamic interface updates, loading or modifying menu items on the fly, triggering analytics tracking, managing UI changes, customizing popup behavior, and capturing toolbar interaction events related to the popup’s appearance or state change.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            open: function(e) {
                console.log("Toolbar popup opened:", e.target);
            }
        }
    });
    </script>

### toolbar.toggle `Function`

Fires when the user changes the checked state of a toggle button. [Toolbar Events](/api/ui/toolbar#events).


<div class="meta-api-description">
How can I detect when a toggle button is switched on/off in Kendo UI image editor's toolbar? Capture and respond to changes in toggle buttons within the image editor’s toolbar, enabling detection of when a user switches toggle states on or off, to control features, activate or deactivate tools, update interface elements, save preferences, or trigger custom logic based on toolbar toggle interactions and state transitions.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            toggle: function(e) {
                console.log("Toolbar button toggled:", e.id, "checked:", e.checked);
            }
        }
    });
    </script>

### toolbar.overflow `Object`
Specifies [`Toolbar.overflow`](/api/ui/toolbar/configuration/overflow) configuration for the toolbar.


<div class="meta-api-description">
How do I configure overflow behavior for toolbar buttons in Kendo UI Image Editor? Adjust and customize how toolbar buttons and controls are handled when there isn’t enough space, including options to show overflow items in a popup menu, collapse them into a separate area, or use responsive breakpoints to dynamically manage toolbar layout and excess icons. Enable configuration for managing toolbar item behavior under limited space, control how extra or hidden tools appear, toggle between overflow popup or collapse modes, and optimize toolbar responsiveness and usability in image editing interfaces.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            overflow: {
                mode: "scroll",
                scrollButtons: "visible"
            }
        }
    });
    </script>


### toolbar.overflow.mode `String` *(default: "menu")*

Defines the overflow mode. The available options are:
- `"menu"` — Moves overflowing items into a dropdown menu.
- `"scroll"` — Keeps items visible and enables horizontal scrolling.
- `"section"` — Groups items into collapsible sections.
- `"none"` — Disables overflow handling; items may be cut off.


<div class="meta-api-description">
How do I configure the toolbar in Kendo UI Image Editor to handle overflow when there's not enough space? Configure how toolbar buttons behave when there isn’t enough space by controlling overflow handling modes such as collapsing extra tools into a dropdown menu, enabling horizontal scroll to keep all items visible, grouping controls into expandable or collapsible sections for better organization, or disabling overflow management which may cause some icons or buttons to be clipped or hidden. Adjust toolbar overflow behavior to optimize usability when tool items exceed available width, allowing you to set scrolling, dropdown menus, collapsible groups, or no overflow strategies for responsive interfaces and tool accessibility in image editing environments.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            overflow: {
                mode: "scroll"
            }
        }
    });
    </script>


### toolbar.overflow.scrollButtons `String` *(default: "auto")*

Defines the visibility of scroll buttons when `mode` is `"scroll"`. The available options are:
- `"auto"` — Displays scroll buttons only when needed.
- `"hidden"` — Hides the scroll buttons at all times.
- `"visible"` — Always shows the scroll buttons.


<div class="meta-api-description">
How to configure image editor toolbar scroll buttons in Kendo UI for jQuery? Control the display and behavior of overflow navigation buttons in the image editor toolbar when scrolling mode is active, enabling configuration to always show, hide, or automatically reveal scroll controls for managing toolbar items that extend beyond the visible area, useful for customizing user interface navigation, improving accessibility, or adjusting toolbar responsiveness during horizontal overflow scenarios.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            overflow: {
                mode: "scroll",
                scrollButtons: "visible"
            }
        }
    });
    </script>


### toolbar.overflow.scrollButtonsPosition `String` *(default: "split")*

Defines the placement of scroll buttons. The available options are:
- `"split"` — Scroll buttons appear at both ends of the toolbar.
- `"start"` — Scroll buttons appear only at the start of the toolbar.
- `"end"` — Scroll buttons appear only at the end of the toolbar.


<div class="meta-api-description">
How do I customize the placement of scroll buttons in Kendo UI Image Editor toolbars when there's overflow? Control the placement of scroll buttons in toolbars that overflow when toolbar items exceed visible space, enabling customization of navigation controls by positioning scroll arrows or buttons either at the beginning, at the end, or split across both sides of the toolbar for efficient horizontal scrolling and better user interface management, allowing developers to set or configure the direction and availability of scroll controls, adjust toolbar overflow navigation behavior, or decide where users can interact with scroll features to browse hidden toolbar content.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            overflow: {
                mode: "scroll",
                scrollButtonsPosition: "end"
            }
        }
    });
    </script>


### toolbar.overflow.scrollDistance `Number` *(default: 50)*

Specifies the distance (in pixels) the toolbar scrolls when a scroll button is clicked.


<div class="meta-api-description">
How do I adjust the horizontal scroll step distance in Kendo UI ImageEditor's toolbar? Adjust or configure the horizontal scroll step distance to control how far toolbar items shift when navigating through overflowed toolbar buttons, enabling customization of scroll increments in pixels for faster scrolling or precise, smaller movements when clicking navigation arrows. Set or modify the scroll distance to manage horizontal toolbar scrolling speed and responsiveness, fine-tuning the amount the toolbar content shifts with each scroll button press to enhance usability and navigation of toolbar elements when they exceed the visible area.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            overflow: {
                mode: "scroll",
                scrollDistance: 100
            }
        }
    });
    </script>


### toolbar.overflowClose `Function`

Fires when the overflow popup container is about to close. [Toolbar Events](/api/ui/toolbar#events).


<div class="meta-api-description">
How to handle closing of image editor toolbar overflow menu in Kendo UI for jQuery? Detect and handle events when a toolbar overflow menu or popup is closing within an image editing interface, enabling developers to trigger actions like saving state, running cleanup tasks, updating UI elements, executing pre-close logic, or responding to user interactions before the overflow panel disappears, supporting event-driven control over menu visibility, popup lifecycle, and dynamic UI updates during toolbar overflow scenarios.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            overflowClose: function(e) {
                console.log("Overflow popup is closing");
            }
        }
    });
    </script>

### toolbar.overflowOpen `Function`

Fires when the overflow popup container is about to open. [Toolbar Events](/api/ui/toolbar#events).


<div class="meta-api-description">
How to customize the content of an ImageEditor toolbar overflow menu before it opens? Detect, capture, or handle the event triggered just before a toolbar overflow menu, popup, or dropdown opens in an image editing interface, enabling you to customize or modify the popup content dynamically, adjust positioning, update component state, inject additional UI elements, track user interactions, or apply accessibility improvements and custom logic prior to the overflow panel becoming visible or active.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        toolbar: {
            overflowOpen: function(e) {
                console.log("Overflow popup is opening");
            }
        }
    });
    </script>

### messages `Object`
Defines the text of the localizable UI parts of the ImageEditor.


<div class="meta-api-description">
How do I customize the UI text in Kendo UI's ImageEditor component? Customize and configure localized user interface text strings and messages within the image editing tool, enabling control over language-specific labels, prompts, and interface elements related to file management and editing workflows. Adjust, set, or override default UI text to support various languages, localization needs, translations, and regional wording for menus, buttons, tooltips, and file handling messages in the image editor environment. Enable customized language packs, internationalization options, or adjust text content to fit specific localization scenarios, user preferences, or application contexts dealing with image editing and file management components.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
        $("#imageEditor").kendoImageEditor({
            messages: {
                toolbar: {
                    open: "Open Image",
                    save: "Save Image",
                    undo: "Undo",
                    redo: "Redo",
                    crop: "Crop",
                    resize: "Resize",
                    zoomIn: "Zoom In",
                    zoomOut: "Zoom Out",
                    zoomDropdown: "Zoom options",
                    zoomFit: "Fit",
                    zoomFill: "Fill"
                },
                panes: {
                    crop: {
                        title: "Crop",
                        aspectRatio: "Aspect Ratio",
                        aspectRatioItems: {
                            "originalRatio": "Original",
                            "1:1": "1:1",
                            "3:2": "3:2",
                            "4:3": "4:3",
                            "5:4": "5:4",
                            "7:5": "7:5",
                            "16:9": "16:9",
                            "custom": "Custom"
                        },
                        orientation: "Orientation",
                        portrait: "Portrait",
                        landscape: "Landscape"
                    },
                    resize: {
                        title: "Resize",
                        scaleUnit: "Scale Unit",
                        pixels: "Pixel",
                        percents: "Percentage"
                    }
                },
                common: {
                    width: "Width",
                    height: "Height",
                    cancel: "Cancel",
                    confirm: "Confirm",
                    apply: "Apply",
                    reset: "Reset",
                    lockAspectRatio: "Lock Aspect Ratio"
                },
                deleteAnnotation: {
                    title: "Delete annotation",
                    text: "You are about to delete this annotation.",
                    cancel: "Cancel",
                    confirm: "Delete"
                }
            }
        });
    </script>

### messages.sidebarTools `String` *(default: "Tools")*
Defines the accessible label of the sidebar tools group. Default sidebar button labels use the corresponding `messages.panes` titles; custom sidebar items retain their configured `text`.

<div class="meta-api-description">
How can I localize the ImageEditor sidebar toolbar accessible name? Configure the sidebar tools group label for screen readers, translate the image editing tools navigation, and customize the accessible name of the sidebar separately from its button labels.
</div>

#### Example - localize the sidebar tools label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            sidebarTools: "Image tools"
        }
    });
    </script>

### messages.toolbar `Object`
Defines the localization messages for the toolbar.


<div class="meta-api-description">
How to customize toolbar button labels in Kendo UI Image Editor? Customize and localize the toolbar button labels, tooltips, and messages to support different languages, configure internationalized text for image editing controls, set custom names and hints for toolbar actions in the image editor interface, enable multilingual support for toolbar elements, adjust UI text for better accessibility and user guidance, provide translated strings for editing tools, and control the display text for toolbar icons and functions in the image editing component.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                open: "Öppna bild",
                save: "Spara bild",
                undo: "Ångra",
                redo: "Gör om"
            }
        }
    });
    </script>

### messages.toolbar.open `String` *(default: "Open Image")*
Defines the localization tool.


<div class="meta-api-description">
How do I customize the label for the open button in Kendo UI ImageEditor toolbar? Set or customize the label text, caption, or tooltip for the open button in an image editor toolbar, enabling localization, translation, or modification of the open command's displayed name; configure how the open tool prompt appears in different languages or customize its wording for accessibility, UI consistency, or user preference when users interact with the image import or file loading feature in graphical editing interfaces.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                open: "Öppna bild"
            }
        }
    });
    </script>

### messages.toolbar.save  `String` *(default: "Save Image")*
Defines the localization tool.


<div class="meta-api-description">
How do I change the save button label in Kendo UI ImageEditor toolbar? Customize, translate, or localize the save button label on the image editing toolbar, control the displayed text for saving images, set the toolbar’s save action wording, modify or configure the save prompt, adjust the save button caption language, enable different save button texts for various locales, change save button display text, personalize the save option label, and manage the save control wording on the image editing interface to match user language preferences or application localization needs.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                save: "Spara bild"
            }
        }
    });
    </script>

### messages.toolbar.undo  `String` *(default: "Undo")*
Defines the localization tool.


<div class="meta-api-description">
How to customize undo button label in Kendo UI ImageEditor toolbar? Control and customize the undo button label in the image editor toolbar by setting or translating the localized text for the undo command, enabling developers to configure, rename, or internationalize the undo action's display text in user interfaces, ensuring that undo functionality is clearly communicated in different languages and tailored to various localization, translation, or user preference needs within image editing toolbars.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                undo: "Ångra"
            }
        }
    });
    </script>

### messages.toolbar.redo  `String` *(default: "Redo")*
Defines the localization tool.


<div class="meta-api-description">
How do I customize the redo button in Kendo UI ImageEditor's toolbar? Configure, customize, or set the localized text, label, caption, or tooltip for the redo button in the image editing toolbar, enabling translation, internationalization, or language adaptation of the redo control, undo reversal action, or command in the editor interface to match different languages, locales, or user preferences for toolbar button naming and descriptions.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                redo: "Gör om"
            }
        }
    });
    </script>

### messages.toolbar.crop  `String` *(default: "Crop")*
Defines the localization tool.


<div class="meta-api-description">
How do I customize the crop button label in Kendo UI ImageEditor's toolbar? Configure and customize the crop button label in the image editing toolbar by setting localized text or translations for the crop tool. Enable control over the crop icon's tooltip, caption, or button title across different languages and regional settings. Adjust or override the crop control's displayed text in the toolbar to match custom UI terminology, internationalization needs, or accessibility requirements. Support changing the crop action name shown on image editing toolbars to align with localized user interfaces and multilingual applications.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                crop: "Beschneiden"
            }
        }
    });
    </script>

### messages.toolbar.resize  `String` *(default: "Resize")*
Defines the localization tool.


<div class="meta-api-description">
How can I customize the resize button label in Kendo UI ImageEditor? Customize or translate the resize button labels, prompts, notifications, and tooltips in the image editing toolbar to match different languages or regional settings, enabling localization, internationalization, or multi-language support for interface resize controls, including adjusting UI text for resize actions, configuring messages shown during image resizing, and tailoring user-facing resize tool feedback and instructions across diverse localization scenarios.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                resize: "Größe ändern"
            }
        }
    });
    </script>

### messages.toolbar.zoomIn  `String` *(default: "Zoom In")*
Defines the localization tool.


<div class="meta-api-description">
How do I change the label for the zoom in button in Kendo UI ImageEditor? Customize, translate, or localize the zoom in button label, tooltip, or text appearing on the image editing toolbar to support multiple languages, user interfaces, accessibility, or UI customization for zoom controls, magnification features, scaling buttons, or user prompts related to enlarging the image view within image editors or photo editing tools.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                zoomIn: "Vergrößern"
            }
        }
    });
    </script>

### messages.toolbar.zoomOut  `String` *(default: "Zoom Out")*
Defines the localization tool.


<div class="meta-api-description">
How do I change the label for the zoom out button in Kendo UI ImageEditor toolbar? Customize, translate, or configure the zoom out button label and tooltip text on the image editor toolbar, enabling localized or personalized display for zoom out controls, adjusting interface language, setting clear tooltips for zooming out functionality, adapting zoom out descriptions in different languages, modifying or overriding default zoom out button titles, and tailoring zoom out UI text for better user understanding and accessibility.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                zoomOut: "Verkleinern"
            }
        }
    });
    </script>

### messages.toolbar.zoomDropdown  `String` *(default: "Zoom options")*
Defines the localization tool.


<div class="meta-api-description">
How do I customize zoom dropdown menu messages in Kendo UI ImageEditor? Customize, translate, or localize the zoom control labels and text within the image editing toolbar, enabling setting, configuring, or adapting zoom dropdown menu messages and options for different languages, regional preferences, user interfaces, or accessibility needs in the image editing environment.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                zoomDropdown: "Zoom-Optionen"
            }
        }
    });
    </script>

### messages.toolbar.zoomFit  `String` *(default: "Fit")*
Defines the text of the zoom list item that fits the image to the canvas area. The zoom input displays this text while the Fit zoom is active.


<div class="meta-api-description">
How do I customize the Fit zoom option label in Kendo UI ImageEditor's toolbar? Customize, translate, or localize the Fit item of the zoom list and the text the zoom input shows while the image is fitted to the canvas area, set the wording of the fit to screen zoom mode, and adapt the zoom options for different languages.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                zoomFit: "Einpassen"
            }
        }
    });
    </script>

### messages.toolbar.zoomFill  `String` *(default: "Fill")*
Defines the text of the zoom list item that fills the canvas area with the image. The zoom input displays this text while the Fill zoom is active.


<div class="meta-api-description">
How do I customize the Fill zoom option label in Kendo UI ImageEditor's toolbar? Customize, translate, or localize the Fill item of the zoom list and the text the zoom input shows while the image fills the canvas area, set the wording of the fill screen zoom mode, and adapt the zoom options for different languages.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                zoomFill: "Ausfüllen"
            }
        }
    });
    </script>

### messages.toolbar.zoomActualSize  `String`
Defines the localization tool.

> **Note:** This property is deprecated and is not displayed. The zoom list offers a `100%` item instead.


<div class="meta-api-description">
How do I customize the "zoom to actual size" button label in Kendo UI ImageEditor's toolbar? Customize, set, or localize the zoom-to-actual-size button label on an image editor’s toolbar to control the display text shown when users want to view the image at 100% scale, enabling translation, language customization, or adjustments to the zoom reset functionality text for different locales, UI configurations, or accessibility purposes.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                zoomActualSize: "Tatsächliche Größe anzeigen"
            }
        }
    });
    </script>

### messages.toolbar.zoomFitToScreen  `String`
Defines the localization tool.

> **Note:** This property is deprecated. Use the [`messages.toolbar.zoomFit`](/api/ui/imageeditor/configuration/messages#messagestoolbarzoomfit) configuration instead. When `zoomFit` is not customized, a set `zoomFitToScreen` value is used as the text of the Fit zoom item.


<div class="meta-api-description">
How do I customize the "Zoom to fit screen" label in Kendo UI Image Editor toolbar? Customize the zoom-to-fit functionality label and tooltip text in the image editing toolbar for localization, translation, or renaming purposes, enabling control over the user interface wording related to fitting images to screen view, scaling display to fit window, zoom adjustment descriptions, and user guidance on zoom fitting actions within image editing tools.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            toolbar: {
                zoomFitToScreen: "An Bildschirm anpassen"
            }
        }
    });
    </script>

### messages.panes `Object`
Defines the localization Pane tools.


<div class="meta-api-description">
How can I translate and customize tool names in Kendo UI ImageEditor? Configure, customize, and translate user interface pane labels, tooltips, prompts, and messages within the image editing environment to support multiple languages, enable localization of editing panel texts, adapt UI terminology, set custom display text for image editor sections, and control how tool names and notifications appear in different language contexts or regional settings.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    title: "Bild zuschneiden"
                },
                resize: {
                    title: "Bildgröße ändern"
                }
            }
        }
    });
    </script>

### messages.panes.crop `Object`
Defines the localization for the crop pane.


<div class="meta-api-description">
How to customize crop pane messages in Kendo UI ImageEditor? Customize, translate, or localize user interface text and labels related to the cropping functionality within an image editing tool, including crop pane messages, prompts, instructions, and button labels, enabling multilingual support and adaptation of crop-related UI elements for different languages or dialects in image manipulation software.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    title: "Bild zuschneiden",
                    aspectRatio: "Seitenverhältnis",
                    orientation: "Ausrichtung"
                }
            }
        }
    });
    </script>

### messages.panes.crop.title  `String` *(default: "Crop")*
Defines the localization for the crop pane field.


<div class="meta-api-description">
How do I customize the title in Kendo UI ImageEditor's crop pane? Set or customize the text label, heading, or title shown on the crop section or cropping interface of an image editor, enabling localization, translation, or modification of the cropping pane’s header to match different languages, user preferences, or UI themes for clear identification of the crop tool or pane within image editing workflows.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    title: "Bild zuschneiden"
                }
            }
        }
    });
    </script>

### messages.panes.crop.aspectRatio  `String` *(default: "Aspect Ratio")*
Defines the localization for the crop pane field.


<div class="meta-api-description">
How do I customize the aspect ratio label in Kendo UI's ImageEditor? Customize, translate, or set the label text for the aspect ratio indicator within image cropping tools, configure the display name for crop ratio controls, localize or rename the aspect-ratio description shown in photo editors, adjust the terminology for crop pane ratio settings, modify or provide language-specific text for the crop area's width-to-height ratio label, control how aspect ratio options are presented in image editing interfaces, update the wording for aspect ratio prompts during cropping operations, tailor captions or messages related to crop sizing proportions, and adapt the aspect ratio label for different languages or user preferences in image editing applications.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    aspectRatio: "Seitenverhältnis"
                }
            }
        }
    });
    </script>

### messages.panes.crop.aspectRatioItems `Object`
Defines the localization for the aspect ratio presets of the crop pane. The object keys are the preset values and the object values are the displayed texts. The crop pane displays the `"originalRatio"` ("Original"), `"1:1"` ("1:1"), `"3:2"` ("3:2"), `"4:3"` ("4:3"), `"5:4"` ("5:4"), `"7:5"` ("7:5"), `"16:9"` ("16:9"), and `"custom"` ("Custom") presets in this order. Keys of other presets are ignored. The `"custom"` preset allows free-form cropping. In Portrait orientation, the pane swaps the numbers of the ratio texts, for example, `16:9` is displayed as `9:16`.


<div class="meta-api-description">
How do I customize the labels for aspect ratio options in the Kendo UI image editor crop tool? Customize and localize the labels for aspect ratio options in the crop tool of an image editor, enabling control over the display text for different preset or custom crop proportions, ratio selections, or fixed dimension choices, supporting internationalization, language translation, and tailored user interface configurations for crop pane aspect ratios.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    aspectRatioItems: {
                        "originalRatio": "Ursprünglich",
                        "1:1": "1:1 (Quadrat)",
                        "16:9": "16:9 (Breitbild)",
                        "custom": "Benutzerdefiniert"
                    }
                }
            }
        }
    });
    </script>

### messages.panes.crop.aspectRatioItems.originalRatio  `String` *(default: "Original")*
Defines the localization for the crop pane originalRatio field.


<div class="meta-api-description">
How to customize original aspect ratio label in Kendo UI Image Editor? Customize and localize the label or text that represents the original aspect ratio in image cropping tools, enabling control over how the default crop ratio, native width-to-height proportions, or initial image dimensions are displayed in crop interfaces. Adjust, configure, or set the terminology for original, native, or unchanged aspect ratios when cropping images, supporting internationalization, user interface text customization, and precise labeling of the image’s inherent size ratio during editing workflows. This covers scenarios where developers need to alter, translate, or define the wording that indicates the image’s original width-to-height ratio within crop pane controls or aspect ratio selection menus.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
        $("#imageEditor").kendoImageEditor({
            messages: {
                panes: {
                    crop: {
                        aspectRatioItems: {
                            "originalRatio": "Original",
                            "1:1": "1:1",
                            "3:2": "3:2",
                            "4:3": "4:3",
                            "5:4": "5:4",
                            "7:5": "7:5",
                            "16:9": "16:9",
                            "custom": "Custom"
                        }
                    }
                }
            }
        });
    </script>

### messages.panes.crop.aspectRatioItems.custom `String` *(default: "Custom")*

Defines the text of the Custom preset in the Aspect Ratio list of the Crop pane that allows free-form cropping.


<div class="meta-api-description">
How do I translate the Custom aspect ratio option in the Kendo UI ImageEditor crop tool? Customize or localize the label of the free-form crop preset that removes the fixed width-to-height proportion, rename the custom ratio tile in the crop pane, and set language-specific wording for unconstrained cropping.
</div>

#### Example - customize the Custom aspect ratio text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    aspectRatioItems: {
                        custom: "Benutzerdefiniert"
                    }
                }
            }
        }
    });
    </script>

### messages.panes.crop.orientation  `String` *(default: "Orientation")*
Defines the localization for the crop pane field.


<div class="meta-api-description">
How do I customize the crop orientation label in Kendo UI ImageEditor? Customize or translate the label text for the crop tool’s orientation setting within image editing interfaces, enabling localization and display of orientation options such as landscape, portrait, or rotated crop directions across various languages and regions. Adjust, configure, or set the orientation descriptor in cropping UI panes to match localized terminology, support internationalization, and ensure users see appropriate orientation labels in their preferred language during image cropping activities.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    orientation: "Ausrichtung"
                }
            }
        }
    });
    </script>

### messages.panes.crop.portrait  `String` *(default: "Portrait")*
Defines the localization for the crop pane field.


<div class="meta-api-description">
How do I change the label for the portrait crop option in Kendo UI ImageEditor? Customize, translate, or set the label text for the portrait option in the image cropping section, enabling localization or language-specific display of the crop tool's portrait mode title, field name, or prompt within the image editor's user interface.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    portrait: "Hochformat"
                }
            }
        }
    });
    </script>

### messages.panes.crop.landscape  `String` *(default: "Landscape")*
Defines the localization for the crop pane field.


<div class="meta-api-description">
How do I localize the crop mode option in Kendo UI ImageEditor for landscape orientation? Set or customize the display text, label, or localization string for the landscape crop mode option within the image cropping tool, enabling tailored language, translations, or user interface wording for cropping images in landscape orientation, adjusting how the crop pane presents or names the landscape aspect ratio option, modifying UI text to support different languages or branding in image editing crop settings.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                crop: {
                    landscape: "Querformat"
                }
            }
        }
    });
    </script>

### messages.panes.resize `Object`
Defines the localization for the resize pane.


<div class="meta-api-description">
How do I customize the text for the resize controls in the Kendo UI ImageEditor? Customize and translate the text labels, prompts, and messages displayed in the image editing interface specifically for resizing controls, enabling localization and adjustment of resize dialog content, captions, button texts, and user interface strings related to image dimensions, scale adjustments, pixel size inputs, and resizing options within an image editing tool.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                resize: {
                    title: "Bildgröße ändern",
                    scaleUnit: "Maßeinheit",
                    pixels: "Pixel",
                    percents: "Prozent"
                }
            }
        }
    });
    </script>

### messages.panes.resize.title  `String` *(default: "Resize")*
Defines the localization for the resize pane field.


<div class="meta-api-description">
How do I customize the title of the resize panel in Kendo UI's Image Editor? Customize or translate the title text shown on the resize panel within the image editing interface, enabling control over the label displayed when adjusting dimensions, width, height, or scaling options. Adjust or define the localization, language, or wording for the resize pane header to fit different languages, user preferences, or interface branding in image editing tools. Set or configure the pane’s title for resize controls to match application context, accessibility standards, or internationalization requirements across various image modification workflows.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                resize: {
                    title: "Bildgröße ändern"
                }
            }
        }
    });
    </script>

### messages.panes.resize.scaleUnit  `String` *(default: "Scale Unit")*
Defines the localization for the label of the scale unit selector in the resize pane.


<div class="meta-api-description">
How do I translate the scale unit label in the Kendo UI ImageEditor resize pane? Localize or rename the label of the unit switch that toggles between pixels and percents when resizing, customize the measurement unit caption shown above the resize mode selector, and set translated wording for choosing absolute or relative image scaling.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                resize: {
                    scaleUnit: "Maßeinheit"
                }
            }
        }
    });
    </script>

### messages.panes.resize.pixels  `String` *(default: "Pixel")*
Defines the localization for the resize pane field.


<div class="meta-api-description">
How to customize the label text for the pixel input field in Kendo UI ImageEditor resize pane? Customize or localize the label text for the pixel input field in the resize pane of an image editor, enabling control over how the unit "pixels" is displayed, translated, or presented in different languages or regions, including modifying, setting, or configuring the pixel measurement term shown during image resizing operations.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                resize: {
                    pixels: "Pixel"
                }
            }
        }
    });
    </script>

### messages.panes.resize.percents  `String` *(default: "Percentage")*
Defines the localization for the resize pane field.


<div class="meta-api-description">
How to customize percentage labels for resizing dimensions in Kendo UI ImageEditor? Customize, configure, or set the displayed percentage labels for resizing dimensions within an image editing interface, enabling localization, translation, or adjustment of size indicators during scaling operations, including modifying how percent values are shown in resize controls or panes to match different languages, regional formats, or user preferences for intuitive size adjustment feedback.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                resize: {
                    percents: "Prozent"
                }
            }
        }
    });
    </script>

### messages.panes.resize.widthShort  `String` *(default: "W")*

Defines the abbreviated width label of the size tooltip that the Resize pane displays at the top-left corner of the image. The tooltip shows the output size in pixels, for example, `W: 960`.


<div class="meta-api-description">
How do I localize the width label of the resize size tooltip in Kendo UI ImageEditor? Translate or customize the short width caption shown next to the live output pixel width while the image is resized with the canvas handles or the Width and Height fields.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                resize: {
                    widthShort: "B"
                }
            }
        }
    });
    </script>

### messages.panes.resize.heightShort  `String` *(default: "H")*

Defines the abbreviated height label of the size tooltip that the Resize pane displays at the top-left corner of the image. The tooltip shows the output size in pixels, for example, `H: 640`.


<div class="meta-api-description">
How do I localize the height label of the resize size tooltip in Kendo UI ImageEditor? Translate or customize the short height caption shown next to the live output pixel height while the image is resized with the canvas handles or the Width and Height fields.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                resize: {
                    heightShort: "Hoe"
                }
            }
        }
    });
    </script>

### messages.panes.rotate `Object`

Defines localization messages for the Rotate and Flip tool pane.


<div class="meta-api-description">
How do I translate rotate and flip labels in Kendo UI ImageEditor? Localize rotation tool strings, translate rotate right, rotate left, flip horizontal, and flip vertical options, customize wording for rotation angle controls, and set localized text for image orientation tools.
</div>

#### Example - localize rotate pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    title: "Drehung",
                    rotation: "Winkel",
                    rotateRight: "Rechts drehen",
                    rotateLeft: "Links drehen",
                    flipHorizontal: "Horizontal spiegeln",
                    flipVertical: "Vertikal spiegeln",
                    rotateOptions: "Drehoptionen",
                    flipOptions: "Spiegeloptionen"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.title `String` *(default: "Rotate")*

Defines the title of the Rotate pane.


<div class="meta-api-description">
How do I change the title of the Rotate pane in Kendo UI ImageEditor? Customize or translate the heading of the rotate and flip panel, localize the pane title displayed when the rotation tool is opened from the sidebar, and set the name shown for image orientation tools.
</div>

#### Example - customize the Rotate pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    title: "Drehen"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.rotation `String` *(default: "Rotation")*

Defines the label of the Rotation field in the Rotate pane that straightens the image by an angle from -45 to 45 degrees.


<div class="meta-api-description">
How do I translate the Rotation label in the ImageEditor Rotate pane? Customize the caption of the slider and numeric input that straighten or tilt the image by a small angle in degrees, localize the free rotation and straighten control, and set language-specific wording for image angle adjustments.
</div>

#### Example - customize the Rotation label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    rotation: "Winkel"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.rotateRight `String` *(default: "Rotate Right")*

Defines the accessible label and tooltip of the Rotate Right button in the Rotate pane that rotates the image by 90 degrees clockwise.


<div class="meta-api-description">
How do I translate the Rotate Right button in the Kendo UI ImageEditor Rotate pane? Customize the tooltip and accessible name of the button that turns the whole image 90 degrees clockwise, and localize quick rotation controls for screen readers.
</div>

#### Example - customize the Rotate Right button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    rotateRight: "Rechts drehen"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.rotateLeft `String` *(default: "Rotate Left")*

Defines the accessible label and tooltip of the Rotate Left button in the Rotate pane that rotates the image by 90 degrees counterclockwise.


<div class="meta-api-description">
How do I localize the Rotate Left button of the ImageEditor Rotate pane? Customize the tooltip and accessible label of the button that turns the whole image 90 degrees counterclockwise, and translate anticlockwise rotation commands.
</div>

#### Example - customize the Rotate Left button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    rotateLeft: "Links drehen"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.flipHorizontal `String` *(default: "Flip Horizontal")*

Defines the accessible label and tooltip of the Flip Horizontal toggle button in the Rotate pane that mirrors the image horizontally.


<div class="meta-api-description">
How do I translate the Flip Horizontal button in the ImageEditor Rotate pane? Customize the tooltip and accessible name of the toggle button that mirrors the image from left to right, and localize horizontal flip controls.
</div>

#### Example - customize the Flip Horizontal button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    flipHorizontal: "Horizontal spiegeln"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.flipVertical `String` *(default: "Flip Vertical")*

Defines the accessible label and tooltip of the Flip Vertical toggle button in the Rotate pane that mirrors the image vertically.


<div class="meta-api-description">
How do I localize the Flip Vertical button of the Kendo UI ImageEditor Rotate pane? Customize the tooltip and accessible label of the toggle button that mirrors the image upside down, and translate vertical flip controls.
</div>

#### Example - customize the Flip Vertical button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    flipVertical: "Vertikal spiegeln"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.rotateOptions `String` *(default: "Rotate Options")*

Defines the label of the field in the Rotate pane that contains the Rotate Right and Rotate Left buttons.


<div class="meta-api-description">
How do I localize the Rotate Options label in the ImageEditor Rotate pane? Translate or customize the caption of the group with the rotate right and rotate left buttons, set the label for 90 degree rotation controls, and adjust the wording of image rotation options for different languages.
</div>

#### Example - customize the Rotate Options label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    rotateOptions: "Drehoptionen"
                }
            }
        }
    });
    </script>

### messages.panes.rotate.flipOptions `String` *(default: "Flip Options")*

Defines the label of the field in the Rotate pane that contains the Flip Horizontal and Flip Vertical buttons.


<div class="meta-api-description">
How do I translate the Flip Options label in the ImageEditor Rotate pane? Customize the caption of the group with the flip horizontal and flip vertical toggle buttons, localize mirror image controls, and set language-specific wording for image flipping options.
</div>

#### Example - customize the Flip Options label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                rotate: {
                    flipOptions: "Spiegeloptionen"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments `Object`

Defines localization messages for the Color Adjustments tool pane.


<div class="meta-api-description">
How do I localize color adjustment slider labels in Kendo UI ImageEditor? Customize and translate labels for brightness, contrast, saturation, hue, exposure, blur, and opacity adjustments, configure internationalized text for photo adjustments, and set localized captions in the adjustments pane.
</div>

#### Example - localize adjustments pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    title: "Anpassungen",
                    brightness: "Helligkeit",
                    contrast: "Kontrast",
                    saturation: "Sättigung",
                    hue: "Farbton",
                    exposure: "Belichtung",
                    blur: "Unschärfe",
                    opacity: "Deckkraft"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.title `String` *(default: "Adjustments")*

Defines the title of the Adjustments pane.


<div class="meta-api-description">
How do I change the title of the Adjustments pane in Kendo UI ImageEditor? Customize or translate the heading of the color correction panel, localize the pane title shown when the adjustments tool is opened from the sidebar, and set the name displayed for photo tuning controls.
</div>

#### Example - customize the Adjustments pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    title: "Anpassungen"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.brightness `String` *(default: "Brightness")*

Defines the label of the Brightness slider and numeric input in the Adjustments pane.


<div class="meta-api-description">
How do I translate the Brightness label in the ImageEditor Adjustments pane? Customize the caption of the slider and numeric input that make the image lighter or darker, localize the brightness control, and set language-specific wording for lightness corrections.
</div>

#### Example - customize the Brightness label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    brightness: "Helligkeit"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.contrast `String` *(default: "Contrast")*

Defines the label of the Contrast slider and numeric input in the Adjustments pane.


<div class="meta-api-description">
How do I localize the Contrast label of the Kendo UI ImageEditor Adjustments pane? Customize the caption of the slider and numeric input that increase or reduce the difference between the light and dark areas of the image, and translate contrast correction controls.
</div>

#### Example - customize the Contrast label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    contrast: "Kontrast"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.saturation `String` *(default: "Saturation")*

Defines the label of the Saturation slider and numeric input in the Adjustments pane.


<div class="meta-api-description">
How do I translate the Saturation slider label in the ImageEditor? Customize the caption of the slider and numeric input that make the image colors more vivid or more muted, localize color intensity settings, and set custom wording for saturation adjustments.
</div>

#### Example - customize the Saturation label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    saturation: "Sättigung"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.hue `String` *(default: "Hue")*

Defines the label of the Hue slider and numeric input in the Adjustments pane.


<div class="meta-api-description">
How do I localize the Hue label in the Kendo UI ImageEditor Adjustments pane? Customize the caption of the slider and numeric input that shift the colors of the image around the color wheel, and translate hue or tint controls.
</div>

#### Example - customize the Hue label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    hue: "Farbton"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.exposure `String` *(default: "Exposure")*

Defines the label of the Exposure slider and numeric input in the Adjustments pane.


<div class="meta-api-description">
How do I translate the Exposure label of the ImageEditor Adjustments pane? Customize the caption of the slider and numeric input that simulate more or less light in the photo, localize exposure correction controls, and set language-specific wording.
</div>

#### Example - customize the Exposure label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    exposure: "Belichtung"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.blur `String` *(default: "Blur")*

Defines the label of the Blur slider and numeric input in the Adjustments pane.


<div class="meta-api-description">
How do I change the Blur label in the Kendo UI ImageEditor Adjustments pane? Customize the caption of the slider and numeric input that soften the whole image, localize the blur or soften control, and translate image smoothing settings.
</div>

#### Example - customize the Blur label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    blur: "Unschärfe"
                }
            }
        }
    });
    </script>

### messages.panes.adjustments.opacity `String` *(default: "Opacity")*

Defines the label of the Opacity slider and numeric input in the Adjustments pane.


<div class="meta-api-description">
How do I localize the Opacity label of the ImageEditor Adjustments pane? Customize the caption of the slider and numeric input that make the whole image more or less transparent, translate the transparency control, and set custom wording for image opacity.
</div>

#### Example - customize the Opacity label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                adjustments: {
                    opacity: "Deckkraft"
                }
            }
        }
    });
    </script>

### messages.panes.filters `Object`

Defines localization messages for the Filter presets tool pane.


<div class="meta-api-description">
How do I customize filter preset names in Kendo UI ImageEditor? Localize filter preset options such as Black and White, Greyscale, Sepia, Warm, Cold, Chrome, and Invert, translate photo effect titles, and configure internationalized labels for the filters panel.
</div>

#### Example - localize filter pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    title: "Filter",
                    none: "Keiner",
                    blackAndWhite: "Schwarz-Weiß",
                    greyscale: "Graustufen",
                    sepia: "Sepia",
                    warm: "Warm",
                    cold: "Kalt",
                    chrome: "Chrom",
                    invert: "Invertieren",
                    monochrome: "Monochrom",
                    colorTemperature: "Farbtemperatur und Stimmung",
                    colorReversal: "Farbumkehr"
                }
            }
        }
    });
    </script>

### messages.panes.filters.title `String` *(default: "Filters")*

Defines the title of the Filters pane.


<div class="meta-api-description">
How do I change the title of the Filters pane in Kendo UI ImageEditor? Customize or translate the heading of the photo filter presets panel, localize the pane title shown when the filters tool is opened from the sidebar, and set the name displayed for image effects.
</div>

#### Example - customize the Filters pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    title: "Filter"
                }
            }
        }
    });
    </script>

### messages.panes.filters.none `String` *(default: "None")*

Defines the text of the None thumbnail at the top of the Filters pane that removes the applied filter.


<div class="meta-api-description">
How do I translate the None filter option in the ImageEditor Filters pane? Customize the label of the thumbnail that clears the current photo effect and restores the original colors, and localize the no filter preset.
</div>

#### Example - customize the None filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    none: "Keiner"
                }
            }
        }
    });
    </script>

### messages.panes.filters.blackAndWhite `String` *(default: "Black and White")*

Defines the text of the Black and White thumbnail in the Monochrome group of the Filters pane.


<div class="meta-api-description">
How do I localize the Black and White filter label in the Kendo UI ImageEditor? Customize the caption of the high-contrast black and white photo effect thumbnail, and translate black and white preset names.
</div>

#### Example - customize the Black and White filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    blackAndWhite: "Schwarz-Weiß"
                }
            }
        }
    });
    </script>

### messages.panes.filters.greyscale `String` *(default: "Greyscale")*

Defines the text of the Greyscale thumbnail in the Monochrome group of the Filters pane.


<div class="meta-api-description">
How do I translate the Greyscale filter option of the ImageEditor? Customize the caption of the grayscale or gray tones photo effect thumbnail, and localize desaturation filter names.
</div>

#### Example - customize the Greyscale filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    greyscale: "Graustufen"
                }
            }
        }
    });
    </script>

### messages.panes.filters.sepia `String` *(default: "Sepia")*

Defines the text of the Sepia thumbnail in the Monochrome group of the Filters pane.


<div class="meta-api-description">
How do I change the Sepia filter label in the Kendo UI ImageEditor Filters pane? Customize the caption of the brown-toned vintage photo effect thumbnail, and translate antique or retro filter names.
</div>

#### Example - customize the Sepia filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    sepia: "Sepiaton"
                }
            }
        }
    });
    </script>

### messages.panes.filters.warm `String` *(default: "Warm")*

Defines the text of the Warm thumbnail in the Color Temperature & Mood group of the Filters pane.


<div class="meta-api-description">
How do I localize the Warm filter option in the ImageEditor? Customize the caption of the photo effect thumbnail that adds warmer tones to the image, and translate color temperature preset names.
</div>

#### Example - customize the Warm filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    warm: "Warmton"
                }
            }
        }
    });
    </script>

### messages.panes.filters.cold `String` *(default: "Cold")*

Defines the text of the Cold thumbnail in the Color Temperature & Mood group of the Filters pane.


<div class="meta-api-description">
How do I translate the Cold filter label of the Kendo UI ImageEditor? Customize the caption of the photo effect thumbnail that adds cooler tones to the image, and localize cool color temperature preset names.
</div>

#### Example - customize the Cold filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    cold: "Kalt"
                }
            }
        }
    });
    </script>

### messages.panes.filters.chrome `String` *(default: "Chrome")*

Defines the text of the Chrome thumbnail in the Color Temperature & Mood group of the Filters pane.


<div class="meta-api-description">
How do I change the Chrome filter text in the ImageEditor Filters pane? Customize the caption of the chrome mood photo effect thumbnail, and translate mood filter preset names.
</div>

#### Example - customize the Chrome filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    chrome: "Chrom"
                }
            }
        }
    });
    </script>

### messages.panes.filters.invert `String` *(default: "Invert")*

Defines the text of the Invert thumbnail in the Color Reversal group of the Filters pane.


<div class="meta-api-description">
How do I localize the Invert filter option of the Kendo UI ImageEditor? Customize the caption of the negative photo effect thumbnail that reverses the image colors, and translate color inversion preset names.
</div>

#### Example - customize the Invert filter text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    invert: "Invertieren"
                }
            }
        }
    });
    </script>

### messages.panes.filters.monochrome `String` *(default: "Monochrome")*

Defines the label of the filter group in the Filters pane that contains the Black and White, Greyscale, and Sepia filters.


<div class="meta-api-description">
How do I rename the Monochrome filter group in the ImageEditor Filters pane? Localize or customize the heading above the black and white, greyscale, and sepia filter thumbnails, translate the monochrome category label, and set language-specific captions for grayscale photo effects.
</div>

#### Example - customize the Monochrome group label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    monochrome: "Monochrom"
                }
            }
        }
    });
    </script>

### messages.panes.filters.colorTemperature `String` *(default: "Color Temperature & Mood")*

Defines the label of the filter group in the Filters pane that contains the Warm, Cold, and Chrome filters.


<div class="meta-api-description">
How do I translate the Color Temperature and Mood filter group in the ImageEditor? Customize the heading above the warm, cold, and chrome filter thumbnails, localize the color temperature category of photo filters, and set custom wording for mood filter presets.
</div>

#### Example - customize the Color Temperature & Mood group label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    colorTemperature: "Farbtemperatur und Stimmung"
                }
            }
        }
    });
    </script>

### messages.panes.filters.colorReversal `String` *(default: "Color Reversal")*

Defines the label of the filter group in the Filters pane that contains the Invert filter.


<div class="meta-api-description">
How do I localize the Color Reversal filter group in the ImageEditor Filters pane? Translate or customize the heading above the invert filter thumbnail, rename the negative or inverted colors category, and set language-specific captions for color inversion presets.
</div>

#### Example - customize the Color Reversal group label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                filters: {
                    colorReversal: "Farbumkehr"
                }
            }
        }
    });
    </script>

### messages.panes.redaction `Object`

Defines localization messages for the Blur and Pixelate redaction tool pane. The `intensity` key is a fallback for the `blurIntensity` and `pixelateIntensity` keys: if only `intensity` is customized, both intensity labels use its value.


<div class="meta-api-description">
How do I localize redaction, blur, and pixelate labels in Kendo UI ImageEditor? Translate text labels for privacy redaction controls, configure marquee tool shape names, customize intensity slider text, and localize blur and pixelate options in the redaction pane.
</div>

#### Example - localize redaction pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    titleBlur: "Weichzeichnen",
                    titlePixelate: "Verpixeln",
                    blur: "Weichzeichnen",
                    pixelate: "Verpixeln",
                    shape: "Auswahlform",
                    rectangular: "Rechteckig",
                    elliptical: "Elliptisch",
                    blurIntensity: "Unschärfestärke",
                    pixelateIntensity: "Verpixelungsstärke",
                    rotation: "Drehung",
                    mode: "Schwärzungswerkzeug"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.titleBlur `String` *(default: "Blur")*

Defines the title of the Blur and Pixelate pane when the Blur mode is selected.


<div class="meta-api-description">
How do I change the Blur pane title in the Kendo UI ImageEditor? Customize or translate the heading of the redaction panel while the blur mode is active, localize the pane title for hiding sensitive content with blur, and set the name shown for the blur tool.
</div>

#### Example - customize the Blur pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    titleBlur: "Weichzeichnen"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.titlePixelate `String` *(default: "Pixelate")*

Defines the title of the Blur and Pixelate pane when the Pixelate mode is selected.


<div class="meta-api-description">
How do I translate the Pixelate pane title of the ImageEditor? Customize the heading of the redaction panel while the pixelate mode is active, localize the mosaic tool title, and set language-specific wording for pixelation.
</div>

#### Example - customize the Pixelate pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    titlePixelate: "Verpixeln"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.blur `String` *(default: "Blur")*

Defines the text of the Blur option in the segmented control at the top of the Blur and Pixelate pane.


<div class="meta-api-description">
How do I localize the Blur option of the redaction mode switch in Kendo UI ImageEditor? Customize the text of the button that selects blurring for the drawn regions, and translate the blur choice of the privacy redaction tool.
</div>

#### Example - customize the Blur option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    blur: "Weichzeichnen"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.pixelate `String` *(default: "Pixelate")*

Defines the text of the Pixelate option in the segmented control at the top of the Blur and Pixelate pane.


<div class="meta-api-description">
How do I translate the Pixelate option in the ImageEditor redaction pane? Customize the text of the button that selects pixelation for the drawn regions, and localize the mosaic choice of the redaction tool.
</div>

#### Example - customize the Pixelate option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    pixelate: "Verpixeln"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.shape `String` *(default: "Marquee Tool Shape")*

Defines the label of the field in the Blur and Pixelate pane that selects the shape of the drawn regions.


<div class="meta-api-description">
How do I change the Marquee Tool Shape label in the Kendo UI ImageEditor? Customize the caption of the radio buttons that choose a rectangular or elliptical selection for blur and pixelate regions, and translate redaction shape settings.
</div>

#### Example - customize the Marquee Tool Shape label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    shape: "Auswahlform"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.rectangular `String` *(default: "Rectangular")*

Defines the label of the Rectangular option in the Marquee Tool Shape field of the Blur and Pixelate pane.


<div class="meta-api-description">
How do I translate the Rectangular redaction shape option in the ImageEditor? Customize the radio button label that draws rectangle blur and pixelate regions, and localize marquee shape names.
</div>

#### Example - customize the Rectangular option label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    rectangular: "Rechteckig"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.elliptical `String` *(default: "Elliptical")*

Defines the label of the Elliptical option in the Marquee Tool Shape field of the Blur and Pixelate pane.


<div class="meta-api-description">
How do I localize the Elliptical redaction shape option of the Kendo UI ImageEditor? Customize the radio button label that draws oval or circular blur and pixelate regions, and translate ellipse marquee names.
</div>

#### Example - customize the Elliptical option label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    elliptical: "Elliptisch"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.intensity `String` *(default: "Intensity")*

Defines a shared label of the intensity field in the Blur and Pixelate pane that the field displays only when this message is customized and the [`messages.panes.redaction.blurIntensity`](/api/ui/imageeditor/configuration/messages#messagespanesredactionblurintensity) or [`messages.panes.redaction.pixelateIntensity`](/api/ui/imageeditor/configuration/messages#messagespanesredactionpixelateintensity) message of the selected mode is not.


<div class="meta-api-description">
How do I set one intensity label for both blur and pixelate modes in the Kendo UI ImageEditor? Translate or customize a shared caption for the slider and numeric input that control the redaction strength, localize the intensity setting once for blurred and pixelated regions, and fall back to a common label when the mode-specific labels keep their defaults.
</div>

#### Example - customize the shared intensity label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    intensity: "Stärke"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.blurIntensity `String` *(default: "Blur Intensity")*

Defines the label of the intensity field in the Blur and Pixelate pane when the Blur mode is selected. If only [`messages.panes.redaction.intensity`](/api/ui/imageeditor/configuration/messages#messagespanesredactionintensity) is customized, the field uses its value.


<div class="meta-api-description">
How do I change the Blur Intensity label in the ImageEditor redaction pane? Translate or customize the caption of the slider and numeric input that control how strongly a blurred region obscures sensitive content, localize blur strength settings, and set language-specific wording for redaction intensity.
</div>

#### Example - customize the Blur Intensity label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    blurIntensity: "Unschärfestärke"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.pixelateIntensity `String` *(default: "Pixelate Intensity")*

Defines the label of the intensity field in the Blur and Pixelate pane when the Pixelate mode is selected. If only [`messages.panes.redaction.intensity`](/api/ui/imageeditor/configuration/messages#messagespanesredactionintensity) is customized, the field uses its value.


<div class="meta-api-description">
How do I localize the Pixelate Intensity label in the ImageEditor? Customize or translate the caption of the slider and numeric input that set the pixel block size of a pixelated region, rename the mosaic strength setting, and provide multilingual wording for pixelation intensity in the redaction pane.
</div>

#### Example - customize the Pixelate Intensity label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    pixelateIntensity: "Verpixelungsstärke"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.rotation `String` *(default: "Rotation")*

Defines the label of the Rotation field in the Blur and Pixelate pane. The field rotates the active blur or pixelate region and is enabled only while a region is active.


<div class="meta-api-description">
How do I translate the Rotation label for blur and pixelate regions in the ImageEditor? Customize the caption of the slider and numeric input that rotate the selected redaction area, localize the angle control for blurred or pixelated regions, and set language-specific wording for redaction rotation.
</div>

#### Example - customize the redaction Rotation label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    rotation: "Drehung"
                }
            }
        }
    });
    </script>

### messages.panes.redaction.mode `String` *(default: "Redaction Tool")*

Defines the accessible label of the segmented control at the top of the Blur and Pixelate pane that switches between the Blur and Pixelate modes.


<div class="meta-api-description">
How do I set the accessible label of the Blur and Pixelate switch in the ImageEditor? Customize or translate the aria-label of the segmented control that toggles between the blur and pixelate redaction modes, localize the redaction tool selector, and improve screen reader announcements for privacy masking options.
</div>

#### Example - customize the redaction mode switch label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                redaction: {
                    mode: "Schwärzungswerkzeug"
                }
            }
        }
    });
    </script>

### messages.panes.text `Object`

Defines localization messages for the Text tool pane.


<div class="meta-api-description">
How do I localize the Text pane of the Kendo UI ImageEditor? Translate and customize the labels, tooltips, and placeholder of the text annotation tool, including font family, font size, alignment, format buttons, fill color, text opacity, align, rotation, and flip options, and configure multilingual messages for adding text to images.
</div>

#### Example - localize the Text pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    title: "Beschriftung",
                    fontFamily: "Schriftart",
                    fontSize: "Schriftgröße",
                    alignment: "Ausrichtung",
                    format: "Formatierung",
                    fillColor: "Füllfarbe",
                    textOpacity: "Textdeckkraft",
                    placeholder: "Text hier eingeben"
                }
            }
        }
    });
    </script>

### messages.panes.text.title `String` *(default: "Text")*

Defines the title of the Text pane.


<div class="meta-api-description">
How do I change the title of the Text pane in Kendo UI ImageEditor? Customize or translate the heading of the text annotation panel, localize the pane title and its accessible region label, and set the name displayed for the add text tool.
</div>

#### Example - customize the Text pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    title: "Beschriftung"
                }
            }
        }
    });
    </script>

### messages.panes.text.fontFamily `String` *(default: "Font Family")*

Defines the label of the Font Family field in the Text pane.


<div class="meta-api-description">
How do I localize the Font Family label for text annotations in the ImageEditor? Translate or customize the caption of the font picker used to choose the typeface of text added to an image, and set language-specific wording for font selection.
</div>

#### Example - customize the Font Family label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    fontFamily: "Schriftart"
                }
            }
        }
    });
    </script>

### messages.panes.text.fontSize `String` *(default: "Font Size")*

Defines the label of the Font Size field in the Text pane.


<div class="meta-api-description">
How do I translate the Font Size label in the ImageEditor Text pane? Customize the caption of the numeric input that sets the size of text added to an image, localize font size controls, and adjust the wording of text scaling settings.
</div>

#### Example - customize the Font Size label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    fontSize: "Schriftgröße"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignment `String` *(default: "Alignment")*

Defines the label of the Alignment field in the Text pane that sets the alignment of the text inside the text annotation.


<div class="meta-api-description">
How do I change the Alignment label for text annotations in Kendo UI ImageEditor? Customize or translate the caption of the left, center, and right text alignment buttons, localize paragraph alignment controls for image captions, and set language-specific wording.
</div>

#### Example - customize the Alignment label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignment: "Ausrichtung"
                }
            }
        }
    });
    </script>

### messages.panes.text.format `String` *(default: "Format")*

Defines the label of the Format field in the Text pane that contains the Bold, Italic, Underline, Strikethrough, Uppercase, and Lowercase buttons.


<div class="meta-api-description">
How do I localize the Format label in the ImageEditor Text pane? Translate the caption of the bold, italic, underline, strikethrough, uppercase, and lowercase toggle buttons, customize text styling group names, and set multilingual wording for text formatting options.
</div>

#### Example - customize the Format label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    format: "Formatierung"
                }
            }
        }
    });
    </script>

### messages.panes.text.fillColor `String` *(default: "Fill Color")*

Defines the label of the Fill Color field in the Text pane that sets the color of the text.


<div class="meta-api-description">
How do I translate the Fill Color label for text in the ImageEditor? Customize the caption of the color picker that sets the font color of text annotations, localize text color settings, and provide language-specific wording for colored captions on images.
</div>

#### Example - customize the Fill Color label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    fillColor: "Füllfarbe"
                }
            }
        }
    });
    </script>

### messages.panes.text.textOpacity `String` *(default: "Text Opacity")*

Defines the label of the Text Opacity field in the Text pane that sets the opacity of the text in percent.


<div class="meta-api-description">
How do I change the Text Opacity label in the Kendo UI ImageEditor? Translate or customize the caption of the percentage input that controls the transparency of text annotations, localize text transparency settings, and set wording for semi-transparent watermark text.
</div>

#### Example - customize the Text Opacity label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    textOpacity: "Textdeckkraft"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignHorizontal `String` *(default: "Align Horizontal")*

Defines the label of the Align Horizontal field in the Text pane. The field aligns the selected text annotation to the left edge, the center, or the right edge of the image.


<div class="meta-api-description">
How do I localize the Align Horizontal label for text annotations in the ImageEditor? Translate the caption of the buttons that position the selected text at the left, center, or right of the image, customize horizontal positioning controls, and set language-specific wording.
</div>

#### Example - customize the Align Horizontal label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignHorizontal: "Horizontal ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignVertical `String` *(default: "Align Vertical")*

Defines the label of the Align Vertical field in the Text pane. The field aligns the selected text annotation to the top edge, the middle, or the bottom edge of the image.


<div class="meta-api-description">
How do I translate the Align Vertical label in the ImageEditor Text pane? Customize the caption of the buttons that move the selected text to the top, middle, or bottom of the image, localize vertical positioning controls, and set multilingual wording.
</div>

#### Example - customize the Align Vertical label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignVertical: "Vertikal ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.text.rotation `String` *(default: "Rotation")*

Defines the label of the Rotation field in the Text pane that sets the rotation angle of the selected text annotation.


<div class="meta-api-description">
How do I change the Rotation label for text annotations in Kendo UI ImageEditor? Translate or customize the caption of the slider and numeric input that rotate the selected text by an angle in degrees, localize text rotation controls, and set language-specific wording.
</div>

#### Example - customize the Rotation label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    rotation: "Drehung"
                }
            }
        }
    });
    </script>

### messages.panes.text.rotateOptions `String` *(default: "Rotate Options")*

Defines the label of the field in the Text pane that contains the Rotate Right and Rotate Left buttons.


<div class="meta-api-description">
How do I localize the Rotate Options label in the ImageEditor Text pane? Customize the caption of the buttons that turn the selected text by 90 degrees clockwise or counterclockwise, and translate quick rotation controls for text annotations.
</div>

#### Example - customize the Rotate Options label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    rotateOptions: "Drehoptionen"
                }
            }
        }
    });
    </script>

### messages.panes.text.flipOptions `String` *(default: "Flip Options")*

Defines the label of the field in the Text pane that contains the Flip Horizontal and Flip Vertical buttons.


<div class="meta-api-description">
How do I translate the Flip Options label for text annotations in the ImageEditor? Customize the caption of the buttons that mirror the selected text horizontally or vertically, localize flip controls, and set language-specific wording.
</div>

#### Example - customize the Flip Options label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    flipOptions: "Spiegeloptionen"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignLeft `String` *(default: "Align Left")*

Defines the accessible label and tooltip of the Align Left buttons in the Alignment and Align Horizontal fields of the Text pane.


<div class="meta-api-description">
How do I customize the Align Left tooltip in the ImageEditor Text pane? Translate the accessible name and hover text of the left alignment buttons for the text content and the text position, and localize left-align controls for screen readers.
</div>

#### Example - customize the Align Left button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignLeft: "Links ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignCenter `String` *(default: "Align Center")*

Defines the accessible label and tooltip of the Align Center buttons in the Alignment and Align Horizontal fields of the Text pane.


<div class="meta-api-description">
How do I translate the Align Center button label in the Kendo UI ImageEditor Text pane? Customize the tooltip and accessible name of the center alignment buttons for the text content and the horizontal text position, and localize centering controls.
</div>

#### Example - customize the Align Center button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignCenter: "Zentrieren"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignRight `String` *(default: "Align Right")*

Defines the accessible label and tooltip of the Align Right buttons in the Alignment and Align Horizontal fields of the Text pane.


<div class="meta-api-description">
How do I localize the Align Right tooltip for text annotations in the ImageEditor? Customize the accessible label and hover text of the right alignment buttons, translate right-align controls for the text content and position, and improve screen reader support.
</div>

#### Example - customize the Align Right button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignRight: "Rechts ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignTop `String` *(default: "Align Top")*

Defines the accessible label and tooltip of the Align Top button in the Align Vertical field of the Text pane.


<div class="meta-api-description">
How do I change the Align Top button label in the ImageEditor Text pane? Translate the tooltip and accessible name of the button that moves the selected text to the top edge of the image, and localize vertical alignment controls.
</div>

#### Example - customize the Align Top button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignTop: "Oben ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignMiddle `String` *(default: "Align Middle")*

Defines the accessible label and tooltip of the Align Middle button in the Align Vertical field of the Text pane.


<div class="meta-api-description">
How do I translate the Align Middle tooltip in the Kendo UI ImageEditor? Customize the accessible label of the button that centers the selected text vertically on the image, and localize middle alignment controls for text annotations.
</div>

#### Example - customize the Align Middle button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignMiddle: "Mittig ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.text.alignBottom `String` *(default: "Align Bottom")*

Defines the accessible label and tooltip of the Align Bottom button in the Align Vertical field of the Text pane.


<div class="meta-api-description">
How do I localize the Align Bottom button in the ImageEditor Text pane? Customize the tooltip and accessible name of the button that moves the selected text to the bottom edge of the image, and translate vertical positioning labels.
</div>

#### Example - customize the Align Bottom button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    alignBottom: "Unten ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.text.bold `String` *(default: "Bold")*

Defines the accessible label and tooltip of the Bold button in the Format field of the Text pane.


<div class="meta-api-description">
How do I translate the Bold button tooltip in the ImageEditor Text pane? Customize the accessible label of the toggle that makes text annotations bold, localize font weight controls, and set language-specific wording for strong text formatting.
</div>

#### Example - customize the Bold button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    bold: "Fett"
                }
            }
        }
    });
    </script>

### messages.panes.text.italic `String` *(default: "Italic")*

Defines the accessible label and tooltip of the Italic button in the Format field of the Text pane.


<div class="meta-api-description">
How do I customize the Italic button label for text in the Kendo UI ImageEditor? Translate the tooltip and accessible name of the toggle that applies the italic font style to text annotations, and localize slanted text formatting controls.
</div>

#### Example - customize the Italic button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    italic: "Kursiv"
                }
            }
        }
    });
    </script>

### messages.panes.text.underline `String` *(default: "Underline")*

Defines the accessible label and tooltip of the Underline button in the Format field of the Text pane.


<div class="meta-api-description">
How do I localize the Underline button in the ImageEditor Text pane? Customize the tooltip and accessible label of the toggle that underlines text annotations, and translate text decoration controls for different languages.
</div>

#### Example - customize the Underline button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    underline: "Unterstrichen"
                }
            }
        }
    });
    </script>

### messages.panes.text.strikethrough `String` *(default: "Strikethrough")*

Defines the accessible label and tooltip of the Strikethrough button in the Format field of the Text pane.


<div class="meta-api-description">
How do I translate the Strikethrough button tooltip in the Kendo UI ImageEditor? Customize the accessible label of the toggle that draws a line through text annotations, and localize strikeout text decoration controls.
</div>

#### Example - customize the Strikethrough button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    strikethrough: "Durchgestrichen"
                }
            }
        }
    });
    </script>

### messages.panes.text.uppercase `String` *(default: "Uppercase")*

Defines the accessible label and tooltip of the Uppercase button in the Format field of the Text pane. The Uppercase and Lowercase buttons are mutually exclusive.


<div class="meta-api-description">
How do I change the Uppercase button label in the ImageEditor Text pane? Translate the tooltip and accessible name of the toggle that displays text annotations in capital letters, and localize all caps text transform controls.
</div>

#### Example - customize the Uppercase button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    uppercase: "Großbuchstaben"
                }
            }
        }
    });
    </script>

### messages.panes.text.lowercase `String` *(default: "Lowercase")*

Defines the accessible label and tooltip of the Lowercase button in the Format field of the Text pane. The Uppercase and Lowercase buttons are mutually exclusive.


<div class="meta-api-description">
How do I localize the Lowercase button tooltip in the Kendo UI ImageEditor? Customize the accessible label of the toggle that displays text annotations in small letters, and translate lowercase text transform controls.
</div>

#### Example - customize the Lowercase button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    lowercase: "Kleinbuchstaben"
                }
            }
        }
    });
    </script>

### messages.panes.text.rotateRight `String` *(default: "Rotate Right")*

Defines the accessible label and tooltip of the Rotate Right button in the Text pane that rotates the selected text annotation by 90 degrees clockwise.


<div class="meta-api-description">
How do I translate the Rotate Right button for text annotations in the ImageEditor? Customize the tooltip and accessible name of the button that turns the selected text 90 degrees clockwise, and localize quick rotation controls.
</div>

#### Example - customize the Rotate Right button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    rotateRight: "Rechts drehen"
                }
            }
        }
    });
    </script>

### messages.panes.text.rotateLeft `String` *(default: "Rotate Left")*

Defines the accessible label and tooltip of the Rotate Left button in the Text pane that rotates the selected text annotation by 90 degrees counterclockwise.


<div class="meta-api-description">
How do I customize the Rotate Left button label in the Kendo UI ImageEditor Text pane? Translate the tooltip and accessible name of the button that turns the selected text 90 degrees counterclockwise, and localize rotation shortcuts.
</div>

#### Example - customize the Rotate Left button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    rotateLeft: "Links drehen"
                }
            }
        }
    });
    </script>

### messages.panes.text.flipHorizontal `String` *(default: "Flip Horizontal")*

Defines the accessible label and tooltip of the Flip Horizontal button in the Text pane that mirrors the selected text annotation horizontally.


<div class="meta-api-description">
How do I localize the Flip Horizontal button for text in the ImageEditor? Customize the tooltip and accessible label of the button that mirrors the selected text from left to right, and translate horizontal flip controls.
</div>

#### Example - customize the Flip Horizontal button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    flipHorizontal: "Horizontal spiegeln"
                }
            }
        }
    });
    </script>

### messages.panes.text.flipVertical `String` *(default: "Flip Vertical")*

Defines the accessible label and tooltip of the Flip Vertical button in the Text pane that mirrors the selected text annotation vertically.


<div class="meta-api-description">
How do I translate the Flip Vertical button in the Kendo UI ImageEditor Text pane? Customize the tooltip and accessible name of the button that mirrors the selected text upside down, and localize vertical flip controls.
</div>

#### Example - customize the Flip Vertical button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    flipVertical: "Vertikal spiegeln"
                }
            }
        }
    });
    </script>

### messages.panes.text.placeholder `String` *(default: "Add your text")*

Defines the initial text of the text annotation that is inserted when the user clicks the image while the Text pane is open, or presses `T` while no input is focused.


<div class="meta-api-description">
How do I change the default text of a new text annotation in Kendo UI ImageEditor? Customize or translate the placeholder caption that appears when users click the image to add a text box, set the initial content of inserted text annotations, and localize the add your text prompt.
</div>

#### Example - customize the initial text of new text annotations

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                text: {
                    placeholder: "Text hier eingeben"
                }
            }
        }
    });
    </script>

### messages.panes.shapes `Object`

Defines localization messages for the Shapes and Lines tool pane.


<div class="meta-api-description">
How do I localize the Shapes and Lines pane of the Kendo UI ImageEditor? Translate and customize the labels and tooltips of the shape and line drawing tool, including the shape and line switch, shape type names, stroke color, stroke width, fill color, stroke type, start and end point markers, opacity, text styling, align, rotation, and flip options.
</div>

#### Example - localize the Shapes and Lines pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    title: "Formen und Linien",
                    shape: "Form",
                    line: "Linie",
                    type: "Typ",
                    strokeColor: "Linienfarbe",
                    strokeWidth: "Linienstärke",
                    fillColor: "Füllfarbe",
                    strokeType: "Linienart"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.title `String` *(default: "Shapes and Lines")*

Defines the title of the Shapes and Lines pane.


<div class="meta-api-description">
How do I change the title of the Shapes and Lines pane in Kendo UI ImageEditor? Customize or translate the heading of the shape and line drawing panel, localize the pane title and its accessible region label, and rename the shapes tool.
</div>

#### Example - customize the Shapes and Lines pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    title: "Formen und Linien"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.mode `String` *(default: "Shape or Line")*

Defines the accessible label of the segmented control at the top of the Shapes and Lines pane that switches between the Shape and Line modes.


<div class="meta-api-description">
How do I set the accessible label of the Shape and Line switch in the ImageEditor? Customize or translate the aria-label of the segmented control that toggles between drawing shapes and drawing lines, and improve screen reader announcements for the drawing mode selector.
</div>

#### Example - customize the Shape and Line switch label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    mode: "Form oder Linie"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.shape `String` *(default: "Shape")*

Defines the text of the segmented control option that switches the Shapes and Lines pane to the Shape mode.


<div class="meta-api-description">
How do I rename the Shape option in the ImageEditor Shapes and Lines pane? Translate or customize the text of the switch option that enables drawing rectangles, circles, stars, and other shapes, and localize the shape drawing mode.
</div>

#### Example - customize the Shape option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    shape: "Form"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.line `String` *(default: "Line")*

Defines the text of the segmented control option that switches the Shapes and Lines pane to the Line mode.


<div class="meta-api-description">
How do I translate the Line option in the Kendo UI ImageEditor Shapes pane? Customize the text of the switch option that enables drawing straight lines with optional start and end markers, and localize the line drawing mode.
</div>

#### Example - customize the Line option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    line: "Linie"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.type `String` *(default: "Type")*

Defines the label of the Type field in the Shape mode of the Shapes and Lines pane that lists the available shape types.


<div class="meta-api-description">
How do I localize the shape Type label in the ImageEditor? Customize or translate the caption of the list of shape tiles such as square, rectangle, circle, oval, triangle, star, heart, diamond, hexagon, pentagon, and arrow, and set the wording of the shape type picker.
</div>

#### Example - customize the Type label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    type: "Typ"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.square `String` *(default: "Square")*

Defines the label of the Square tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Square shape name in the Kendo UI ImageEditor? Customize the label and accessible name of the square tile in the shape type list, and localize shape names for drawing equal-sided boxes on images.
</div>

#### Example - customize the Square tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    square: "Quadrat"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.rectangle `String` *(default: "Rectangle")*

Defines the label of the Rectangle tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Rectangle shape label in the ImageEditor Shapes pane? Translate or customize the caption and accessible name of the rectangle tile used to draw boxes and highlight areas on images.
</div>

#### Example - customize the Rectangle tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    rectangle: "Rechteck"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.circle `String` *(default: "Circle")*

Defines the label of the Circle tile in the Type field and the text of the Circle option in the Start Point and End Point fields of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Circle label in the Kendo UI ImageEditor? Customize the name of the circle shape tile and of the circle line end marker option, and localize round shape and dot marker labels in the Shapes and Lines pane.
</div>

#### Example - customize the Circle label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    circle: "Kreis"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.oval `String` *(default: "Oval")*

Defines the label of the Oval tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I change the Oval shape name in the ImageEditor? Translate or customize the caption and accessible label of the oval or ellipse tile, which is the default shape type, and localize elliptical shape names.
</div>

#### Example - customize the Oval tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    oval: "Oval"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.triangle `String` *(default: "Triangle")*

Defines the label of the Triangle tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Triangle shape label in the Kendo UI ImageEditor Shapes pane? Customize the caption and accessible name of the triangle tile and translate shape names for drawing triangular markers on images.
</div>

#### Example - customize the Triangle tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    triangle: "Dreieck"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.star `String` *(default: "Star")*

Defines the label of the Star tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Star shape name in the ImageEditor? Customize the label and accessible name of the star tile in the shape type list, and localize star shape captions for rating or highlight annotations.
</div>

#### Example - customize the Star tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    star: "Stern"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.heart `String` *(default: "Heart")*

Defines the label of the Heart tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I customize the Heart shape label in the Kendo UI ImageEditor? Translate the caption and accessible name of the heart tile in the shape type list, and localize decorative shape names.
</div>

#### Example - customize the Heart tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    heart: "Herz"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.diamond `String` *(default: "Diamond")*

Defines the label of the Diamond tile in the Type field and the text of the Diamond option in the Start Point and End Point fields of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Diamond label in the ImageEditor Shapes and Lines pane? Customize the name of the diamond or rhombus shape tile and of the diamond line end marker option, and translate these labels for different languages.
</div>

#### Example - customize the Diamond label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    diamond: "Raute"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.hexagon `String` *(default: "Hexagon")*

Defines the label of the Hexagon tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Hexagon shape name in the Kendo UI ImageEditor? Customize the caption and accessible label of the six-sided hexagon tile in the shape type list, and localize polygon shape names.
</div>

#### Example - customize the Hexagon tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    hexagon: "Sechseck"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.pentagon `String` *(default: "Pentagon")*

Defines the label of the Pentagon tile in the Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Pentagon shape label in the ImageEditor Shapes pane? Customize the caption and accessible name of the five-sided pentagon tile, and translate polygon shape names for different languages.
</div>

#### Example - customize the Pentagon tile label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    pentagon: "Fünfeck"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.arrow `String` *(default: "Arrow")*

Defines the label of the Arrow tile in the Type field and the text of the Arrow option in the Start Point and End Point fields of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Arrow label in the Kendo UI ImageEditor? Customize the name of the arrow shape tile and of the arrowhead option for the line start and end points, and localize pointer and callout arrow labels.
</div>

#### Example - customize the Arrow label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    arrow: "Pfeil"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.strokeColor `String` *(default: "Stroke Color")*

Defines the label of the Stroke Color field in the Shapes and Lines pane that sets the outline color of shapes and the color of lines.


<div class="meta-api-description">
How do I localize the Stroke Color label in the ImageEditor Shapes pane? Translate or customize the caption of the color picker that sets the border color of shapes and the color of lines, and set the wording of outline color settings.
</div>

#### Example - customize the Stroke Color label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    strokeColor: "Linienfarbe"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.strokeWidth `String` *(default: "Stroke Width")*

Defines the label of the Stroke Width field in the Shapes and Lines pane that sets the outline thickness of shapes and the thickness of lines.


<div class="meta-api-description">
How do I translate the Stroke Width label in the Kendo UI ImageEditor? Customize the caption of the numeric input that sets the border thickness of shapes and the thickness of lines, and localize line weight settings.
</div>

#### Example - customize the Stroke Width label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    strokeWidth: "Linienstärke"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.fillColor `String` *(default: "Fill Color")*

Defines the label of the Fill Color field in the Shape mode of the Shapes and Lines pane that sets the background color of the shape.


<div class="meta-api-description">
How do I change the Fill Color label for shapes in the ImageEditor? Translate or customize the caption of the color picker that fills the inside of rectangles, circles, and other shapes, and localize shape background color settings.
</div>

#### Example - customize the Fill Color label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    fillColor: "Füllfarbe"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.textColor `String` *(default: "Text Color")*

Defines the label of the Text Color field in the Shape mode of the Shapes and Lines pane that sets the color of the text inside the shape.


<div class="meta-api-description">
How do I localize the Text Color label in the Kendo UI ImageEditor Shapes pane? Customize the caption of the color picker for the text inside shapes, translate shape label color settings, and set language-specific wording.
</div>

#### Example - customize the Text Color label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    textColor: "Textfarbe"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.strokeType `String` *(default: "Stroke Type")*

Defines the label of the Stroke Type field in the Line mode of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Stroke Type label for lines in the ImageEditor? Customize the caption of the drop-down list that sets the solid, dashed, or dotted line style, and localize line pattern settings.
</div>

#### Example - customize the Stroke Type label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    strokeType: "Linienart"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.solid `String` *(default: "Solid")*

Defines the text of the Solid option in the Stroke Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Solid line style option in the Kendo UI ImageEditor? Translate or customize the text of the continuous line option in the stroke type list, and set language-specific names for line patterns.
</div>

#### Example - customize the Solid option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    solid: "Durchgezogen"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.dashed `String` *(default: "Dashed")*

Defines the text of the Dashed option in the Stroke Type field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Dashed line style in the ImageEditor Shapes and Lines pane? Customize the text of the dashed stroke option in the stroke type drop-down list, and localize broken line pattern names.
</div>

#### Example - customize the Dashed option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    dashed: "Gestrichelt"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.dotted `String` *(default: "Dotted")*

Defines the text of the Dotted option in the Stroke Type field of the Shapes and Lines pane. Dotted is the default stroke type of new lines.


<div class="meta-api-description">
How do I customize the Dotted line style label in the Kendo UI ImageEditor? Translate the text of the dotted stroke option, which is the default style of new lines, and localize dot pattern names in the stroke type list.
</div>

#### Example - customize the Dotted option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    dotted: "Gepunktet"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.startPoint `String` *(default: "Start Point")*

Defines the label of the Start Point field in the Line mode of the Shapes and Lines pane that sets the marker at the start of the line.


<div class="meta-api-description">
How do I localize the Start Point label for lines in the ImageEditor? Translate or customize the caption of the drop-down list that sets the start marker of a line, such as none, circle, diamond, or arrow, and set the wording of line cap settings.
</div>

#### Example - customize the Start Point label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    startPoint: "Startpunkt"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.endPoint `String` *(default: "End Point")*

Defines the label of the End Point field in the Line mode of the Shapes and Lines pane that sets the marker at the end of the line.


<div class="meta-api-description">
How do I translate the End Point label in the Kendo UI ImageEditor Shapes pane? Customize the caption of the drop-down list that sets the end marker of a line, such as an arrowhead, circle, or diamond, and localize line ending settings.
</div>

#### Example - customize the End Point label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    endPoint: "Endpunkt"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.none `String` *(default: "None")*

Defines the text of the None option in the Start Point and End Point fields of the Shapes and Lines pane.


<div class="meta-api-description">
How do I change the None option text for line markers in the ImageEditor? Translate or customize the option that removes the start or end marker of a line, and localize the no marker choice in the line cap lists.
</div>

#### Example - customize the None option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    none: "Keine"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.opacity `String` *(default: "Opacity")*

Defines the label of the Opacity field in the Line mode of the Shapes and Lines pane that sets the opacity of the line in percent.


<div class="meta-api-description">
How do I localize the Opacity label for lines in the Kendo UI ImageEditor? Customize the caption of the percentage input that controls the line transparency, and translate line opacity settings.
</div>

#### Example - customize the Opacity label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    opacity: "Deckkraft"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.fontFamily `String` *(default: "Font Family")*

Defines the label of the Font Family field in the Shape mode of the Shapes and Lines pane that sets the font of the text inside the shape.


<div class="meta-api-description">
How do I translate the Font Family label for shape text in the ImageEditor? Customize the caption of the font picker for the text inside shapes, and localize typeface selection in the Shapes and Lines pane.
</div>

#### Example - customize the Font Family label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    fontFamily: "Schriftart"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.fontSize `String` *(default: "Font Size")*

Defines the label of the Font Size field in the Shape mode of the Shapes and Lines pane that sets the size of the text inside the shape.


<div class="meta-api-description">
How do I localize the Font Size label in the Kendo UI ImageEditor Shapes pane? Customize the caption of the numeric input that sets the size of the text inside shapes, and translate shape label size settings.
</div>

#### Example - customize the Font Size label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    fontSize: "Schriftgröße"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignment `String` *(default: "Alignment")*

Defines the label of the Alignment field in the Shape mode of the Shapes and Lines pane that sets the alignment of the text inside the shape.


<div class="meta-api-description">
How do I change the Alignment label for shape text in the ImageEditor? Translate the caption of the left, center, and right alignment buttons for the text inside shapes, and localize the text alignment settings of the Shapes and Lines pane.
</div>

#### Example - customize the Alignment label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignment: "Ausrichtung"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.format `String` *(default: "Format")*

Defines the label of the Format field in the Shape mode of the Shapes and Lines pane that contains the Bold, Italic, Underline, Strikethrough, Uppercase, and Lowercase buttons for the text inside the shape.


<div class="meta-api-description">
How do I translate the Format label for shape text in the Kendo UI ImageEditor? Customize the caption of the bold, italic, underline, strikethrough, uppercase, and lowercase buttons for the text inside shapes, and localize text styling groups.
</div>

#### Example - customize the Format label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    format: "Formatierung"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignHorizontal `String` *(default: "Align Horizontal")*

Defines the label of the Align Horizontal field in the Shapes and Lines pane. The field aligns the selected shape or line to the left edge, the center, or the right edge of the image.


<div class="meta-api-description">
How do I localize the Align Horizontal label for shapes and lines in the ImageEditor? Translate the caption of the buttons that position the selected shape or line at the left, center, or right of the image, and customize the horizontal alignment wording.
</div>

#### Example - customize the Align Horizontal label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignHorizontal: "Horizontal ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignVertical `String` *(default: "Align Vertical")*

Defines the label of the Align Vertical field in the Shapes and Lines pane. The field aligns the selected shape or line to the top edge, the middle, or the bottom edge of the image.


<div class="meta-api-description">
How do I translate the Align Vertical label in the Kendo UI ImageEditor Shapes pane? Customize the caption of the buttons that move the selected shape or line to the top, middle, or bottom of the image, and localize vertical alignment controls.
</div>

#### Example - customize the Align Vertical label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignVertical: "Vertikal ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.rotation `String` *(default: "Rotation")*

Defines the label of the Rotation field in the Shapes and Lines pane that sets the rotation angle of the selected shape or line.


<div class="meta-api-description">
How do I change the Rotation label for shapes in the ImageEditor? Translate or customize the caption of the slider and numeric input that rotate the selected shape or line by degrees, and localize annotation rotation controls.
</div>

#### Example - customize the Rotation label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    rotation: "Drehung"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.rotateOptions `String` *(default: "Rotate Options")*

Defines the label of the field in the Shapes and Lines pane that contains the Rotate Right and Rotate Left buttons.


<div class="meta-api-description">
How do I localize the Rotate Options label in the Kendo UI ImageEditor Shapes pane? Customize the caption of the buttons that turn the selected shape or line by 90 degrees, and translate quick rotation controls.
</div>

#### Example - customize the Rotate Options label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    rotateOptions: "Drehoptionen"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.flipOptions `String` *(default: "Flip Options")*

Defines the label of the field in the Shapes and Lines pane that contains the Flip Horizontal and Flip Vertical buttons.


<div class="meta-api-description">
How do I translate the Flip Options label for shapes and lines in the ImageEditor? Customize the caption of the buttons that mirror the selected shape or line horizontally or vertically, and localize flip controls.
</div>

#### Example - customize the Flip Options label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    flipOptions: "Spiegeloptionen"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignLeft `String` *(default: "Align Left")*

Defines the accessible label and tooltip of the Align Left buttons in the Alignment and Align Horizontal fields of the Shapes and Lines pane.


<div class="meta-api-description">
How do I customize the Align Left tooltip in the ImageEditor Shapes pane? Translate the accessible name of the left alignment buttons for the shape text and for the position of the selected shape or line, and localize left-align controls.
</div>

#### Example - customize the Align Left button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignLeft: "Links ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignCenter `String` *(default: "Align Center")*

Defines the accessible label and tooltip of the Align Center buttons in the Alignment and Align Horizontal fields of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Align Center button in the Kendo UI ImageEditor Shapes and Lines pane? Customize the tooltip and accessible name of the center alignment buttons for the shape text and for centering the selected shape or line horizontally.
</div>

#### Example - customize the Align Center button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignCenter: "Zentrieren"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignRight `String` *(default: "Align Right")*

Defines the accessible label and tooltip of the Align Right buttons in the Alignment and Align Horizontal fields of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Align Right tooltip for shapes in the ImageEditor? Customize the accessible label of the right alignment buttons for the shape text and for moving the selected shape or line to the right edge of the image.
</div>

#### Example - customize the Align Right button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignRight: "Rechts ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignTop `String` *(default: "Align Top")*

Defines the accessible label and tooltip of the Align Top button in the Align Vertical field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I change the Align Top button label in the Kendo UI ImageEditor Shapes pane? Translate the tooltip and accessible name of the button that moves the selected shape or line to the top edge of the image.
</div>

#### Example - customize the Align Top button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignTop: "Oben ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignMiddle `String` *(default: "Align Middle")*

Defines the accessible label and tooltip of the Align Middle button in the Align Vertical field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Align Middle tooltip for shapes and lines in the ImageEditor? Customize the accessible label of the button that centers the selected shape or line vertically on the image.
</div>

#### Example - customize the Align Middle button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignMiddle: "Mittig ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.alignBottom `String` *(default: "Align Bottom")*

Defines the accessible label and tooltip of the Align Bottom button in the Align Vertical field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Align Bottom button in the Kendo UI ImageEditor Shapes and Lines pane? Customize the tooltip and accessible name of the button that moves the selected shape or line to the bottom edge of the image.
</div>

#### Example - customize the Align Bottom button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    alignBottom: "Unten ausrichten"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.bold `String` *(default: "Bold")*

Defines the accessible label and tooltip of the Bold button in the Format field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Bold button tooltip for shape text in the ImageEditor? Customize the accessible label of the toggle that makes the text inside shapes bold, and localize font weight controls.
</div>

#### Example - customize the Bold button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    bold: "Fett"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.italic `String` *(default: "Italic")*

Defines the accessible label and tooltip of the Italic button in the Format field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I customize the Italic button label in the Kendo UI ImageEditor Shapes pane? Translate the tooltip and accessible name of the toggle that applies the italic style to the text inside shapes.
</div>

#### Example - customize the Italic button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    italic: "Kursiv"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.underline `String` *(default: "Underline")*

Defines the accessible label and tooltip of the Underline button in the Format field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I localize the Underline button for shape text in the ImageEditor? Customize the tooltip and accessible label of the toggle that underlines the text inside shapes, and translate text decoration controls.
</div>

#### Example - customize the Underline button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    underline: "Unterstrichen"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.strikethrough `String` *(default: "Strikethrough")*

Defines the accessible label and tooltip of the Strikethrough button in the Format field of the Shapes and Lines pane.


<div class="meta-api-description">
How do I translate the Strikethrough button in the Kendo UI ImageEditor Shapes and Lines pane? Customize the accessible label of the toggle that strikes through the text inside shapes.
</div>

#### Example - customize the Strikethrough button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    strikethrough: "Durchgestrichen"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.uppercase `String` *(default: "Uppercase")*

Defines the accessible label and tooltip of the Uppercase button in the Format field of the Shapes and Lines pane. The Uppercase and Lowercase buttons are mutually exclusive.


<div class="meta-api-description">
How do I change the Uppercase button label for shape text in the ImageEditor? Translate the tooltip and accessible name of the toggle that displays the text inside shapes in capital letters.
</div>

#### Example - customize the Uppercase button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    uppercase: "Großbuchstaben"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.lowercase `String` *(default: "Lowercase")*

Defines the accessible label and tooltip of the Lowercase button in the Format field of the Shapes and Lines pane. The Uppercase and Lowercase buttons are mutually exclusive.


<div class="meta-api-description">
How do I localize the Lowercase button in the Kendo UI ImageEditor Shapes pane? Customize the accessible label of the toggle that displays the text inside shapes in small letters.
</div>

#### Example - customize the Lowercase button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    lowercase: "Kleinbuchstaben"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.rotateRight `String` *(default: "Rotate Right")*

Defines the accessible label and tooltip of the Rotate Right button in the Shapes and Lines pane that rotates the selected shape or line by 90 degrees clockwise.


<div class="meta-api-description">
How do I translate the Rotate Right button for shapes in the ImageEditor? Customize the tooltip and accessible name of the button that turns the selected shape or line 90 degrees clockwise.
</div>

#### Example - customize the Rotate Right button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    rotateRight: "Rechts drehen"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.rotateLeft `String` *(default: "Rotate Left")*

Defines the accessible label and tooltip of the Rotate Left button in the Shapes and Lines pane that rotates the selected shape or line by 90 degrees counterclockwise.


<div class="meta-api-description">
How do I customize the Rotate Left button label in the Kendo UI ImageEditor Shapes and Lines pane? Translate the tooltip and accessible name of the button that turns the selected shape or line 90 degrees counterclockwise.
</div>

#### Example - customize the Rotate Left button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    rotateLeft: "Links drehen"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.flipHorizontal `String` *(default: "Flip Horizontal")*

Defines the accessible label and tooltip of the Flip Horizontal button in the Shapes and Lines pane that mirrors the selected shape or line horizontally.


<div class="meta-api-description">
How do I localize the Flip Horizontal button for shapes and lines in the ImageEditor? Customize the tooltip and accessible label of the button that mirrors the selected shape or line from left to right.
</div>

#### Example - customize the Flip Horizontal button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    flipHorizontal: "Horizontal spiegeln"
                }
            }
        }
    });
    </script>

### messages.panes.shapes.flipVertical `String` *(default: "Flip Vertical")*

Defines the accessible label and tooltip of the Flip Vertical button in the Shapes and Lines pane that mirrors the selected shape or line vertically.


<div class="meta-api-description">
How do I translate the Flip Vertical button in the Kendo UI ImageEditor Shapes pane? Customize the tooltip and accessible name of the button that mirrors the selected shape or line upside down.
</div>

#### Example - customize the Flip Vertical button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shapes: {
                    flipVertical: "Vertikal spiegeln"
                }
            }
        }
    });
    </script>

### messages.panes.frames `Object`

Defines localization messages for the decorative Frames tool pane.


<div class="meta-api-description">
How do I localize photo framing controls in Kendo UI ImageEditor? Translate frame style labels, border thickness, image roundness, frame roundness, stroke color, and offset options, and configure multilingual messages for image framing tools.
</div>

#### Example - localize frames pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    title: "Rahmen",
                    frameStyle: "Rahmenstil",
                    single: "Einzeln",
                    multiple: "Mehrfach",
                    imageRoundness: "Bildrundung",
                    framesAmount: "Rahmenanzahl",
                    frameThickness: "Rahmenstärke"
                }
            }
        }
    });
    </script>

### messages.panes.frames.title `String` *(default: "Frame")*

Defines the title of the Frames pane.


<div class="meta-api-description">
How do I change the title of the Frames pane in Kendo UI ImageEditor? Customize or translate the heading of the decorative border panel, localize the pane title shown when the frame tool is opened from the sidebar, and set the name displayed for photo framing.
</div>

#### Example - customize the Frames pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    title: "Rahmen"
                }
            }
        }
    });
    </script>

### messages.panes.frames.frameStyle `String` *(default: "Frame Style")*

Defines the label of the Frame Style field in the Frames pane that contains the None, Single, and Multiple thumbnails.


<div class="meta-api-description">
How do I translate the Frame Style label in the ImageEditor Frames pane? Customize the caption of the thumbnail group that selects no frame, a single border, or multiple border rings, and localize frame type selection.
</div>

#### Example - customize the Frame Style label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    frameStyle: "Rahmenstil"
                }
            }
        }
    });
    </script>

### messages.panes.frames.none `String` *(default: "None")*

Defines the text of the None thumbnail in the Frame Style field of the Frames pane that removes the frame.


<div class="meta-api-description">
How do I localize the None frame option of the Kendo UI ImageEditor? Customize the caption of the thumbnail that removes the decorative border from the image, and translate the no frame choice.
</div>

#### Example - customize the None frame style text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    none: "Ohne"
                }
            }
        }
    });
    </script>

### messages.panes.frames.single `String` *(default: "Single")*

Defines the text of the Single thumbnail in the Frame Style field of the Frames pane that adds one frame around the image.


<div class="meta-api-description">
How do I translate the Single frame style option in the ImageEditor? Customize the caption of the thumbnail that draws one border around the photo, and localize single frame style names.
</div>

#### Example - customize the Single frame style text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    single: "Einzeln"
                }
            }
        }
    });
    </script>

### messages.panes.frames.multiple `String` *(default: "Multiple")*

Defines the text of the Multiple thumbnail in the Frame Style field of the Frames pane that adds several frames around the image.


<div class="meta-api-description">
How do I localize the Multiple frame style option of the Kendo UI ImageEditor Frames pane? Customize the caption of the thumbnail that draws several nested borders around the photo, and translate multiple frame style names.
</div>

#### Example - customize the Multiple frame style text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    multiple: "Mehrfach"
                }
            }
        }
    });
    </script>

### messages.panes.frames.imageRoundness `String` *(default: "Image Roundness")*

Defines the label of the Image Roundness slider and numeric input in the Frames pane that round the corners of the image.


<div class="meta-api-description">
How do I translate the Image Roundness label in the ImageEditor Frames pane? Customize the caption of the slider and numeric input that set the corner radius of the photo, localize rounded corners settings, and set language-specific wording for image corner rounding.
</div>

#### Example - customize the Image Roundness label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    imageRoundness: "Bildrundung"
                }
            }
        }
    });
    </script>

### messages.panes.frames.frameThickness `String` *(default: "Frame Thickness")*

Defines the label of the Frame Thickness slider and numeric input that the Frames pane displays when the Single or Multiple frame style is selected.


<div class="meta-api-description">
How do I localize the Frame Thickness label of the Kendo UI ImageEditor? Customize the caption of the slider and numeric input that set how wide the decorative border is, and translate frame width or border size settings.
</div>

#### Example - customize the Frame Thickness label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    frameThickness: "Rahmenstärke"
                }
            }
        }
    });
    </script>

### messages.panes.frames.frameRoundness `String` *(default: "Frame Roundness")*

Defines the label of the Frame Roundness slider and numeric input that the Frames pane displays when the Single or Multiple frame style is selected.


<div class="meta-api-description">
How do I translate the Frame Roundness label in the ImageEditor Frames pane? Customize the caption of the slider and numeric input that set the corner radius of the decorative border, and localize rounded frame corner settings.
</div>

#### Example - customize the Frame Roundness label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    frameRoundness: "Rahmenrundung"
                }
            }
        }
    });
    </script>

### messages.panes.frames.strokeType `String` *(default: "Stroke Type")*

Defines the label of the Stroke Type drop-down list with the Solid and Dashed options that the Frames pane displays when the Single or Multiple frame style is selected.


<div class="meta-api-description">
How do I localize the frame Stroke Type label of the Kendo UI ImageEditor? Customize the caption of the drop-down that switches the border line between solid and dashed patterns, and translate frame line style settings.
</div>

#### Example - customize the frame Stroke Type label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    strokeType: "Linienart"
                }
            }
        }
    });
    </script>

### messages.panes.frames.strokeColor `String` *(default: "Stroke Color")*

Defines the label of the Stroke Color picker that the Frames pane displays when the Single or Multiple frame style is selected.


<div class="meta-api-description">
How do I translate the frame Stroke Color label in the ImageEditor? Customize the caption of the color picker that sets the border color of the decorative frame, and localize frame color settings.
</div>

#### Example - customize the frame Stroke Color label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    strokeColor: "Rahmenfarbe"
                }
            }
        }
    });
    </script>

### messages.panes.frames.offset `String` *(default: "Offset")*

Defines the label of the Offset numeric input (in percent) that the Frames pane displays when the Single or Multiple frame style is selected.


<div class="meta-api-description">
How do I localize the frame Offset label of the Kendo UI ImageEditor Frames pane? Customize the caption of the percentage input that sets the frame offset, and translate frame spacing or inset settings.
</div>

#### Example - customize the frame Offset label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    offset: "Abstand"
                }
            }
        }
    });
    </script>

### messages.panes.frames.framesAmount `String` *(default: "Frames Amount")*

Defines the label of the Frames Amount field in the Frames pane that sets the number of frame rings when the Multiple frame style is selected.


<div class="meta-api-description">
How do I localize the Frames Amount label in the Kendo UI ImageEditor? Translate or customize the caption of the numeric input that sets how many border rings surround the image in the multiple frame style, and set the wording of frame count settings.
</div>

#### Example - customize the Frames Amount label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    framesAmount: "Rahmenanzahl"
                }
            }
        }
    });
    </script>

### messages.panes.frames.solid `String` *(default: "Solid")*

Defines the text of the Solid option in the Stroke Type field of the Frames pane.


<div class="meta-api-description">
How do I translate the Solid frame stroke option in the ImageEditor? Customize the text of the continuous border option in the frame stroke type list, and localize frame line style names.
</div>

#### Example - customize the Solid option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    solid: "Durchgezogen"
                }
            }
        }
    });
    </script>

### messages.panes.frames.dashed `String` *(default: "Dashed")*

Defines the text of the Dashed option in the Stroke Type field of the Frames pane.


<div class="meta-api-description">
How do I localize the Dashed frame stroke option in the Kendo UI ImageEditor Frames pane? Customize the text of the dashed border option in the frame stroke type list, and translate frame line pattern names.
</div>

#### Example - customize the Dashed option text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                frames: {
                    dashed: "Gestrichelt"
                }
            }
        }
    });
    </script>

### messages.panes.shadow `Object`

Defines localization messages for the Drop Shadow tool pane.


<div class="meta-api-description">
How do I translate drop shadow controls in Kendo UI ImageEditor? Localize drop shadow adjustment labels including shadow position, horizontal and vertical offsets, blur radius, spread, shadow color, and opacity settings.
</div>

#### Example - localize shadow pane messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    title: "Schatten",
                    position: "Position",
                    blur: "Unschärfe",
                    spread: "Ausbreitung",
                    color: "Farbe",
                    opacity: "Deckkraft"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.title `String` *(default: "Shadow")*

Defines the title of the Shadow pane.


<div class="meta-api-description">
How do I change the title of the Shadow pane in Kendo UI ImageEditor? Customize or translate the heading of the drop shadow panel, localize the pane title shown when the shadow tool is opened from the sidebar, and set the name displayed for image shadow effects.
</div>

#### Example - customize the Shadow pane title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    title: "Schatten"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.position `String` *(default: "Position")*

Defines the label of the Position field in the Shadow pane that contains the X and Y offset inputs of the shadow.


<div class="meta-api-description">
How do I translate the shadow Position label in the ImageEditor? Customize the caption of the group with the horizontal and vertical offset inputs that move the drop shadow, and localize shadow placement settings.
</div>

#### Example - customize the shadow Position label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    position: "Versatz"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.positionX `String` *(default: "Position X")*

Defines the accessible label of the X numeric input in the Position field of the Shadow pane that sets the horizontal offset of the shadow.


<div class="meta-api-description">
How do I set the accessible name of the horizontal shadow offset input in Kendo UI ImageEditor? Translate or customize the aria-label that screen readers announce for the X position of the drop shadow, and localize horizontal shadow offset controls.
</div>

#### Example - customize the horizontal shadow offset label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    positionX: "Horizontaler Versatz"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.positionY `String` *(default: "Position Y")*

Defines the accessible label of the Y numeric input in the Position field of the Shadow pane that sets the vertical offset of the shadow.


<div class="meta-api-description">
How do I localize the accessible name of the vertical shadow offset input in the ImageEditor? Translate or customize the aria-label that screen readers announce for the Y position of the drop shadow, and set language-specific wording for vertical shadow offset controls.
</div>

#### Example - customize the vertical shadow offset label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    positionY: "Vertikaler Versatz"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.blur `String` *(default: "Blur")*

Defines the label of the Blur numeric input in the Shadow pane that sets how soft the edges of the shadow are.


<div class="meta-api-description">
How do I localize the shadow Blur label of the ImageEditor? Customize the caption of the numeric input that softens or sharpens the drop shadow edges, and translate shadow blur radius settings.
</div>

#### Example - customize the shadow Blur label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    blur: "Weichzeichnung"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.spread `String` *(default: "Spread")*

Defines the label of the Spread numeric input in the Shadow pane that sets how far the shadow extends.


<div class="meta-api-description">
How do I translate the shadow Spread label in the Kendo UI ImageEditor? Customize the caption of the numeric input that enlarges or shrinks the drop shadow around the image, and localize shadow size settings.
</div>

#### Example - customize the shadow Spread label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    spread: "Ausbreitung"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.color `String` *(default: "Color")*

Defines the label of the Color picker in the Shadow pane that sets the color of the shadow.


<div class="meta-api-description">
How do I localize the shadow Color label of the ImageEditor? Customize the caption of the color picker that selects the drop shadow color, and translate shadow color settings.
</div>

#### Example - customize the shadow Color label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    color: "Farbe"
                }
            }
        }
    });
    </script>

### messages.panes.shadow.opacity `String` *(default: "Opacity")*

Defines the label of the Opacity numeric input (in percent) in the Shadow pane that sets the transparency of the shadow.


<div class="meta-api-description">
How do I translate the shadow Opacity label in the Kendo UI ImageEditor? Customize the caption of the numeric input that makes the drop shadow more or less transparent, and localize shadow transparency settings.
</div>

#### Example - customize the shadow Opacity label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            panes: {
                shadow: {
                    opacity: "Deckkraft"
                }
            }
        }
    });
    </script>

### messages.common `Object`
Defines the localization for the common fields.


<div class="meta-api-description">
How to customize the common interface elements in Kendo UI Image Editor? Translate and customize local language support for common interface elements, labels, tooltips, prompts, field names, and user interface messages within the image editing environment, enabling multilingual configurations, localization of UI text, setting translated strings for buttons and controls, modifying default wording to fit different languages or cultures, and supporting internationalization of general user-facing text components in the image editor.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                width: "Breite",
                height: "Höhe",
                cancel: "Abbrechen",
                confirm: "Bestätigen",
                lockAspectRatio: "Seitenverhältnis sperren"
            }
        }
    });
    </script>

### messages.common.width  `String` *(default: "Width")*
Defines the localization for the common field.


<div class="meta-api-description">
How to customize width dimension label in Kendo UI ImageEditor? Configure or customize the displayed label, prompt, or tooltip text for the image width input field, set or modify the localized or translated string representing the width dimension in image editing tools, adjust the terminology or wording related to image horizontal size, control how the width parameter is presented in different languages or regional settings within graphical image editors, and define the text shown to users when specifying or modifying image width attributes during editing sessions.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                width: "Breite"
            }
        }
    });
    </script>

### messages.common.height  `String` *(default: "Height")*
Defines the localization for the common field.


<div class="meta-api-description">
How do I customize the height label in Kendo UI ImageEditor? Customize or translate the height label and text in image editing tools, enabling localized height dimension controls, height field captions, and interface height indicators; set, configure, or override default height strings in multiple languages for user interface elements that display or request image height values, dimensions, or size attributes within an image editor environment.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                height: "Höhe"
            }
        }
    });
    </script>

### messages.common.cancel  `String` *(default: "Cancel")*
Defines the localization for the common field.


<div class="meta-api-description">
How do I change the default cancel button text in Kendo UI's ImageEditor? Customize or translate the cancel button text, adjust the label for cancel actions, set localized or alternative wording for cancel prompts, configure the cancellation message in image editing interfaces, control the displayed cancel text for user interaction dismissals, specify button captions for aborting operations, enable multilingual support for cancel labels, override default cancel strings, and tailor cancel button wording to match UI language preferences or accessibility needs.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                cancel: "Abbrechen"
            }
        }
    });
    </script>

### messages.common.close `String` *(default: "Close")*

Defines the accessible label and tooltip of the close button in the header of the tool panes. If only [`messages.common.cancel`](/api/ui/imageeditor/configuration/messages#messagescommoncancel) is customized, the close button uses its value.


<div class="meta-api-description">
How do I change the close button label of an ImageEditor tool pane? Customize, translate, or localize the accessible name and tooltip of the X button in the pane header, set the text announced by screen readers when closing the crop, resize, text, shapes, filters, or shadow panes, and provide multilingual wording for dismissing editing panels.
</div>

#### Example - customize the pane close button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                close: "Schließen"
            }
        }
    });
    </script>

### messages.common.confirm  `String` *(default: "Confirm")*
Defines the localization for the common field.


<div class="meta-api-description">
How can I customize the confirmation message in Kendo UI ImageEditor? Customize or localize confirmation button text, labels, and prompts within image editing interfaces; configure or set the confirmation message displayed when users approve actions or save changes; control the wording of confirm dialogs, acceptance buttons, or validation messages to match different languages, regions, or branding requirements in photo or graphics editing tools.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                confirm: "Bestätigen"
            }
        }
    });
    </script>

### messages.common.lockAspectRatio  `String` *(default: "Lock Aspect Ratio")*
Defines the localization for the common field.


<div class="meta-api-description">
How do I change the label for locking aspect ratio in Kendo UI ImageEditor? Translate or customize the label, tooltip, or message for locking the aspect ratio in image editing interfaces, enabling localization or internationalization of the lock aspect ratio option, configuring the user-visible text that controls whether the width and height scale proportionally to maintain the original aspect ratio, adapting the wording for different languages or regional settings to support consistent UI terminology related to preserving image proportions during resizing or cropping.
</div>

#### Example

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                lockAspectRatio: "Seitenverhältnis sperren"
            }
        }
    });
    </script>

### messages.common.apply `String` *(default: "Apply")*

Defines localization for the "Apply" confirmation button in tool panes.


<div class="meta-api-description">
How do I customize the Apply button label in Kendo UI ImageEditor? Change and translate the Apply button text in tool panes, configure the confirmation button label for applying image edits, and localize commit actions in the editing interface.
</div>

#### Example - customize apply button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                apply: "Übernehmen"
            }
        }
    });
    </script>

### messages.common.reset `String` *(default: "Reset")*

Defines localization for the "Reset" button in tool panes, including the Text and Shapes and Lines panes when inserting new annotations.


<div class="meta-api-description">
How do I change the Reset button text in Kendo UI ImageEditor? Localize the Reset action button label, customize the wording for resetting tool adjustments to default values, and translate the revert button in editor panes.
</div>

#### Example - customize reset button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                reset: "Zurücksetzen"
            }
        }
    });
    </script>

### messages.common.insert `String` *(default: "Insert")*

Defines the text of the confirmation button in the footer of the Text and the Shapes and Lines panes when the panes are opened to add new annotations, for example, from the sidebar. Clicking the button adds the pending annotations and changes as a single undo step and closes the pane.


<div class="meta-api-description">
How do I rename the Insert button in the ImageEditor Text or Shapes pane? Translate or customize the footer button that commits newly drawn shapes, lines, and text boxes to the image, localize the insert action label of the annotation tools, and set custom wording for adding annotations in different languages.
</div>

#### Example - customize the Insert button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            common: {
                insert: "Einfügen"
            }
        }
    });
    </script>

### messages.common.remove `String` *(default: "Remove")*

Deprecated. The Text and Shapes and Lines pane footer now uses [`messages.common.reset`](/api/ui/imageeditor/configuration/messages#messagescommonreset) to label the action that discards pending annotations and changes.

### messages.unsupportedFormat `Object`

Defines the text displayed when an uploaded image has an unsupported file format. The dialog's Cancel button uses `messages.common.cancel`.

<div class="meta-api-description">
How can I translate the ImageEditor unsupported file format dialog? Customize the invalid upload warning, its title, message with allowed file extensions, and the button that opens the file picker.
</div>

#### Example - localize the unsupported format dialog

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsupportedFormat: {
                title: "Unsupported file format",
                text: "The file format you selected isn't supported. Try again with a {0} file.",
                browseFiles: "Browse files"
            }
        }
    });
    </script>

### messages.unsupportedFormat.title `String` *(default: "Unsupported file format")*

Defines the title of the unsupported file format dialog.

<div class="meta-api-description">
How do I change the ImageEditor unsupported upload title? Translate the heading shown when a selected image file format is not allowed.
</div>

#### Example - customize the dialog title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsupportedFormat: { title: "Invalid image format" }
        }
    });
    </script>

### messages.unsupportedFormat.text `String` *(default: "The file format you selected isn't supported. Try again with a {0} file.")*

Defines the unsupported format message. The ImageEditor replaces `{0}` with the configured allowed file formats.

<div class="meta-api-description">
How can I change the ImageEditor invalid format explanation? Translate the upload error text while retaining the {0} placeholder for the allowed image file formats.
</div>

#### Example - customize the message

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsupportedFormat: { text: "Choose a supported {0} image file." }
        }
    });
    </script>

### messages.unsupportedFormat.browseFiles `String` *(default: "Browse files")*

Defines the label of the button that opens the file picker after an unsupported format is selected.

<div class="meta-api-description">
How do I translate the ImageEditor Browse files button? Customize the file picker action label in the unsupported format upload dialog.
</div>

#### Example - customize the browse button

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsupportedFormat: { browseFiles: "Choose another file" }
        }
    });
    </script>

### messages.failedUpload `Object`

Defines the text displayed when an image fails to load. The retry button uses `messages.unsupportedFormat.browseFiles`, and the Cancel button uses `messages.common.cancel`.

<div class="meta-api-description">
How do I localize the ImageEditor failed upload message? Customize the generic image loading error title and retry instructions without changing the empty-state placeholder.
</div>

#### Example - localize the failed upload dialog

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            failedUpload: {
                title: "Image could not be loaded",
                text: "Try again with a different image."
            }
        }
    });
    </script>

### messages.failedUpload.title `String` *(default: "Image could not be loaded")*

Defines the title of the failed upload dialog.

<div class="meta-api-description">
How can I translate the ImageEditor image loading failure heading? Customize the title of the error shown when an image cannot be loaded.
</div>

#### Example - customize the failed upload title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            failedUpload: { title: "Could not open image" }
        }
    });
    </script>

### messages.failedUpload.text `String` *(default: "Try again with a different image.")*

Defines the retry instructions when an image fails to load.

<div class="meta-api-description">
How can I translate the ImageEditor image load error instructions? Customize the failed upload retry message and prompt the user to select another image.
</div>

#### Example - customize the retry instructions

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            failedUpload: { text: "Select another image and try again." }
        }
    });
    </script>

### messages.unsavedChanges `Object`

Defines localization messages for the Unsaved changes dialog. The dialog opens when the active tool pane has pending changes and the user selects a tool in the sidebar or clicks the close button of the pane.


<div class="meta-api-description">
How do I localize the unsaved changes confirmation dialog in Kendo UI ImageEditor? Translate the title, message, discard, and confirm buttons of the prompt that appears when switching tools or closing a pane with pending edits, and customize the wording of the save or discard changes warning.
</div>

#### Example - localize the Unsaved changes dialog

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsavedChanges: {
                title: "Nicht gespeicherte Änderungen",
                text: "Sie haben nicht gespeicherte Änderungen. Klicken Sie auf Bestätigen, um sie zu speichern.",
                discard: "Verwerfen",
                confirm: "Bestätigen"
            }
        }
    });
    </script>

### messages.unsavedChanges.title `String` *(default: "Unsaved changes")*

Defines the title of the Unsaved changes dialog.


<div class="meta-api-description">
How do I change the title of the unsaved changes dialog in the ImageEditor? Customize or translate the heading of the confirmation prompt shown when a tool pane has pending edits, and localize the pending changes warning title.
</div>

#### Example - customize the dialog title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsavedChanges: {
                title: "Nicht gespeicherte Änderungen"
            }
        }
    });
    </script>

### messages.unsavedChanges.text `String` *(default: "You have unsaved changes. Click confirm to save them.")*

Defines the message of the Unsaved changes dialog.


<div class="meta-api-description">
How do I customize the unsaved changes message in Kendo UI ImageEditor? Translate or rewrite the text that warns users about pending edits before they switch tools or close a pane, and localize the body of the save or discard prompt.
</div>

#### Example - customize the dialog message

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsavedChanges: {
                text: "Sie haben nicht gespeicherte Änderungen. Klicken Sie auf Bestätigen, um sie zu speichern."
            }
        }
    });
    </script>

### messages.unsavedChanges.discard `String` *(default: "Discard")*

Defines the text of the dialog button that discards the pending changes of the pane and continues with the requested action.


<div class="meta-api-description">
How do I translate the Discard button in the ImageEditor unsaved changes dialog? Customize the label of the button that drops pending pane edits and continues to the selected tool or closes the pane, and localize discard actions.
</div>

#### Example - customize the Discard button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsavedChanges: {
                discard: "Verwerfen"
            }
        }
    });
    </script>

### messages.unsavedChanges.confirm `String` *(default: "Confirm")*

Defines the text of the primary dialog button that applies the pending changes of the pane and continues with the requested action.


<div class="meta-api-description">
How do I localize the Confirm button in the Kendo UI ImageEditor unsaved changes dialog? Customize the label of the primary button that saves pending pane edits before switching tools or closing the pane, and translate apply and continue actions.
</div>

#### Example - customize the Confirm button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            unsavedChanges: {
                confirm: "Bestätigen"
            }
        }
    });
    </script>

### messages.deleteAnnotation `Object`

Defines localization messages for the Delete annotation dialog. The dialog opens when the user deletes a saved annotation with the Delete button of the floating toolbar or with the `Delete` key. Annotations that are not inserted yet and exist only in the open Text or Shapes and Lines pane are removed without the dialog.


<div class="meta-api-description">
How do I localize the delete annotation confirmation dialog in Kendo UI ImageEditor? Translate the title, message, cancel, and delete buttons of the prompt that appears before a saved shape, line, or text annotation is removed, and customize the wording of the delete confirmation.
</div>

#### Example - localize the Delete annotation dialog

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteAnnotation: {
                title: "Anmerkung löschen",
                text: "Sie sind dabei, diese Anmerkung zu löschen.",
                cancel: "Abbrechen",
                confirm: "Löschen"
            }
        }
    });
    </script>

### messages.deleteAnnotation.title `String` *(default: "Delete annotation")*

Defines the title of the Delete annotation dialog.


<div class="meta-api-description">
How do I change the title of the delete annotation dialog in the ImageEditor? Customize or translate the heading of the confirmation prompt shown before a saved annotation is removed, and localize the delete warning title.
</div>

#### Example - customize the dialog title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteAnnotation: {
                title: "Anmerkung löschen"
            }
        }
    });
    </script>

### messages.deleteAnnotation.text `String` *(default: "You are about to delete this annotation.")*

Defines the message of the Delete annotation dialog.


<div class="meta-api-description">
How do I customize the delete annotation message in Kendo UI ImageEditor? Translate or rewrite the text that warns users before a saved shape, line, or text annotation is removed, and localize the body of the delete confirmation.
</div>

#### Example - customize the dialog message

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteAnnotation: {
                text: "Sie sind dabei, diese Anmerkung zu löschen."
            }
        }
    });
    </script>

### messages.deleteAnnotation.cancel `String` *(default: "Cancel")*

Defines the text of the dialog button that closes the dialog and keeps the annotation.


<div class="meta-api-description">
How do I translate the Cancel button in the ImageEditor delete annotation dialog? Customize the label of the button that keeps the selected annotation and closes the delete confirmation, and localize cancel actions.
</div>

#### Example - customize the Cancel button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteAnnotation: {
                cancel: "Abbrechen"
            }
        }
    });
    </script>

### messages.deleteAnnotation.confirm `String` *(default: "Delete")*

Defines the text of the primary dialog button that removes the annotation.


<div class="meta-api-description">
How do I localize the Delete button in the Kendo UI ImageEditor delete annotation dialog? Customize the label of the primary button that removes the saved annotation as a single undo step, and translate delete actions.
</div>

#### Example - customize the Delete button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteAnnotation: {
                confirm: "Löschen"
            }
        }
    });
    </script>

### messages.deleteImage `Object`

Defines localization messages for the Delete image dialog. The dialog opens when the user clicks the Delete image button of the toolbar that the Resize pane displays below the image. Confirming the dialog removes the image, closes the pane, clears the undo history, and displays the empty-state placeholder.


<div class="meta-api-description">
How do I localize the delete image confirmation dialog in Kendo UI ImageEditor? Translate the title, message, cancel, and delete buttons of the prompt that appears before the edited image is removed from the editor, and customize the wording of the remove image confirmation.
</div>

#### Example - localize the Delete image dialog

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteImage: {
                title: "Bild entfernen",
                text: "Sie sind dabei, dieses Bild zu entfernen.",
                cancel: "Abbrechen",
                confirm: "Entfernen"
            }
        }
    });
    </script>

### messages.deleteImage.title `String` *(default: "Delete image")*

Defines the title of the Delete image dialog.


<div class="meta-api-description">
How do I change the title of the delete image dialog in the ImageEditor? Customize or translate the heading of the confirmation prompt shown before the edited image is removed, and localize the remove image warning title.
</div>

#### Example - customize the dialog title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteImage: {
                title: "Bild entfernen"
            }
        }
    });
    </script>

### messages.deleteImage.text `String` *(default: "You are about to delete this image.")*

Defines the message of the Delete image dialog.


<div class="meta-api-description">
How do I customize the delete image message in Kendo UI ImageEditor? Translate or rewrite the text that warns users before the edited image is removed from the editor, and localize the body of the remove image confirmation.
</div>

#### Example - customize the dialog message

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteImage: {
                text: "Sie sind dabei, dieses Bild zu entfernen."
            }
        }
    });
    </script>

### messages.deleteImage.cancel `String` *(default: "Cancel")*

Defines the text of the dialog button that closes the dialog and keeps the image.


<div class="meta-api-description">
How do I translate the Cancel button in the ImageEditor delete image dialog? Customize the label of the button that keeps the edited image and closes the remove image confirmation, and localize cancel actions.
</div>

#### Example - customize the Cancel button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteImage: {
                cancel: "Abbrechen"
            }
        }
    });
    </script>

### messages.deleteImage.confirm `String` *(default: "Delete")*

Defines the text of the primary dialog button that removes the image.


<div class="meta-api-description">
How do I localize the Delete button in the Kendo UI ImageEditor delete image dialog? Customize the label of the primary button that removes the edited image and shows the upload placeholder, and translate remove image actions.
</div>

#### Example - customize the Delete button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            deleteImage: {
                confirm: "Entfernen"
            }
        }
    });
    </script>

### messages.floatingToolbar `Object`

Defines localization messages for the floating toolbars of the ImageEditor: the toolbar that appears for the selected annotation and the toolbar that the Resize pane displays below the image (Flip horizontal, Flip vertical, Download, and Delete image). The toolbar buttons display only icons and use the messages as their accessible labels and tooltips. While the selected annotation exists only in the open Text or Shapes and Lines pane and is not inserted yet, the Duplicate, Edit, and Delete buttons are disabled.


<div class="meta-api-description">
How do I localize the floating toolbar of selected annotations in Kendo UI ImageEditor? Translate the tooltips and accessible labels of the duplicate, edit, flip horizontal, flip vertical, and delete buttons shown for a selected shape, line, or text, and customize the names of the selection actions.
</div>

#### Example - localize the floating toolbar messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                label: "Auswahlaktionen",
                duplicate: "Duplizieren",
                edit: "Bearbeiten",
                flipHorizontal: "Horizontal spiegeln",
                flipVertical: "Vertikal spiegeln",
                delete: "Löschen"
            }
        }
    });
    </script>

### messages.floatingToolbar.label `String` *(default: "Selection actions")*

Defines the accessible name (`aria-label`) of the floating toolbar that appears for the selected annotation.


<div class="meta-api-description">
How do I localize the accessible name of the ImageEditor floating toolbar? Translate the aria-label that screen readers announce for the toolbar with the duplicate, edit, flip, and delete actions of the selected shape, line, or text annotation.
</div>

#### Example - customize the floating toolbar label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                label: "Auswahlaktionen"
            }
        }
    });
    </script>

### messages.floatingToolbar.duplicate `String` *(default: "Duplicate")*

Defines the accessible label and tooltip of the Duplicate button in the floating toolbar that creates a copy of the selected annotation.


<div class="meta-api-description">
How do I translate the Duplicate button of the ImageEditor floating toolbar? Customize the tooltip and accessible name of the action that copies the selected shape, line, or text annotation, and localize clone or copy commands.
</div>

#### Example - customize the Duplicate button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                duplicate: "Duplizieren"
            }
        }
    });
    </script>

### messages.floatingToolbar.edit `String` *(default: "Edit")*

Defines the accessible label and tooltip of the Edit button in the floating toolbar. The button opens the Text pane or the Shapes and Lines pane for the selected annotation and is disabled while a tool pane is open.


<div class="meta-api-description">
How do I customize the Edit button tooltip in the Kendo UI ImageEditor floating toolbar? Translate the accessible label of the action that opens the text or shapes pane to change the selected annotation, and localize edit commands for annotations.
</div>

#### Example - customize the Edit button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                edit: "Bearbeiten"
            }
        }
    });
    </script>

### messages.floatingToolbar.flipHorizontal `String` *(default: "Flip horizontal")*

Defines the accessible label and tooltip of the Flip horizontal button in the floating toolbar that mirrors the selected annotation horizontally.


<div class="meta-api-description">
How do I localize the Flip horizontal button of the ImageEditor floating toolbar? Customize the tooltip and accessible name of the action that mirrors the selected annotation from left to right, and translate horizontal flip commands.
</div>

#### Example - customize the Flip horizontal button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                flipHorizontal: "Horizontal spiegeln"
            }
        }
    });
    </script>

### messages.floatingToolbar.flipVertical `String` *(default: "Flip vertical")*

Defines the accessible label and tooltip of the Flip vertical button in the floating toolbar that mirrors the selected annotation vertically.


<div class="meta-api-description">
How do I translate the Flip vertical button in the Kendo UI ImageEditor floating toolbar? Customize the tooltip and accessible label of the action that mirrors the selected annotation upside down, and localize vertical flip commands.
</div>

#### Example - customize the Flip vertical button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                flipVertical: "Vertikal spiegeln"
            }
        }
    });
    </script>

### messages.floatingToolbar.delete `String` *(default: "Delete")*

Defines the accessible label and tooltip of the Delete button in the floating toolbar that removes the selected annotation. For a saved annotation, the button opens the Delete annotation dialog (see [`messages.deleteAnnotation`](/api/ui/imageeditor/configuration/messages#messagesdeleteannotation)).


<div class="meta-api-description">
How do I change the Delete button label in the ImageEditor floating toolbar? Translate or customize the tooltip and accessible name of the action that removes the selected shape, line, or text annotation, and localize delete commands.
</div>

#### Example - customize the Delete button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                delete: "Löschen"
            }
        }
    });
    </script>

### messages.floatingToolbar.download `String` *(default: "Download")*

Defines the accessible label and tooltip of the Download button in the toolbar that the Resize pane displays below the image. The button opens the Export Image dialog.


<div class="meta-api-description">
How do I localize the Download button below the image in the Kendo UI ImageEditor Resize pane? Customize the tooltip and accessible name of the action that opens the export dialog to save the edited image, and translate download or save commands.
</div>

#### Example - customize the Download button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                download: "Herunterladen"
            }
        }
    });
    </script>

### messages.floatingToolbar.deleteImage `String` *(default: "Delete image")*

Defines the accessible label and tooltip of the Delete image button in the toolbar that the Resize pane displays below the image. The button opens the Delete image dialog (see [`messages.deleteImage`](/api/ui/imageeditor/configuration/messages#messagesdeleteimage)).


<div class="meta-api-description">
How do I translate the Delete image button of the ImageEditor Resize pane toolbar? Customize the tooltip and accessible name of the action that removes the edited image after a confirmation, and localize remove image commands.
</div>

#### Example - customize the Delete image button label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            floatingToolbar: {
                deleteImage: "Bild entfernen"
            }
        }
    });
    </script>

### messages.export `Object`

Defines localization messages for the modal Export Image dialog. The dialog displays a thumbnail of the edited image with the estimated file size (`fileSize`) next to the File Name input and the File Format radio buttons (JPEG, PNG, and WebP). The JPEG and WebP formats use the [`saveAs.quality`](/api/ui/imageeditor/configuration/saveas#saveasquality) setting.


<div class="meta-api-description">
How do I translate the export dialog in Kendo UI ImageEditor? Localize export modal dialog text, translate file name, file format, file size readout, and download export button labels into different languages.
</div>

#### Example - localize export dialog messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            export: {
                title: "Bild exportieren",
                fileName: "Dateiname",
                fileFormat: "Dateiformat",
                fileSize: "Dateigröße:",
                exportButton: "Herunterladen"
            }
        }
    });
    </script>

### messages.export.title `String` *(default: "Export Image")*

Defines the title of the Export Image dialog that the Save tool of the toolbar opens.


<div class="meta-api-description">
How do I change the title of the export dialog in Kendo UI ImageEditor? Customize or translate the heading of the modal window that saves or downloads the edited image, and localize the export dialog title.
</div>

#### Example - customize the Export Image dialog title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            export: {
                title: "Bild exportieren"
            }
        }
    });
    </script>

### messages.export.fileName `String` *(default: "File Name")*

Defines the label of the File Name input in the Export Image dialog.


<div class="meta-api-description">
How do I translate the File Name label of the ImageEditor export dialog? Customize the caption of the text input that sets the name of the downloaded image file, and localize file name settings for saving images.
</div>

#### Example - customize the File Name label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            export: {
                fileName: "Dateiname"
            }
        }
    });
    </script>

### messages.export.fileFormat `String` *(default: "File Format")*

Defines the label of the File Format radio buttons (JPEG, PNG, and WebP) in the Export Image dialog.


<div class="meta-api-description">
How do I localize the File Format label in the Kendo UI ImageEditor export dialog? Customize the caption of the radio group that selects JPEG, PNG, or WebP output, and translate image format selection.
</div>

#### Example - customize the File Format label

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            export: {
                fileFormat: "Dateiformat"
            }
        }
    });
    </script>

### messages.export.fileSize `String` *(default: "File Size:")*

Defines the text that the Export Image dialog displays below the image thumbnail before the estimated file size.


<div class="meta-api-description">
How do I translate the estimated file size text of the ImageEditor export dialog? Customize the caption next to the predicted size of the exported image, and localize the file size readout shown below the thumbnail.
</div>

#### Example - customize the file size text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            export: {
                fileSize: "Dateigröße:"
            }
        }
    });
    </script>

### messages.export.exportButton `String` *(default: "Export")*

Defines the text of the primary button in the Export Image dialog that downloads the image.


<div class="meta-api-description">
How do I change the Export button text of the Kendo UI ImageEditor export dialog? Customize or translate the label of the primary action that downloads the edited image in the selected format, and localize save or download commands.
</div>

#### Example - customize the Export button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            export: {
                exportButton: "Exportieren"
            }
        }
    });
    </script>

### messages.placeholder `Object`

Defines localization messages for the empty-state placeholder shown in the canvas area when no image is loaded.


<div class="meta-api-description">
How do I customize the empty state placeholder in Kendo UI ImageEditor before an image is loaded? Configure or localize the empty canvas placeholder shown before an image is loaded, customize the welcome or empty-state title, hint text, and upload button label displayed when the editor has no image, translate the "no image loaded" prompt, and control the wording of the initial call-to-action shown in the editing area prior to uploading a file.
</div>

#### Example - localize placeholder messages

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            placeholder: {
                title: "Bereit loszulegen?",
                text: "Laden Sie eine JPEG-, PNG- oder WebP-Datei hoch, um alle Funktionen des ImageEditor freizuschalten.",
                buttonText: "Bild hochladen"
            }
        }
    });
    </script>

### messages.placeholder.title  `String` *(default: "Ready to create?")*

Defines the localization for the title text of the empty-state placeholder.


<div class="meta-api-description">
How do I change the placeholder title text in Kendo UI ImageEditor before an upload? Translate or customize the heading shown in the empty canvas placeholder before an image has been loaded, configure the welcome title text for the initial empty state, and set localized wording for the call-to-action heading displayed prior to uploading a file.
</div>

#### Example - customize placeholder title

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            placeholder: {
                title: "Bereit loszulegen?"
            }
        }
    });
    </script>

### messages.placeholder.text  `String` *(default: "Upload a JPEG, PNG, or WebP file to unlock the full capabilities of ImageEditor.")*

Defines the localization for the hint text of the empty-state placeholder.


<div class="meta-api-description">
How do I change the placeholder hint text in Kendo UI ImageEditor before an upload? Translate or customize the descriptive hint or instructional text shown in the empty canvas placeholder before any image is loaded, configure the supported file formats message, and set localized wording for the guidance text displayed alongside the upload call-to-action.
</div>

#### Example - customize placeholder hint text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            placeholder: {
                text: "Laden Sie eine JPEG-, PNG- oder WebP-Datei hoch, um alle Funktionen des ImageEditor freizuschalten."
            }
        }
    });
    </script>

### messages.placeholder.buttonText  `String` *(default: "Upload Image")*

Defines the localization for the upload button text of the empty-state placeholder.


<div class="meta-api-description">
How do I change the upload button label in Kendo UI ImageEditor's empty state? Translate or customize the label of the upload button shown in the empty canvas placeholder before an image is loaded, configure the call-to-action button text that opens the file picker, and set localized wording for the initial upload trigger.
</div>

#### Example - customize placeholder button text

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        messages: {
            placeholder: {
                buttonText: "Bild hochladen"
            }
        }
    });
    </script>

## Methods

### canRedo

Determines whether there are undone actions in the redo history stack that can be re-applied.


<div class="meta-api-description">
How do I check if redo is available in Kendo UI ImageEditor? Determine whether redo actions are possible, check the redo stack status, verify if undone image modifications can be reapplied, control UI button enabled state for redo commands, and query redo availability during an image editing session.
</div>

#### Returns

`Boolean` Returns `true` if redo is possible; otherwise `false`.

#### Example - check if redo is available

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var hasRedo = imageEditor.canRedo();
    </script>

### canUndo

Determines whether there are committed actions in the undo history stack that can be reverted.


<div class="meta-api-description">
How do I check if undo is available in Kendo UI ImageEditor? Determine whether undo actions are possible, check if modifications can be reverted, inspect undo history availability, control undo button state in custom toolbars, and verify if previous image editing steps exist.
</div>

#### Returns

`Boolean` Returns `true` if undo is possible; otherwise `false`.

#### Example - check if undo is available

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var hasUndo = imageEditor.canUndo();
    </script>

### clearHistory

Clears both undo and redo stacks in the editing engine and widget.


<div class="meta-api-description">
How do I clear the undo redo history in Kendo UI ImageEditor? Clear all recorded undo and redo steps, purge the command history stack, reset history depth to zero, prevent users from reverting past modifications after milestone saves, and clean up memory associated with previous document states.
</div>

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - clear command history

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.clearHistory();
    </script>

### clearSelection

Deselects any currently active annotation on the canvas and hides the floating toolbar.


<div class="meta-api-description">
How do I deselect an annotation in Kendo UI ImageEditor? Clear the active selection on canvas shapes or text, dismiss floating toolbars, remove selection outlines and resize handles from annotations, and programmatically unfocus selected canvas objects.
</div>

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - clear active annotation selection

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.clearSelection();
    </script>

### close

Closes the active editing session, removes the canvas element, resets document state and command history, and displays an empty placeholder.


<div class="meta-api-description">
How do I close or unload the active image in Kendo UI ImageEditor? Close the current editing session, unload the image from canvas, clear the document state and history stacks, destroy canvas elements, and reset the ImageEditor to its initial empty state.
</div>

#### Example - close the editing session

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.close();
    </script>

### closePane

Closes the currently active tool action pane and deselects its corresponding button in the sidebar. Pending changes in the pane are discarded without displaying the Unsaved changes dialog.


<div class="meta-api-description">
How do I programmatically close the action pane in Kendo UI ImageEditor? Close open tool panels such as crop, resize, or adjustments, dismiss the active tool drawer, hide side action panels, deselect active sidebar buttons, and return the editor to the standard canvas view.
</div>

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - close the active action pane

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        imageRendered: function(e) {
            e.sender.openPane("crop");
            e.sender.closePane();
        }
    });
    </script>

### deleteAnnotation

Deletes a canvas annotation by its unique identifier, or deletes the currently selected annotation when no ID is provided. The method does not open the Delete annotation dialog that the Delete button of the floating toolbar and the `Delete` key display for saved annotations.


<div class="meta-api-description">
How do I delete or remove an annotation in Kendo UI ImageEditor? Remove a shape, text box, or line annotation from the canvas, delete annotations by ID or current selection, programmatically discard drawn elements, and update document layers after annotation removal.
</div>

#### Parameters

##### id `String` *(optional)*

The unique identifier of the annotation to delete. If omitted, the currently selected annotation is removed.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - delete an annotation

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.deleteAnnotation("anno-1");
    </script>

### destroy

Prepares the ImageEditor for safe removal from the DOM by detaching all event listeners and destroying internally hosted widgets (ToolBar, FloatingToolBar, dialogs, and components).


<div class="meta-api-description">
How do I safely destroy and clean up Kendo UI ImageEditor? Clean up widget resources, remove event handlers from the DOM, destroy nested toolbar, floating toolbar, and dialog components, prevent memory leaks, and finalize the ImageEditor lifecycle prior to removing its element.
</div>

#### Example - destroy the ImageEditor widget

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.destroy();
    $("#imageEditor").empty();
    </script>

### document

Returns the current image document. The document is a serializable object with the `crop`, `transform`, `resize`, `adjustments`, `filters`, `redactions`, `annotations`, `frames`, and `shadow` fields. While a tool pane shows a preview, the returned document includes the previewed changes. To get only the committed changes, use the [save](/api/ui/imageeditor/methods/save) method.


<div class="meta-api-description">
How do I get the current document state from Kendo UI ImageEditor? Retrieve the active image document object, inspect non-destructive editing layers, read applied crop, transform, resize, filters, adjustments, redactions, frames, shadow, and annotations, including live previews, and clone the image state model for custom processing.
</div>

#### Returns

`Object` The current document. If no image is loaded, returns the default document or the document that was set through `setDocument` or `load`.

#### Example - get the current document state

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var doc = imageEditor.document();
    </script>

### drawCanvas

Draws the canvas element with an Image. Triggers the `imageRendered` event.


<div class="meta-api-description">
What is the purpose of calling the `drawCanvas` method in Kendo UI ImageEditor? Refresh or redraw the editing canvas by rendering the current image with all applied transformations, synchronize visual updates, repaint the underlying canvas element, trigger events upon completion, update display after image changes or edits, force canvas re-rendering, repaint preview area, synchronize the image buffer with the visible canvas, control drawing operations on the editing surface, enable immediate visual feedback after modifying or loading images.
</div>

#### Parameters

##### image `Object`

The Image instance.

#### Example - draw image to canvas

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor();
    var imageEditor = $("#imageEditor").data("kendoImageEditor");

    imageEditor.drawImage("https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg").done(function(image) {
        imageEditor.drawCanvas(image);
    });
    </script>

### drawImage

Loads an image from a URL or data URI and returns a jQuery Promise that resolves with the loaded `HTMLImageElement`.


<div class="meta-api-description">
How do I programmatically load an image into Kendo UI ImageEditor? Load and preload an image instance from a URL or base64 string, return a promise resolving with the loaded image element, prepare image sources before rendering on canvas, and handle asynchronous image fetching.
</div>

#### Parameters

##### imageUrl `String`

The URL path to the image or a base64 encoded data URI.

#### Returns

`Promise` A jQuery promise resolved with the loaded `HTMLImageElement` instance.

#### Example - load an image with drawImage

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor();
    var imageEditor = $("#imageEditor").data("kendoImageEditor");

    imageEditor.drawImage("https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg").done(function(image) {
        imageEditor.drawCanvas(image);
    });
    </script>

### duplicateAnnotation

Duplicates the specified canvas annotation or the currently selected annotation, placing the clone with an offset position.


<div class="meta-api-description">
How do I duplicate or clone an annotation in Kendo UI ImageEditor? Clone drawn shapes, lines, or text annotations, duplicate selected canvas objects with offset coordinates, copy existing annotations programmatically, and add duplicate items to the document layers.
</div>

#### Parameters

##### id `String` *(optional)*

The ID of the annotation to duplicate. If omitted, the currently selected annotation is duplicated.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - duplicate an annotation

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.duplicateAnnotation("anno-1");
    </script>

### executeCommand

Executes an ImageEditor command by name. The method triggers the [execute](/api/ui/imageeditor/events/execute) event before running the command. If the event is prevented, the command does not run.


<div class="meta-api-description">
How do I programmatically apply image editing operations using Kendo UI's ImageEditor? Run, invoke, perform, or apply image editing operations programmatically by executing named widget commands or engine commands such as rotate, flip, or filter with optional parameters, await the returned promise until the change is applied, control image adjustments, or manipulate visuals dynamically during runtime, enabling developers to call editor functions, execute transformation or filter commands, and integrate automated or scripted modifications within interactive or batch workflows.
</div>

#### Parameters

##### args `Object`

An object containing command parameters:
- `args.command` `String` — The command name. Accepts either a widget command class name (for example, `"ZoomImageEditorCommand"`, `"OpenPaneImageEditorCommand"`, `"UndoImageEditorCommand"`, `"ExportImageEditorCommand"`, `"SaveImageEditorCommand"`) or an editing engine command name (for example, `"rotate"`, `"flip"`, `"filter"`, `"resetCrop"`, or `"resetTransform"`).
- `args.options` `Object|String|Number` *(optional)* — Options passed to the command. For engine commands, the value is passed as the command argument, for example `90` for `"rotate"` or `"sepia"` for `"filter"`.

#### Returns

`Promise` A Promise that resolves when the command completes. The Promise resolves without a value when the `execute` event is prevented or when an engine command runs without a loaded image. The Promise is rejected and the [error](/api/ui/imageeditor/events/error) event fires when the command name is not recognized or when an engine command such as `"rotate"` or `"filter"` fails. When a built-in `*ImageEditorCommand` class fails, the failure is reported through the `error` event and the Promise resolves. The `ExportImageEditorCommand` opens the Export Image dialog, while the `SaveImageEditorCommand` downloads the edited image directly by using the [saveAs](/api/ui/imageeditor/configuration/saveas) settings.

#### Example - execute a zoom command

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        imageRendered: function(e) {
            e.sender.executeCommand({
                command: "ZoomImageEditorCommand",
                options: "fitToScreen"
            });
        }
    });
    </script>

#### Example - execute engine commands

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        imageRendered: function(e) {
            var imageEditor = e.sender;

            imageEditor.executeCommand({ command: "rotate", options: 90 }).then(function() {
                return imageEditor.executeCommand({ command: "filter", options: "sepia" });
            });
        }
    });
    </script>

### exportImage

Asynchronously renders the full composite image canvas and exports it as a `Blob` according to specified format and quality settings.


<div class="meta-api-description">
How do I export the edited image as a Blob in Kendo UI ImageEditor? Export full resolution canvas output to an image Blob, configure export format to PNG, JPEG, or WebP, specify compression quality factor, programmatically obtain binary image data, and prepare edited images for server upload.
</div>

#### Parameters

##### settings `Object` *(optional)*

Configuration object for the export:
- `settings.fileName` `String` *(optional)* — The suggested file name.
- `settings.format` `String` *(optional)* — The image format (`"png"`, `"jpeg"`, or `"webp"`).
- `settings.quality` `Number` *(optional)* — Quality factor between `0` and `1` for lossy formats.

#### Returns

`Promise` A Promise that resolves with the generated image `Blob`. The Promise is rejected when no image is loaded or when the image cannot be exported, for example, when it is hosted on another domain that does not allow cross-origin access.

#### Example - export image as WebP Blob

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        imageRendered: function(e) {
            e.sender.exportImage({ format: "webp", quality: 0.85 }).then(function(blob) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
                console.log("Blob size in bytes:", blob.size);
            });
        }
    });
    </script>

### flipAnnotation

Flips the specified annotation, or the currently selected annotation, horizontally or vertically.


<div class="meta-api-description">
How do I flip an annotation horizontally or vertically in Kendo UI ImageEditor? Mirror annotations along horizontal or vertical axes, flip shapes, text, and vector marks, toggle annotation flip orientation programmatically, and update mirrored annotation layers on the canvas.
</div>

#### Parameters

##### id `String` *(optional)*

The ID of the annotation to flip. If omitted, the currently selected annotation is flipped.

##### direction `String` *(default: "horizontal")*

The flip direction: `"horizontal"` or `"vertical"`.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - flip an annotation horizontally

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.flipAnnotation("anno-1", "horizontal");
    </script>

### getCanvasElement

Returns the active `<canvas>` DOM element used by the ImageEditor.


<div class="meta-api-description">
How to access the canvas element in Kendo UI ImageEditor for custom pixel manipulation? Access the native HTMLCanvasElement from the image editor component to manipulate the canvas directly, retrieve the canvas DOM element for low-level canvas operations, obtain the drawing context with getContext(), export image data using toDataURL() or toBlob(), perform custom pixel manipulation or reads, attach native event listeners for advanced interactions, configure or extend drawing capabilities beyond the editor’s built-in tools, and enable integration with other canvas-based APIs or custom rendering workflows by retrieving and controlling the raw canvas element used by the image editor.
</div>

#### Returns

`HTMLCanvasElement` The active canvas DOM element.

#### Example - get the canvas element

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var canvas = imageEditor.getCanvasElement();
    </script>

### getCurrent2dContext

Returns the 2D rendering context object (`CanvasRenderingContext2D`) of the active canvas.


<div class="meta-api-description">
How do I access the 2D drawing context in a Kendo UI ImageEditor? Retrieve the 2D drawing context from the image editor’s canvas to access and manipulate pixel data, perform custom rendering, modify images programmatically, obtain canvas pixel maps, apply transformations, draw shapes or images, read or write individual pixels, use canvas APIs like drawImage, getImageData, putImageData, and execute direct pixel operations on the editing surface for enhanced graphic control and interactive editing workflows.
</div>

#### Returns

`CanvasRenderingContext2D` The 2D rendering context of the canvas.

#### Example - get the 2D canvas context

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var ctx = imageEditor.getCurrent2dContext();
    </script>

### getCurrentImage

Returns the underlying `HTMLImageElement` loaded in the ImageEditor.


<div class="meta-api-description">
How to get the currently loaded image in Kendo UI ImageEditor? Retrieve or access the currently loaded image within an image editing interface, obtain the active or present image data including its source, dimensions, metadata, or image object for use in transformations, modifications, exporting, or custom rendering workflows. Enable fetching of the current image state after initialization or image loading events, allowing inspection or passing of image information to other editing functions or processing routines. Useful for querying the active image content, interacting with image properties, or integrating with image manipulation features dynamically.
</div>

#### Returns

`HTMLImageElement` The active image DOM element.

#### Example - get the current image element

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var img = imageEditor.getCurrentImage();
    </script>

### getZoomLevel

Returns the current zoom scale factor (where `1` represents 100% actual size).


<div class="meta-api-description">
How to get the current zoom factor in Kendo UI ImageEditor? Retrieve the current zoom scale or zoom factor applied in an image editor to obtain the numeric value representing the magnification level, such as 1 for 100%, useful for syncing zoom displays, saving or restoring zoom states, calculating image coordinates or dimensions after zooming, controlling zoom-based logic, or integrating zoom level information in workflows or UI updates.
</div>

#### Returns

`Number` The current zoom scale factor.

#### Example - get current zoom level

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var currentZoom = imageEditor.getZoomLevel();
    </script>

### load

Restores a serialized document, such as the result of the [save](/api/ui/imageeditor/methods/save) method, clears the undo and redo history, and redraws the canvas. Triggers the [change](/api/ui/imageeditor/events/change) event with `reason` set to `"load"`. If no image is loaded, the document is applied when the next image opens.


<div class="meta-api-description">
How do I restore or load an existing document state in Kendo UI ImageEditor? Load saved document JSON into the image editor, restore previous adjustments, annotations, and layer configurations, deserialize editing projects, reset command history, and re-render canvas graphics from saved state data.
</div>

#### Parameters

##### state `Object|String`

The serialized document state object or JSON string.

#### Example - restore a serialized document state

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var savedState = imageEditor.save();

    imageEditor.load(savedState);
    </script>

### nudgeAnnotation

Moves the currently selected annotation by the specified horizontal (`dx`) and vertical (`dy`) pixel deltas.


<div class="meta-api-description">
How do I nudge or move an annotation by pixel offsets in Kendo UI ImageEditor? Nudge active canvas annotations with fine pixel adjustments, move shapes or text boxes incrementally by x and y coordinates, support keyboard arrow nudging workflows, and update annotation placement with precise offsets.
</div>

#### Parameters

##### dx `Number`

The horizontal pixel delta.

##### dy `Number`

The vertical pixel delta.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - nudge an annotation

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.selectAnnotation("anno-1");
    imageEditor.nudgeAnnotation(5, -5);
    </script>

### open

Loads and decodes an image source into the ImageEditor, performing validation against the configured [fileLimits](/api/ui/imageeditor/configuration/filelimits) before initializing the editing canvas. If the validation or the decoding fails, the method triggers the [error](/api/ui/imageeditor/events/error) event and the returned Promise is rejected.


<div class="meta-api-description">
How do I open an image file or blob in Kendo UI ImageEditor? Load images from files, Blobs, HTMLImageElements, URLs, or data URIs, validate image dimensions and file sizes against security constraints, decode drawable image buffers, and initialize new image editing sessions programmatically.
</div>

#### Parameters

##### image `HTMLImageElement|Blob|String`

The image source to open (an HTMLImageElement, Blob, File, or URL/data URI string).

##### sourceInfo `Object` *(optional)*

Optional metadata about the image file:
- `sourceInfo.name` `String` *(optional)* — The file name.
- `sourceInfo.size` `Number` *(optional)* — The file size in bytes.
- `sourceInfo.width` `Number` *(optional)* — Source image width in pixels.
- `sourceInfo.height` `Number` *(optional)* — Source image height in pixels.

#### Returns

`Promise` A Promise that resolves when the image is loaded and validated, and is rejected when the validation or the decoding fails.

#### Example - open an image from URL

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor();
    var imageEditor = $("#imageEditor").data("kendoImageEditor");

    imageEditor.open("https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg");
    </script>

### openPane

Opens a tool action pane by name (such as `"crop"`, `"resize"`, `"rotate"`, `"text"`, `"shapes"`, `"redaction"`, `"adjustments"`, `"filters"`, `"frames"`, or `"shadow"`). The `"annotations"` name opens the Shapes and Lines pane. If another pane has pending changes, the method discards them without displaying the Unsaved changes dialog.


<div class="meta-api-description">
How do I programmatically open tool panes in Kendo UI ImageEditor? Open specific tool panels like crop, resize, rotate, adjustments, filters, redaction, or frames, activate sidebar tools programmatically, reveal tool setting panels beside the canvas, and trigger editing workflows via API.
</div>

#### Parameters

##### paneName `String`

The name of the tool pane to open.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - open the crop tool pane

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        imageRendered: function(e) {
            e.sender.openPane("crop");
        }
    });
    </script>

### redo

Reapplies the most recent undone editing modification.


<div class="meta-api-description">
How do I redo an action in Kendo UI ImageEditor? Redo the last undone image modification, reapply reverted filter or transform operations, step forward in the command history stack, trigger redo commands programmatically, and update canvas state with reapplied changes.
</div>

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - redo the last undone action

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.undo();
    imageEditor.redo();
    </script>

### removeAnnotation

Removes a canvas annotation by its unique identifier, or removes the currently selected annotation when no ID is provided. This method is an alias of the [deleteAnnotation](/api/ui/imageeditor/methods/deleteannotation) method.


<div class="meta-api-description">
How do I remove an annotation from the canvas in Kendo UI ImageEditor? Remove or erase a shape, line, arrow, or text box annotation by ID or the current selection, discard drawn overlays programmatically, clear a selected markup element, and update the annotation layers of the edited image.
</div>

#### Parameters

##### id `String` *(optional)*

The unique identifier of the annotation to remove. If omitted, the currently selected annotation is removed.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - remove the selected annotation

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.removeAnnotation();
    </script>

### save

Returns the committed editing document as a serializable object containing the crop, transform, resize, adjustments, filters, redactions, annotations, frames, and shadow layers. Changes that are only previewed in an open tool pane are not included. Pass the result to the [load](/api/ui/imageeditor/methods/load) method to restore it.


<div class="meta-api-description">
How do I save and serialize the ImageEditor document state in Kendo UI? Serialize the editing project state to JSON, save non-destructive layers, transforms, and annotations for later restoration, extract document definitions from the engine, and export project data to storage.
</div>

#### Returns

`Object` The committed document.

#### Example - serialize document state

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var state = imageEditor.save();
    </script>

### selectAnnotation

Selects a canvas annotation by its unique identifier, displaying its bounding box handles and anchoring the floating toolbar. Passing `null` clears the selection.


<div class="meta-api-description">
How do I programmatically select an annotation in Kendo UI ImageEditor? Select canvas shapes, text, or lines by ID, display annotation resize and rotation handles, position floating toolbars adjacent to active annotations, and highlight specific drawn elements.
</div>

#### Parameters

##### id `String|null`

The ID of the annotation to select, or `null` to clear the current selection.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - select an annotation by ID

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.selectAnnotation("anno-1");
    </script>

### setDocument

Replaces the active document with the provided document object and re-renders the canvas. Fields that are omitted from the object are reset to their defaults. Triggers the [change](/api/ui/imageeditor/events/change) event with `reason` set to `"setDocument"`. If no image is loaded, the document is applied when the next image opens.


<div class="meta-api-description">
How do I set the document state in Kendo UI ImageEditor? Replace the active document model with a new state object, apply pre-configured adjustments, filters, and annotations, programmatically update image layers, and redraw the canvas with updated document properties.
</div>

#### Parameters

##### doc `Object`

The document object to apply.

#### Example - apply a document state

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    var doc = imageEditor.document();

    doc.transform = { rotation: 90 };
    imageEditor.setDocument(doc);
    </script>

### undo

Reverts the most recent committed image editing modification.


<div class="meta-api-description">
How do I undo an action in Kendo UI ImageEditor? Revert the last committed image modification, step backward in the command history stack, undo cropping, adjustments, or annotation changes programmatically, and restore previous document states.
</div>

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - undo the last action

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.undo();
    </script>

### zoom

Adjusts the zoom level of the image canvas. Accepts a numeric zoom scale factor (`0.1` to `8.0`) or a preset string (`"actualSize"`, `"fitToScreen"`, `"fillScreen"`, `"zoomIn"`, `"zoomOut"`). Zooming changes only the display scale and does not affect the exported image dimensions. Users can also zoom by pressing `Ctrl` (`Cmd` on macOS) while scrolling the mouse wheel over the canvas. A plain mouse wheel scrolls the canvas container. The zoom input in the toolbar displays **Fit** or **Fill** while the respective level is active and the current zoom as a percentage, for example `125%`, after any other zoom change.

The `"fitToScreen"` level keeps the whole image fitted to the canvas area and the `"fillScreen"` level keeps the canvas area filled with the image: the ImageEditor fits or fills the image again when a tool pane opens or closes, when the ImageEditor is resized, and when an operation such as crop, resize, or rotation changes the image size. The other levels keep the zoom level, and the canvas container scrolls when the image does not fit.


<div class="meta-api-description">
How do I zoom in, zoom out, fit or fill the image in Kendo UI ImageEditor? Adjust canvas zoom level, scale image display between 10% and 800%, apply zoom presets like fit to screen, fill screen, or actual size, programmatically magnify or shrink the editing view, and control image canvas scaling.
</div>

#### Parameters

##### level `Number|String`

The target zoom factor (a numeric value between `0.1` and `8.0`) or a preset string: `"actualSize"`, `"fitToScreen"`, `"fillScreen"`, `"zoomIn"`, `"zoomOut"`.

#### Returns

`kendo.ui.ImageEditor` The widget instance for method chaining.

#### Example - set zoom level

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.zoom("fitToScreen");
    </script>

## Events

### change

Fired when the image document changes due to command execution, tool pane previews, undo, redo, or document replacement through the `setDocument` and `load` methods.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How do I detect document state changes in Kendo UI ImageEditor? Listen for change events when image modifications are applied or previewed, track document mutations from undo, redo, or commands, inspect updated document layers and filters, and synchronize external application state when the image changes.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.document `Object`

The updated document. During a preview, the document includes the previewed changes.

##### e.reason `String`

The reason for the document change. The possible values are:

- `"execute"` — A command was committed.
- `"preview"` — A tool pane preview was updated.
- `"undo"` — The last change was reverted.
- `"redo"` — The last reverted change was reapplied.
- `"setDocument"` — The `setDocument` method was called.
- `"load"` — The `load` method was called.

##### e.command `String` *(optional)*

The name of the engine command that produced the change, for example `"rotate"` or `"crop"`. When the Text, Shapes and Lines, or Blur and Pixelate pane applies its changes as a single step, the value is `"text"`, `"shapes"`, or `"redaction"`. Not set for the `"setDocument"` and `"load"` reasons.

#### Example - subscribe to the "change" event during initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        change: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("Document changed, reason:", e.reason);
        }
    });
    </script>

#### Example - subscribe to the "change" event after initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("change", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("Document changed, reason:", e.reason);
    });
    </script>

### close

Fired when a tool action pane (such as crop, resize, rotate, or adjustments) or export dialog closes. Clicking the sidebar tool of the open pane closes the pane and fires only the `close` event.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How do I know when a tool pane closes in Kendo UI ImageEditor? Detect when tool action panels or export dialogs are closed or dismissed, handle pane close events, track when crop, resize, or adjustment drawers hide, and update UI state upon tool panel closure.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.pane `String`

The name of the closed pane (for example `"crop"`, `"resize"`, `"rotate"`). When the Export Image dialog closes, the value is `"export"`.

#### Example - subscribe to the "close" event during initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        close: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("Closed pane:", e.pane);
        }
    });
    </script>

#### Example - subscribe to the "close" event after initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("close", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("Closed pane:", e.pane);
    });
    </script>

### error

Fired when image loading, decoding, file validation, export, or an editing engine command fails.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How do I handle errors when loading images in Kendo UI ImageEditor? Detect and respond to failures during image loading by capturing error events, enabling handling of load issues such as broken links, unsupported formats, oversized files, failed exports, or network interruptions. Implement error callbacks or listeners to manage fallback actions like showing error messages, triggering retries, fallback images, logging error details for debugging, or notifying users when image resources fail to load within image editing components or interfaces. This covers scenarios involving image load exceptions, failure notifications, error handling workflows, recovery strategies, and diagnostic tracking for image processing failures.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.error `Object`

The error object, for example the validation error when a file exceeds the configured `fileLimits`.

##### e.message `String`

The error message description.

#### Example - subscribe to the "error" event during initialization

```html
    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "invalid-image-url.jpg",
        error: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("ImageEditor error:", e.message);
        }
    });
    </script>
```

#### Example - subscribe to the "error" event after initialization

```html
    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "invalid-image-url.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("error", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("ImageEditor error:", e.message);
    });
    </script>
```

### execute

Fired when a command is about to run, either through the toolbar, the sidebar, a keyboard shortcut, or the [executeCommand](/api/ui/imageeditor/methods/executecommand) method. Calling `e.preventDefault()` halts command execution.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How do I detect when a user runs an image editing command within the Kendo UI ImageEditor? Detect and handle when image editing actions or commands are run within the editor, including user-triggered operations like toolbar clicks, keyboard shortcuts, or programmatic API calls, enabling you to listen for execution events, respond to command invocations, trigger custom workflows, update interface components, track editing activity, and integrate with undo, redo, or logging mechanisms by capturing every command execution or action performed in the image editing environment.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.command `String`

The name of the command, for example `"OpenPaneImageEditorCommand"` or an engine command name such as `"rotate"`.

##### e.options `Object` *(optional)*

The options of the command.

##### e.preventDefault `Function`

If invoked prevents execution of the command.

#### Example - subscribe to the "execute" event during initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        execute: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("Command executed:", e.command);
        }
    });
    </script>

#### Example - subscribe to the "execute" event after initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("execute", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("Command executed:", e.command);
    });
    </script>

### imageLoaded

Fired when an image has been successfully decoded and loaded into memory before drawing to the canvas. Calling `e.preventDefault()` prevents drawing the image.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How to detect when an image finishes loading in Kendo UI Image Editor? Detect when an image finishes loading to trigger custom actions like inspecting, validating, modifying, or transforming image data before display. Monitor image load completion events to intercept automatic rendering, control behavior by preventing default rendering, cancel or delay image display, and implement custom post-load logic such as filtering, analyzing, or replacing images upon load. Enable event-driven handling for image readiness, load validation, preprocessing, or conditional rendering decisions in image editing workflows.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.image `HTMLImageElement`

The loaded HTML image element instance.

##### e.preventDefault `Function`

If invoked prevents drawing the image to the canvas.

#### Example - subscribe to the "imageLoaded" event during initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        imageLoaded: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("Image dimensions:", e.image.width, "x", e.image.height);
        }
    });
    </script>

#### Example - subscribe to the "imageLoaded" event after initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("imageLoaded", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("Image dimensions:", e.image.width, "x", e.image.height);
    });
    </script>

### imageRendered

Fired after the canvas is freshly rendered or updated with the image following an operation or redraw cycle.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How to detect when an image editing canvas is finished rendering in Kendo UI for jQuery? Trigger notifications when the image editing canvas completes drawing or finishes rendering visual content, enabling detection of when updates, redraws, or image processing operations are done; developers often seek to listen for rendering completion events after applying filters, transformations, or invoking canvas redraw methods to control UI updates, enable save or export buttons, synchronize post-processing tasks like thumbnail generation, or perform additional image adjustments once rendering is finalized.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.canvas `HTMLCanvasElement`

The active Canvas DOM element.

##### e.ctx `CanvasRenderingContext2D`

The 2D rendering context of the canvas element.

##### e.image `HTMLImageElement`

The active Image instance.

#### Example - subscribe to the "imageRendered" event during initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        imageRendered: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("Canvas rendered, width:", e.canvas.width, "height:", e.canvas.height);
        }
    });
    </script>

#### Example - subscribe to the "imageRendered" event after initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("imageRendered", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("Canvas rendered, width:", e.canvas.width, "height:", e.canvas.height);
    });
    </script>

### kendoKeydown

Triggered when the user presses a keyboard key while the ImageEditor is focused.

The event handler function context (available via the `this` keyword) will be set to the widget instance.

<div class="meta-api-description">
How do I handle keyboard events in Kendo UI ImageEditor? Capture and intercept keydown events fired while the ImageEditor is focused, enabling custom keyboard navigation, overriding default key behaviors, preventing built-in keydown logic with the preventKendoKeydown flag, canceling native browser actions via preventDefault, and implementing custom keyboard shortcuts or accessibility enhancements within the ImageEditor component.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.preventKendoKeydown `Boolean`

If set to `true` prevents the default ImageEditor keydown logic.

##### e.preventDefault `Function`

If invoked cancels the default action that belongs to the keydown event.

#### Example - subscribe to the "kendoKeydown" event during initialization

    <div id="imageeditor"></div>
    <script>
      $("#imageeditor").kendoImageEditor({
        kendoKeydown: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
          console.log(e.keyCode);
        }
      });
    </script>

#### Example - subscribe to the "kendoKeydown" event after initialization

    <div id="imageeditor"></div>
    <script>
      $("#imageeditor").kendoImageEditor();
      var widget = $("#imageeditor").data("kendoImageEditor");
      widget.bind("kendoKeydown", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log(e.keyCode);
      });
    </script>

### open

Fired when a tool action pane (such as crop, resize, rotate, adjustments) or the Export Image dialog is about to open. For tool panes, calling `e.preventDefault()` prevents the pane from opening. The Export Image dialog cannot be prevented.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How do I intercept or detect when tool panes open in Kendo UI ImageEditor? Listen for open events when tool action panes or dialogs appear, prevent specific tool panels from opening conditionally, inspect which tool drawer is activating, and execute setup logic before tool panes render.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.pane `String`

The name of the tool pane opening (for example `"crop"`, `"resize"`, `"rotate"`). When the Export Image dialog opens, the value is `"export"`.

##### e.preventDefault `Function`

If invoked prevents the action pane from opening. Has no effect on the Export Image dialog.

#### Example - subscribe to the "open" event during initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        open: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("Opening pane:", e.pane);
        }
    });
    </script>

#### Example - subscribe to the "open" event after initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("open", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("Opening pane:", e.pane);
    });
    </script>

### select

Fired when a canvas annotation (such as a shape, line, or text box) is selected or deselected.

The event handler function context (available via the `this` keyword) will be set to the widget instance.


<div class="meta-api-description">
How do I detect when an annotation is selected in Kendo UI ImageEditor? Listen for select events when shapes, lines, or text annotations are clicked, track selected annotation ID, detect when canvas objects are deselected, and synchronize external properties panels with selected annotation data.
</div>

#### Event Data

##### e.sender `kendo.ui.ImageEditor`

The widget instance which fired the event.

##### e.id `String|null`

The identifier of the selected annotation, or `null` if the selection was cleared.

##### e.annotation `Object`

The selected annotation from the current document, or `null` if the selection was cleared.

#### Example - subscribe to the "select" event during initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg",
        select: function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
            console.log("Selected annotation ID:", e.id);
        }
    });
    </script>

#### Example - subscribe to the "select" event after initialization

    <div id="imageEditor"></div>
    <script>
    $("#imageEditor").kendoImageEditor({
        imageUrl: "https://demos.telerik.com/kendo-ui/content/shared/images/photos/2.jpg"
    });
    var imageEditor = $("#imageEditor").data("kendoImageEditor");
    imageEditor.bind("select", function(e) {
	/* The result can be observed in the DevTools(F12) console of the browser. */
        console.log("Selected annotation ID:", e.id);
    });
    </script>

