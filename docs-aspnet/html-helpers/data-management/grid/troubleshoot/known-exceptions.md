---
title: Known Exceptions
page_title: Known Exceptions Troubleshooting
description: "Learn how to resolve known exceptions in the Telerik UI Grid for {{ site.framework }} applications."
components: ["grid"]
slug: knownexceptions_gridhelper_aspnetmvc
position: 3
---

# Known Exceptions

This article provides solutions for some known exceptions you might encounter while working with the Telerik UI Grid component for {{ site.framework }}.

## Circular Reference Detected While Serializing an Object of Type

The reason for this exception is that the [`JavaScriptSerializer`](https://msdn.microsoft.com/en-us/library/system.web.script.serialization.javascriptserializer.aspx) class used by the [`Json`](https://msdn.microsoft.com/en-us/library/system.web.mvc.controller.json.aspx) method cannot serialize object graphs which contain circular references (refer to each other).

**Solution** Use View Model objects and avoid serializing the properties which create the circular reference. For further information on this issue, refer to the [article on avoiding circular reference exceptions]({{ site.product_url }}/documentation/html-helpers/data-management/grid/faq#how-to-avoid-circular-reference-exceptions).

## JSON JavaScriptSerializer Serialization or Deserialization Error

This exception is thrown when the length of the JSON response exceeds the default [`MaxJsonLength`](https://msdn.microsoft.com/en-us/library/system.web.script.serialization.javascriptserializer.maxjsonlength.aspx).

**Solution** To fix this issue, use any of the following suggestions:

* Enable paging by calling the `Pageable` method.
* Serialize only the required properties of your model by [using a View Model]({{ site.product_url }}/documentation/html-helpers/data-management/grid/faq#how-to-convert-my-models-to-view-model-objects).
* Manually serialize the `DataSourceResult`.

    ```C#
    public ActionResult Read([DataSourceRequest] DataSourceRequest request)
    {
        var data = GetData();
        var serializer = new JavaScriptSerializer();
        var result = new ContentResult();
        serializer.MaxJsonLength = Int32.MaxValue; // Whatever max length you want here
        result.Content = serializer.Serialize(data.ToDataSourceResult(request));
        result.ContentType = "application/json";
        return result;
    }
    ```

## Sensitive Information Error Message

An exception is thrown when a request is blocked because sensitive information could be disclosed to third-party web sites during a `GET` request and the `kendo.aspnetmvc.min.js` file is not included or is included before the `kendo.all.min.js` file.

Yet another reason is that you explicitly specified that the Grid should make HTTP `GET` requests via the `Type` setting but did not allow HTTP `GET` requests.

**Solution** Allow `GET` requests

```HtmlHelper

    // Omitted for brevity.
    .DataSource(dataSource => dataSource.Ajax()
        .Read(read => read.Action("Read", "Home").Type(HttpVerbs.Get)) // tell the DataSource to make GET requests
    // Omitted for brevity.
```
{% if site.core %}
```TagHelper

    <!-- Omitted for brevity. -->
    <datasource page="0" type="DataSourceTagHelperType.Ajax" page-size="20" server-operation="false">
        <schema data="Data" total="Total" errors="Errors">
            <model id="ProductID"></model>
        </schema>
        <transport>
            <read url="@Url.Action("Read","Home")" type="Get" />
        </transport>
    </datasource>
    <!-- Omitted for brevity. -->

```
{% endif %}
```Controller
    public ActionResult Read([DataSourceRequest] DataSourceRequest request)
    {
        var data = GetData();

        return Json(result.ToDataSourceResult(request), JsonRequestBehavior.AllowGet);
    }
```

## Limited Usage of Templates

{% if site.core %}
The Grid for Core is not rendered on the server. Therefore, it is not possible to define server-side templates (like Group Header Templates) which makes the usage of `.ServerOperations(true)` in this case incompatible.
{% else %}
An exception can occur when an editable Grid is bound to a `DataTable` or `DataSet` and its templates use expressions beyond field access, property access, single-dimension array indexes, or single-parameter custom indexers. The reason is that the ASP.NET MVC `EditorFor` method does not support `DataTable`.

**Solution** Use a popup edit form with a custom editor template.

For more information on how to resolve this issue, refer to the following resources:
* [Popup editing in the Telerik UI for ASP.NET MVC Grid HtmlHelper (demo)](https://demos.telerik.com/aspnet-mvc/grid/editing-popup)
* [Binding to a DataTable by the Telerik UI for ASP.NET MVC Grid HtmlHelper (how-to online example)](/helpers/grid/how-to/Binding/grid-bind-to-datatable)
* [Editor templates in the Telerik UI for ASP.NET MVC Grid HtmlHelper]({% slug htmlhelpers_grid_aspnetcore_editing_overview %})&mdash;use a separate editor template for each data field.
* [The TemplateName setting in the Telerik UI for ASP.NET MVC Grid HtmlHelper](/api/kendo.mvc.ui.fluent/grideditingsettingsbuilder-1#kendo_mvc_ui_fluent_grideditingsettingsbuilder_1_templatename_system_string_))&mdash;use it to set a single edit form template for the whole edit form.
{% endif %}

## Invalid Template Error When Nesting Client Templates

The Kendo UI widgets are unable to detect if they are used in nested client template scenarios. Such a setup requires the escaping of the `#` literals and the closing `</script>` tags in the HTML markup and JavaScript initialization statements of the nested widgets. However, this cannot happen automatically. As a result, nested client template scenarios are not supported out-of-the-box.

**Cause** Consider the following scenario:

* Grid **A** is placed in a View. Grid **A** has a popup edit template.
* Grid **B** is placed in a partial view, which represents the popup edit template of Grid **A**.
* A Kendo UI widget **C** is placed in the same partial view as Grid **B**. The widget **C** belongs to the client detail template of the Grid **B**.

In the above scenario, the widget **C** will not be rendered correctly and will cause an `Invalid template` JavaScript error.

**Solution** To avoid the JavaScript error:

1. Move the declaration of widget **C** to a separate partial view.
1. Render the partial view in the main View where Grid **A** is defined. In this case widget **C** will not exist in a nested template context and its HTML/JavaScript output will not need any escaping.

## See Also

{% if site.core %}
* [ASP.NET Core DataGrid Homepage](https://www.telerik.com/aspnet-core-ui/grid)
{% endif %}
* [Basic Usage of the Grid HtmlHelper for ASP.NET MVC (Demo)](https://demos.telerik.com/aspnet-mvc/grid)
* [Using the API of the Grid HtmlHelper for ASP.NET MVC (Demo)](https://demos.telerik.com/aspnet-mvc/grid/api)
* [Server-Side API](/api/kendo.mvc.ui.fluent/gridbuilder-1)
