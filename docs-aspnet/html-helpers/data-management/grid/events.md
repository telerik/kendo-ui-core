---
title: Events
page_title: Events
description: "Learn how to handle the events of the Telerik UI Grid component for {{ site.framework }}."
components: ["grid"]
slug: grid_events
position: 26
---

# Events

You can subscribe to [all Grid events](/api/kendo.mvc.ui.fluent/grideventbuilder) and then use them to further customize the behavior of the Grid.

{% if site.core %}
In the ASP.NET Core TagHelper, use the event name in kebab case with the `on-` prefix:

| Grid event | TagHelper attribute |
|---|---|
| `DataBound` | `on-data-bound` |
| `DetailInit` | `on-detail-init` |
| `Change` | `on-change` |

`on-detail-init` runs when the Grid initializes a detail row. The TagHelper attribute names map to the corresponding JavaScript event names.
{% endif %}

The example below demonstrates how to use the [`Change` event](/api/kendo.mvc.ui.fluent/grideventbuilder#kendo_mvc_ui_fluent_grideventbuilder_change_system_func_system_object_system_object_) that the Grid generates when the user selects a table row or a cell.

```HtmlHelper
    @(Html.Kendo().Grid<Kendo.Mvc.Examples.Models.CustomerViewModel>()
        .Name("grid")
        .Columns(columns =>
        {
            columns.Bound(c => c.ContactName).Title("Contact Name").Width(240).Filterable(ftb => ftb.Multi(true));
            columns.Bound(c => c.ContactTitle).Title("Contact Title");
            columns.Bound(c => c.CompanyName).Title("Company Name");
            columns.Bound(c => c.Country).Title("Country").Width(150);
        })
        .Groupable()
        .Selectable()
        .Events(events => events
            .Change("onChange")
        )
        .Sortable()
        .Pageable(pageable => pageable
            .Refresh(true)
            .PageSizes(true)
            .ButtonCount(5))
        .DataSource(dataSource => dataSource
            .Ajax()
            .Read(read => read.Action("Orders_Read", "Grid"))
            .PageSize(20)
        )
    )

    <script>
            function onChange(e) {
                var selectedRow = this.select();
                var dataItem = this.dataItem(selectedRow);
                console.log(dataItem)
            }
   </script>
```
{% if site.core %}
```TagHelper
    <kendo-grid name="grid" height="550" on-change="onChange" selectable="true">
        <datasource type="DataSourceTagHelperType.Ajax" page-size="20">
            <transport>
                <read url="@Url.Action("Orders_Read","Grid")"/>
            </transport>
        </datasource>
        <groupable enabled="true" />
        <sortable enabled="true" />
        <pageable button-count="5" refresh="true" page-sizes="new int[] { 5, 10, 20 }">
        </pageable>

        <filterable enabled="true" />
        <columns>
            <column field="ContactName" title="Contact Name" width="240" />
            <column field="ContactTitle" title="Contact Title" />
            <column field="CompanyName" title="Company Name" />
            <column field="Country" title="Country" width="150" />
        </columns>
    </kendo-grid>

    <script>
        function onChange(e) {
            var selectedRow = this.select();
            var dataItem = this.dataItem(selectedRow);
            console.log(dataItem)
        }
    </script>
```
{% endif %}

The Grid fluent `Events(...)` configuration does not include a double-click event. For a DOM `dblclick` example, see [Open the Grid Popup Editor on a Row Double-Click]({% slug grid-popup-edit-double-click %}).

## Next Steps

* [API for Configuring the Grid Events](/api/kendo.mvc.ui.fluent/grideventbuilder)
* [Using the Grid Events (Demo)](https://demos.telerik.com/{{ site.platform }}/grid/events)

## See Also

{% if site.core %}
* [ASP.NET Core DataGrid Homepage](https://www.telerik.com/aspnet-core-ui/grid)
{% endif %}
* [Using the API of the Grid for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/grid/api)
* [Optimizing the Grid Performance]({% slug bestpractice_aspnetcore_grid %})
