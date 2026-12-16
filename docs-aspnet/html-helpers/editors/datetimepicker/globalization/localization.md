---
title: Localization
page_title: Localization
description: "Get started with the Telerik UI DateTimePicker for {{ site.framework }} and translate its messages for different culture locales."
components: ["datetimepicker"]
slug: localization_datetimepicker_aspnetcore
position: 2
---
{% if site.core %}
    {% assign Culture = "/api/kendo.mvc.ui.fluent.datetimepickerbuilder#kendo_mvc_ui_fluent_datetimepickerbuilder_culture_system_string_" %}
{% else %}
    {% assign Culture = "/api/kendo.mvc.ui.fluent.datepickerbuilderbase#kendo_mvc_ui_fluent_datepickerbuilderbase_culture_system_string_" %}
{% endif %}

# Localization

The DateTimePicker provides options for localizing its user interface by utilizing its [`Culture`]({{ Culture }}) property.

To enable the desired culture, add a reference to the script file before the DateTimePicker is initialized and include the desired culture in the settings of the helper.

```HtmlHelper
    <script src="https://cdn.jsdelivr.net/npm/@@progress/kendo-ui@2019.2.619/js/cultures/kendo.culture.de-DE.min.js"></script>

    @(Html.Kendo().DateTimePicker()
        .Name("dateTimePicker")
        .Culture("de-DE")
    )
```
{% if site.core %}
```TagHelper
<kendo-datetimepicker name="datetimepicker" 
                      culture="de-DE"/>
```
{% endif %}

## See Also

* [Globalization Support by the DateTimePicker HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/datetimepicker/globalization)
* [Server-Side API](/api/kendo.mvc.ui.fluent.datetimepickerbuilder)
