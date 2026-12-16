---
title: Responsive Columns
page_title: Responsive Columns
description: "Configure responsive Grid columns in Telerik UI for {{ site.framework }} by using Media and template options for each viewport size."
components: ["grid"]
slug: responsive_columns_grid
position: 12
---

# Responsive Columns

The {{ site.product }} Grid includes built-in options that show or hide columns based on the viewport width.

For a runnable example, refer to the [demo on Responsive Columns for the Grid component](https://demos.telerik.com/{{ site.platform }}/grid/responsive-columns).

>important
> - The [`Hidden()`]({{ site.product_url }}/documentation/api/kendo.mvc.ui.fluent.gridboundcolumnbuilder-1#kendo_mvc_ui_fluent_gridboundcolumnbuilder_1_hidden_system_boolean_) configuration method takes precedence over `Media()`.
> - The [`Media()`]({{ site.product_url }}/documentation/api/kendo.mvc.ui.fluent.gridboundcolumnbuilder-1#kendo_mvc_ui_fluent_gridboundcolumnbuilder_1_media_system_string_) configuration method cannot be used together with [`MinScreenWidth()`]({{ site.product_url }}/documentation/api/kendo.mvc.ui.fluent.gridboundcolumnbuilder-1#kendo_mvc_ui_fluent_gridboundcolumnbuilder_1_minscreenwidth_system_int32_).

## Configuration

Set the [`Media()`]({{ site.product_url }}/documentation/api/kendo.mvc.ui.fluent.gridboundcolumnbuilder-1#kendo_mvc_ui_fluent_gridboundcolumnbuilder_1_media_system_string_) configuration method of the column to a [supported value](#accepted-values). When the media query matches, the column stays visible.

```HtmlHelper
    @(Html.Kendo().Grid<Kendo.Mvc.Examples.Models.Customer>()
            .Name("grid")
            .Columns(columns =>
            {
                columns.Bound(c => c.ContactName).Media("(min-width: 450px)");
                columns.Bound(c => c.ContactTitle).Width(250).Media("(min-width: 850px)");
                columns.Bound(c => c.CompanyName).Width(250).Media("(min-width: 850px)");
                columns.Bound(c => c.Country).Media("(min-width: 450px)");
            })
            .HtmlAttributes(new { style = "height: 550px;" })
            .Scrollable()
            .Groupable()
            .Sortable()
            .Pageable(pageable => pageable
                .Refresh(true)
                .PageSizes(true)
                .ButtonCount(5))
            .DataSource(dataSource => dataSource
                .Ajax()
                .Read(read => read.Action("Responsive_Columns_Customers_Read", "Grid"))
                .PageSize(20)
            )
    )
```
{% if site.core %}
```TagHelper
    <kendo-grid name="grid" style="height:550px;" resizable="true">
        <columns>
            <column field="ContactName" media="(min-width: 450px)">
            </column>
            <column field="ContactTitle" width="250" media="(min-width: 850px)">
            </column>
            <column field="CompanyName" width="250" media="(min-width: 850px)">
            </column>
            <column field="Country" media="(min-width: 450px)">
            </column>
        </columns>
        <sortable enabled="true" />
        <scrollable enabled="true" />
        <reorderable enabled="true" />
        <column-menu enabled="true" />
        <filterable enabled="true" mode="row" />
        <pageable enabled="true" refresh="true" page-sizes-enabled="true" button-count="5" />
        <datasource page="0" type="DataSourceTagHelperType.Ajax" page-size="20">
            <schema data="Data" total="Total" errors="Errors">
            </schema>
            <transport>
                <read url="@Url.Action("Responsive_Columns_Customers_Read","Grid")" />
            </transport>
        </datasource>
    </kendo-grid>
```
{% endif %}

## Accepted Values

1. Use a valid media query string for the [`matchMedia browser API`](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia). The Grid toggles column visibility based on the query result.

2. Use one of the device identifiers available in [Bootstrap 5](https://getbootstrap.com/docs/5.0/layout/grid/#grid-options):

- **xs** is equivalent to "(max-width: 576px)"
- **sm** is equivalent to "(min-width: 576px)"
- **md** is equivalent to "(min-width: 768px)"
- **lg** is equivalent to "(min-width: 992px)"
- **xl** is equivalent to "(min-width: 1200px)"

## Column Template

Responsive Columns work with Column Templates to render multiple field values in a single compact layout.

The content in the `Template()` method is displayed when the `Media()` condition is met. For example, the following template column appears when the viewport is up to 450px wide.

```HtmlHelper
@(Html.Kendo().Grid<Kendo.Mvc.Examples.Models.Customer>()
        .Name("grid")
        .Columns(columns =>
        {
            columns.Bound(c => c.ContactName).Media("(min-width: 450px)");
            columns.Bound(c => c.ContactTitle).Width(250).Media("(min-width: 850px)");
            columns.Bound(c => c.CompanyName).Width(250).Media("(min-width: 850px)");
            columns.Bound(c => c.Country).Media("(min-width: 450px)");
            columns.Template("#=resColTemplate(data)#").Title("Items").Media("(max-width: 450px)");
        })
        .HtmlAttributes(new { style = "height: 550px;" })
        .Scrollable()
        .Groupable()
        .Sortable()
        .Pageable(pageable => pageable
            .Refresh(true)
            .PageSizes(true)
            .ButtonCount(5))
        .DataSource(dataSource => dataSource
            .Ajax()
            .Read(read => read.Action("Responsive_Columns_Customers_Read", "Grid"))
            .PageSize(20)
        )
)
```
{% if site.core %}
```TagHelper
  <kendo-grid name="grid" style="height:550px;" resizable="true">
    <columns>
        <column field="ContactName" media="(min-width: 450px)">
        </column>
        <column field="ContactTitle" width="250" media="(min-width: 850px)">
        </column>
        <column field="CompanyName" width="250" media="(min-width: 850px)">
        </column>
        <column field="Country" media="(min-width: 450px)">
        </column>
        <column template="#=resColTemplate(data)#" title="Items" media="(max-width: 450px)">
        </column>
    </columns>
    <sortable enabled="true" />
    <scrollable enabled="true" />
    <reorderable enabled="true" />
    <column-menu enabled="true" />
    <filterable enabled="true" mode="row" />
    <pageable enabled="true" refresh="true" page-sizes-enabled="true" button-count="5" />
    <datasource page="0" type="DataSourceTagHelperType.Ajax" page-size="20">
        <schema data="Data" total="Total" errors="Errors">
        </schema>
        <transport>
            <read url="@Url.Action("Responsive_Columns_Customers_Read","Grid")" />
        </transport>
    </datasource>
  </kendo-grid>
```
{% endif %}
```javascript
    <script>
        var resColTemplate;

        $(document).ready( function () {
            // Extract the template content from script tag with id "responsive-column-template" and compile a template.
            resColTemplate = kendo.template($("#responsive-column-template").html()); 
        });
    </script>
```
```html
    <script id="responsive-column-template" type="text/x-kendo-template">
        <strong>Contact Name</strong>
        <p class="col-template-val">#=data.ContactName#</p>

        <strong>Contact Title</strong>
        <p class="col-template-val">#=data.ContactTitle#</p>

        <strong>Company Name</strong>
        <p class="col-template-val">#=data.CompanyName#</p>

        <strong>Country</strong>
        <p class="col-template-val">#=data.Country#</p>
    </script>
```

## See Also

{% if site.core %}
* [ASP.NET Core DataGrid Homepage](https://www.telerik.com/aspnet-core-ui/grid)
{% endif %}
* [Responsive Columns for the Grid HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/grid/responsive-columns)
* [Server-Side API](/api/kendo.mvc.ui.fluent.gridbuilder-1)