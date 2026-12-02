---
title: 2027 Releases
page_title: 2027 Releases
description: "Learn about the breaking changes and backwards compatibility released by {{ site.product }} in 2027."
components: ["general"]
slug: breakingchanges_2027
position: 2
---

# 2027 Releases

This article lists the breaking or important changes in the 2027 releases of {{ site.product }}.

## {{ site.product }} 2027 Q1 (December 2026)

### Scheduler Recurrence Button and Summary

Starting with the **2027 Q1** release in December 2026, the Scheduler Create/Edit Event dialog displays a dedicated recurrence button and summary. Custom CSS or DOM queries that depend on the previous recurrence control markup may need to be updated.

The recurrence editor labels `Repeats every`, `On`, and `Ends` no longer include a trailing colon. The built-in translations use the updated text in both client-side and server-side rendered Scheduler instances. If you override these messages in a custom translation, remove the trailing colon from the corresponding values.

The `RecurrenceRuleLabelTemplate` setting is removed and replaced with `RecurrenceSummaryTemplate`. Update Scheduler configurations that use the old setting. The new setting customizes the recurrence summary and retains the existing template context:

```HtmlHelper
@(Html.Kendo().Scheduler<TaskViewModel>()
    .Name("scheduler")
    .RecurrenceSummaryTemplate("Schedule: #= recurrenceRule #")
)
```

{% if site.core %}
```TagHelper
<kendo-scheduler name="scheduler"
                 recurrence-summary-template="Schedule: #= recurrenceRule #">
</kendo-scheduler>
```
{% endif %}

Similarly, replace `RecurrenceRuleLabelTemplateId`, `RecurrenceRuleLabelTemplateView`, and `RecurrenceRuleLabelTemplateHandler` with their `RecurrenceSummaryTemplate` equivalents.

{% if site.core %}
For the TagHelper, replace the `recurrence-rule-label-template` attributes with the corresponding `recurrence-summary-template` attributes.
{% endif %}

The recurrence button now has a label for each state. It uses the recurrence editor `MakeRecurring` message (`"Make recurring"`) when the event does not repeat. When the event already repeats, it uses the new `EditRecurring` message (`"Edit recurrence"`). Set either message to customize the corresponding label.

{% if site.core %}
### MultiSelect TagHelper `tag-mode` Is Now Enum-Typed

Starting with the **2027 Q1** release, the MultiSelect TagHelper `tag-mode` attribute accepts a `MultiSelectTagMode` enum value instead of a plain string. Replace string values such as `single` and `multiple` with the corresponding enum members.

**Before:**

```TagHelper
<kendo-multiselect name="products" tag-mode="single"></kendo-multiselect>
```

**After:**

```TagHelper
<kendo-multiselect name="products" tag-mode="MultiSelectTagMode.Single"></kendo-multiselect>
```

The HtmlHelper `TagMode()` configuration is unchanged. This TagHelper change applies to ASP.NET Core.
{% endif %}
