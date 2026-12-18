---
title: Animations
page_title: Animations
description: "Learn how to configure the animations for the Telerik UI Window component for {{ site.framework }}."
components: ["window"]
slug: htmlhelpers_window_animations_aspnetcore
position: 10
---

# Animations

The Telerik UI Window for {{ site.framework }} allows you to customize the animation effects upon display via the [`Animation()`](/api/kendo.mvc.ui.fluent/windowbuilder#kendo_mvc_ui_fluent_windowbuilder_animation_system_boolean_) configuration option.

The Following example demonstrates how you can configure the [Animation effects](/api/Kendo.Mvc.UI/EffectsBuilder) for the Window:

```HtmlHelper
@(Html.Kendo().Window()
    .Name("window")
    .Title("Window")
    .Animation(animation =>
    {
        animation.Open(open =>
        {
            open.Zoom(ZoomDirection.In);
            open.Fade(FadeDirection.In);
            open.Duration(500);
        });

        animation.Close(close =>
        {
            close.Reverse(false);
            close.Zoom(ZoomDirection.Out);   
            close.Fade(FadeDirection.In);
        });
    })
    .Content("Window Content")
)
```
{% if site.core %}
```TagHelper
<kendo-window name="window" title="Window">
    <popup-animation enabled="true">
        <open effects="zoom:in fade-in" duration="500" />
        <close effects="zoom:out fade-in" duration="350" reverse="false" />
    </popup-animation>
    <content>Window Content</content>
</kendo-window>
```
{% endif %}

## See Also

* [Adding Animation Effects to the Window (Demo)](https://demos.telerik.com/{{ site.platform }}/window/animation)
* [Server-Side API of the Telerik UI Window for {{ site.framework }}](/api/kendo.mvc.ui.fluent/windowbuilder)
* [JavaScript API Reference of the Window](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/window)
