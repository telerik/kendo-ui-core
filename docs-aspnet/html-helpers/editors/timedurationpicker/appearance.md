---
title: Appearance
page_title: Appearance
description: "Learn how to apply different styling options to the Telerik UI TimeDurationPicker component for {{ site.framework }}."
components: ["timedurationpicker"]
slug: htmlhelpers_timedurationpickerhelper_appearance
position: 4
---

# Appearance

In this article, you will find information about the styling options and rendering of the {{ site.product }} TimeDurationPicker.

For a live example, refer to the [Appearance Demo of the TimeDurationPicker](https://demos.telerik.com/{{ site.platform }}/timedurationpicker/appearance).

## Options

The Telerik UI TimeDurationPicker for {{ site.framework }} supports the following styling options:

- [`Size`](#size)—Configures the overall size of the component.
- [`FillMode`](#fillmode)—Configures how the color is applied to the component.
- [`Rounded`](#rounded)—Configures the border radius of the component.

### Size

The `Size` option controls how big or small the rendered `input` looks. The structure of the class is `k-input-{size}`.

The following values are available for the [`Size`](/api/kendo.mvc.ui.fluent.timedurationpickerbuilder#kendo_mvc_ui_fluent_timedurationpickerbuilder_size_kendo_mvc_ui_componentsize_) option:

- `Small`
- `Medium`
- `Large`

> When not explicitly set, the applied theme controls the default size.

> The `None` value is deprecated. Use custom CSS instead.

### Rounded

The `Rounded` option controls the border radius of the rendered `input`. The structure of the class is `k-rounded-{size}`.

The following values are available for the [`Rouned`](/api/kendo.mvc.ui.fluent.timedurationpickerbuilder#kendo_mvc_ui_fluent_timedurationpickerbuilder_rounded_kendo_mvc_ui_rounded_) option:

- `Small` — Small border radius.
- `Medium` — Medium border radius.
- `Large` — Large border radius.
- `Full` — Ellipse-like border radius.

> When not explicitly set, the applied theme controls the default border radius.

> The `None` value is deprecated. Use custom CSS instead.

### FillMode

The `FillMode` option controls the way the color is applied to the rendered `input`. The structure of the class is `k-input-{fillMode}`

The following values are available for the [`FillMode`](/api/kendo.mvc.ui.fluent.timedurationpickerbuilder#kendo_mvc_ui_fluent_timedurationpickerbuilder_fillmode_kendo_mvc_ui_fillmode_) option:

- `Solid`
- `Flat`
- `Outline`

> When not explicitly set, the applied theme controls the default fill mode.

> The `None` value is deprecated. Use custom CSS instead.

## Rendering

To review the rendering of the component, refer to the HTML specifications in the [Kendo UI Themes Monorepo](https://github.com/telerik/kendo-themes/tree/develop). The `tests` folder of the repository contains the rendering for all flavors of the components, providing a clear reference for how their elements are structured. The rendering information can help you customize a component's appearance and behavior by applying custom CSS or JavaScript to suit specific design or functional requirements.

## See Also

* [Using the API of the TimeDurationPicker for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/timedurationpicker/api)
* [Server-Side API](/api/kendo.mvc.ui.fluent.timedurationpickerbuilder)
