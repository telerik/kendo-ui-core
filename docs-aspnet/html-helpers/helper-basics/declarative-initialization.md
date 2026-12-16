---
title: Declarative Initialization
page_title: Declarative Initialization
description: "Learn how to enable the declarative initialization of the Telerik UI for {{ site.framework }} components."
components: ["general"]
slug: declarative_initialization_overview
position: 3
---

# Declarative Initialization

By default, the HTML and Tag Helpers output an initialization script after the helper's HTML markup. However, this behavior may not always be desirable. For instance, when the [Content Security Policy (CSP)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP) is enabled, the inline scripts are blocked, or when the components are nested within each other and are loaded through [Kendo UI templates](https://www.telerik.com/kendo-jquery-ui/documentation/framework/templates/overview), and more. In such scenarios, you can switch to declarative component initialization, where the component serializes an MVVM declarative configuration instead of an inline initialization script.

> Currently, the declarative initialization is supported only when using HTML Helpers.

## Using Declarative Initialization

The declarative initialization feature serializes the helper declaration as an MVVM configuration and initializes the component from the DOM elements on the client.

Object and array values in declarative `data-*` configuration must use valid JSON. Do not put JavaScript expressions or functions inside these values. For function-valued options, bind the configuration to a Kendo observable ViewModel with `bind:data-*`. This requirement applies to HtmlHelpers that use `UseMvvmInitialization()`. Standard HtmlHelper and TagHelper initialization scripts are not affected.

To enable the declarative initialization:

1. Add the `UseMvvmInitialization()` method in the HTML Helper declaration. This option will instruct the respective component to serialize its helper declaration as an MVVM declarative configuration.
1. Call the <a href="https://www.telerik.com/kendo-jquery-ui/documentation/api/kendo/methods/bind" target="_blank">`kendo.bind()`</a> method after the component's definition by passing the jQuery selector of the element that wraps the helper declaration or the `Name()` of the component. It is important to call the `kendo.bind()` in the `$(document).ready()` function.

The following example illustrates the generated declarative configuration of a [TextBox]({% slug htmlhelpers_overview_textbox %}) component when declarative initialization is enabled:

* TextBox declaration

    ```HtmlHelper
        <div id="textbox-container">
            @(Html.Kendo().TextBox()
                .Name("textbox")
                .Label(l => l.Content("Comments:"))
                .UseMvvmInitialization(true)
            )
        </div>

        <script>
            $(document).on("ready", function () {
                kendo.bind($("#textbox-container"), {});
            });
        </script>
    ```

* Generated declarative configuration

    ```HTML
        <div id="textbox-container">
            <label class="k-label k-input-label" for="textbox">Comments:</label>
            <span class="k-input k-textbox">
                <input data-label='{"content":"Comments:"}' data-role="textbox" id="textbox" name="textbox" type="text" value="" aria-disabled="false" class="k-input-inner" autocomplete="off" style="width: 100%;">
            </span>
        </div>
    ```

For a runnable example, refer to the [demo on using the declarative initialization of the TextBox](https://demos.telerik.com/{{ site.platform }}/textbox/declarative-initialization).

## Supported Components

The following table provides a list of the Telerik UI for {{ site.framework }} components that support the declarative initialization feature.

| Component | Documentation |
|-----------|---------------|
| AutoComplete | [AutoComplete Overview]({{ site.product_url }}/documentation/html-helpers/editors/autocomplete/overview) |
| ColorPicker | [ColorPicker Overview]({{ site.product_url }}/documentation/html-helpers/editors/colorpicker/overview) |
| ComboBox | [ComboBox Overview]({{ site.product_url }}/documentation/html-helpers/editors/combobox/overview) |
| DateInput | [DateInput Overview]({{ site.product_url }}/documentation/html-helpers/editors/dateinput/overview) |
| DatePicker | [DatePicker Overview]({{ site.product_url }}/documentation/html-helpers/editors/datepicker/overview) |
| DateRangePicker | [DateRangePicker Overview]({{ site.product_url }}/documentation/html-helpers/editors/daterangepicker/overview) |
| DateTimePicker | [DateTimePicker Overview]({{ site.product_url }}/documentation/html-helpers/editors/datetimepicker/overview) |
| DropDownList | [DropDownList Overview]({{ site.product_url }}/documentation/html-helpers/editors/dropdownlist/overview) |
| DropDownTree | [DropDownTree Overview]({{ site.product_url }}/documentation/html-helpers/editors/dropdowntree/overview) |
| FlatColorPicker | [FlatColorPicker Overview]({{ site.product_url }}/documentation/html-helpers/editors/flatcolorpicker/overview) |
| MaskedTextBox | [MaskedTextBox Overview]({{ site.product_url }}/documentation/html-helpers/editors/maskedtextbox/overview) |
| MultiSelect | [MultiSelect Overview]({{ site.product_url }}/documentation/html-helpers/editors/multiselect/overview) |
| NumericTextBox | [NumericTextBox Overview]({{ site.product_url }}/documentation/html-helpers/editors/numerictextbox/overview) |
| TextArea | [TextArea Overview]({{ site.product_url }}/documentation/html-helpers/editors/textarea/overview) |
| TextBox | [TextBox Overview]({{ site.product_url }}/documentation/html-helpers/editors/textbox/overview) |
| TimeDurationPicker | [TimeDurationPicker Overview]({{ site.product_url }}/documentation/html-helpers/editors/timedurationpicker/overview) |
| TimePicker | [TimePicker Overview]({{ site.product_url }}/documentation/html-helpers/editors/timepicker/overview) |
| Upload | [Upload Overview]({{ site.product_url }}/documentation/html-helpers/editors/upload/overview) |

## See Also

* [Content Security Policy]({% slug troubleshooting_content_security_policy_aspnetmvc%})
* [Deferred Initialization]({% slug deferred_initialization_overview %})