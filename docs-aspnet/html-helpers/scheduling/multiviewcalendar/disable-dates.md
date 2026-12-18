---
title: Disabled Dates
page_title: Disabled Dates
description: "Learn how to disable dates in the Telerik UI MultiViewCalendar component for {{ site.framework }}."
components: ["multiviewcalendar"]
previous_url: /helpers/scheduling/multiviewcalendar/disable-dates
slug: disabled_dates_multiviewcalendar_htmlhelper_aspnetcore
position: 6
---

# Disabled Dates

The MultiViewCalendar allows you to disable certain days which are not intended to be selected by the end user such as weekends, national holidays, and others.

To disable a date, either [set an array](#setting-an-array) or [add a function](#adding-a-function).

## Setting an Array

When you set an array, list the days that need to be disabled by using the first letters from their names in English.

```HtmlHelper
    @(Html.Kendo().MultiViewCalendar()
        .Name("MultiViewCalendar")
        .DisableDates(new[] {"we", "th" })
    )
```
{% if site.core %}
```TagHelper
    <kendo-multiviewcalendar name="MultiViewCalendar" 
        disable-dates="new DateTime[] { DateTime.Now }">
    </kendo-multiviewcalendar>
```
{% endif %}

## Adding a Function

When you add a function, determine its return value as `true` for the date that is disabled.

```HtmlHelper
    @(Html.Kendo().MultiViewCalendar()
        .Name("MultiViewCalendar")
        .DisableDates("handler")
    )
```
{% if site.core %}
```TagHelper
    <kendo-multiviewcalendar value="DateTime.Now" name="dateTimePicker" disable-dates-handler="handler">
    </kendo-multiviewcalendar>
```
{% endif %}
```JavaScript
    <script>
        function handler(date) {
            var disabled = [13,14,20,21];
            if (date && disabled.indexOf(date.getDate()) > -1 ) {
                return true;
            } else {
                return false;
            }
        }
    </script>
```

## See Also

* [Disabled Dates in the MultiViewCalendar HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/multiviewcalendar/disabled-dates)
* [Server-Side API](/api/kendo.mvc.ui.fluent/multiviewcalendarbuilder)
