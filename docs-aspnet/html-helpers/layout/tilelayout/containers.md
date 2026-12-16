---
title: Tile Containers
page_title: The Telerik UI TileLayout component for {{ site.framework }} Documentation - TileLayout Containers
description: "Learn how to define the content and headers of the Telerik UI TileLayout component for {{ site.framework }} containers."
components: ["tilelayout"]
slug: htmlhelpers_aspnet_tilelayout_containers
position: 4
---

# Layout Containers

The Telerik UI TileLayout for {{ site.framework }} component tiles are configured by using the [`Containers`](/api/kendo.mvc.ui.fluent.tilelayoutbuilder#kendo_mvc_ui_fluent_tilelayoutbuilder_containers_system_action_) configurator.

## Dimensions

Each tile can span across several rows and columns. The space that the tile takes up is determined by its container [`RowSpan()`](/api/kendo.mvc.ui.fluent.tilelayoutcontainerbuilder#kendo_mvc_ui_fluent_tilelayoutcontainerbuilder_rowspan_system_double_) and [`ColSpan()`](/api/kendo.mvc.ui.fluent.tilelayoutcontainerbuilder#kendo_mvc_ui_fluent_tilelayoutcontainerbuilder_colspan_system_double_).

## Headers

The tiles can be configured with our without headers. 

> Headers are required if using the `Reorderable()` functionality of the widget.

The headers render their content via the [`Header.Text()`](/api/kendo.mvc.ui.fluent.tilelayoutcontainerheadersettingsbuilder#kendo_mvc_ui_fluent_tilelayoutcontainerheadersettingsbuilder_text_system_string_) which is plain text or by utilizing a [`Header.Template()`](/api/kendo.mvc.ui.fluent.tilelayoutcontainerheadersettingsbuilder#kendo_mvc_ui_fluent_tilelayoutcontainerheadersettingsbuilder_template_system_string_) or [`Header.TemplateId()`](/api/kendo.mvc.ui.fluent.tilelayoutcontainerheadersettingsbuilder#kendo_mvc_ui_fluent_tilelayoutcontainerheadersettingsbuilder_templateid_system_string_).

## Body content

The main tile content is rendered from the [`BodyTemplate()`](/api/kendo.mvc.ui.fluent.tilelayoutcontainerbuilder#kendo_mvc_ui_fluent_tilelayoutcontainerbuilder_bodytemplate_system_string_) that can also be plain text or a complex template with widgets in it. for complex widgets, the [`BodyTemplateId()`](/api/kendo.mvc.ui.fluent.tilelayoutcontainerbuilder#kendo_mvc_ui_fluent_tilelayoutcontainerbuilder_bodytemplateid_system_string_) might be more suitable.

> When using widgets inside the template, their `ToClientTemplate()` method needs to be called.

## Container Styles

The TileLayout containers do not support a container-level `HtmlAttributes()` method in the HtmlHelper or an `html-attributes` attribute in the TagHelper. The `HtmlAttributes()` configuration applies to the root TileLayout element, not to individual containers.

To customize the class used by all tile items, override the `kendo.ui.TileLayout.styles.item` style before the widget is initialized. To add attributes to content inside a tile, include them in the container body template. Per-container attributes require client-side customization after the TileLayout is initialized.

The TileLayout exposes an object that allows you to override the following styles:

```JS
    var tileLayoutStyles = {
        wrapper: "k-widget k-tilelayout",
        item: "k-tilelayout-item k-card",
        itemHeader: "k-tilelayout-item-header k-card-header",
        itemHeaderTitle: "k-card-title",
        itemBody: "k-tilelayout-item-body k-card-body",
        reorderHint: "k-layout-item-hint k-layout-item-hint-reorder",
        resizeHint: "k-layout-item-hint k-layout-item-hint-resize"
    };
```

To override any of the classes, add your own or remove some, insert the new definition before the widget is initialized:

```JS
    kendo.ui.TileLayout.styles.item = "k-tilelayout-item k-card my-own-class";
```

## See Also

* [Overview of the Tile Layout (Demo)](https://demos.telerik.com/kendo-ui/tilelayout/index)
* [API Reference of the Tile Layout](/api/kendo.mvc.ui.fluent.tilelayoutbuilder)
* [Resizing]({% slug htmlhelpers_aspnet_tilelayout_resizing %})
* [Reordering]({% slug htmlhelpers_aspnet_tilelayout_reordering %})
