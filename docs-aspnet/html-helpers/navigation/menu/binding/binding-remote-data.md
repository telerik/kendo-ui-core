---
title:  Remote Data Binding
page_title: Remote Binding
description: "Learn how to bind to remote data with Telerik UI Menu component for {{ site.framework }}."
components: ["menu"]
previous_url: /helpers/navigation/menu/binding/remote-data
slug: htmlhelpers_menu_bindingremotedata_aspnetcore
position: 4
---

# Remote Data Binding

Remote data binding enables you to bind the Menu to a server end-point that returns the items collection for the Menu.

The Menu supports remote data binding as of the R2 2019 release.

1. Implement an action method in your controller that returns the collection for the Menu.

    ```Controller
    public JsonResult GetCategories()
    {
        SampleEntities northwind = new SampleEntities();

        var result = northwind.Categories.Select((category) =>
            new
            {
                Name = category.CategoryName,
                Products = northwind.Products
                    .Where((product) => product.CategoryID == category.CategoryID)
                    .Select((product)=> new { Name = product.ProductName })
            }
        );

        return Json(result{% if site.mvc %}, JsonRequestBehavior.AllowGet {% endif %});
    }
    ```
1. Use the DataSource to configure the action URL to the end-point. Set up the `DataTextField` to define the field which will be bound to the text of the items. If the children items are not in an items field, configure the Model with the corresponding field that holds the children collection.

    ```HtmlHelper
        @(Html.Kendo().Menu()
            .Name("menu")
            .DataTextField("Name")
            .DataSource(dataSource => dataSource
                .Model(model => model.Children("Products"))
                .Read(read => read
                    .Action("GetCategories", "Menu")
                )
            )
        )
    ```
    {% if site.core %}
    ```TagHelper
        <kendo-menu name="Menu" datatextfield="Name">
            <hierarchical-datasource>
                <schema>
                    <hierarchical-model children="Products"></hierarchical-model>
                </schema>
                <transport>
                    <read url="@Url.Action("GetCategories", "Menu")" />
                </transport>
            </hierarchical-datasource>
        </kendo-menu>
    ```
    {% endif %}

## See Also

* [Remote Data Binding by the Menu HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/menu/remote-data-binding)
* [Server-Side API](/api/kendo.mvc.ui.fluent.menubuilder)
