---
title: Styling
page_title: jQuery Scheduler Documentation - Styling
description: "Learn how to style the events and slots of the jQuery Scheduler by Kendo UI with CSS variables, CSS classes, and templates."
components: ["scheduler"]
slug: scheduler_styling
position: 9
---

# Styling

The Scheduler renders its events and time slots as regular HTML elements. You can customize their appearance with CSS variables, CSS classes, and the Scheduler templates, without changing the component configuration.

<demo metaUrl="scheduler/styling/" height="650"></demo>

## Event Styling

### Event Color

The color of the Scheduler events is controlled by the `--kendo-scheduler-event-color` CSS variable. When you set the variable, the active theme derives the event background, the accent, and a contrast-safe text color from it. For example, the Meridian theme uses the color for the accent and calculates a subtle background from it.

To change the color of all events, set the variable on the Scheduler element:

```css
#scheduler {
    --kendo-scheduler-event-color: var(--kendo-color-secondary);
}
```

If the events belong to a [resource]({% slug resources_kendoui_scheduler_widget %}) that has a `color` field, the Scheduler sets the variable on every event that is assigned to that resource. You do not need to apply the colors manually.

> The `--kendo-scheduler-event-color` variable requires a Kendo UI theme version that supports it. With older theme versions, the events use the default theme colors.

### Event Variants

To style the events conditionally, for example according to a custom field in the event data, add a CSS class to the event element and then style the class with CSS. The Scheduler does not add custom classes to the events by itself. Use the [`dataBound`](/api/ui/scheduler/events/databound) event to find the event elements and add the classes according to the event data.

The following example demonstrates how to apply different styles according to the custom `status` field of the events. The styles override the `--kendo-scheduler-event-bg` and `--kendo-scheduler-event-on-color` variables that the theme uses for the event background and text.

```dojo
    <div id="scheduler"></div>
    <script>
      $("#scheduler").kendoScheduler({
        date: new Date("2025/6/9"),
        height: 500,
        editable: false,
        views: [ { type: "day", selected: true, showWorkHours: true }, "week" ],
        dataBound: function() {
          const scheduler = this;

          this.wrapper.find(".k-event[data-uid]").each(function() {
            const event = scheduler.occurrenceByUid($(this).attr("data-uid"));

            if (event) {
              $(this).addClass("event-" + event.status);
            }
          });
        },
        dataSource: [
          { id: 1, title: "Sprint Retrospective", start: new Date("2025/6/9 09:00"), end: new Date("2025/6/9 10:00"), status: "scheduled" },
          { id: 2, title: "Sprint Planning", start: new Date("2025/6/9 10:30"), end: new Date("2025/6/9 11:30"), status: "priority" },
          { id: 3, title: "Lunch break", start: new Date("2025/6/9 12:00"), end: new Date("2025/6/9 13:00"), status: "break" },
          { id: 4, title: "Offsite Kickoff", start: new Date("2025/6/9 13:30"), end: new Date("2025/6/9 14:30"), status: "cancelled" }
        ]
      });
    </script>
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

To change the content of the events instead of their appearance, use the [`eventTemplate`](/api/ui/scheduler/configuration/eventtemplate) option. For more information, see [Templates]({% slug scheduler_templates %}).

## Slot Styling

The Scheduler does not provide an option for adding CSS classes to its time slots. To style specific slots, use the [`views.slotTemplate`](/api/ui/scheduler/configuration/views#viewsslottemplate) option. The template is called for every slot and receives the `date` of the slot. Return a marker element from the template for the slots that you want to style, and then use the marker to style the slot cell with CSS.

The following example demonstrates how to highlight the slots between 12:00 and 13:00.

```dojo
    <div id="scheduler"></div>
    <script>
      $("#scheduler").kendoScheduler({
        date: new Date("2025/6/9"),
        height: 500,
        views: [
          {
            type: "day",
            selected: true,
            showWorkHours: true,
            slotTemplate: ({ date }) => date.getHours() === 12 ? '<span class="slot-break">&nbsp;</span>' : "&nbsp;"
          }
        ],
        dataSource: [
          { id: 1, title: "Sprint Planning", start: new Date("2025/6/9 09:30"), end: new Date("2025/6/9 10:30") }
        ]
      });
    </script>
    <style>
      #scheduler .k-scheduler-content td:has(> .slot-break) {
        background-color: var(--kendo-color-base-subtle);
      }
    </style>
```

## View-Specific Styling

The `eventTemplate` and `slotTemplate` options are also available in the configuration of every individual view. To style the events or the slots of a specific view only, set the options in the corresponding object of the [`views`](/api/ui/scheduler/configuration/views) array, and leave them out of the other views.

```javascript
$("#scheduler").kendoScheduler({
    views: [
        {
            type: "day",
            slotTemplate: ({ date }) => date.getHours() === 12 ? '<span class="slot-break">&nbsp;</span>' : "&nbsp;"
        },
        "week"
    ]
});
```

In the example above, only the slots of the Day view receive the marker element. For more information on the options of the views, see [Views]({% slug howto_scheduler_customview_overview %}).

## See Also

* [Styling the Scheduler (Demo)](https://demos.telerik.com/kendo-ui/scheduler/styling)
* [Scheduler Resources]({% slug resources_kendoui_scheduler_widget %})
* [Scheduler Templates]({% slug scheduler_templates %})
* [JavaScript API Reference of the Scheduler](/api/ui/scheduler)
