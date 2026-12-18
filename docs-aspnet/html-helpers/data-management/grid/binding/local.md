---
title: Local Binding
page_title: Local Binding
description: "Learn how to bind the Telerik UI Grid to local data in {{ site.framework }}, configure client operations, and display results."
components: ["grid"]
previous_url: /helpers/data-management/grid/binding/server-binding
slug: htmlhelpers_grid_aspnetcore_localbinding
position: 1
---

# Local Binding

With local binding, the Grid serializes data in its `DataSource` and performs paging, sorting, filtering, grouping, and aggregating on the client.

For a runnable example, refer to the [demo on local binding of the Grid](https://demos.telerik.com/{{ site.platform }}/grid/local-data-binding).

To configure the Grid for {{ site.framework }} to do local binding:

## Configure the Controller Action

1. Define a model class or use an existing one from your application.

    ```C#
        public class OrderViewModel
        {

            public int OrderID
            {
                get;
                set;
            }

            public string ShipCountry
            {
                get;
                set;
            }
        }
    ```

1. Open `HomeController.cs` and return an `IEnumerable` of the model type to the view that contains the Grid definition.

    {% if site.core %}
    ```C# HomeController.cs
        public IActionResult Index()
        {
            // Returns a collection of OrderViewModels.
            var model = orderService.Read();

                /* For a quick test, you can mock the data, and copy and paste this snippet.
            var model = Enumerable.Range(1, 20).Select(i => new OrderViewModel
            {
                OrderID = i,
                ShipCountry = i % 2 == 0 ? "ShipCountry 1" : "ShipCountry 2"
            });
            */

            return View(model);
        }
    ```
    {% else %}
    ```C# HomeController.cs
        public ActionResult Index()
        {
            // Returns a collection of OrderViewModels.
            var model = orderService.Read();

            /* For a quick test, you can mock the data, and copy and paste this snippet.
            var model = Enumerable.Range(1, 20).Select(i => new OrderViewModel
            {
                OrderID = i,
                ShipCountry = i % 2 == 0 ? "ShipCountry 1" : "ShipCountry 2"
            });
            */

            return View(model);
        }
    ```
    {% endif %}

## Define the Grid

1. In `Index.cshtml`, configure the Grid to accept the model in its constructor via the [`Grid(System.Collections.Generic.IEnumerable)`]({{ site.product_url }}/documentation/api/kendo/mvc/ui/fluent/widgetfactory{% if site.core %}-1{% endif %}) factory method and set `ServerOperation(false)`.

    ```HtmlHelper
        @model IEnumerable<AspNetCoreGrid.Models.OrderViewModel>
        @(Html.Kendo().Grid(Model)
            .Name("grid")
            .DataSource(dataSource => dataSource
                .Ajax()
                .PageSize(2)
                .ServerOperation(false)
             )
            .ToolBar(tools =>
            {
                tools.Pdf().Text("Custom PDF button text");
                tools.Excel().Text("Custom Excel button text");
            })
            .Pageable()
            .Sortable()
            .Groupable()
            .Columns(columns =>
            {
                columns.Bound(f => f.OrderID);
                columns.Bound(f => f.ShipCountry);
            })
        )
    ```
    {% if site.core %}
    ```TagHelper
        @addTagHelper *, Kendo.Mvc
        @model IEnumerable<AspNetCoreGrid.Models.OrderViewModel>

        <kendo-grid name="grid">
            <datasource type="DataSourceTagHelperType.Ajax" page-size="2" server-operation="false" data="@Model">
            </datasource>
            <toolbar>
                <toolbar-button name="pdf" text="Custom PDF button text"></toolbar-button>
                <toolbar-button name="excel" text="Custom Excel button text"></toolbar-button>
            </toolbar>
            <pageable enabled="true">
            </pageable>
            <sortable enabled="true" />
            <groupable enabled="true" />
            <columns>
                <column field="OrderID">
                </column>
                <column field="ShipCountry">
                </column>
            </columns>
        </kendo-grid>
    ```
    {% endif %}

1. Build and run the application.

### Binding with BindTo

Alternatively, you can bind the collection directly with `BindTo` method exposed by the Grid fluent API.

```HtmlHelper
@model IEnumerable<OrderViewModel>

@(Html.Kendo().Grid<OrderViewModel>()
    .Name("grid")
    .BindTo(Model)
    .DataSource(dataSource => dataSource.Ajax().ServerOperation(false))
    .Columns(columns =>
    {
        columns.Bound(order => order.OrderID);
        columns.Bound(order => order.ShipCountry);
    })
)
```

## See Also

{% if site.core %}
* [ASP.NET Core DataGrid Homepage](https://www.telerik.com/aspnet-core-ui/grid)
{% endif %}
* [Custom Ajax Binding by the Grid HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/grid/customajaxbinding)
* [Grid Knowledge Base Articles](/knowledge-base)
* [Grid API Reference](/api/kendo.mvc.ui.fluent/gridbuilder-1)