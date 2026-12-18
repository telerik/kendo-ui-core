---
title: ButtonGroup
page_title: ButtonGroup ToolBar Command Type
description: "Get started with the Telerik UI ToolBar for {{ site.framework }} and learn how to configure and use the ButtonGroup command type."
components: ["toolbar"]
slug: htmlhelpers_toolbar_buttongroup_aspnetcore
---

# ButtonGroup ToolBar Command Type

The ButtonGroup consists of multiple button elements that are visually separated in a group.

> In the command overflow popup, the ButtonGroup is rendered as a list of commands.

The following example demonstrates how to define a ButtonGroup in the ToolBar component:

```HtmlHelper
    @(Html.Kendo().ToolBar()
        .Name("ToolBar")
        .Items(items =>
        {
            items.Add().Type(CommandType.ButtonGroup).Id("btnGroup").Buttons(buttons =>
            {
                buttons.Add().Text("Prev").Icon("chevron-left");
                buttons.Add().Text("Next").Icon("chevron-right");
            });

        })
    )
```
{% if site.core %}
```TagHelper
  <kendo-toolbar name="ToolBar">
        <toolbar-items>
            <item type="CommandType.ButtonGroup" id="btnGroup">
                <buttons>
                    <toolbar-button text="Prev" icon="chevron-left"></toolbar-button>
                    <toolbar-button text="Next" icon="chevron-right"></toolbar-button>
                </buttons>
            </item>
        </toolbar-items>
 </kendo-toolbar>
```
{% endif %}

## See Also

* [Basic Usage of the ToolBar (Demo)](https://demos.telerik.com/{{ site.platform }}/toolbar)
* [Server-Side API Reference of the ToolBar](/api/kendo.mvc.ui.fluent/toolbarbuilder)
* [Client-Side API Reference of the ToolBar](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/toolbar)