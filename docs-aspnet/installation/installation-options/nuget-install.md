---
title: Installing with NuGet
page_title: Installing with NuGet
description: "Learn how to install {{ site.product }} by using the NuGet packages available on nuget.org or on the Telerik NuGet source."
components: ["general"]
previous_url: /getting-started/nuget-install, /getting-started/installation/nuget-install, /nuget-install, /installation-mvc/nuget-install, /installation/nuget-install
slug: nuget_install_aspnetmvc6_aspnetmvc
position: 4
---

# Installing {{ site.product }} with NuGet

This article describes how to choose a NuGet package source and use it to install {{ site.product }} in your project.

[NuGet](https://www.nuget.org) is a popular .NET package manager. The {{ site.product }} NuGet packages are available from the following package sources:

* [nuget.org](https://www.nuget.org/profiles/Progress)&mdash;Provides {{ site.product }} 2026.3.811 (2026 Q3) and later versions. The packages are published by Progress: {% if site.core %}[`Telerik.UI.for.AspNet.Core`](https://www.nuget.org/packages/Telerik.UI.for.AspNet.Core){% else %}[`Telerik.UI.for.AspNet.Mvc5`](https://www.nuget.org/packages/Telerik.UI.for.AspNet.Mvc5) and [`Telerik.UI.for.AspNet.Mvc5.Lite`](https://www.nuget.org/packages/Telerik.UI.for.AspNet.Mvc5.Lite){% endif %}.
* The private Telerik NuGet feed&mdash;Provides all official {{ site.product }} releases and service packs. In the Telerik NuGet feed, you will see packages that your account has a license for; trials (active) and commercial (active and expired).

{% if site.core %}
>tip Looking for a complete tutorial? Check out the [Quick Start guide]({%slug gettingstartedtelerik_aspnetcore%}) to add Telerik UI to the project.
{% else %}
>tip Looking for a complete tutorial? Check out the [Getting Started guide that uses NuGet]({%slug setupwithnuget_aspnetmvc%}) to add Telerik UI to the project.
{% endif %}

## Choose a Package Source

For {{ site.product }} 2026.3.811 and later, use nuget.org. It is the default package source in Visual Studio and the {% if site.core %}.NET CLI{% else %}NuGet CLI{% endif %}, so it requires no additional configuration or credentials. This also applies to CI/CD pipelines and build servers.

Use the [Telerik NuGet feed](#set-up-the-telerik-nuget-feed) in the following scenarios:

* You need a {{ site.product }} version that is older than 2026.3.811.
* Your organization already uses the Telerik NuGet feed as a package source.

The package source does not affect licensing. {{ site.product }} 2025 Q1 (2025.1.211) and later versions require a [license key]({%slug installation_license_key_aspnetcore%}). Earlier versions use a [script key]({%slug installation_legacy_licensing_aspnetcore%}).

If your projects restore packages from both nuget.org and the Telerik NuGet feed, [configure package source mapping](#use-package-source-mapping) to control which source provides the {{ site.product }} packages.

## Install from nuget.org

To install {{ site.product }} from nuget.org by using Visual Studio:

1. Right-click the project in the **Solution Explorer** window and select **Manage NuGet Packages...**
1. Select **nuget.org** from the **Package source** drop-down list.
1. On the **Browse** tab, search for {% if site.core %}`Telerik.UI.for.AspNet.Core`{% else %}`Telerik.UI.for.AspNet.Mvc5`{% endif %}.
1. Select the package, pick a **Version**, and click **Install**.

{% if site.core %}
To install the package from nuget.org by using the .NET CLI, run the following command in the project folder:

```SH
dotnet add package Telerik.UI.for.AspNet.Core --source https://api.nuget.org/v3/index.json
```

The `--source` option ensures that the package is downloaded from nuget.org even if the Telerik NuGet feed is also configured on the machine. However, the option restricts the whole restore that the command performs to nuget.org, not only the {{ site.product }} package. If the project also references packages that are available only on the Telerik NuGet feed or another private feed, the command fails. In this case, [configure package source mapping](#use-package-source-mapping) so that `Telerik.UI.for.AspNet.*` is mapped to nuget.org, add the package reference without a restore, and then restore the project with all configured sources:

```SH
dotnet add package Telerik.UI.for.AspNet.Core --version <VERSION> --no-restore
dotnet restore
```
{% else %}
To install the package from nuget.org by using the Package Manager Console in Visual Studio, run the following command. The `-Source` parameter ensures that the `Telerik.UI.for.AspNet.Mvc5` package is downloaded from nuget.org regardless of the package source that is currently selected in the console.

```SH
Install-Package Telerik.UI.for.AspNet.Mvc5 -Source nuget.org
```

The `-Source` parameter determines the source of the `Telerik.UI.for.AspNet.Mvc5` package. In projects that use `packages.config`, NuGet can still resolve the package dependencies from other enabled package sources. If the solution uses both nuget.org and the Telerik NuGet feed or another private feed:

1. [Configure package source mapping](#use-package-source-mapping) so that `Telerik.UI.for.AspNet.*` is mapped to nuget.org.
1. In the **Package source** drop-down of the Package Manager Console, select **All**.
1. Run the command without the `-Source` parameter. NuGet uses the mapping to choose the source of each package.
{% endif %}

## Generate a NuGet API Key

The Telerik NuGet feed requires authentication with a NuGet API key. If you install {{ site.product }} from nuget.org, you do not need an API key.

@[template](/_contentTemplates/get-started.md#generate-nuget-api-key)

## Set Up the Telerik NuGet Feed

The Telerik NuGet feed allows you instant access to various Telerik and Kendo packages that you can install in your project. You can access either the latest or older versions of the suites, including {{ site.product }} versions that are older than 2026.3.811 and are not available on nuget.org.

Before you can use the Telerik NuGet feed as a **Package source**, you must configure your machine by utilizing any of the following methods:

* [Use the NuGet Package Manager in Visual Studio](#setup-with-the-nuget-package-manager)
{% if site.core %}
* [Use the .NET CLI](#setup-with-net-cli)
{% else %}
* [Use NuGet CLI](#setup-with-nuget-cli)
{% endif %}
* [Edit the `NuGet.Config` file](#setup-with-nugetconfig)
* [Use the Progress Control Panel application](#setup-with-the-progress-control-panel-application)

Regardless of how you set up the Telerik NuGet feed, you must first [generate a NuGet API key](#generate-a-nuget-api-key) needed for the authentication.

>warning Never hard-code your Telerik NuGet API keys in a `NuGet.Config` file in a GitHub repository, Docker image, or any location that may be accessed by unauthorized parties. An API key is valuable and bad actors can use it to access the NuGet packages that are licensed under your account. A credentials abuse can lead to a review of the affected Telerik account.

### Setup with the NuGet Package Manager

Refer to the [Microsoft documentation about using packages in Visual Studio](https://learn.microsoft.com/en-us/nuget/consume-packages/install-use-packages-visual-studio), or follow the steps below for Visual Studio on Windows.

1. Open Visual Studio.

1. Go to **Tools > NuGet Package Manager > Package Manager Settings**, select **Package Manager Sources**, and then click the **+** button.

1. Enter a **Name** for the Telerik NuGet feed, for example, `telerik.com`.

1. In the **Source** field, enter `https://nuget.telerik.com/v3/index.json` and click **OK**.

{% if site.core %}
    ![{{ site.product_short }} Add NuGet source](../../getting-started-core/images/add-nuget-source.png)
{% else %}
    ![{{ site.product_short }} Add NuGet source](../../getting-started-mvc/images/add-nuget-source.png)
{% endif %}

You have successfully added the Telerik NuGet feed as a Package source.

The next steps describe how to authenticate your local NuGet instance and display the available packages:

1. Create a new project or open an existing project.

1. Right-click the solution in the **Solution Explorer** window.

1. Select **Manage NuGet Packages for Solution...**

{% if site.core %}
	 ![{{ site.product_short }} Locating and opening the NuGet package manager menu](../../getting-started-core/images/manage-nuget.png)
{% endif %}

1. Select the Telerik NuGet **Package source** from the drop-down list.

1. Click on the **Browse** tab to see the available packages.

1. In the Windows authentication prompt:

   6.1. Enter `api-key` in the **User Name** field.

   6.2. Enter your [NuGet API key](#generate-a-nuget-api-key) in the **Password** field.

   6.3. Check the **Remember My Password** checkbox.

1. In the Visual Studio Package Manager, you will see all packages that are licensed to your user account.

> If you experience issues, see the [NuGet Feed Troubleshooting](slug:troubleshooting_telerik_nuget) article.

{% if site.core %}
### Setup with .NET CLI

To add the Telerik NuGet package source with the .NET CLI, use the [`dotnet nuget add source`](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-nuget-add-source) command. The command shown below creates or updates a `NuGet.Config` file for you, so you do not have to [edit it manually](#setup-with-nugetconfig):

* The command adds the Telerik NuGet source, uses your [NuGet API key](#generate-a-nuget-api-key) for authentication, and stores the API key in plain text in the [global config file](https://learn.microsoft.com/en-us/nuget/consume-packages/configuring-nuget-behavior#config-file-locations-and-uses).
* The backslashes `\` enable multi-line commands for better readability in terminals that support them.

>caption Use the .NET CLI to add the Telerik NuGet source

```SH
dotnet nuget add source https://nuget.telerik.com/v3/index.json \
--name TelerikOnlineFeed \
--username api-key \
--password <YOUR-NUGET-API-KEY> \
--store-password-in-clear-text
```

If you have already stored the Telerik package source, you can update the configuration with the command below.

>caption Use the .NET CLI to update the Telerik NuGet source

```SH
dotnet nuget update source "TelerikOnlineFeed" \
--source "https://nuget.telerik.com/v3/index.json" \
--username api-key \
--password <YOUR-NUGET-API-KEY> \
--store-password-in-clear-text
```
{% else %}
### Setup with NuGet CLI

To add the Telerik NuGet feed by using the NuGet CLI:

1. Download the [latest NuGet executable](https://dist.nuget.org/win-x86-commandline/latest/nuget.exe).
1. Open a command prompt and change the path to where the `nuget.exe` was downloaded.
1. Execute the command:

   ```SH
   NuGet Sources Add -Name "telerik.com" -Source "https://nuget.telerik.com/v3/index.json" -UserName "api-key" -Password "YOUR-NUGET-API-KEY" -StorePasswordInClearText
   ```

    The command adds the Telerik NuGet source, uses your NuGet API key for authentication, and stores the API key in plain text in the global config file (in `%AppData%\NuGet\NuGet.config`).

    > If you experience connection issues with encrypted credentials, the `-StorePasswordInClearText` parameter ensures the credentials are stored in clear text for reliable authentication.

    If you have already stored the Telerik package source, you can update the definition in the `%AppData%\NuGet\NuGet.config` file by using the following command:

   ```SH
   NuGet Sources Update -Name "telerik.com" -Source "https://nuget.telerik.com/v3/index.json" -UserName "api-key" -Password "YOUR-NUGET-API-KEY" -StorePasswordInClearText
   ```
{% endif %}

### Setup with NuGet.Config

NuGet package sources and other settings are stored in a `NuGet.Config` file. You can read more about the file structure in the Microsoft article [NuGet.Config Reference](https://learn.microsoft.com/en-us/nuget/reference/nuget-config-file).

Ensure you are familiar with how such configurations work. Refer to [Common NuGet Configurations](https://learn.microsoft.com/en-us/nuget/consume-packages/configuring-nuget-behavior) for details about the possible file locations and how multiple `NuGet.Config` files work.

To edit a `NuGet.Config` file and add the Telerik feed, you need to:

1. Ensure you are editing the [correct and desired config file](https://learn.microsoft.com/en-us/nuget/consume-packages/configuring-nuget-behavior#config-file-locations-and-uses). {% if site.core %}You can also create a new one with the [`dotnet new nugetconfig` command](https://docs.microsoft.com/en-us/dotnet/core/tools/dotnet-new).{% endif %}

2. Add the Telerik package source to the config file. For the authentication, use your [NuGet API key](#generate-a-nuget-api-key) as a password and `api-key` as a username. Add the API key in plain text, because the NuGet tooling does not fully support encrypted credentials. Here is an example of how your `NuGet.Config` file can look like:

```XML
<?xml version="1.0" encoding="utf-8"?>
<configuration>
    <packageSources>
    <!--To inherit the global NuGet package sources remove the <clear/> line below -->
    <clear />
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="TelerikOnlineFeed" value="https://nuget.telerik.com/v3/index.json" />
    </packageSources>
    <packageSourceCredentials>
    <TelerikOnlineFeed>
        <add key="Username" value="api-key" />
        <add key="ClearTextPassword" value="YOUR-NUGET-API-KEY" />
    </TelerikOnlineFeed>
    </packageSourceCredentials>
</configuration>
```

### Setup with the Progress Control Panel Application

You can use the <a href="https://www.telerik.com/try/control-panel" target="_blank">Progress Control Panel application</a> to configure the Telerik NuGet. The Control Panel has an option that you can select, and it will configure the Visual Studio Package Manager to use the Telerik NuGet feed.

## Install Telerik NuGet Packages

After setting up the package source, install the [packages](#list-of-provided-packages) either through the [Package Manager Dialog](https://docs.nuget.org/consume/package-manager-dialog) or the [Package Manager Console](http://docs.nuget.org/Consume/Package-Manager-Console).

The NuGet packages enable you to use Telerik UI {% if site.core %}Tag Helpers and HTML Helpers{% else %} HTML Helpers {% endif %} in your application. To ensure proper component rendering, you must also include the necessary [client-side resources]({% slug copyclientresources_aspnetmvc6_aspnetmvc %}).

To install a particular {{ site.product }} version:

1. Choose the desired package from the [NuGet package manager](https://docs.nuget.org/consume/package-manager-dialog).
2. In the right panel, pick a **Version** from the dropdown menu.
{% if site.core %}
     ![{{ site.product_short }} Installing a specified package version](../images/core-install-package-version.png)
{% else %}
     ![{{ site.product_short }} Installing a specified package version](../images/mvc-install-package-version.png)
{% endif %}

>tip To check the status of the Progress Live Services, like Telerik NuGet, Kendo UI CDN, Kendo UI Dojo playground and others, visit the [Progress<sup>®</sup> Telerik<sup>®</sup> Live Services Status Page](http://status.telerik.com/).

## Use Package Source Mapping

When a project restores packages from both nuget.org and the Telerik NuGet feed, NuGet can resolve the {{ site.product }} package from either source. In addition, if a build restores packages only from nuget.org (for example, because it uses a different `NuGet.Config` file) and the project references a minimum version that is older than 2026.3.811, NuGet resolves the nearest higher version from nuget.org and displays a `NU1603` warning:

{% if site.core %}
`warning NU1603: MyProject depends on Telerik.UI.for.AspNet.Core (>= 2025.4.1217) but Telerik.UI.for.AspNet.Core 2025.4.1217 was not found. Telerik.UI.for.AspNet.Core 2026.3.811 was resolved instead.`
{% else %}
`warning NU1603: MyProject depends on Telerik.UI.for.AspNet.Mvc5 (>= 2025.4.1217) but Telerik.UI.for.AspNet.Mvc5 2025.4.1217 was not found. Telerik.UI.for.AspNet.Mvc5 2026.3.811 was resolved instead.`
{% endif %}

To ensure that every package download uses the intended source, configure <a href="https://learn.microsoft.com/en-us/nuget/consume-packages/package-source-mapping" target="_blank">package source mapping</a> in the `NuGet.Config` file. When package source mapping is enabled, NuGet downloads each package only from the sources that the package is mapped to. If a package matches patterns from several sources, NuGet uses the most specific pattern.

>important Package source mapping requires NuGet 6.0 or later, for example, Visual Studio 2022 (17.0) or later, the .NET 6 SDK or later, or `nuget.exe` 6.0 or later. Older NuGet clients, including Visual Studio 2019, ignore the mapping and can download the packages from any configured source.

The following example restores {{ site.product }} 2026.3.811 or later from nuget.org, and keeps the Telerik NuGet feed for other packages that are available only there. Replace the `YOUR-PRIVATE-PACKAGE-ID.*` placeholder with the IDs or ID prefixes of those packages. If you do not use such packages, remove the `TelerikOnlineFeed` source and its mapping.

```XML
<?xml version="1.0" encoding="utf-8"?>
<configuration>
    <packageSources>
    <clear />
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="TelerikOnlineFeed" value="https://nuget.telerik.com/v3/index.json" />
    </packageSources>
    <packageSourceMapping>
    <packageSource key="nuget.org">
        <package pattern="*" />
        <package pattern="Telerik.UI.for.AspNet.*" />
    </packageSource>
    <packageSource key="TelerikOnlineFeed">
        <package pattern="YOUR-PRIVATE-PACKAGE-ID.*" />
    </packageSource>
    </packageSourceMapping>
</configuration>
```

The following example restores {{ site.product }} versions that are older than 2026.3.811 from the Telerik NuGet feed and all other packages from nuget.org.

```XML
<?xml version="1.0" encoding="utf-8"?>
<configuration>
    <packageSources>
    <clear />
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="TelerikOnlineFeed" value="https://nuget.telerik.com/v3/index.json" />
    </packageSources>
    <packageSourceMapping>
    <packageSource key="nuget.org">
        <package pattern="*" />
    </packageSource>
    <packageSource key="TelerikOnlineFeed">
        <package pattern="Telerik.UI.for.AspNet.*" />
    </packageSource>
    </packageSourceMapping>
</configuration>
```

When the {{ site.product }} packages are mapped to `TelerikOnlineFeed`, NuGet does not download them from nuget.org, even if you select nuget.org as the package source. To switch to nuget.org later, use the first example.

>warning Do not map the `Telerik.*` pattern to the Telerik NuGet feed. The `Telerik.Licensing`, `Telerik.SvgIcons`, and `Telerik.FontIcons` packages are available only on nuget.org.

The example omits the credentials for the Telerik NuGet feed. Add them as shown in the [Setup with NuGet.Config](#setup-with-nugetconfig) section, or provide them through your CI/CD secrets.

Package source mapping applies only when NuGet downloads a package. Packages that already exist in the NuGet caches are reused regardless of the source they were originally downloaded from. To verify that a source change takes effect, {% if site.core %}restore with an empty global packages folder, for example, after running `dotnet nuget locals global-packages --clear`.{% else %}clear the NuGet caches (**Tools** > **NuGet Package Manager** > **Package Manager Settings** > **Clear All NuGet Storage**), delete the `packages` folder of the solution, and then restore the packages.{% endif %}

## List of Provided Packages

Some of the {{ site.product_short }} NuGet packages are available both on nuget.org and on the Telerik NuGet feed. Others are available only on nuget.org.

### Telerik Packages Available on nuget.org and the Telerik NuGet Feed

The following {{ site.product_short }} packages are available on nuget.org (version 2026.3.811 and later) and on the Telerik NuGet feed (all versions):

{% if site.core %}
- [`Telerik.UI.for.AspNet.Core`](https://www.nuget.org/packages/Telerik.UI.for.AspNet.Core)&mdash;Telerik UI for ASP.NET Core Commercial.
{% else %}
- [`Telerik.UI.for.AspNet.Mvc5.Lite`](https://www.nuget.org/packages/Telerik.UI.for.AspNet.Mvc5.Lite)&mdash;Telerik UI for ASP.NET MVC 5 Lite. Installs only the `Kendo.Mvc.dll` assembly and the ready-to-use editor templates based on Telerik UI for ASP.NET components.
- [`Telerik.UI.for.AspNet.Mvc5`](https://www.nuget.org/packages/Telerik.UI.for.AspNet.Mvc5)&mdash;Telerik UI for ASP.NET MVC 5 Commercial. Installs the `Kendo.Mvc.dll` assembly, the ready-to-use editor templates based on Telerik UI for ASP.NET components, the CSS files used by the themes, and the Kendo JavaScript files.
{% endif %}

### Telerik Packages Available Only on nuget.org

The following three packages are not provided by the Telerik NuGet feed. They are available through the default NuGet package source `nuget.org`:

- [`Telerik.Licensing`](https://www.nuget.org/packages/Telerik.Licensing)&mdash;Verifies the licensing status of the developer during app build. Requires a [license key]({%slug installation_license_key_aspnetcore%}). Available on `nuget.org`.
- [`Telerik.SvgIcons`](https://www.nuget.org/packages/Telerik.SvgIcons)&mdash;Contains all Telerik SVG icons. Available on `nuget.org`.
- [`Telerik.FontIcons`](https://www.nuget.org/packages/Telerik.FontIcons)&mdash;Contains all Telerik font icons. Available on `nuget.org`.

To [use a local NuGet feed](https://learn.microsoft.com/en-us/nuget/hosting-packages/local-feeds), download the packages from:

* [Telerik.Licensing](https://www.nuget.org/packages/Telerik.Licensing)
* [Telerik.SvgIcons](https://www.nuget.org/packages/Telerik.SvgIcons)
* [Telerik.FontIcons](https://www.nuget.org/packages/Telerik.FontIcons)

{% if site.mvc %}
>As of the R3 2022 release, NuGet packages for MVC 3 and MVC 4 are no longer provided for Telerik UI for ASP.NET MVC.
{% endif %}



## Troubleshooting

If you experience any issues while configuring or using the Telerik NuGet feed, refer to the [NuGet Troubleshooting]({% slug troubleshooting_telerik_nuget %}) article.

## Next Steps

{% if site.core %}
Once you have the package source set up, follow the instructions to [create a {{ site.product }} app]({% slug gettingstartedtelerik_aspnetcore %}).
{% else %}
Once you have the package source set up, follow the instructions to [create a {{ site.product }} app]({% slug setupwithnuget_aspnetmvc %}).
{% endif %}

## Further Reading

@[template](/_contentTemplates/issues-and-warnings.md#nuget-security-links)

## See Also

* [Including Client-Side Resources]({% slug copyclientresources_aspnetmvc6_aspnetmvc %})
* [Adding Kendo UI Client-Side Resources by Using the CDN Services]({% slug cdnservices_core %})
* [Set Up Private NuGet Feed for Azure](https://www.telerik.com/aspnet-core-ui/documentation/knowledge-base/setup-private-nuget-feed-azure)
{% if site.core %}
* [Scaffolding the Telerik UI for ASP.NET Core Project]({% slug scaffolding_aspnetcore %})
{% else %}
* [Scaffolding the Telerik UI for ASP.NET MVC Project]({% slug scaffolding_aspnetcore %})
{% endif %}
