---
title: Excel Export
page_title: Excel Export
description: "Learn how to export to an Excel file in the browser using the Telerik UI Spreadsheet component for {{ site.framework }}."
components: ["spreadsheet"]
slug: htmlhelpers_spreadsheet_export_to_excel_aspnetcore
position: 2
---

# Excel Export

The Spreadsheet utilizes the [Kendo UI for jQuery Excel export](https://www.telerik.com/kendo-jquery-ui/documentation/framework/excel/introduction) framework to produce Excel files directly in the browser.

The output files are in the OOXML Spreadsheet format with an `.xlsx` extension. The legacy `.xls` binary format is not supported.

## User Interface

The default toolbar configuration includes an **Export** button. Clicking it opens a dialog box for entering the file name and selecting the desired output format for the exported document.

![{{ site.product_short }} Spreadsheet activating the Export to Excel dialog](activate-export.png)

The following image demonstrates the export of the Spreadsheet data to Excel.

![{{ site.product_short }} Spreadsheet Exporting to Excel](export-to-excel.png)

## API Export Reference

The Spreadsheet client-side API includes the [`saveAsExcel`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/spreadsheet/methods/saveasexcel) method for initiating the export with JavaScript. This method does not ask you to specify a file name. Instead, it sets the value in [`excel.fileName`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/spreadsheet/configuration/excel#excel.fileName).

```HtmlHelper
    @(Html.Kendo().Spreadsheet()
        .Name("spreadsheet")
        .Excel(ex => ex.FileName("Order.xlsx"))
    )
```

## Outputting the Result

Through its default configuration the {{ site.product }} Spreadsheet exports the current sheet of data with sorting and filtering applied.

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent/spreadsheetbuilder)
* [Custom Functions]({% slug htmlhelpers_spreadsheet_custom_functions_aspnetcore %})
* [Cell Formatting]({% slug htmlhelpers_spreadsheet_formatting_aspnetcore %})
* [Data Source Binding]({% slug htmlhelpers_spreadsheet_bind_to_datasource_aspnetcore %})
