---
title: Views
page_title: Views
description: "Get started with the Scheduler component for {{ site.framework }} and learn how to use the default views and create custom views in the widget."
components: ["scheduler"]
slug: htmlhelpers_scheduler_views_aspnetcore
position: 3
---

# Views

The Scheduler supports different views to display its events.

## Default Views

The {{ site.framework }} Scheduler provides the following built-in views:

- `day`&mdash;Displays the events in a single day.
- `week`&mdash;Displays the events in a whole week.
- `workWeek`&mdash;Displays the events in a work week.
- `month`&mdash;Displays the events in a single month.
- `year`&mdash;Displays the events in a twelve months period.
- `agenda`&mdash;Displays the events from the current date until the next week (seven days).
- `timeline`&mdash;Displays the events for the day in line.
- `timelineWeek`&mdash;Displays the events in a whole week in line.
- `timelineWorkWeek`&mdash;Displays the events in a work week in line.
- `timelineMonth`&mdash;Displays the events for a month in line.

By default, the **Day** and **Week** views are enabled. To enable other views or configure them, use the .Views() option.

> The built-in Scheduler views are designed to render a time-frame that ends on the day it starts. To render views which start on one day and end on another, [build a custom view](#custom-views).

The following example demonstrates how to enable all Scheduler views.

```HtmlHelper
	@(Html.Kendo().Scheduler<Kendo.Mvc.Examples.Models.Scheduler.TaskViewModel>()
		.Name("scheduler")
		.Date(new DateTime(2021, 6, 13))
		.StartTime(new DateTime(2021, 6, 13, 7, 00, 00))
		.Height(600)
		.Views(views =>
		{
			views.DayView();
			views.WorkWeekView(workWeekView => workWeekView.Selected(true));
			views.WeekView();
			views.MonthView();
			views.YearView();
			views.AgendaView();
			views.TimelineView();
			views.TimelineWeekView();
			views.TimelineWorkWeekView();
			views.TimelineMonthView();
		})
		.Timezone("Etc/UTC")
		.Resources(resource =>
		{
			resource.Add(m => m.OwnerID)
				.Title("Owner")
				.DataTextField("Text")
				.DataValueField("Value")
				.DataColorField("Color")
				.BindTo(new[] {
					new { Text = "Alex", Value = 1, Color = "#f8a398" } ,
					new { Text = "Bob", Value = 2, Color = "#51a0ed" } ,
					new { Text = "Charlie", Value = 3, Color = "#56ca85" }
				});
		})
		.DataSource(d => d
			.Model(m => {
				m.Id(f => f.TaskID);
				m.Field(f => f.Title).DefaultValue("No title");
				m.Field(f => f.OwnerID).DefaultValue(1);
				m.RecurrenceId(f => f.RecurrenceID);
			})
			.Read("Basic_Usage_Read", "Scheduler")
			.Create("Basic_Usage_Create", "Scheduler")
			.Destroy("Basic_Usage_Destroy", "Scheduler")
			.Update("Basic_Usage_Update", "Scheduler")
			.Filter(filters =>
			{
				filters.Add(model => model.OwnerID).IsEqualTo(1).Or().IsEqualTo(2);
			})
		)
	)
```
{% if site.core %}
```TagHelper
        @{
			var resources = new[] {
				new { Text = "Alex", Value = 1, Color = "#f8a398" },
				new { Text = "Bob", Value = 2, Color = "#51a0ed" },
				new { Text = "Charlie", Value = 3, Color = "#56ca85" }
			};

            string defaultTitle = "No Title";
        }
        <kendo-scheduler name="scheduler" 
            date="new DateTime(2021, 6, 13)" 
            start-time="new DateTime(2021, 6, 13, 7, 00, 00)"
            timezone="Etc/UTC"
            height="600">
			<views>
                <view type="day"></view>
                <view type="workWeek" selected="true"></view>
                <view type="week"></view>
                <view type="month"></view>
				<view type="year"></view>
				<view type="agenda"></view>
				<view type="timeline"></view>
				<view type="timelineWeek"></view>
				<view type="timelineWorkWeek"></view>
				<view type="timelineMonth"></view>
            </views>
			<resources>
                <resource field="OwnerID" title="Owner" datatextfield="Text" datavaluefield="Value" datacolorfield="Color" bind-to="@resources"></resource>
            </resources>
            <scheduler-datasource type="@DataSourceTagHelperType.Ajax">
                <transport>
                    <read url="@Url.Action("Basic_Usage_Read", "Scheduler")" />
                    <create url="@Url.Action("Basic_Usage_Create", "Scheduler")" />
                    <destroy url="@Url.Action("Basic_Usage_Destroy", "Scheduler")" />
                    <update url="@Url.Action("Basic_Usage_Update", "Scheduler")" />
                </transport>
				<filters>
					<datasource-filter logic="or">
						<filters>
							<datasource-filter field="OwnerID" operator="eq" value="1"></datasource-filter>
							<datasource-filter field="OwnerID" operator="eq" value="2"></datasource-filter>
						</filters>
					</datasource-filter>
        		</filters>
                <schema data="Data" total="Total" errors="Errors">
                    <scheduler-model id="TaskID">
                        <fields>
                            <field name="TaskID" type="number"></field>
                            <field name="title" from="Title" type="string" default-value="@defaultTitle"></field>
                            <field name="start" from="Start" type="date"></field>
                            <field name="end" from="End" type="date"></field>
                            <field name="description" from="Description" type="string"></field>
                            <field name="recurrenceId" from="RecurrenceID" type="number" default-value=null></field>
                            <field name="recurrenceRule" from="RecurrenceRule" type="string" ></field>
                            <field name="recurrenceException" from="RecurrenceException" type="string"></field>
                            <field name="startTimezone" from="StartTimezone" type="string"></field>
                            <field name="endTimezone" from="EndTimezone" type="string"></field>
							<field name="OwnerID" type="number" default-value="1"></field>
                            <field name="isAllDay" from="IsAllDay" type="boolean"></field>
                        </fields>
                    </scheduler-model>
                </schema>
            </scheduler-datasource>
        </kendo-scheduler>
```
{% endif %}

## Multi-Day Timed Events

In the Day, Week, and WorkWeek views, a timed event that continues past midnight appears in the all-day row. If an event ends exactly at midnight, it does not appear on the following day. To show timed events in the time grid instead, set `AllDaySlot` to `false`. This also hides the all-day row.

By default, the Scheduler shows the start and end times using the current culture's short time format. If the event starts before or ends after the visible dates, an arrow appears instead of the time on that side. To change the event content, use `AllDayEventTemplate`. A custom template replaces the default times, but the arrows remain. For an example, see [Scheduler Templates]({% slug scheduler_templates %}#alldayeventtemplate).

You can move and resize these events in the all-day row. If you resize an event to fit within one day, it moves to the time grid. The Scheduler keeps the original start and end times if they still form a valid event. If the end time would be earlier than the start time, the Scheduler adjusts the time at the edge you moved:

* If you move the end to the start date, the event ends at midnight at the end of that day.
* If you move the start to the end date, the event starts at midnight at the beginning of that day.

For migration details, see the [2026 breaking changes]({% slug breakingchanges_2026 %}).

## Custom Views

The Scheduler enables you to create custom views which meet the specific project requirements by extending the default `View` classes of the Scheduler. To implement a custom view, extend (inherit from) one of the existing views.

The following source-code files contain the views implementation:

* `kendo.scheduler.view.js`&mdash;Contains the basic logic of the Scheduler views. Each of the other predefined views extends the `kendo.ui.SchedulerView` class.
* `kendo.scheduler.dayview.js`&mdash;Contains the logic which implements the `MultiDayView`. The `MultiDayView` class is further extended to create the `DayView`, the `WeekView`, and the `WorkWeekView`.
* `kendo.scheduler.monthview.js`&mdash;Contains the implementation of the `MonthView` which extends the `SchedulerView`.
* `kendo.scheduler.yearview.js`&mdash;Contains the implementation of the `YearView` which extends the `SchedulerView`.
* `kendo.scheduler.timelineview.js`&mdash;Implements the `TimelineView`, the `TimelineWeekView`, the `TimelineWorkWeekView`, and the `TimelineMonthView`. The `TimelineWeekView`, the `TimelineWorkWeekView`, and the `TimelineMonthView` extend the `TimelineView` class.
* `kendo.scheduler.agendaview.js`&mdash;Implements the `AgendaView` which extends the `SchedulerView`.

You can override each method and property that are defined in the list by extending the respective class. In this way, the functionality and the appearance of the view will be altered by creating the new, custom view. For more information, refer to the `kendo.scheduler.dayview.js` and `kendo.scheduler.timelineview.js` files which contain definitions of views which extend the already defined `MultiDayView` and `TimelineView` views.


{% if site.mvc %}
Implementing custom views is demonstrated in the [Implementing Custom Views]({% slug scheduler-custom-view %}) article.
{% endif %} 

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent.schedulerbuilder-1)
