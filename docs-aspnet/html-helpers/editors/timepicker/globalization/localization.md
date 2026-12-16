---
title: Localization
page_title: Localization
description: "Get started with the Telerik UI TimePicker for {{ site.framework }} and translate its messages for different culture locales."
components: ["timepicker"]
slug: localization_timepicker_aspnetcore
position: 2
---

# Localization

The TimePicker provides options for localizing its user interface by utilizing its [`Culture`](/api/kendo.mvc.ui.fluent.timepickerbuilder#kendo_mvc_ui_fluent_timepickerbuilder_culture_system_string_) property.

To enable the desired culture, add a reference to the script file before the TimePicker is initialized and include the desired culture in the settings of the helper.

```HtmlHelper
    <script src="https://cdn.jsdelivr.net/npm/@@progress/kendo-ui@2019.2.619/js/cultures/kendo.culture.de-DE.min.js"></script>

    @(Html.Kendo().TimePicker()
        .Name("TimePicker")
        .Culture("de-DE")
    )
```
{% if site.core %}
```TagHelper
<script src="https://cdn.jsdelivr.net/npm/@@progress/kendo-ui@2019.2.619/js/cultures/kendo.culture.de-DE.min.js"></script>
<kendo-timepicker name="timePicker"
                  culture="de-DE" />
```
{% endif %}

## See Also

* [Globalization Support by the TimePicker HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/timepicker/globalization)
* [Server-Side API](/api/kendo.mvc.ui.fluent.timepickerbuilder)
