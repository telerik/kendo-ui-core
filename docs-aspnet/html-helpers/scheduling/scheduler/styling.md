---
title: Styling
page_title: Styling
description: "Learn how to style the events and slots of the Telerik UI for {{ site.framework }} Scheduler component by using CSS variables, CSS classes, and templates."
components: ["scheduler"]
slug: htmlhelpers_scheduler_styling_aspnetcore
position: 10
---

# Styling

The Scheduler renders its events and time slots as regular HTML elements. You can customize their appearance with CSS variables, CSS classes, and the Scheduler templates, without changing the component configuration.

## Event Styling

### Event Color

The color of the Scheduler events is controlled by the `--kendo-scheduler-event-color` CSS variable. When you set the variable, the active theme derives the event background, the accent, and a contrast-safe text color from it. For example, the Meridian theme uses the color for the accent and calculates a subtle background from it.

To change the color of all events, set the variable on the Scheduler element:

```CSS
    #scheduler {
        --kendo-scheduler-event-color: var(--kendo-color-secondary);
    }
```

If the events belong to a [resource]({% slug htmlhelpers_scheduler_resources_aspnetcore %}) that has a color field, the Scheduler sets the variable on every event that is assigned to that resource. To provide the colors, use the `DataColorField` option of the resource. You do not need to apply the colors manually.

```HtmlHelper
    @(Html.Kendo().Scheduler<Kendo.Mvc.Examples.Models.Scheduler.TaskViewModel>()
        .Name("scheduler")
        .Resources(resource =>
        {
            resource.Add(m => m.OwnerID)
                .Title("Owner")
                .DataTextField("Text")
                .DataValueField("Value")
                .DataColorField("Color")
                .BindTo(new[] {
                    new { Text = "Alex", Value = 1, Color = "var(--kendo-color-secondary)" },
                    new { Text = "Bob", Value = 2, Color = "var(--kendo-color-tertiary)" }
                });
        })
    )
```
{% if site.core %}
```TagHelper
    @addTagHelper *, Kendo.Mvc

    @{
        var resources = new[]
        {
            new { Text = "Alex", Value = 1, Color = "var(--kendo-color-secondary)" },
            new { Text = "Bob", Value = 2, Color = "var(--kendo-color-tertiary)" }
        };
    }

    <kendo-scheduler name="scheduler">
        <resources>
            <resource field="OwnerID" title="Owner" datatextfield="Text" datavaluefield="Value" datacolorfield="Color" bind-to="@resources">
            </resource>
        </resources>
    </kendo-scheduler>
```
{% endif %}

> The `--kendo-scheduler-event-color` variable requires a Telerik UI for {{ site.framework }} theme version that supports it. With older theme versions, the events use the default theme colors.

### Event Variants

To style the events conditionally, for example according to a custom field in the event data, add a CSS class to the event element and then style the class with CSS. The Scheduler does not add custom classes to the events by itself. Use the `DataBound` event to find the event elements and add the classes according to the event data.

The following example demonstrates how to apply different styles according to the custom `Status` field of the events. The styles override the `--kendo-scheduler-event-bg` and `--kendo-scheduler-event-on-color` variables that the theme uses for the event background and text.

