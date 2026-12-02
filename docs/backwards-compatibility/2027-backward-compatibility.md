---
title: 2027 Releases
page_title: 2027 Releases - Kendo UI Backwards Compatibility
description: "Learn about the breaking changes and backwards compatibility released by Kendo UI in 2027."
slug: breakingchanges2027_kendoui
components: ["general"]
position: 0
---

# 2027 Releases

This article lists the breaking or important changes in the 2027 releases of Kendo UI. For the complete list of changes in the UI components, see the [product release history](https://www.telerik.com/support/whats-new/kendo-ui/release-history).

## Kendo UI 2027 Q1 (December 2026)

### Scheduler Recurrence Button and Summary

Starting with the **2027 Q1** release in December 2026, the Scheduler Create/Edit Event dialog displays a dedicated recurrence button and summary. Custom CSS or DOM queries that depend on the previous recurrence control markup may need to be updated.

The recurrence editor labels `Repeats every`, `On`, and `Ends` no longer include a trailing colon. The built-in translations use the updated text in both client-side and server-side rendered Scheduler instances. If you override these messages in a custom translation, remove the trailing colon from the corresponding values.

The `recurrenceRuleLabelTemplate` option is removed and replaced with `recurrenceSummaryTemplate`. Update Scheduler configurations that use the old option. The new option customizes the recurrence summary and retains the existing template context:

```javascript
$("#scheduler").kendoScheduler({
    recurrenceSummaryTemplate: function(data) {
        return "Schedule: " + data.recurrenceRule;
    }
});
```

The recurrence button now has a label for each state. It uses `messages.recurrenceEditor.makeRecurring` (`"Make recurring"`) when the event does not repeat. When the event already repeats, it uses the new `messages.recurrenceEditor.editRecurring` key (`"Edit recurrence"`). Set either message to customize the corresponding label.
