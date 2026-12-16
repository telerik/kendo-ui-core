---
title:  Content
page_title: Set the content for the Splitter.
description: "An example on how to set the content for  the Telerik UI Splitter component for {{ site.framework }}."
components: ["splitter"]
slug: htmlhelpers_splitter_content_aspnetcore
position: 7
---

# Content Operations

The Splitter provides several options for setting the content of the panes.
* [Static Content](#static-content)
* [Asynchronously loading content](#asynchronously-loading-content)

## Static Content

You can set the HTML for each Splitter pane via the [`Content()`](/api/kendo.mvc.ui.fluent.splitterpanebuilder#kendo_mvc_ui_fluent_splitterpanebuilder_content_system_action_) configuration option.

The following example demonstrates how to configure the HTML Content for the Splitter:

```HtmlHelper
    @(Html.Kendo().Splitter()
        .Name("splitter")
        .Orientation(SplitterOrientation.Vertical)
        .Panes(verticalPanes =>
        {
            verticalPanes.Add()
                .Size("100px")
                .HtmlAttributes(new { id = "top-pane" })
                .Content(@<div class="pane-content">
                              <h3>Top pane</h3>
                          </div>);
            verticalPanes.Add()
                .Size("100px")
                .HtmlAttributes(new { id = "middle-pane" })
                .Content(@<div class="pane-content">
                              <h3>Middle pane</h3>
                          </div>);
            verticalPanes.Add()
                .Size("100px")
                .HtmlAttributes(new { id = "bottom-pane" })
                .Content(@<div class="pane-content">
                              <h3>Bottom pane</h3>
                          </div>);
        })
    )
```
{% if site.core %}
```TagHelper
    <kendo-splitter name="splitter" orientation="SplitterOrientation.Vertical">
            <pane size="100px" id="top-pane">
                <div class="pane-content">
                    <h3>Top pane</h3>
                </div>
            </pane>
            <pane size="100px" id="middle-pane">
                <div class="pane-content">
                    <h3>Middle pane</h3>
                </div>
            </pane>
            <pane size="100px" id="bottom-pane">
                <div class="pane-content">
                    <h3>Bottom pane</h3>
                </div>
            </pane>
    </kendo-splitter>
```
{% endif %}

## Asynchronously loading content

The Splitter provides built-in support for asynchronously loading content from URLs via the [`LoadContentFrom()`](/api/kendo.mvc.ui.fluent.splitterpanebuilder#kendo_mvc_ui_fluent_splitterpanebuilder_loadcontentfrom_system_string_) coniguration option. These URLs should return HTML fragments that will be loaded in the pane of a Splitter. To load a whole page in an `iframe`, specify the complete URL, for example, https://www.telerik.com/.

The following example demonstrates how to load the Splitter content asynchronously.

```HtmlHelper
@(Html.Kendo().Splitter()
    .Name("splitter")
    .Panes(panes =>
    {
        panes.Add().LoadContentFrom(Url.Action("PaneContent", "Splitter"));
        panes.Add().LoadContentFrom("https://www.telerik.com/");
    }))
```
{% if site.core %}
```TagHelper
    <kendo-splitter name="splitter">
            <pane content-url="@Url.Action("PaneContent", "Splitter")"></pane>
            <pane content-url="https://www.telerik.com/"></pane>
    </kendo-splitter>
```
{% endif %}
```Controller
public ActionResult PaneContent()
{
    return PartialView();
}
```

## See Also

* [Loading Content with AJAX in the Splitter (Demo)](https://demos.telerik.com/{{ site.platform }}/splitter/ajax)
* [Server-Side API](/api/kendo.mvc.ui.fluent.splitterbuilder)
* [JavaScript API Reference of the Splitter](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/splitter)
