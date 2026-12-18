---
title: Events
page_title: Events
description: "Learn how to handle the events of the Telerik UI Switch component for {{ site.framework }}."
components: ["switch"]
slug: events_switch
position: 3
---


# Events

The Switch for {{ site.framework }} exposes the [`Change()` event]({{ site.product_url }}/documentation/api/kendo/mvc/ui/fluent/switcheventbuilder#kendo_mvc_ui_fluent_switcheventbuilder_change_system_func_system_object_system_object_) that you can use for capturing the Switch's value during user interaction.

For a complete example on Switch events, refer to the [demo on using the events of the Slider](https://demos.telerik.com/{{ site.platform }}/switch/events).

### Handling by Handler Name

The following example demonstrates how to subscribe to events by a handler name.

```HtmlHelper
    @(Html.Kendo().Switch()
        .Name("switch")
        .Events(e => e
            .Change("change")
        )
    )
    <script>
        function change(e) {
            // Handle the change event.
        }
    </script>
```
{% if site.core %}
```TagHelper
    <kendo-switch name="switch" on-change="change"></kendo-switch>
    <script>
        function change(e) {
            // Handle the change event.
        }
    </script>
```
{% endif %}

### Handling by Template Delegate

The following example demonstrates how to subscribe to events by a template delegate.

```HtmlHelper
    @(Html.Kendo().Switch()
        .Name("switch")
        .Events(e => e
            .Change(@<text>
              function(e) {
                  // Handle the change event inline.
              }
            </text>)
        )
    )
```
{% if site.core %}
```TagHelper
    <kendo-switch name="switch"
              on-change="function() {
                 // Handle the change event inline.
              }">
    </kendo-switch>
```
{% endif %}

## Next Steps

* [Using the Switch Events (Demo)](https://demos.telerik.com/{{ site.platform }}/switch/events)

## See Also

* [Using the API of the Switch for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/switch/api)
* [Switch Server-Side API for {{ site.framework}}](/api/kendo.mvc.ui.fluent/switchbuilder)
* [Switch Client-Side API](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/switch)