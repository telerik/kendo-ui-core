---
title: PDFjs Processing
page_title: PDFjs Processing
description: "Learn how to use PDF.js processing in the Telerik UI PDFViewer component for {{ site.framework }}."
components: ["pdfviewer"]
previous_url: /helpers/pdf/pdfviewer/pdfjs-processing
slug: htmlhelpers_pdfviewer_pdfjs_processing_aspnetcore
position: 2
---

# PDFjs Processing

By default, if no processing configuration is defined, the PDFViewer uses the PDF.js library.

[PDF.js](https://mozilla.github.io/pdf.js/) is an open-source project that is developed by Mozilla.

## Requirements

The following table showcases the compatibility between {{ site.product }} and the PDF.js library. Versions before {% if site.core %}[2024.4.1112 (2024 Q4)](https://www.telerik.com/support/whats-new/aspnet-core-ui/release-history/telerik-ui-for-asp-net-core-2024-4-1112-(2024-q4)){% else%}[2024.4.1112 (2024 Q4)](https://www.telerik.com/support/whats-new/aspnet-mvc/release-history/telerik-ui-for-asp-net-mvc-2024-4-1112-(2024-q4)){% endif %} are not compatible with PDF.js 4.x.

{% if site.core %}
| Major Releases												                                             | Compatible PDF.JS Versions |
| :---															                                             | :---			             |
| {{ site.product }} 2026 December | 6.5.438 |
| [{{ site.product }} 2025.1.211 (2025 Q1)](https://www.telerik.com/support/whats-new/aspnet-core-ui/release-history/telerik-ui-for-asp-net-core-2025-1-211-(2025-q1))  | 4.6.82   |
| [{{ site.product }} 2024.4.1112 (2024 Q4)](https://www.telerik.com/support/whats-new/aspnet-core-ui/release-history/telerik-ui-for-asp-net-core-2024-4-1112-(2024-q4))| 4.3.136  |
| [{{ site.product }} 2024.3.1015](https://www.telerik.com/support/whats-new/aspnet-core-ui/release-history/telerik-ui-for-asp-net-core-2024-3-1015)  | 3.x, 2.x |
{% else %}
| Major Releases												                                             | Compatible PDF.JS Versions |
| :---															                                             | :---			             |
| {{ site.product }} 2026 December | 6.5.438 |
| [{{ site.product }} 2025.1.211 (2025 Q1)](https://www.telerik.com/support/whats-new/aspnet-mvc/release-history/telerik-ui-for-asp-net-mvc-2025-1-211-(2025-q1))  | 4.6.82   |
| [{{ site.product }} 2024.4.1112 (2024 Q4)](https://www.telerik.com/support/whats-new/aspnet-mvc/release-history/telerik-ui-for-asp-net-mvc-2024-4-1112-(2024-q4))| 4.3.136  |
| [{{ site.product }} 2024.3.1015](https://www.telerik.com/support/whats-new/aspnet-mvc/release-history/telerik-ui-for-asp-net-mvc-2024-3-1015)  | 3.x, 2.x |
{% endif %}

Starting with the 2026 December release, the PDFViewer uses PDF.js 6.5.438. If you load PDF.js separately, update both the library and the worker to the same version.

## Configuring with {{ site.product }} 2026 December and Later

The following example uses {{ site.product }} 2026.4.1214 and PDF.js 6.5.438. Enable `RenderAsModule` as shown in the 2024 Q4 section below.

```Razor _Layout
    <link href="https://cdn.jsdelivr.net/npm/@@progress/kendo-theme-default@14.11.1/dist/default-ocean-blue.css" rel="stylesheet" type="text/css" />
    <script src="https://code.jquery.com/jquery-3.7.1.min.js" type="module"></script>
    <script src="https://unpkg.com/pdfjs-dist@6.5.438/build/pdf.mjs" type="module"></script>
    <script src="https://unpkg.com/pdfjs-dist@6.5.438/build/pdf.worker.mjs" type="module"></script>
    <script src="https://cdn.jsdelivr.net/npm/@@progress/kendo-ui@2026.4.1214/umd/kendo.all.min.js" type="module"></script>
    <script src="https://cdn.jsdelivr.net/npm/@@progress/kendo-ui@2026.4.1214/umd/kendo.aspnetmvc.min.js" type="module"></script>
```
```HtmlHelper
    @(Html.Kendo().PDFViewer()
        .Name("pdfviewer")
        .PdfjsProcessing(pdf => pdf.File(Url.Content("~/shared/web/pdfViewer/sample.pdf")))
        .Height(800)
    )

    <script type="module">
        $(document).ready(() => {
            var pdfviewer = $('#pdfviewer').data('kendoPdfViewer');
            console.log(pdfviewer);
        })
    </script>
```
{% if site.core %}
```TagHelper
    <kendo-pdfviewer name="pdfviewer" height="800">
        <pdfjs-processing file="@Url.Content("~/shared/web/pdfViewer/sample.pdf")" />
    </kendo-pdfviewer>

    <script type="module">
        $(document).ready(() => {
            var pdfviewer = $('#pdfviewer').data('kendoPdfViewer');
            console.log(pdfviewer);
        })
    </script>
```
{% endif %}

## Configuring with {{ site.product }} 2024 Q4 Through November 2026

Starting with version 2024.4.1112 (2024 Q4), the PDFViewer requires PDF.js 4 or later. PDF.js 4 and later use <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules" target="_blank">ECMAScript modules</a>, so include the [required Kendo UI scripts]({% slug copyclientresources_aspnetmvc6_aspnetmvc%}) as modules. Also, enable `RenderAsModule` to add `type="module"` to the initialization scripts of all Telerik UI components in the application:

{% if site.core %}
```C# Program.cs
    builder.Services.AddKendo(x => x.RenderAsModule = true);
```
{% else %}
```C# Global.asax
    KendoMvc.Setup(options =>
    {
        options.RenderAsModule = true;
    });
```
{% endif %}

The following example uses {{ site.product }} 2024.4.1112 and PDF.js 4.8.69.

```Razor _Layout
    <link href="https://cdn.jsdelivr.net/npm/@@progress/kendo-theme-default@10.0.1/dist/default-ocean-blue.css" rel="stylesheet" type="text/css" />
    <script src="https://code.jquery.com/jquery-3.7.1.min.js" type="module"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.8.69/pdf.mjs" type="module"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.8.69/pdf.worker.mjs" type="module"></script>
    <script src="https://cdn.jsdelivr.net/npm/@@progress/kendo-ui@2024.4.1112/umd/kendo.all.min.js" type="module"></script>
    <script src="https://cdn.jsdelivr.net/npm/@@progress/kendo-ui@2024.4.1112/umd/kendo.aspnetmvc.min.js" type="module"></script>
```
```HtmlHelper
    @(Html.Kendo().PDFViewer()
        .Name("pdfviewer")
        .PdfjsProcessing(pdf => pdf.File(Url.Content("~/shared/web/pdfViewer/sample.pdf")))
        .Height(800)
    )

    <script type="module">
        $(document).ready(() => {
            var pdfviewer = $('#pdfviewer').data('kendoPdfViewer');
            console.log(pdfviewer);
        })
    </script>
```
{% if site.core %}
```TagHelper
    <kendo-pdfviewer name="pdfviewer" height="800">
        <pdfjs-processing file="@Url.Content("~/shared/web/pdfViewer/sample.pdf")" />
    </kendo-pdfviewer>

    <script type="module">
        $(document).ready(() => {
            var pdfviewer = $('#pdfviewer').data('kendoPdfViewer');
            console.log(pdfviewer);
        })
    </script>
```
{% endif %}

## Configuring with {{ site.product }} Before Version 2024 Q4

The {{ site.product }} versions before 2024.4.1112 are not compatible with PDF.js version 4.x. You must use either PDF.js version 2.x or 3.x.

The following example demonstrates how to configure the PDFViewer to use PDF.js processing with PDF.js version 2.2.2.

```HtmlHelper
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.2.2/pdf.js"></script>
    <script>
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.2.2/pdf.worker.js';
    </script>

    @(Html.Kendo().PDFViewer()
        .Name("pdfviewer")
        .PdfjsProcessing(pdf => pdf
            .File(Url.Content("~/Content/web/pdfViewer/sample.pdf"))
        )
        .Height(1200)
    )
```
{% if site.core %}
```TagHelper
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.2.2/pdf.js"></script>
    <script>
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.2.2/pdf.worker.js';
    </script>

    <kendo-pdfviewer name="pdfviewer" height="1200">
        <pdfjs-processing file="@Url.Content("~/Content/web/pdfViewer/sample.pdf")"/>
    </kendo-pdfviewer>
```
{% endif %}

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent/pdfviewerbuilder)
* [Using PDFViewer with PDF.js Version 4.x.x or Later]({{ site.product_url }}/documentation/knowledge-base/pdfviewer-pdfjs-script-workarounds)
