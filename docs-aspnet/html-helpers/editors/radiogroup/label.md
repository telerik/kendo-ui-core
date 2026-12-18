---
title: Label
page_title: Label
description: "Learn how to configure the label of the Telerik UI RadioGroup for {{ site.framework }}."
components: ["radiogroup"]
slug: htmlhelpers_radiogroup_aspnetcore_label
position: 3
---

# Label

If the RadioGroup is bound to an array of strings, those will be used as both value and label of the respective radio button. If the widget is bound to array of objects, the label option could be used to specify the label content.

## Set the Label text

To customize the text of the label, use the [`label`](https://www.telerik.com/kendo-jquery-ui/documentation/api/ui/radiogroup/configuration/items.label) option.

```HtmlHelper
    @(Html.Kendo().RadioGroup()
        .Name("radiogroup")
        .Items(i =>
        {
            i.Add().Label("First").Value("1");
            i.Add().Label("Second").Value("2");
            i.Add().Label("Third").Value("3");
        })
    )
```
{% if site.core %}
```TagHelper
    <kendo-radiogroup name="radiogroup"
                      radio-name="radiogroup">
        <kendo-radiogroup-items>
            <kendo-radiogroup-item label="First" value="1"></kendo-radiogroup-item>
            <kendo-radiogroup-item label="Second" value="2" ></kendo-radiogroup-item>
            <kendo-radiogroup-item label="Third" value="3"></kendo-radiogroup-item>
        </kendo-radiogroup-items>
    </kendo-radiogroup>
```
{% endif %}

## Change a Label with JavaScript

To change a label after the RadioGroup initializes, retrieve the radio input by its zero-based index and update its label element:

```JS script
<script>
    $(function() {
        var radioGroup = $("#radiogroup").data("kendoRadioGroup");
        radioGroup.item(1).closest("li").find("label").text("Updated second option");
    });
</script>
```

This updates the rendered label only. The RadioGroup does not provide a separate client-side method for changing an item's label.

## Add HTML to a Label

To include Badge markup in a RadioGroup label, set the item label to an HTML string and disable label encoding. Without `Encoded(false)` or `encoded="false"`, the Badge markup is rendered as text.

```HtmlHelper
    @(Html.Kendo().RadioGroup()
        .Name("radiogroup")
        .Items(items =>
        {
            items.Add()
                .Value("1")
                .Label("Spain <span class='k-badge k-badge-solid k-badge-primary'>New</span>")
                .Encoded(false);
            items.Add().Label("Italy").Value("2");
        })
    )
```
{% if site.core %}
```TagHelper
    <kendo-radiogroup name="radiogroup">
        <kendo-radiogroup-items>
            <kendo-radiogroup-item
                label="Spain <span class='k-badge k-badge-solid k-badge-primary'>New</span>"
                value="1"
                encoded="false">
            </kendo-radiogroup-item>
            <kendo-radiogroup-item label="Italy" value="2"></kendo-radiogroup-item>
        </kendo-radiogroup-items>
    </kendo-radiogroup>
```
{% endif %}

## Configure the Label Position

The labels of all radio buttons in the RadioGroup could be rendered before or after the radio buttons.

```HtmlHelper
    @(Html.Kendo().RadioGroup()
        .Name("radiogroup")
        .LabelPosition(RadioGroupLabelPosition.After)
        .Items(i =>
        {
            i.Add().Label("First").Value("1");
            i.Add().Label("Second").Value("2");
            i.Add().Label("Third").Value("3");
        })
    )
```
{% if site.core %}
```TagHelper
    <kendo-radiogroup name="radiogroup"
                      radio-name="radiogroup"
                      label-position="RadioGroupLabelPosition.After">
        <kendo-radiogroup-items>
            <kendo-radiogroup-item label="First" value="1"></kendo-radiogroup-item>
            <kendo-radiogroup-item label="Second" value="2" ></kendo-radiogroup-item>
            <kendo-radiogroup-item label="Third" value="3"></kendo-radiogroup-item>
        </kendo-radiogroup-items>
    </kendo-radiogroup>
```
{% endif %}

## See Also

* [Server-Side API](/api/kendo.mvc.ui.fluent/radiogroupbuilder)
