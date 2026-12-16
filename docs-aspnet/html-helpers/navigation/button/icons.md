---
title: Icon Button
page_title: Icon Button
description: "Accommodate an icon and enhance the meaning of the text content of the Telerik UI Button component for {{ site.framework }}."
components: ["button"]
previous_url: /helpers/navigation/button/icons
slug: icons_button_aspnetcore
position: 2
---

# Icon Button

The Button can accommodate an icon which enhances the meaning of the text content.

The Button provides the following methods for configuring icons:

* `Icon()`
* `SpriteCssClass()`
* `ImageUrl()`

Use only one of them with a particular Button instance. If you define multiple properties, only one of them will be obeyed according to the order stated above.

The `Icon()` method displays a built-in Kendo UI icon in the Button. In current releases, the icon is rendered as SVG by default. The Button enables you to completely omit any text to be specified for its contents. For more information about SVG icons, see [SVG Icons]({% slug svgicons_core_mvc %}).

For Telerik UI for ASP.NET Core, the icon behavior follows the Telerik UI release and does not use a separate .NET Core icon version. SVG icons were introduced in the R1 SP1 2023 release, and SVG became the default icon type in R2 2023. Font icons remain supported and can be selected through the server-side `IconType.Font` setting or the client-side `iconType: "font"` configuration. For more information, see [Migrating from Font Icons to SVG Icons]({% slug font_icons_migration %}).

```HtmlHelper
	@(Html.Kendo().Button()
		.Name("textButton")
		.Icon("trash")
	)
```
{% if site.core %}
```TagHelper
	<kendo-button name="buttonDelete" type="button" icon="trash"></kendo-button>
```
{% endif %}

If you are creating a button-like anchor instead of a Button component, use `kendo.ui.icon` to render a standalone SVG icon. The method inserts the SVG markup into the target element.

```JS dojo
<a href="/products" class="k-button">
	<span id="productsIcon" class="k-button-icon"></span>
	<span class="k-button-text">Products</span>
</a>

<script>
	kendo.ui.icon($("#productsIcon"), { icon: "plus", type: "svg" });
</script>
```

Alternatively, use the `IconClass` option to set a custom icon. It accepts a CSS class (or multiple space-separated CSS classes).

```HtmlHelper
	<link href="https://netdna.bootstrapcdn.com/font-awesome/4.0.3/css/font-awesome.css" rel="stylesheet"/>

	@(Html.Kendo().Button()
		.Name("buttonCustom")
		.IconClass("fa fa-magic")
	)
```
{% if site.core %}
```TagHelper
	<link href="https://netdna.bootstrapcdn.com/font-awesome/4.0.3/css/font-awesome.css" rel="stylesheet"/>

	<kendo-button name="buttonCustom" type="button" icon-class="fa fa-magic"></kendo-button>
```
{% endif %}

The `SpriteCssClass()` method displays the icon as a background of a `span` element instead.

```HtmlHelper
	@(Html.Kendo().Button()
		.Name("textButton")
		.Content("Sample Button")
		.SpriteCssClass("myDeleteIcon")
	)
```
{% if site.core %}
```TagHelper
	<kendo-button name="buttonEdit" type="button" sprite-css-class="myEditIcon"></kendo-button>
```
{% endif %}

Image icons are applied by using the `ImageUrl()` method and are displayed as an `img` element.

```HtmlHelper
	@(Html.Kendo().Button()
		.Name("textButton")
		.Content("Sample Button")
		.ImageUrl("url/to/myDeleteIcon.png")
	)
```
{% if site.core %}
```TagHelper
	<kendo-button name="buttonImage" type="button" image-url="/shared/icons/sports/snowboarding.png"></kendo-button>
```
{% endif %}

## See Also

* [Adding Images to the Button HtmlHelper for {{ site.framework }} (Demo)](https://demos.telerik.com/{{ site.platform }}/button/images)
* [Server-Side API](/api/kendo.mvc.ui.fluent.buttonbuilder)
