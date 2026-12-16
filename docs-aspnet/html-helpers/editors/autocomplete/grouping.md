---
title: Grouping
page_title: Grouping
description: "Learn how to group data in the Telerik UI AutoComplete component for {{ site.framework }} works."
components: ["autocomplete"]
previous_url: /helpers/editors/autocomplete/grouping
slug: htmlhelpers_autocomplete_grouping_aspnetcore
position: 6
---

# Grouping Overview

The AutoComplete enables you to bind it to a grouped data source.

To group the data, define a group `datasource` expression which uses a custom DataSource configuration, and specify the field by which the AutoComplete will be grouped. For a runnable example, refer to the [demo on grouping in the AutoComplete](https://demos.telerik.com/{{ site.platform }}/autocomplete/grouping).

> The data source sorts the grouped data either in ascending or descending order. To persist a specific group order, use the [server grouping feature](https://www.telerik.com/kendo-jquery-ui/documentation/api/data/datasource#configuration-serverGrouping). To define the `serverGrouping` option, use the `ServerGrouping` method of the DataSource.

The following example demonstrates how to group the data in the AutoComplete by country.

```HtmlHelper
    @(Html.Kendo().AutoComplete()
        .Name("customers")
        .DataSource(source =>  source
            .Custom()
            .Group(g => g.Add("Country", typeof(string)))
            .Transport(transport => transport
                .Read(read =>
                {
                    read.Action("Grouping_GetCustomers", "Home");
                }))
            )
        .DataTextField("ContactName")
    )
```
{% if site.core %}
```TagHelper
<kendo-autocomplete name="customers"
                    datatextfield="ContactName">
    <datasource>
        <groups>
            <group typeof="string" field="Country"></group>
        </groups>
        <transport>
            <read url="@Url.Action("Grouping_GetCustomers", "Home")" />
        </transport>
    </datasource>
</kendo-autocomplete>
```
{% endif %}

## See Also

* [Grouping by the AutoComplete HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/autocomplete/grouping)
* [Server-Side API](/api/kendo.mvc.ui.fluent.autocompletebuilder)
