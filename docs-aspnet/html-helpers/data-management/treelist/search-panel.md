---
title: Search Panel
page_title: Search Panel
description: "Learn how to enable the searching functionality of the Telerik UI TreeList for {{ site.framework }}."
components: ["treelist"]
slug: htmlhelpers_treeList_aspnetcore_searchpanel
position: 5
---

# Search Panel

Out of the box, the TreeList enables the users to search through its data by using the search panel.

Under the hood, the search panel uses filtering to show only the relevant records in the TreeList.

## Getting Started

To enable the search panel functionality, include the `Search` option to the toolbar configuration.

```HtmlHelper
    @(Html.Kendo().TreeList<CustomerViewModel>()
        .Name("treeList")
        .Toolbar(t => t.Search()) // Enable the Search panel.
        ...
```
{% if site.core %}
```TagHelper
    <kendo-treelist name="treelist">
        <toolbar>
            <toolbar-button name="search"></toolbar-button>
        </toolbar>
        ...
    </kendo-treelist>
```
{% endif %}


You can also customize which fields to search through the data when a value is entered in the search input.

```HtmlHelper
    ...
    .Search(s=> { s.Field(c => c.ContactName); })
```
{% if site.core %}
```TagHelper
    <kendo-treelist name="treelist">
        <search fields="@(new string[] { "ContactName" })"/>
        ...
    </kendo-treelist>
```
{% endif %}

## Known Limitations

* When filtering is enabled in the filter textboxes for all TreeList columns will be populated with the value entered in the search textbox.
* When the server operations are enabled, you can search only by using string fields. Using the `Contains` filter operation is available only for string types.
* The Search Panel filters DataSource field values, not the rendered output of column templates. To search computed template text, provide it as a DataSource field and include that field in the search configuration. For server operations, make the field available to server-side filtering.

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent/treelistbuilder-1)
* [Knowledge Base Section](/knowledge-base)
