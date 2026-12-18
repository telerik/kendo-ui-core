---
title: Disabled Cells
page_title: Spreadsheet Disabled Cells
description: "Learn how to enable and disable cells for the Telerik UI Spreadsheet component for {{ site.framework }}."
components: ["spreadsheet"]
slug: htmlhelpers_spreadsheet_disabled_cells_aspnetcore
position: 8
---

# Disabled Cells

The Telerik UI Spreadsheet for {{ site.framework }} allows you to control the enabled and disabled state of the cells.

## Set Cell State at Initialization

You can set the state of a cell during the initialization of the Spreadsheet for {{ site.framework }} by using the [`.Enable()`](/api/kendo.mvc.ui.fluent/spreadsheetsheetrowcellbuilder#kendo_mvc_ui_fluent_spreadsheetsheetrowcellbuilder_enable_system_boolean_) configuration option:

```HtmlHelper
    @(Html.Kendo().Spreadsheet()
        .Name("spreadsheet")
        .Sheets(sheets => {
            sheets.Add()
                .Name("Sheet1")
                .Rows(rows => {
                    rows.Add().Cells(cells => {
                        cells.Add()
                            .Value("Enabled Cell");

                        cells.Add()
                            .Value("Disabled Cell")
                            .Enable(false);
                    });
                });
            })
    )
```
{% if site.core %}
```TagHelper
	<kendo-spreadsheet name="spreadsheet">
		<sheets>
	 		<sheet name="Sheet1">
	 	 		<columns>
	 	 	 		<sheet-column>
	 	 	 		</sheet-column>
	 	 		</columns>
	 	 		<rows>
	 	 	 		<sheet-row>
	 	 	 	 		<cells>
	 	 	 	 	 		<cell value="Enabled Cell">
	 	 	 	 	 		</cell>
							<cell value="Disabled Cell" enable="false">
	 	 	 	 	 		</cell>
	 	 	 	 		</cells>
	 	 	 		</sheet-row>
	 	 		</rows>
	 		</sheet>
		</sheets>
	</kendo-spreadsheet>
```
{% endif %}

## Set Cell State after Initialization

You can set the state of a cell or range of cells after the initialization by using the [kendo.spreadsheet.Range client-side API](https://www.telerik.com/kendo-jquery-ui/documentation/api/spreadsheet/range) and the [enable](https://www.telerik.com/kendo-jquery-ui/documentation/api/spreadsheet/range/methods/enable) method.

The following example demonstrates how to toggle the state of cell `A1` on button click:

```JS
$("#myButton").click(function () {
    var range = $("#spreadsheet").data("kendoSpreadsheet").activeSheet().range("A1");
    var enabled = range.enable();

    if (enabled === null) {
        enabled = true;
    }

    //Enable / disable specified range
    range.enable(!enabled);
});
```

## See Also
* [Disabled Cells of the Spreadsheet HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/spreadsheet/disabled-cells)
* [Server-Side API](/api/kendo.mvc.ui.fluent/spreadsheetbuilder)
* [Spreadsheet Client-Side API](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/spreadsheet)
* [kendo.spreadsheet.Sheet Client-Side API](https://www.telerik.com/kendo-jquery-ui/documentation/api/spreadsheet/sheet)
* [kendo.spreadsheet.Range Client-Side API](https://www.telerik.com/kendo-jquery-ui/documentation/api/spreadsheet/range)
