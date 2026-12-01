---
title: Create a Customizable Date-Time Range Picker with Presets in Kendo UI for jQuery
description: Learn how to combine a Kendo UI for jQuery DateRangePicker, two DateTimePicker controls and a custom popup footer to create a Date-Time Range Picker with presets.
type: how-to
page_title: How to Create a Customizable Date-Time Range Picker with Presets in Kendo UI for jQuery
meta_title: Customizable Date-Time Range Picker with Presets in Kendo UI for jQuery
slug: daterangepicker-customizable-presets
tags: kendo ui for jquery, daterangepicker, datetimepicker, presets
res_type: kb
ticketid: 1720867
---

## Environment

| Product | Version |
| --- | --- |
| Kendo UI for jQuery DateRangePicker and DateTimePicker | Current |

## Description

Kendo UI for jQuery does not include a single Date-Time Range Picker widget that combines date ranges, time values and presets. You can build this functionality by composing the existing widgets:

- Use the [DateRangePicker](https://docs.telerik.com/kendo-ui/api/javascript/ui/daterangepicker) for the date range and its two calendars.
- Add the preset buttons and the **Update** button to the DateRangePicker popup.
- Use two [DateTimePicker](https://docs.telerik.com/kendo-ui/api/javascript/ui/datetimepicker) widgets for the final start and end date-time values.
- Keep the selected range in a pending state until the user selects **Update**.

The following implementation keeps the popup open when a preset is selected. The calendar selection changes immediately, while the two final date-time values change only after the user confirms the range.

This knowledge base article also answers the following questions:

- How do I create a Date-Time Range Picker with presets in Kendo UI for jQuery?
- How do I add customizable preset ranges to a DateRangePicker popup?
- How do I apply a pending range to two DateTimePicker widgets?

## Solution

### 1. Add the HTML markup

Create a container for the DateRangePicker, a summary of the applied range, and the two final date-time outputs.

```HTML
<div class="range-picker-demo">
    <h1>Custom date-time range picker</h1>
    <p>
        Choose a range or preset, then select Update to apply it to the final date-time values.
    </p>

    <div class="range-picker-summary" aria-live="polite">
        <strong>Selected range</strong>
        <span id="summary"></span>
    </div>

    <div id="range"></div>

    <div class="range-picker-outputs">
        <div>
            <label for="start">Start</label>
            <input id="start">
        </div>
        <div>
            <label for="end">End</label>
            <input id="end">
        </div>
    </div>
</div>
```

The `DateRangePicker` popup and the two `DateTimePicker` widgets are initialized in the JavaScript code in the next section. The following CSS is optional, but gives the popup footer and output fields a usable layout.

```CSS
.range-picker-demo {
    max-width: 1000px;
    margin: 30px auto;
    padding: 24px;
    font-family: Arial, sans-serif;
    color: #333;
}

.range-picker-summary {
    display: flex;
    gap: 12px;
    padding: 10px;
    margin: 16px 0;
    border: 1px solid #ddd;
    background: #fafafa;
}

.range-picker-outputs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-top: 22px;
}

.range-picker-outputs label {
    display: block;
    margin-bottom: 6px;
    font-weight: bold;
}

.range-picker-outputs input {
    width: 100%;
    box-sizing: border-box;
}

.range-picker-popup-footer {
    display: grid;
    grid-template-columns: 1fr 190px;
    gap: 16px;
    padding: 12px;
    border-top: 1px solid #ddd;
    background: #fff;
    box-sizing: border-box;
}

.range-picker-popup-footer h2 {
    margin: 0 0 8px;
    font-size: 16px;
}

.range-picker-preset-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3px;
}

.range-preset,
.range-update {
    border: 0;
    border-radius: 4px;
    padding: 7px;
    cursor: pointer;
    font: inherit;
}

.range-preset {
    background: transparent;
    text-align: left;
}

.range-preset:hover,
.range-preset:focus,
.range-preset[aria-pressed="true"] {
    background: #e6e6e6;
}

.range-update {
    width: 100%;
    background: #1976d2;
    color: #fff;
    font-weight: bold;
}

.range-picker-popup-footer span {
    display: block;
    margin-top: 8px;
    font-size: .9em;
}

@media (max-width: 760px) {
    .range-picker-popup-footer,
    .range-picker-outputs {
        grid-template-columns: 1fr;
    }
}
```

### 2. Initialize the widgets and define the presets

The script waits for the Kendo UI and jQuery globals, initializes the two DateTimePicker widgets, and creates the DateRangePicker with `autoClose: false`.

The `getPresetRange` function centralizes the date calculations. Presets use the start of the first day and the end of the last day in the range.

```JavaScript
(function (window) {
    function initialize() {
        if (!window.kendo || !window.jQuery) {
            window.setTimeout(initialize, 50);
            return;
        }

        var $ = window.jQuery;

        $(function () {
            var day = function (date) {
                return new Date(date.getFullYear(), date.getMonth(), date.getDate());
            };
            var endDay = function (date) {
                return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59);
            };
            var copy = function (date) {
                return new Date(date.getTime());
            };
            var weekStart = function (date) {
                var result = day(date);
                result.setDate(result.getDate() - result.getDay());
                return result;
            };
            var weekEnd = function (date) {
                var result = weekStart(date);
                result.setDate(result.getDate() + 6);
                return endDay(result);
            };
            var monthStart = function (date) {
                return new Date(date.getFullYear(), date.getMonth(), 1);
            };
            var monthEnd = function (date) {
                return endDay(new Date(date.getFullYear(), date.getMonth() + 1, 0));
            };
            var withTime = function (date, time) {
                return new Date(
                    date.getFullYear(),
                    date.getMonth(),
                    date.getDate(),
                    time.getHours(),
                    time.getMinutes(),
                    time.getSeconds(),
                    time.getMilliseconds());
            };
            var format = function (date) {
                return date.toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit"
                });
            };
            var getPresetRange = function (key) {
                var today = day(new Date());
                var currentWeekStart = weekStart(today);

                switch (key) {
                case "today":
                    return { start: today, end: endDay(today) };
                case "yesterday":
                    var yesterday = new Date(
                        today.getFullYear(),
                        today.getMonth(),
                        today.getDate() - 1);
                    return { start: day(yesterday), end: endDay(yesterday) };
                case "last7":
                    return {
                        start: new Date(
                            today.getFullYear(),
                            today.getMonth(),
                            today.getDate() - 6),
                        end: endDay(today)
                    };
                case "last14":
                    return {
                        start: new Date(
                            today.getFullYear(),
                            today.getMonth(),
                            today.getDate() - 13),
                        end: endDay(today)
                    };
                case "last30":
                    return {
                        start: new Date(
                            today.getFullYear(),
                            today.getMonth(),
                            today.getDate() - 29),
                        end: endDay(today)
                    };
                case "thisWeek":
                    return { start: currentWeekStart, end: weekEnd(today) };
                case "lastWeek":
                    return {
                        start: new Date(
                            currentWeekStart.getFullYear(),
                            currentWeekStart.getMonth(),
                            currentWeekStart.getDate() - 7),
                        end: new Date(
                            currentWeekStart.getFullYear(),
                            currentWeekStart.getMonth(),
                            currentWeekStart.getDate() - 1,
                            23,
                            59)
                    };
                case "thisMonth":
                    return { start: monthStart(today), end: monthEnd(today) };
                case "lastMonth":
                    var lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                    return {
                        start: monthStart(lastMonth),
                        end: monthEnd(lastMonth)
                    };
                case "nextMonth":
                    var nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
                    return {
                        start: monthStart(nextMonth),
                        end: monthEnd(nextMonth)
                    };
                default:
                    return null;
                }
            };

            var today = day(new Date());
            var initialStart = new Date(
                today.getFullYear(),
                today.getMonth(),
                today.getDate() - 6);
            var initialEnd = endDay(today);
            var startPicker = $("#start").kendoDateTimePicker({
                format: "M/d/yyyy h:mm tt",
                value: initialStart
            }).data("kendoDateTimePicker");
            var endPicker = $("#end").kendoDateTimePicker({
                format: "M/d/yyyy h:mm tt",
                value: initialEnd
            }).data("kendoDateTimePicker");

            var picker;
            var pending = {
                start: copy(initialStart),
                end: copy(initialEnd),
                bounds: false
            };

            var updateSummary = function () {
                $("#summary").text(
                    format(startPicker.value()) + " - " + format(endPicker.value()));
            };

            var setActivePreset = function (button) {
                $(".range-preset").attr("aria-pressed", "false");
                if (button) {
                    $(button).attr("aria-pressed", "true");
                }
            };

            var getPopup = function () {
                return $(".k-calendar-container.k-popup:visible").first();
            };
```

### 3. Add the presets and Update button to the popup

The DateRangePicker does not provide a preset collection in its built-in popup. The `addFooter` function appends a custom footer to the visible calendar container when the popup opens.

The `mousedown` handler prevents the DateRangePicker from interpreting a preset click as an outside click. The preset handler updates the calendar range and pending state, while the Update handler applies the pending range to the two DateTimePicker widgets.

Add the following code after the `getPopup` function in the previous snippet:

```JavaScript
            var addFooter = function () {
                var popup = getPopup();

                if (!popup.length || popup.find(".range-picker-popup-footer").length) {
                    return;
                }

                var presetButtons = [
                    ["today", "Today"],
                    ["yesterday", "Yesterday"],
                    ["last7", "Last 7 days"],
                    ["last14", "Last 14 days"],
                    ["last30", "Last 30 days"],
                    ["thisWeek", "This week"],
                    ["lastWeek", "Last week"],
                    ["thisMonth", "This month"],
                    ["lastMonth", "Last month"],
                    ["nextMonth", "Next month"]
                ].map(function (item) {
                    return "<button type=\"button\" class=\"range-preset\" " +
                        "data-range=\"" + item[0] + "\" aria-pressed=\"false\">" +
                        item[1] + "</button>";
                }).join("");

                var footer = $(
                    "<div class=\"range-picker-popup-footer\">" +
                        "<div><h2>Presets</h2>" +
                        "<div class=\"range-picker-preset-list\">" +
                        presetButtons +
                        "</div></div>" +
                        "<div><button type=\"button\" class=\"range-update\">" +
                        "Update</button>" +
                        "<span>Apply the pending range to the outputs.</span></div>" +
                    "</div>"
                ).appendTo(popup);

                footer.on("mousedown.customRange", ".range-preset, .range-update", function (event) {
                    event.preventDefault();
                    event.stopPropagation();
                });

                footer.on("click.customRange", ".range-preset", function (event) {
                    event.preventDefault();
                    event.stopPropagation();

                    var range = getPresetRange($(this).data("range"));
                    picker.range({
                        start: copy(range.start),
                        end: copy(range.end)
                    });
                    pending = {
                        start: copy(range.start),
                        end: copy(range.end),
                        bounds: true
                    };
                    setActivePreset(this);
                    window.setTimeout(addFooter, 0);
                });

                footer.on("click.customRange", ".range-update", function (event) {
                    event.preventDefault();
                    event.stopPropagation();

                    var startValue = startPicker.value() || new Date();
                    var endValue = endPicker.value() || new Date(0, 0, 0, 23, 59);

                    startPicker.value(
                        pending.bounds
                            ? day(pending.start)
                            : withTime(pending.start, startValue));
                    endPicker.value(
                        pending.bounds
                            ? endDay(pending.end)
                            : withTime(pending.end, endValue));

                    updateSummary();
                    picker.close();
                });
            };
```

### 4. Initialize the DateRangePicker and synchronize manual changes

Use the `open` and `change` events to add the footer whenever the popup is rendered or refreshed. The `change` handler also stores manual calendar selections as pending values.

```JavaScript
            picker = $("#range").kendoDateRangePicker({
                autoClose: false,
                range: {
                    start: initialStart,
                    end: initialEnd
                },
                open: function () {
                    window.setTimeout(addFooter, 0);
                },
                change: function () {
                    var range = this.range();

                    if (range && range.start && range.end) {
                        pending = {
                            start: copy(range.start),
                            end: copy(range.end),
                            bounds: false
                        };
                        setActivePreset(null);
                    }

                    window.setTimeout(addFooter, 0);
                }
            }).data("kendoDateRangePicker");

            startPicker.bind("change", function () {
                var value = startPicker.value();
                var range = picker.range() || {};

                if (value) {
                    picker.range({
                        start: day(value),
                        end: range.end || day(value)
                    });
                }

                updateSummary();
            });

            endPicker.bind("change", function () {
                var value = endPicker.value();
                var range = picker.range() || {};

                if (value) {
                    picker.range({
                        start: range.start || day(value),
                        end: day(value)
                    });
                }

                updateSummary();
            });

            updateSummary();
        });
    }

    initialize();
})(window);
```

## How the solution works

The custom footer is appended to the actual visible calendar popup. This keeps the presets and the Update button inside the DateRangePicker popup instead of placing them elsewhere on the page.

When a user selects a preset, the implementation:

1. Calculates the preset start and end dates.
2. Updates the DateRangePicker calendar through its `range()` method.
3. Stores the selection in the `pending` object.
4. Keeps the popup open.

The two DateTimePicker values remain unchanged until the user selects **Update**. The Update handler applies the pending dates, uses the start and end of the day for preset ranges, updates the summary text and closes the popup.

Manual calendar changes are also stored in the `pending` object. When the user changes either DateTimePicker directly, the calendar range is synchronized while the selected time value is preserved.

## Customize the presets

The preset labels and keys are defined in the `presetButtons` array. To add a custom preset, add a new item to this array and handle the matching key in `getPresetRange`.

For example, add the following item:

```JavaScript
["lastQuarter", "Last quarter"]
```

Then add a matching case to `getPresetRange`:

```JavaScript
case "lastQuarter":
    var quarterStartMonth = Math.floor(today.getMonth() / 3) * 3 - 3;
    var quarterStart = new Date(today.getFullYear(), quarterStartMonth, 1);
    var quarterEnd = new Date(today.getFullYear(), quarterStartMonth + 3, 0);

    return {
        start: monthStart(quarterStart),
        end: monthEnd(quarterEnd)
    };
```

You can also remove presets, rename their labels or replace the date calculations with application-specific business ranges.

## See Also

- [Kendo UI for jQuery DateRangePicker API](https://docs.telerik.com/kendo-ui/api/javascript/ui/daterangepicker)
- [Kendo UI for jQuery DateTimePicker API](https://docs.telerik.com/kendo-ui/api/javascript/ui/datetimepicker)
- [Kendo UI Dojo Example](https://dojo.telerik.com/FdQdEnfm)
