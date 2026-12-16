---
title:  Model Binding
page_title: Model Binding
description: "Learn how to implement Model Binding with Telerik UI ComboBox component for {{ site.framework }}."
components: ["combobox"]
previous_url: /helpers/editors/combobox/binding/model-binding
slug: htmlhelpers_combobox_modelbinding_aspnetcore
position: 6
---

# Model Binding

You can implement model binding in the ComboBox with both [local data](#local-data) and [remote data](#remote-data).

## Local Data

Local data is the data that is available on the client when the ComboBox is initialized.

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


1. Add the ComboBox to the view and bind it to the data that is saved in the `ViewData`.

```HtmlHelper
    @model MvcApplication1.Models.ProductViewModel

    @(Html.Kendo().ComboBoxFor(m => m.ProductID)
        .DataValueField("ProductID")
        .DataTextField("ProductName")
        .BindTo((System.Collections.IEnumerable)ViewData["products"])
    )
```
{% if site.core %}
```TagHelper

@model DocsCoreTest.Models.ProductViewModel

@{ 
    var data = (IEnumerable<DocsCoreTest.Models.ProductViewModel>)ViewData["products"];
}
<kendo-combobox for="ProductID"
                filter="FilterType.Contains"
                datatextfield="ProductName"
                datavaluefield="ProductID"
                bind-to="data">
</kendo-combobox>
```
{% endif %}


## Remote Data

You can configure the ComboBox to get its data from a remote source by making an AJAX request.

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

            return Json(products, JsonRequestBehavior.AllowGet);
        }
        {% else %}
        public JsonResult GetProductsAjax()
        {
            var products = Enumerable.Range(0, 500).Select(i => new ProductViewModel
            {
                ProductID = i,
                ProductName = "ProductName" + i
            });

            return Json(products);
        }
        {% endif %}


1. Add the ComboBox to the view and configure its DataSource to use remote data.

```HtmlHelper
    @model MvcApplication1.Models.ProductViewModel


    @(Html.Kendo().ComboBoxFor(m => m.ProductID)
        .Filter("contains")
        .DataTextField("ProductName")
        .DataValueField("ProductID")
        .Placeholder("Select product...")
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
{% if site.core %}
```TagHelper
<kendo-combobox for="ProductID"
                filter="FilterType.Contains"
                datatextfield="ProductName"
                datavaluefield="ProductID"
                placeholder="Select product...">
    <datasource server-filtering="false">
        <transport>
            <read url="@Url.Action("GetProductsAjax", "Home")"/>
        </transport>
    </datasource>

</kendo-combobox>
```
{% endif %}

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent.comboboxbuilder)
