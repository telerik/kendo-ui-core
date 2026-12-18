---
title: Overview
page_title: Export Overview
description: "Learn how to configure export functionality in {{ site.product_short }} Grid for Excel, PDF, and printing."
components: ["grid"]
slug: htmlhelpers_grid_aspnetcore_export_overview
position: 1
---

# Export Overview

By default, the Telerik UI Grid component for {{ site.framework }} provides a PDF and Excel export functionality.

For more information about the available export options of the Grid, refer to the articles on:
* [Excel export]({% slug excelexport_gridhelper_aspnetcore %})
* [PDF export]({% slug pdfexport_gridhelper_aspnetcore %})
* [Printing]({% slug printing_gridhelper_aspnetcore %})
* [Selection Export]({% slug exportingselection_gridhelper_aspnetcore %})
* [Server Export]({% slug serverexport_gridhelper_aspnetcore %})

Under the hood, most of the PDF export options use the Kendo UI for jQuery [Drawing library](https://www.telerik.com/kendo-jquery-ui/documentation/framework/drawing/overview) and the Excel export builds a [`kendo.ooxml.Workbook`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ooxml/workbook).

To enable the PDF and Excel Export functionality, add the following ToolBar configuration:

```HtmlHelper
    @(Html.Kendo().Grid<AspNetCoreGrid.Models.OrderViewModel>()
        .Name("grid")
        .ToolBar(tools=>
        {
            tools.Pdf();
            tools.Excel();
        })
    )
```
{% if site.core %}
```TagHelper
    <kendo-grid name="grid">
        <toolbar>
            <toolbar-button name="excel"></toolbar-button>
            <toolbar-button name="pdf"></toolbar-button>
        </toolbar>
    </kendo-grid>
```
{% endif %}

## See Also

{% if site.core %}
* [ASP.NET Core DataGrid Homepage](https://www.telerik.com/aspnet-core-ui/grid)
{% endif %}
* [Server-Side API](/api/kendo.mvc.ui.fluent/gridbuilder-1)
