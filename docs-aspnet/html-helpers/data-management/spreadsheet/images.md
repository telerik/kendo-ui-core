---
title: Images
page_title: Spreadsheet
description: "Place an image in a Telerik UI Spreadsheet component for {{ site.framework }}."
components: ["spreadsheet"]
slug: htmlhelpers_spreadsheet_images_aspnetcore
position: 5
---

# Images

The Spreadsheet supports the placing of images in its sheets.

To load an image to a sheet, use any of the following approaches:

* Use the Insert Image tool available on the Spreadsheet toolbar.
* Use the initial configuration of the Spreadsheet to load and point to the widget.
* Use the `sheet.addImage()` API method.

## Using the Insert Image Tool

You can upload and insert a custom image in the Spreadsheet with the `Insert Image` tool.

![{{ site.product_short }} Spreadsheet Insert Image tool](images/spreadsheet-insert-image-tool.png)

Then, in the popup window, you can select or drag in a file from the file system.

![{{ site.product_short }} Spreadsheet Insert Image pop-up](images/spreadsheet-insert-image-pop-up.png)

## Configuring the Spreadsheet to Initially Display an Image

1. To properly configure the Spreadsheet to display an image on one of its sheets, add a definition for the image to the Spreadsheet [`images`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/spreadsheet/configuration/images) field. In the `images` object each image should be specified with a unique key (property name) holding the image URL as its value. The image URLs can be either [data URLs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/Data_URIs), in which case the images are fully contained in the definition, or can be external URLs.
1. Reference that image and place it accordingly using the [`drawings`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/spreadsheet/configuration/sheets.drawings) array of the respective sheet.

The drawing definition has to contain:

* A pointer to the cell that will hold the top-left corner of the image: `TopLeftCell`.
* X and Y offset of the top-left corner: `OffsetX` and  `OffsetY`.
* Dimensions of the rendered image: `Width` and `Height`.
* A pointer to the image key that is used in the `Images` configuration of the Spreadsheet: `Image`.

The following example demonstrates how to configure the Spreadsheet to display an image with top-left corner placed in the `J6` cell.

```HtmlHelper
    @(Html.Kendo().Spreadsheet()
        .Name("spreadsheet")
        .Images(new { testImage = "/images/image1.png" })
        .Sheets(sheets =>
        {
            sheets.Add()
                .Name("Sheet1")
                .Drawings(dr =>
                {
                    dr.Add()
                    .TopLeftCell("J6")
                    .OffsetX(30)
                    .OffsetY(10)
                    .Width(50)
                    .Height(50)
                    .Image("testImage");

                })
                .Columns(columns =>
                {
                    columns.Add().Width(115);
                })
                .Rows(rows =>
                {
                    rows.Add().Height(25).Cells(cells =>
                    {
                            cells.Add()
                            .Value("ID")
                            .TextAlign(SpreadsheetTextAlign.Center);
                    });
                });
        })
    )
```

## Using the addImage() Method

The Spreadsheet Sheet API exposes a method that allows you to programmatically add an image to the Spreadsheet and place it on a sheet.

1. Create a new `kendo.spreadsheet.Drawing` object. The configuration of the `Drawing` object is the same as the one described in the example from the previous section.
1. Pass the `Drawing` to the [`sheet.addDrawing()`](https://www.telerik.com/kendo-jquery-ui/documentation/api/spreadsheet/sheet/methods/adddrawing).

    > When you use the export functionality of the Spreadsheet together with images, note the following:
    > * Images are supported only for client-side import and export. When you engage server-side import or export, no images will be loaded or exported.
    > * To properly export any image to PDF by using the default Spreadsheet functionality, at least one cell with data has to be present on the sheet which contains that image.

    ```HtmlHelper
        @(Html.Kendo().Spreadsheet()
           .Name("spreadsheet")
           .Sheets(sheets =>
           {
               sheets.Add()
                   .Name("Sheet1")
                   .Columns(columns =>
                   {
                       columns.Add().Width(115);
                   })
                   .Rows(rows =>
                   {
                       rows.Add().Height(25).Cells(cells =>
                       {
                               cells.Add()
                               .Value("ID")
                               .TextAlign(SpreadsheetTextAlign.Center);
                       });
                   });
           })
        )

        <script>
            $(document).ready(function () {
                var spreadsheet = $("#spreadsheet").data("kendoSpreadsheet");

                var sheet = spreadsheet.activeSheet();

                var drawing = kendo.spreadsheet.Drawing.fromJSON({
                    topLeftCell: "J6",
                    offsetX: 30,
                    offsetY: 10,
                    width: 50,
                    height: 50,
                    // Register the image and use its key in the drawing definition.
                    image: spreadsheet.addImage("/images/chrome.gif")
                });

                sheet.addDrawing(drawing);
            })
        </script>
    ```

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent/spreadsheetbuilder)
