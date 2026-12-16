---
title:  Model Binding
page_title: Model Binding
description: "Learn how to implement Model Binding with Telerik UI DropDownList component for {{ site.framework }}."
components: ["dropdownlist"]
previous_url: /helpers/editors/dropdownlist/binding/model-binding
slug: htmlhelpers_dropdownlist_modelbinding_aspnetcore
position: 5
---

# Model Binding

You can implement model binding in the DropDownList with both [local data](#local-data) and [remote data](#remote-data).

## Local Data

Local data is the data that is available on the client when the DropDownList is initialized.

1. Pass the data to the view through `ViewData`.

        public ActionResult Index()
        {
            ViewData["products"] = GetProducts();

            return View(new ProductViewModel
            {
                ProductID = 4,
                ProductName = "ProductName4"
            });
        }

        private static IEnumerable<ProductViewModel> GetProducts()
        {
            var products = Enumerable.Range(0, 2000).Select(i => new ProductViewModel
            {
                ProductID = i,
                ProductName = "ProductName" + i
            });

            return products;
        }

1. Add the DropDownList to the view and bind it to the data that is saved in the `ViewData`.

    ```HtmlHelper
        @model MvcApplication1.Models.ProductViewModel

        @(Html.Kendo().DropDownListFor(m => m.ProductID)
            .DataValueField("ProductID")
            .DataTextField("ProductName")
            .BindTo((System.Collections.IEnumerable)ViewData["products"])
        )
    ```

## Binding to Nullable and Primitive Values

When the DropDownList uses MVVM value binding and the initial model value is `null`, the `ValuePrimitive` option determines what is assigned to the bound property after a selection:

* When set to `true`, it writes the selected item's `DataValueField` value, such as a `ProductID`.
* When set to `false` (the default), it writes the entire selected item, such as a `ProductViewModel` object.

An initially non-null primitive value remains primitive with the default setting. This option does not change ordinary server-side binding with `DropDownListFor`.

For example, when using a DropDownList editor for a nullable primitive field in a Form component, set `ValuePrimitive(true)`.

## Remote Data

You can configure the DropDownList to get its data from a remote source by making an AJAX request.

1. Create an action that returns the data as a JSON result.

        public ActionResult Index()
        {
            return View(new ProductViewModel
            {
                ProductID = 4,
                ProductName = "ProductName4"
            });
        }
        {% if site.mvc %}
        public JsonResult GetProductsAjax()
        {
            var products = Enumerable.Range(0, 500).Select(i => new ProductViewModel
            {
                ProductID = i,
                ProductName = "ProductName" + i
            });

            return Json(products{% if site.mvc %}, JsonRequestBehavior.AllowGet{% endif %});
        }
        {% else %}
        public JsonResult GetProductsAjax()
        {
            var products = Enumerable.Range(0, 500).Select(i => new ProductViewModel
            {
                ProductID = i,
                ProductName = "ProductName" + i
            });

            return Json(products{% if site.mvc %}, JsonRequestBehavior.AllowGet{% endif %});
        }
        {% endif %}

1. Add the DropDownList to the view and configure its DataSource to use remote data.

    ```HtmlHelper
        @model MvcApplication1.Models.ProductViewModel

        @(Html.Kendo().DropDownListFor(m => m.ProductID)
            .Filter("contains")
            .DataTextField("ProductName")
            .DataValueField("ProductID")
            .OptionLabel("Select product...")
            .DataSource(source =>
            {
                source.Read(read =>
                {
                    read.Action("GetProductsAjax", "Home");
                })
                .ServerFiltering(false);
            })
        )
    ```

## See Also

* [Server-Side API of the DropDownList HtmlHelper](/api/kendo.mvc.ui.fluent.dropdownlistbuilder)
{% if site.core %}
* [Server-Side API of the DropDownList TagHelper](/api/kendo.mvc.taghelpers.dropdownlisttaghelper)
{% endif %}
