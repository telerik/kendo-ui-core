---
title: Animations
page_title: Animations
description: "Learn how to control the animations in the Telerik UI TabStrip component for {{ site.framework }}."
components: ["tabstrip"]
slug: htmlhelpers_tabstrip_animations_aspnetcore
position: 5
---

# Animations

By default, the TabStrip uses animations to reveal the content of the tabs. You can modify these animations through the `Animation` configuration option.

The following example demonstrates how to configure the TabStrip animation:

```HtmlHelper
@(Html.Kendo().TabStrip()
    .Name("tabstrip")
    .Animation(animation =>
    {
        animation.Enable(true);
        animation.Open(config =>
        {
            config.Expand(ExpandDirection.Vertical);
            config.Fade(FadeDirection.In);
            config.Duration(AnimationDuration.Slow);
        });
        animation.Close(config =>
        {
            config.Reverse(true);
        });
    })
    .Items(tabstrip =>
    {
        // add TabStrip items
    })
    )
```
{% if site.core %}
```TagHelper
<kendo-tabstrip name="tabstrip">
    <popup-animation enabled="true">
        <open duration="300" effects="expand:vertical fade:in" />
        <close duration="100" reverse="true" />
    </popup-animation>
    <items>
        @*add Items*@
    </items>
</kendo-tabstrip>
```
{% endif %}

## Disable Animations

Set `Animation(false)` to disable the TabStrip content animations. {% if site.core %}In the TagHelper, set `enabled="false"` on `<popup-animation>`.{% endif %}

```HtmlHelper
@(Html.Kendo().TabStrip()
    .Name("tabstrip")
    .Animation(false)
    .Items(items =>
    {
        items.Add().Text("First").Content("First tab content");
        items.Add().Text("Second").Content("Second tab content");
    })
)
```
{% if site.core %}
```TagHelper
@addTagHelper *, Kendo.Mvc

<kendo-tabstrip name="tabstrip">
    <popup-animation enabled="false" />
    <items>
        <tabstrip-item text="First">
            <content>First tab content</content>
        </tabstrip-item>
        <tabstrip-item text="Second">
            <content>Second tab content</content>
        </tabstrip-item>
    </items>
</kendo-tabstrip>
```
{% endif %}

## See Also

* [Animations in the TabStrip HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/tabstrip/animation)
* [Server-Side API](/api/kendo.mvc.ui.fluent/tabstripbuilder)
