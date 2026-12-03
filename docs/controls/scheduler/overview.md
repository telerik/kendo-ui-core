---
title: Overview
page_title: jQuery Scheduler Documentation - Scheduler Overview
description: "Explore the Kendo UI for jQuery Scheduler with data binding, calendar views, resources, recurrence, timezones, editing, and templates."
components: ["scheduler"]
slug: overview_kendoui_scheduler_widget
position: 0
---

# {{ site.product }} Scheduler Overview

The Scheduler displays a set of events, appointments, or tasks.

It supports the display of scheduled events in different views&mdash;single days, whole weeks, work weeks, months, or as a list of tasks, and provides configuration options for editing, resources, recurrence, and timezone handling.

![Kendo UI for jQuery Scheduler Overview](scheduler-overview.PNG)

## Functionality and Features

* [Data Binding]({% slug databinding_kendoui_scheduler %})&mdash;You can configure both local and remote data for the Scheduler events.
* [Views]({% slug howto_scheduler_customview_overview %})&mdash;You can configure the available views in the component. You can also implement a custom view.
* [Resources]({% slug resources_kendoui_scheduler_widget %})&mdash;The Scheduler supports resources which can be assigned to an event.
* [Timezones]({% slug timezones_kendoui_scheduler_widget %})&mdash;You can display the events according to a specific timezone.
* [Templates]({% slug scheduler_templates %})&mdash;You can customize the rendering of events and other Scheduler content with templates.
* [Printing]({% slug printing_kendoui_scheduler %})&mdash;You can print the visible content of the Scheduler.
* [Adaptive Rendering]({% slug adaptiverendering_kendoui_scheduler_widget %})&mdash;The Scheduler is adaptive to the dimensions of the device you are using.
* [Accessibility]({% slug jquery_scheduler_accessibility %})&mdash;The Scheduler is accessible for screen readers and supports keyboard navigation.

## Event Editing

Starting with the **2026 Q4** release in December 2026, the Scheduler opens a quick-create popover by default in desktop rendering mode when users click or double-click an empty slot and event creation is allowed. The popover creates an event or opens the full editor through **More options**. Clicking or tapping an event opens an overview with the available Edit and Delete actions; double-clicking an editable event opens the full editor.

When `selectable` is enabled, pressing `Enter` on a focused slot or event opens the corresponding popover. Set `quickCreate` or `eventOverview` to `false` to disable the respective popover and restore the previous desktop interactions. Adaptive phone and tablet rendering is unchanged. For migration details, see the [2026 breaking changes]({% slug breakingchanges2026_kendoui %}).

The built-in desktop event editor preserves the current duration when you change the start. Timed events with endpoint timezones use elapsed time; all-day events move by whole calendar days. Changing the end does not move the start. The mobile editor is unchanged.

The editor owns the end-picker minimums: the end date cannot precede the start date, and on the same day the end-time minimum follows the start time within the native picker's range capabilities. On a later end date, the start-derived time minimum is removed. Minimums configured on these built-in end pickers can be overwritten when the editor refreshes them. Use a custom editor for application-owned range composition.

Custom picker maximums remain in place, but the Scheduler does not clamp moved endpoints to fit them. For example, moving a four-hour event to 16:00 produces an end of 20:00 even when the end-time maximum is 18:00. Save is rejected until you correct the endpoint. Pending date/time parts are validated together; unchanged values retain their seconds and milliseconds.

The classic time pickers offer 15-minute choices and accept valid free-form times. Standalone picker defaults and rendering capabilities are unchanged.

## Next Steps

* [Getting Started with the Kendo UI Scheduler for jQuery]({% slug getting_started_kendoui_scheduler_widget %})
* [Demo Page for the Scheduler](https://demos.telerik.com/kendo-ui/scheduler/index)
* [JavaScript API Reference of the Scheduler](/api/ui/scheduler)

## See Also

* [Overview of the Scheduler (Demo)](https://demos.telerik.com/kendo-ui/scheduler/index)
* [Using the API of the Scheduler (Demo)](https://demos.telerik.com/kendo-ui/scheduler/api)
* [JavaScript API Reference of the Scheduler](/api/ui/scheduler)
