---
title: Week Number Column
page_title: Week Number Column
description: "Render a column displaying the number of the weeks within the current month view when working with the Telerik UI MultiViewCalendar."
components: ["multiviewcalendar"]
previous_url: /helpers/scheduling/multiviewcalendar/week-column
slug: week_column_multiviewcalendar_htmlhelper_aspnetcore
position: 7
---

# Week Number Column

In the MultiViewCalendar, you can render a column which displays the number of the weeks within the current `month` view.

```HtmlHelper
    @(Html.Kendo().MultiViewCalendar()
        .Name("MultiViewCalendar")
        .WeekNumber(true)
    )
```
{% if site.core %}
```TagHelper
    <kendo-multiviewcalendar name="MultiViewCalendar" week-number="true">
    </kendo-multiviewcalendar>
```
{% endif %}

## See Also

* [Week Column in the MultiViewCalendar HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/multiviewcalendar/week-column)
* [Server-Side API](/api/kendo.mvc.ui.fluent/multiviewcalendarbuilder)
