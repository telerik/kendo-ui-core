---
title: Active View
page_title: Active View
description: "Define the first view that the Telerik UI MultiViewCalendar initially renders."
components: ["multiviewcalendar"]
previous_url: /helpers/scheduling/multiviewcalendar/active-view
slug: active_view_multiviewcalendar_htmlhelper_aspnetcore
position: 2
---

# Active View

To define the first view which the MultiViewCalendar initially renders, use the `Start` option.

To control the navigation depth, set the `Depth` option.

The MultiViewCalendar supports the following predefined views:
* `month`&mdash;Shows the days of the month.
* `year`&mdash;Shows the months of the year.
* `decade`&mdash;Shows the years of the decade.
* `century`&mdash;Shows the decades of the century.

The following example demonstrates how to create a MultiViewCalendar that allows users to select a month.

```HtmlHelper
    @(Html.Kendo().MultiViewCalendar()
        .Name("MultiViewCalendar")
        .Start(CalendarView.Year)
        .Depth(CalendarView.Year)
    )
```
{% if site.core %}
```TagHelper
    <kendo-multiviewcalendar name="MultiViewCalendar" 
                             start="CalendarView.Year" 
                             depth="CalendarView.Year">
    </kendo-multiviewcalendar>
```
{% endif %}

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent.multiviewcalendarbuilder)
