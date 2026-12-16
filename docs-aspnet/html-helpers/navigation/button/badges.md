---
title: Badge Button
page_title: Badge Button
description: "Include a badge and enhance the meaning of the text content of the Telerik UI Button component for {{ site.framework }}."
components: ["button"]
slug: badges_button_aspnetcore
position: 4
---

# Badge Button

The Button can accommodate a [Badge]({{ site.product_url }}/documentation/html-helpers/layout/badge/overview) to enhance the meaning of the text content.

The Button provides the `Badge()` configuration method for configuring the Button's Badge. The [API](/api/kendo.mvc.ui.fluent.buttonbadgesettingsbuilder) exposes methods you can use, including `size()`, `themecolor()`, `position()`, `fill()`,`visible()` and `align()` to customize the appearance of the Badge:

```HtmlHelper
    @(Html.Kendo().Button()
        .Name("button")
        .Content("Click Me!")
        .Badge(b => b
            .Text("success")
            .Rounded(Rounded.None)
            .Size(BadgeSize.Medium)
            .ThemeColor(BadgeColor.Info)
            .Position(BadgePosition.Edge)
            .Align(BadgeAlign.TopEnd)
        )
    )
```
{% if site.core %}
```TagHelper
    <kendo-button name="buttonWithBadge">
        <badge text="+5"
            cutout-border="true"
            visible="true"
            fill="@BadgeFill.Solid"
            rounded="@Rounded.None"
            size="@BadgeSize.Large"
            theme-color="@BadgeColor.Success"
            position="@BadgePosition.Outside"
            align="@BadgeAlign.TopEnd" />
        New registrations
    </kendo-button>
```
{% endif %}


 The `Icon()` method displays the appropriate [Kendo UI for jQuery font icon](https://www.telerik.com/kendo-jquery-ui/documentation/styles-and-layout/icons-web) icon. The icon is rendered inside the badge by a `span.k-icon` or `span.k-svg-icon` element.

```HtmlHelper
    @(Html.Kendo().Button()
        .Name("save")
        .Content("Save")
        .Badge(b => b
            .Rounded(Rounded.Full)
            .Size(BadgeSize.Large)
            .ThemeColor(BadgeColor.Success)
            .Position(BadgePosition.Edge)
            .Align(BadgeAlign.TopStart)
            .Icon("save")
        )
    )
```
{% if site.core %}
```TagHelper
    <kendo-button name="buttonWithBadge">
        <badge icon="save"
            fill="@BadgeFill.Solid"
            rounded="@Rounded.Full"
            size="@BadgeSize.Medium"
            theme-color="@BadgeColor.Success"
            position="@BadgePosition.Edge"
            align="@BadgeAlign.TopStart" />
        Save
    </kendo-button>
```
{% endif %}

## See Also

* [Adding Badges to the Button HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/button/badges)
* [Server-Side API](/api/kendo.mvc.ui.fluent.buttonbuilder)
