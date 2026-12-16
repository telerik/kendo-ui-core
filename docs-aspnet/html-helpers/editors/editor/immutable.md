---
title: Immutable Elements
page_title: Immutable Elements
description: "Learn how to use immutable elements in the Telerik UI Editor component for {{ site.framework }}."
components: ["editor"]
slug: htmlhelpers_editor_immutable_aspnetcore
position: 8
---

# Immutable Elements

The immutable feature enables you to add HTML elements that cannot be edited by the user.

For a runnable example, refer to the [demo on immutable elements in the Editor](https://demos.telerik.com/{{ site.platform }}/editor/immutable-elements).

## Enabling Immutable Elements

To define the immutable elements in the content area, set the [`contenteditable`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/contentEditable) DOM attribute to `false`. To prevent the user interaction with that element, you also need to enable the [`Immutables()`](/api/kendo.mvc.ui.fluent.editorbuilder#kendo_mvc_ui_fluent_editorbuilder_immutables_system_action_) configuration method.

```HtmlHelper
    @(Html.Kendo().Editor()
        .Name("editor")
        .Immutables(true)
        .Value("<div contenteditable='false'>this is immutable</div><div>this is mutable</div>")
    )
```
{% if site.core %}
```TagHelper
    <kendo-editor name="editor" value="<div contenteditable='false'>this is immutable</div><div>this is mutable</div>">
        <immutables enabled="true" />
    </kendo-editor>
```
{% endif %}

## Serializing Immutables

The [`Serialization()`](/api/kendo.mvc.ui.fluent.editorimmutablessettingsbuilder#kendo_mvc_ui_fluent_editorimmutablessettingsbuilder_serialization_system_string_) method enables you to control the HTML representation of the immutable elements in the `viewHtml` dialog.

The `immutables.serialization` configuration method accepts the following parameters:

* `String`&mdash;A plain string. Implements an opening and a closing tag of the display representation in the `ViewHtml` dialog.

    ```HtmlHelper
    @(Html.Kendo().Editor()
        .Name("editor")
        .Immutables(i => i
            .Serialization("<div></div>")
        )
        .Value("<div contenteditable='false'>this is immutable</div><div>this is mutable</div>")
    )
    ```
    {% if site.core %}
    ```TagHelper
        <kendo-editor name="editor" value="<div contenteditable='false'>this is immutable</div><div>this is mutable</div>">
            <immutables serialization="<div></div>" />
        </kendo-editor>
    ```
    {% endif %}
    

* [Kendo UI for jQuery template](https://www.telerik.com/kendo-jquery-ui/documentation/framework/templates/overview)&mdash;Contains the immutable `data` DOM element.

    ```HtmlHelper
    @(Html.Kendo().Editor()
        .Name("editor")
        .Immutables(i => i
            .Serialization("<#= data.nodeName # data=\"immutable-element\"></#= data.nodeName #>")
        )
        .Value("<div contenteditable='false'>this is immutable</div><div>this is mutable</div>")
    )
    ```
    

* `Function`&mdash;A callback function. Exposes the immutable DOM element in the overload and is expected to return a string.

    ```HtmlHelper
    @(Html.Kendo().Editor()
        .Name("editor")
        .Immutables(i => i
            .SerializationHandler("immutablesSerializationHandler")
        )
        .Value("<div contenteditable='false'>this is immutable</div><div>this is mutable</div>")
    )

    <script>
        function immutablesSerializationHandler(node) {
            var tagName = node.tagName;

            return "<" + tagName + ">" + "</" + tagName + ">";
        }
    </script>
    ```
    {% if site.core %}
    ```TagHelper
        <kendo-editor name="editor">
            <immutables serialization-handler="immutablesSerializationHandler" />
        </kendo-editor>
        
        <script>
            function immutablesSerializationHandler(node) {
                var tagName = node.tagName;
                return "<" + tagName + ">" + "</" + tagName + ">";
            }
        </script>
    ```
    {% endif %}

## Deserializing Immutables

The [`Deserialization()`](/api/kendo.mvc.ui.fluent.editorimmutablessettingsbuilder#kendo_mvc_ui_fluent_editorimmutablessettingsbuilder_deserialization_system_string_) method does the opposite of the `Serialization()` one. `Deserialization()` takes the HTML representation from the `ViewHtml` dialog and alters the immutable DOM element based on the implemented logic in the callback function.

The following example demonstrates how to use the `Serialization()` and `Deserialization()` options to expose the CSS `text-align` property in the `ViewHtml` dialog so that the user is able to change it from the HTML code.

```HtmlHelper
    @(Html.Kendo().Editor()
        .Name("editor")
        .Immutables(i => i
            .Serialization("<immutable style='# if(data.style.textAlign){#text-align: #=data.style.textAlign##}#'></immutable>")
            .Deserialization("immutablesDeserializationHandler")
        )
        .Value("<div contenteditable='false'>this is immutable</div><div>this is mutable</div>")
    )
    <script>
        function immutablesDeserializationHandler(node, immutable) {
            immutable.style.textAlign = node.style.textAlign;
        }
    </script>
```

## Applying a Default Decoration

To decorate all `contenteditable="false"` elements and improve user experience (UX), use a CSS rule.

* If you use the [classic mode]({% slug htmlhelpers_editor_modes_aspnetcore %}#classic-mode), add the CSS rule to an external CSS file that is adjoined to the [stylesheet collection]({% slug htmlhelpers_editor_styling_aspnetcore %}) of the Editor.
* If you use the [inline mode]({% slug htmlhelpers_editor_modes_aspnetcore %}#inline-mode), place the CSS rule on the page as demonstrated in the following example.

```HtmlHelper
    <style>
        .k-editor [contenteditable='false']{
            opacity: 0.5;
        }
    </style>

    @(Html.Kendo().Editor()
        .Name("editor")
        .Tag("div")
        .Immutables(true)
        .Value("<div contenteditable='false'>this is immutable</div><div>this is mutable</div>")
    )
```

## See Also

* [Immutable Elements by the Editor HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/editor/immutable-elements)
* [Server-Side API](/api/kendo.mvc.ui.fluent.editorbuilder)
