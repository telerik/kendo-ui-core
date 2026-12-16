---
title: Types
page_title: Types
description: "Learn how to configure the different types of the Telerik UI OTPInput component for {{ site.framework }}."
components: ["otpinput"]
slug: types_otpinputhelper
position: 6
---

# Types

In this article, you will find information about the different ways to configure the type for the {{ site.product }} OTPInput items. 

The available types are:

* `Number`&mdash;Allows typing only numerical characters.
* `Text`&mdash;Allows typing characters of a different nature.
* `Password`&mdash;Behaves like an input element of type <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/password" target="_blank">password</a>.

The below example demonstrates how to configure the `Type()` configuration of the component.

```HtmlHelper
    @(Html.Kendo().OTPInput()
        .Name("otp")
        .Items(5)
        .Type(OTPType.Number)
    )
```
{% if site.core %}
```TagHelper
    <kendo-otpinput name="otp"
        items="5"
        type="OTPType.Number">
    </kendo-otpinput>
```
{% endif %}

## See Also

* [Server-Side API of the OTPInput HtmlHelper](/api/kendo.mvc.ui.fluent.otpinputbuilder)
{% if site.core %}
* [Server-Side API of the OTPInput TagHelper](/api/kendo.mvc.taghelpers.otpinputtaghelper)
{% endif %}
* [Client-Side API of the OTPInput](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/otpinput)