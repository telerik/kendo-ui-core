---
title: Creating New Projects
page_title: Creating New Projects
description: "Learn how to create a new {{ site.product }} application."
components: ["installerandvsextensions"]
previous_url: /getting-started/vs-integration/new-project-wizard, /installation/vs-integration/new-project-wizard, /vs-integration-mvc/new-project-wizard, /getting-started/first-steps-vs-extensions
slug: newprojectwizards_visualstudio_aspnetcore
position: 5
---

# Creating New {{ site.product }} Projects

This article demonstrates how to create a new {{ site.product }} application by using the templates that come with the Telerik Extensions for Visual Studio. The newly created project will have the required setup that enables you to immediately start using the {{ site.product }} components.

To use the project templates, you start the **Create New Project Wizard** provided by the {{ site.product }} Visual Studio Extensions. With the project templates, you can quickly deploy popular components like Grid and Menu or even entire applications. You don't need to manually [add the client-side resources]({% slug copyclientresources_aspnetmvc6_aspnetmvc %})&mdash;the **Create New Project Wizard** handles this task for you.

## Getting the Wizard

To use the **Create New Project Wizard**, [install the {{ site.product }} Extension]({% slug overview_visualstudio_aspnetcore %}#installing-the-extensions).

>If you have an older version of the Telerik Extensions for Visual Studio and you want to create a new {{ site.product }} project with version 2023.1.314 (R1 2023 SP1), or a newer version of the components, you must first update the Telerik Extension. To download and install the latest version of the Telerik Extensions, follow the [Installing from Visual Studio Marketplace]({% slug overview_visualstudio_aspnetcore %}#installing-from-visual-studio-marketplace) instructions.

## Using the Wizard

>The exact steps to start the wizard may vary between the different Visual Studio versions. The following instructions describe the steps for Visual Studio 2022.

To create a new {{ site.product }} application, use the **Create New Project Wizard**. The wizard detects all installed versions of {{ site.product }} and lists them in the **Version** dropdown&mdash;this enables you to apply the desired version to your project.

To start the wizard, use either of the following approaches:

* Using the Visual Studio 2022 **Extensions** menu:

    1. Go to **Extensions** > **Telerik** >  **{{ site.product }}**.
    1. Click **Create New Telerik Project**.

{% if site.core %}
    ![{{ site.product_short }} Visual Studio Extensions menu](../vs-integration/images/create-project-core.png)
{% endif %}

* Using the **Project** menu:

    1. Click **File** > **New** > **Project**.
    1. Type **Telerik** in the **Search for templates** textbox. Click on the {% if site.core %}**Telerik C# ASP.NET Core MVC Application**{% else %}**Telerik ASP.NET MVC Application**{% endif %}.

{% if site.core %}
    ![{{ site.product_short }} New project Template](../vs-integration/images/new-project-template-core.png)

## Configuring the Project

With the **Create New Project Wizard** you can select the desired:

* Target framework
* Tag or HTML Helpers
* Telerik UI Version
* Project Template
* Visual Theme

### Essentials

![{{ site.product_short }} The ASP.NET version options](../vs-integration/images/essentials.png)

#### Target Framework

The **Create New Project Wizard** allows you to select a target **Framework**.

>Note
>
>If the target **Framework** dropdown is disabled check the troubleshooting [section]({% slug troubleshooting_visualstudio_aspnetcore%}#the-target-framework-dropdown-is-disabled).

#### ASP.NET Core helper

You can choose if you want the template project to use [HtmlHelpers or TagHelpers]({% slug knownissues_aspnetmvc6_aspnetmvc %}) in its Views.
In this article, we use the **HTML** option.

#### Select Version

The Project wizard allows you to select the desired version of {{ site.product_short }}. If a newer version is available but it is not downloaded on the machine, you can get it without exiting the wizard.

### Available Templates

The following project templates are available:

![{{ site.product_short }} Project template options](../vs-integration/images/available-templates.png)

<table>
    <colgroup>
        <col width="25%"></col>
        <col></col>
    </colgroup>
    <tbody>
        <tr>
            <th >Project</th>
            <th>Description</th>
        </tr>
        <tr>
            <td><strong>Blank</strong></td>
            <td><p>The Blank template allows you to quickly scaffold Telerik UI for ASP.NET Core applications.</p><p>The template has the package references and the client-side resources loaded in the <code>_Layout.cshtml</code> file. It also features the expected <a href="{{ site.product_url }}/documentation/installation/json-serialization">JSON serialization configuration</a> in the <code>Program.cs</code> file. The default editor templates are included in the <code>~Views\Shared\EditorTemplates</code> folder.</p></td>
        </tr>
        <tr>
            <td><strong>Standard</strong></td>
            <td><p>The Standart template lets you jump quickly into three example pages with integrated PanelBar, Cards, and TabStrip components.</p><p>The Standard template features:</p>
                <ul>
                    <li> Everything from the <strong>Blank Project<strong>.</li>
                    <li> A Responsive Panel and Menu in <code>_Layout.cshtml</code>.</li>
                    <li> A PanelBar in <code>Index.cshtml</code>.</li>
                    <li> A TabStrip in <code>Contact.cshtml</code>.</li>
                    <li> An HTML styled with <a href="{{ site.product_url }}/documentation/knowledge-base/cards">Cards</a> in <code>About.cshtml</code>.</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Grid with TabStrip</strong></td>
            <td><p>This template illustrates the usage of Grid and TabStrip components in an application running in strict CSP mode.</p><p>Grid with TabStrip template features:</p>
                <ul>
                    <li> A Menu in <code>_Layout.cshtml</code>.</li>
                    <li> A Detail Grid with a TabStrip in <code>Index.cshtml</code>.</li>
                    <li> A Child Grid in <code>_Child_Grid.cshtml</code>.</li>
                    <li> A <a href='{{ site.product_url }}/documentation/html-helpers/helper-basics/deferred-initialization#deferring-components-globally' target="_blank">DeferredToScriptFiles</a> setting in <code>Program.cs</code>.
                    </li>
                    <li>
                       A <code>KendoDeferredScripts</code> Middleware in <code>Program.cs</code>.
                    </li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Grid and Menu</strong></td>
            <td><p>The Grid and Menu template contains a Grid, Menu, and Buttons as a starting point for your Telerik UI for ASP.NET Core application.</p><p>The Grid and Menu template features:</p>
                <ul>
                    <li> Everything from the <strong>Blank Project</strong>.</li>
                    <li> Buttons and Grid in <code>Index.cshtml</code>.</li>
                    <li> A Responsive Panel and Menu in <code>_Layout.cshtml</code>.</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Grid Razor Pages</strong></td>
            <td><p>The Grid Razor Pages template includes everything from the <strong>Blank Project</strong>. It features an editable grid in <code>Index.cshtml</code> that uses handlers for the CRUD data operations. The <code>AntiForgeryToken</code> is set up, as well.</p></td>
        </tr>
        <tr>
            <td><strong>Dashboard</strong></td>
            <td><p>The Dashboard template lets you quickly develop dashboards and dashboard-like applications using the built-in TileLayout, Charts, and Grid components.</p><p>The Dashboard template features:</p>
                <ul>
                    <li> Everything from the <strong>Blank Project</strong> except the editor templates folder.</li>
                    <li> A TileLayout with Charts and Grids in the <code>Index.cshtml</code> as well as shared DataSource and dynamically populated templates.</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Admin</strong></td>
            <td><p>The Admin template lets you jump quickly into the action of a complete app developed using Telerik UI for ASP.NET Core.</p><p>The Admin is a Razor Pages template configured with <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/overview">TagHelpers</a>. It features:</p>
                <ul>
                    <li>Everything from the <strong>Blank Project</strong>.</li>
                    <li>Authentication functionallity (Registration, Login, and Logout) in <code>Areas/Login/Pages</code>.</li>
                    <li>A navigation that is created by using the <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/navigation/drawer/overview">Drawer</a> and <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/navigation/appbar/overview">AppBar</a> components.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/layout/tilelayout/overview">TileLayout</a> with <a href="https://www.telerik.com/aspnet-core-ui/documentation/styles-and-layout/cards">Cards</a>, <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/gauges/arcgauge/overview">Arc Gauge</a>, <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/charts/overview">Chart</a> and <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/data-management/grid/overview">Grid</a> in <code>Index.cshtml</code>.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/layout/tilelayout/overview">TileLayout</a> with a variety of <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/charts/overview">Charts</a> and <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/gauges/radialgauge/overview">Gauges</a> in <code>Performance.cshtml</code>.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/layout/tilelayout/overview">TileLayout</a> with <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/charts/overview">Bubble Chart</a> and <a href="https://www.telerik.com/aspnet-core-ui/documentation/html-helpers/data-management/listview/overview">ListView</a> with editable <a href="https://www.telerik.com/aspnet-core-ui/documentation/styles-and-layout/cards">Cards</a> in <code>Products.cshtml</code> as well as <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/data-management/pager/overview">Pager</a> and search panel.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/layout/tilelayout/overview">TileLayout</a> with <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/layout/form/overview">Form</a> and <a href="https://www.telerik.com/aspnet-core-ui/documentation/tag-helpers/scheduling/calendar/overview">Calendar</a> in <code>Settings.cshtml</code>.</li>
                </ul>
            </td>
        </tr>
    </tbody>
</table>

## Review the Grid Component

The project templates configure the application for Telerik UI and can include a Grid with data binding. The Blank template also includes the expected [JSON serialization configuration]({% slug jsonserialization_core %}) in `Program.cs`.

To review the Grid in the generated project:

1. Add an `OrderViewModel` class to the `Models` folder.

1. Create a `GridController` with an `Orders_Read` action that returns the Grid data through `ToDataSourceResult`.

1. Add a Grid to `Views/Home/Index.cshtml` and configure its columns, paging, sorting, scrolling, filtering, and Ajax data source.

The generated project includes the required Telerik references and resources. You can run the project and use the Grid immediately.

## Add a DatePicker Component

Add a [DatePicker]({% slug htmlhelpers_datepicker_aspnetcore %}) to `Views/Home/Index.cshtml` using the helper syntax selected in the project wizard:

```HtmlHelper
@(Html.Kendo().DatePicker()
    .Name("my-picker")
)
```
```TagHelper
<kendo-datepicker name="my-picker" />
```

Run the project and open the `Index` page in the browser to view the DatePicker.

## Change the Application Theme

The project wizard applies the selected theme to the application. To change it later, replace the theme reference in `_Layout.cshtml`. For example, use the following CSS reference for the Default theme:

```HTML
<link href="https://cdn.jsdelivr.net/npm/@@progress/kendo-theme-default@{{ site.themesCdnVersion }}/dist/default-main.css" rel="stylesheet" type="text/css" />
```

The [SASS-based themes]({% slug sassbasedthemes_overview %}) do not require additional CSS files.

{% else %}

### Available Templates

The following project templates are available:

![{{ site.product_short }} Project template options](../vs-integration/images/available-templates-mvc.png)

<table>
    <colgroup>
        <col width="25%"></col>
        <col></col>
    </colgroup>
    <tbody>
        <tr>
            <th >Project</th>
            <th>Description</th>
        </tr>
        <tr>
            <td><strong>Blank</strong></td>
            <td><p>The Blank template allows you to quickly scaffold Telerik UI for ASP.NET MVC applications.</p><p>The Blank template has the package references and the client-side resources loaded in the <code>_Layout.cshtml</code> file. The default editor templates are included in the <code>~Views\Shared\EditorTemplates</code> folder.</p></td>
        </tr>
        <tr>
            <td><strong>Standard</strong></td>
            <td><p>The Standart template lets you jump quickly into three example pages with integrated PanelBar, Cards, and TabStrip components.</p><p>The Standard template features:</p>
                <ul>
                    <li> Everything from the <strong>Blank Project<strong>.</li>
                    <li> A Responsive Panel and Menu in <code>_Layout.cshtml</code>.</li>
                    <li> A PanelBar in <code>Index.cshtml</code>.</li>
                    <li> A TabStrip in <code>Contact.cshtml</code>.</li>
                    <li> An HTML styled with <a href="{{ site.product_url }}/documentation/knowledge-base/cards">Cards</a> in <code>About.cshtml</code>.</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Grid with TabStrip</strong></td>
            <td><p>This template illustrates the usage of Grid and TabStrip components in an application running in strict CSP mode.</p><p>Grid with TabStrip template features:</p>
                <ul>
                    <li> A Menu in <code>_Layout.cshtml</code>.</li>
                    <li> A Detail Grid with a TabStrip in <code>Index.cshtml</code>.</li>
                    <li> A Child Grid in <code>_Child_Grid.cshtml</code>.</li>
                    </li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Grid and Menu</strong></td>
            <td><p>The Grid and Menu template contains a Grid, Menu, and Buttons as a starting point for your Telerik UI for ASP.NET MVC application.</p><p>The Grid and Menu template features:</p>
                <ul>
                    <li> Everything from the <strong>Blank Project</strong>.</li>
                    <li> Buttons and Grid in <code>Index.cshtml</code>.</li>
                    <li> A Responsive Panel and Menu in <code>_Layout.cshtml</code>.</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Dashboard</strong></td>
            <td><p>The Dashboard template lets you quickly develop dashboards and dashboard-like applications using the built-in TileLayout, Charts, and Grid components.</p><p>The Dashboard template features:</p>
                <ul>
                    <li> Everything from the <strong>Blank Project</strong> except the editor templates folder.</li>
                    <li> A TileLayout with Charts and Grids in the <code>Index.cshtml</code> as well as shared DataSource and dynamically populated templates.</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><strong>Admin</strong></td>
            <td><p>The Admin Dashboard template lets you jump quickly into the action of a complete app developed using Telerik UI for ASP.NET MVC. It features:</p>
                <ul>
                    <li>Everything from the <strong>Blank Project</strong>.</li>
                    <li>Authentication functionallity (Registration, Login, and Logout) in <code>Views/Account</code>.</li>
                    <li>A navigation that is created by using the <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/navigation/drawer/overview">Drawer</a> and <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/navigation/appbar/overview">AppBar</a> components.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/layout/tilelayout/overview">TileLayout</a> with <a href="https://www.telerik.com/aspnet-mvc/documentation/styles-and-layout/cards">Cards</a>, <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/gauges/arcgauge/overview">Arc Gauge</a>, <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/charts/overview">Chart</a> and <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/data-management/grid/overview">Grid</a> in <code>Index.cshtml</code>.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/layout/tilelayout/overview">TileLayout</a> with a variety of <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/charts/overview">Charts</a> and <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/gauges/radialgauge/overview">Gauges</a> in <code>Performance.cshtml</code>.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/layout/tilelayout/overview">TileLayout</a> with <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/charts/overview">Bubble Chart</a> and <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/data-management/listview/overview">ListView</a> with editable <a href="https://www.telerik.com/aspnet-mvc/documentation/styles-and-layout/cards">Cards</a> in <code>Products.cshtml</code> as well as <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/data-management/pager/overview">Pager</a> and search panel.</li>
                    <li>A <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/layout/tilelayout/overview">TileLayout</a> with <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/layout/form/overview">Form</a> and <a href="https://www.telerik.com/aspnet-mvc/documentation/html-helpers/scheduling/calendar/overview">Calendar</a> in <code>Settings.cshtml</code>.</li>
                </ul>
            </td>
        </tr>
    </tbody>
</table>

{% endif %}

> Starting with version 2025 Q1, all templates enforce strict CSP mode.

### Themes

The **Select Theme** option allows you to preview the available Kendo UI themes and select the desired one. After selecting a theme, the project will include only the files that are required by the selected theme in the `_Layout.cshtml`.

![{{ site.product_short }} Project Wizard Select Theme](../vs-integration/images/themes.png)

## Creating the Application

After configuring the settings of the project, click **Finish** to start creating the new {{ site.product }} application.

As a result, the wizard:

* Creates a new {{ site.framework }} application.
* Adds CDN references for the Kendo UI styles and scripts to the `_Layout.cshtml` file of the project.
* Copies all Kendo UI editor templates.
{% if site.core %}
* Adds a package reference to the `Telerik.UI.for.AspNet.Core` NuGet package.
{% else %}
* (Optional) Copies the `Kendo.Mvc` assembly to your solution folder&mdash;it is possible to change this setting in the [Visual Studio Extensions Options]({% slug vsextensionsoptions_visualstudio_aspnetcore %}).
* Adds a reference to the `Kendo.Mvc` assembly.
{% endif %}

The wizard creates a `Templates` folder in the root of the application. By default, the `Templates` folder is not visible and is not included in the project. To display it, select the **Show All Files** button in the **Solution Explorer** of Visual Studio.

{% if site.mvc %}
## Custom Modernizr

The Telerik UI ASP.NET MVC application includes a custom stripped-down Modernizr in a file called `kendo.modernizr.custom.js`. It provides HTML5 element support for old browsers, specifically Internet Explorer.

If you need the Modernizr in your application, remove the existing Modernizr and register another version which includes more components and features. In such cases, if HTML5 element support is required, include the `html5shiv` component to make sure that the newly registered Modernizr [provides such support](http://modernizr.com/docs/#html5inie).

## Swatches

When you select a theme, you can select between three main themes: Default, Bootstrap, and Material. In addition to the styles of the main theme, you can select a specific swatch. A swatch is a set of variables which customize the appearance of the selected main visual theme.

* [Using the Build Process of the Themes]({% slug sassbasedthemes_overview %})
* [How Do I Know Which SASS Theme Corresponds to My Current LESS Theme?](https://www.telerik.com/aspnet-mvc/documentation/styles-and-layout/less-themes-migration#how-do-i-know-which-sass-theme-corresponds-to-my-current-less-theme)
{% endif %}

## Install or Update License Key

If necessary, the Telerik Visual Studio extension will notify you about a missing or outdated [license key]({%slug installation_license_key_aspnetcore%}), and will install or update it.

## See Also

* [Converting Existing Projects with Visual Studio]({% slug convertprojectwizard_visualstudio_aspnetcore %})
* [Integrating Visual Studio in Your .Net Project (Overview)]({% slug overview_visualstudio_aspnetcore %})
* [Downloading the Latest {{ site.product }} Versions]({% slug latestversionretrieval_visualstudio_aspnetcore %})
