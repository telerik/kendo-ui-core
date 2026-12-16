---
title: Overview
page_title: Editing Overview
description: "Learn how to configure the Telerik UI TreeList component for {{ site.framework }} and enable CRUD operations."
components: ["treelist"]
previous_url: /helpers/data-management/treelist/editing
slug: editing_aspnetcore_treelist_helper
position: 1
---

# Editing Overview

The [Telerik UI TreeList](https://demos.telerik.com/{{ site.platform }}/treelist) provides a built-in editing functionality.

To implement the editing functionality of the TreeList:

1. [Set the model](#setting-the-model)
1. [Configure the transport](#configuring-the-transport)

## Setting the Model

All CRUD operations of the TreeList component require a model with `Id` and `ParentId` fields. Those models has to be configured in the DataSource of the TreeList. Based on the `ParentId` field, the TreeList distinguishes the root items. If the `ParentId` field is nullable, root items with be items whose `ParentId` field values are `null`. If the `ParentId` is not nullable, root items will be items which have a default value for their data type.

 The following example demonstrates how to use the nullable model&mdash;items with ParentId `null` will be root items.

```HtmlHelper
 	.DataSource(dataSource => dataSource
	...
	.Model(m => {
		m.Id(f => f.EmployeeId);
		m.ParentId(f => f.ReportsTo).Nullable(true);
```
{% if site.core %}
```TagHelper
    <kendo-treelist name="treelist">
        ...
        <treelist-datasource>
			...
            <schema>
                <treelist-model id="EmployeeId" parent-id="ReportsTo">
                    <fields>
                        <field name="EmployeeId" type="number"></field>
                        <field name="ReportsTo" nullable="true"></field>
                    </fields>
                </treelist-model>
            </schema>
        </treelist-datasource>
    </kendo-treelist>
```
{% endif %}
```Model
    public int? ReportsTo { get; set; }
	public int EmployeeId { get; set; }
```

The following example demonstrates how to use the non-nullable model&mdash;items with ParentId `String.Empty` will be root items.

```HtmlHelper
 	.DataSource(dataSource => dataSource
	...
	.Model(m => {
		m.Id(f => f.EmployeeId);
		m.ParentId(f => f.ReportsTo).Nullable(false);
```
{% if site.core %}
```TagHelper
    <kendo-treelist name="treelist">
        ...
        <treelist-datasource>
			...
            <schema>
                <treelist-model id="EmployeeId" parent-id="ReportsTo">
                    <fields>
                        <field name="EmployeeId" type="number"></field>
                        <field name="ReportsTo" nullable="false"></field>
                    </fields>
                </treelist-model>
            </schema>
        </treelist-datasource>
    </kendo-treelist>
```
{% endif %}
```Model
    public string ReportsTo { get; set; }
	public string EmployeeId { get; set; }
```

## Configuring the Transport

Once the schema is configured, you need to configure the action methods in the DataSource for `"Update"`, `"Destroy"`, and `"Create"`. An important part of the CRUD operations is the response from the service, which needs to return the manipulated records, so that the TreeList can apply the changes to the DataSource accordingly. The new records also have to contain the newly assigned within the service `Id` value.

```HtmlHelper
  .DataSource(dataSource => dataSource
      .Create(create => create.Action("Create", "EmployeeDirectory"))
      .Read(read => read.Action("All", "EmployeeDirectory"))
      .Update(update => update.Action("Update", "EmployeeDirectory"))
      .Destroy(delete => delete.Action("Destroy", "EmployeeDirectory"))
```
{% if site.core %}
```TagHelper
    <kendo-treelist name="treelist">
        ...
        <treelist-datasource>
			<transport>
				<create url="@Url.Action("Create","EmployeeDirectory")"/>
				<read url="@Url.Action("All","EmployeeDirectory")"/>
				<update url="@Url.Action("Update","EmployeeDirectory")"/>
				<destroy url="@Url.Action("Destroy","EmployeeDirectory")"/>
			</transport>
        </treelist-datasource>
    </kendo-treelist>
```
{% endif %}

## Edit Modes

The TreeList supports the following edit modes:

* [Incell (batch) editing]({% slug htmlhelpers_treelist_aspnetcore_batch_editing %})
* [Inline editing]({% slug htmlhelpers_treelist_aspnetcore_inline_editing %} )
* [Popup editing]({% slug htmlhelpers_treelist_aspnetcore_popup_editing %})
* [Editing by dragging and dropping of rows]({% slug htmlhelpers_treelist_aspnetcore_drag_drop_editing %})

## Known Limitations

There are limitations when using editing along with other features of the component.

* If filtering is applied and `ServerOperation` is disabled in the DataSource configuration, adding new records is not allowed.

## See Also

* [Editing by the TreeList HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/treelist/editing)
* [Incell Editing by the TreeList HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/treelist/editing-incell)
* [Popup Editing by the TreeList HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/treelist/editing-popup)
* [Editing by Dragging and Dropping in the TreeList HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/treelist/dragdrop)
* [Server-Side API](/api/kendo.mvc.ui.fluent.treelistbuilder-1)
