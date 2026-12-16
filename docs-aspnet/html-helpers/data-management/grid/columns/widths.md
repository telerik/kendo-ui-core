---
title: Widths
page_title: Column Widths
description: "Get started with the Telerik UI Grid component for {{ site.framework }} and learn how to modify its column widths."
components: ["grid"]
slug: column_widths_grid_aspnetcore
position: 2
---

# Column Widths

Set the widths of the Grid columns by using the `Width()` method.

## Using Column Widths and Scrolling

Depending on whether scrolling is enabled, the columns of the Grid acquire different behavior:

* By default, scrolling is enabled for the Grid in Kendo UI for jQuery. When scrolling is enabled:
    * The `table-layout` style is set to `fixed` and all columns without a defined width appear equally wide.
    * When the horizontal space is insufficient, columns without a defined width shrink to a zero width.
    * Regardless of the cell content, the defined column widths are obeyed.
    * If the content of a cell cannot fit, the Grid will either wrap or clip it.
    * During column resizing, only the resized column and the [`table`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/grid/fields/table) change width.
    * When a column is resized or hidden, the Grid applies a pixel width to its `table` elements. This behavior helps maintain the widths of all remaining columns except for the column that is currently resized or hidden.
    * When all columns have pixel widths and their sum exceeds the width of the Grid, a horizontal scrollbar appears.
    * When all columns have pixel widths and their sum is less than the width of the Grid, the column widths are ignored and the browser expands all columns.
* By default, scrolling is disabled for the Grid in UI for ASP.NET MVC and {{ site.product_short }}. When scrolling is disabled:
    * The `table-layout` style is set to `auto`. If not explicitly defined, the column widths are determined by the browser and by the cell content, which is the default behavior of HTML tables.
    * The browser will try to obey all column widths that are set but can adjust the widths of some columns depending on their content.

## Making Non-Scrollable Grids Obey Column Widths

Change the `table-layout` to `fixed`.

```CSS
#GridID > table { /* A header and data table. */
    table-layout: fixed;
}
```

## Removing Column and Header Misalignment

To remove the misalignment of the columns and headers when the Grid is resized, provide at least one column without a specified width so that it can freely adjust.

## KB Articles on Grid Column Widths

* [Auto Fit Column Width of the Grid for {{ site.framework }}]({% slug grid-autofit-all-columns-width %})
* [Browse the Telerik UI Knowledge Base](/knowledge-base)

## See Also

{% if site.core %}
* [ASP.NET Core DataGrid Homepage](https://www.telerik.com/aspnet-core-ui/grid)
{% endif %}
* [Grid Server-Side API Reference](/api/kendo.mvc.ui.fluent.gridbuilder-1)