```HtmlHelper
    @(Html.Kendo().Scheduler<Kendo.Mvc.Examples.Models.Scheduler.StatusEventViewModel>()
        .Name("scheduler")
        .Date(new DateTime(2025, 6, 9))
        .Height(600)
        .Timezone("Etc/UTC")
        .Editable(false)
        .Events(events => events.DataBound("scheduler_dataBound"))
        .DataSource(dataSource => dataSource
            .Model(model =>
            {
                model.Id(f => f.ID);
                model.Field(f => f.Status).DefaultValue("scheduled");
            })
            .Read("Styling_Read", "Scheduler")
        )
    )
```
{% if site.core %}
```TagHelper
    @addTagHelper *, Kendo.Mvc

    <kendo-scheduler name="scheduler"
        date="new DateTime(2025, 6, 9)"
        height="600"
        timezone="Etc/UTC"
        on-data-bound="scheduler_dataBound">
        <editable enabled="false" />
        <scheduler-datasource type="@DataSourceTagHelperType.Ajax">
            <transport>
                <read url="@Url.Action("Styling_Read", "Scheduler")" />
            </transport>
            <schema data="Data" total="Total" errors="Errors">
                <scheduler-model id="ID">
                    <fields>
                        <field name="ID" type="number"></field>
                        <field name="Status" type="string" default-value="scheduled"></field>
                    </fields>
                </scheduler-model>
            </schema>
        </scheduler-datasource>
    </kendo-scheduler>
```
{% endif %}
```JavaScript
    <script>
        function scheduler_dataBound() {
            const scheduler = this;

            this.wrapper.find(".k-event[data-uid]").each(function() {
                const event = scheduler.occurrenceByUid($(this).attr("data-uid"));

                if (event) {
                    $(this).addClass("event-" + event.Status);
                }
            });
        }
    </script>
```
```CSS
    <style>
        #scheduler {
            --kendo-scheduler-event-color: var(--kendo-color-secondary);
        }

        #scheduler .k-event.event-priority {
            --kendo-scheduler-event-bg: var(--kendo-scheduler-event-color);
            font-weight: 600;
        }

        #scheduler .k-event.event-break {
            --kendo-scheduler-event-bg: var(--kendo-color-surface-alt);
            --kendo-scheduler-event-on-color: var(--kendo-color-subtle);
            border: 1px dashed var(--kendo-color-border);
            box-shadow: none;
        }

        #scheduler .k-event.event-cancelled {
            --kendo-scheduler-event-bg: var(--kendo-color-surface);
            --kendo-scheduler-event-on-color: var(--kendo-scheduler-event-color);
            border: 1px solid var(--kendo-scheduler-event-color);
            box-shadow: none;
        }

        #scheduler .k-event.event-cancelled .k-event-title {
            text-decoration: line-through;
        }
    </style>
```

To change the content of the events instead of their appearance, use the `EventTemplate` option. For more information, see [Templates]({% slug scheduler_templates %}).

## Slot Styling

The Scheduler does not provide an option for adding CSS classes to its time slots. To style specific slots, use the `SlotTemplate` option of the views. The template is called for every slot and receives the `date` of the slot. Return a marker element from the template for the slots that you want to style, and then use the marker to style the slot cell with CSS.

The following example demonstrates how to highlight the slots between 12:00 and 13:00.

```HtmlHelper
    @(Html.Kendo().Scheduler<Kendo.Mvc.Examples.Models.Scheduler.TaskViewModel>()
        .Name("scheduler")
        .Views(views =>
        {
            views.DayView(day => day.Selected(true).ShowWorkHours(true).SlotTemplateHandler("slotTemplate"));
        })
    )
```
{% if site.core %}
```TagHelper
    @addTagHelper *, Kendo.Mvc

    <kendo-scheduler name="scheduler">
        <views>
            <view type="day" selected="true" show-work-hours="true" slot-template-handler="slotTemplate"></view>
        </views>
    </kendo-scheduler>
```
{% endif %}
```JavaScript
    <script>
        function slotTemplate(e) {
            return e.date.getHours() === 12 ? '<span class="slot-break">&nbsp;</span>' : "&nbsp;";
        }
    </script>
```
```CSS
    <style>
        #scheduler .k-scheduler-content td:has(> .slot-break) {
            background-color: var(--kendo-color-base-subtle);
        }
    </style>
```

## View-Specific Styling

The `EventTemplate` and `SlotTemplate` options are also available in the configuration of every individual view. To style the events or the slots of a specific view only, set the options in the configuration of the corresponding view, and leave them out of the other views. In the example above, only the slots of the Day view receive the marker element.

For more information on the options of the views, see [Views]({% slug htmlhelpers_scheduler_views_aspnetcore %}).

## See Also

* [Styling the Scheduler HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/scheduler/styling)
* [Scheduler Resources]({% slug htmlhelpers_scheduler_resources_aspnetcore %})
* [Scheduler Templates]({% slug scheduler_templates %})
* [Server-Side API of the Scheduler HtmlHelper](/api/kendo.mvc.ui.fluent/schedulerbuilder-1)
{% if site.core %}
* [Server-Side API of the Scheduler TagHelper](/api/kendo.mvc.taghelpers/schedulertaghelper)
{% endif %}
* [Client-Side API of the Scheduler](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/scheduler)
