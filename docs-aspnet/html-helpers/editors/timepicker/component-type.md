---
title: Component Types
page_title: Telerik UI TimePicker Documentation - TimePicker Component Types
description: "Get started with the jQuery TimePicker by Telerik UI and learn how to enable the modern component type."
components: ["timepicker"]
slug: htmlhelpers_componenttype_timepicker_aspnetcore
position: 6
---

# Component Types

As of R2 2020 version of the Telerik UI TimePicker for {{ site.framework }} suite, the TimePicker widget introduces a new component type. It aims to enhance the existing rendering and deliver a fresh and modern look and feel. 

By default, the TimePicker is initialized with the `classic` render mode. In order to set it to `modern`, configure the options of the widget as follows:

```HtmlHelper
    @(Html.Kendo().TimePicker()
        .Name("timePicker")
        .ComponentType("modern")
    )
```
{% if site.core %}
```TagHelper
<kendo-timepicker name="timePicker"
                  component-type="modern"/>
```
{% endif %}

As a result, the appearance of the widget is alternated. 

![{{ site.product_short }} TimePicker comparison between the component types](../../../images/modern-classic-timepicker.png)

> The rendered selectors in the Telerik UI TimePicker for {{ site.framework }} depend on the currently applied format. If the format is omitted, the default format from the application's culture is used. 

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent/timepickerbuilder)
