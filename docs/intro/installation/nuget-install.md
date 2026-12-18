---
title: Installing with NuGet
page_title: Installing with NuGet - Download and Installation 
description: "Get started with Kendo UI for jQuery and install the Kendo UI Professional or Kendo UI Core NuGet packages from nuget.org or the Telerik NuGet Feed."
components: ["general"]
slug: kendoui_nuget_packages
position: 60
---

# Installing with NuGet

[NuGet](https://www.nuget.org) is a popular .NET package manager. 

The Kendo UI for jQuery NuGet packages are available from the following package sources:

* [nuget.org](https://www.nuget.org/profiles/Progress)&mdash;Provides [`KendoUIProfessional`](https://www.nuget.org/packages/KendoUIProfessional) 2026.3.811 (2026 Q3) and later versions, and all [`KendoUICore`](https://www.nuget.org/packages/KendoUICore) versions. The packages are published by Progress.
* The Telerik NuGet Feed&mdash;Progress maintains the Telerik NuGet Feed for registered users and all Kendo UI for jQuery official releases and service packs are published there as well.

> As of R3 2023 the Kendo UI bundles do not include the jQuery library in their `js` directories and you can [`download jQuery using NuGet package manager`](https://subscription.packtpub.com/book/web-development/9781782173113/1/ch01lvl1sec12/using-nuget-package-manager-to-download-jquery) or use other source for the jQuery library.

## 1. Choose the Required Package

The following Kendo UI for jQuery packages are available:

* [`KendoUIProfessional`](https://www.nuget.org/packages/KendoUIProfessional)&mdash;The commercial Kendo UI for jQuery version. Available on nuget.org (version 2026.3.811 and later) and on the Telerik NuGet Feed (all versions).
* [`KendoUICore`](https://www.nuget.org/packages/KendoUICore)&mdash;The open-source Kendo UI distribution which contains only the open-sourced components. Available on nuget.org and on the Telerik NuGet Feed.

The package source does not affect licensing. For the license activation options that apply to your Kendo UI for jQuery version, see the [Licensing Overview]({% slug licensing-overview %}).

## 2. Choose the Package Source

For Kendo UI for jQuery 2026.3.811 and later, use nuget.org. It is the default package source in Visual Studio and the NuGet CLI, so it requires no additional configuration or credentials. Continue with [installing the packages](#3-install-the-packages).

Use the [Telerik NuGet Feed](#use-the-telerik-nuget-feed) in the following scenarios:

* You need a `KendoUIProfessional` version that is older than 2026.3.811.
* Your organization already uses the Telerik NuGet Feed as a package source.

If your projects restore packages from both nuget.org and the Telerik NuGet Feed, [configure package source mapping](#use-package-source-mapping) to control which source provides the Kendo UI for jQuery packages.

### Use the Telerik NuGet Feed

To add the Telerik NuGet feed as a package source on your machine and access the packages, use either of the following approaches:

* [Use the NuGet CLI](#add-the-feed-with-the-nuget-cli).
* [Use the UI provided from Visual Studio for configuring authenticated NuGet feeds](#add-the-feed-with-the-nuget-package-manager).

Regardless of how you set up the Telerik NuGet feed, you must first [generate a NuGet API key](#generate-a-nuget-api-key) needed for the authentication. If you install the packages from nuget.org, you do not need an API key.

>warning Never hard-code your Telerik NuGet API keys in a `NuGet.Config` file in a GitHub repository, Docker image, or any location that may be accessed by unauthorized parties. An API key is valuable and bad actors can use it to access the NuGet packages that are licensed under your account. A credentials abuse can lead to a review of the affected Telerik account.

#### Generate a NuGet API Key

@[template](/_contentTemplates/nuget-apikey.md#generate-nuget-api-key)

#### Add the Feed with the NuGet CLI

To register the Telerik NuGet Feed on your system by using the [NuGet CLI](http://docs.nuget.org/consume/Command-Line-Reference):

1. Download the [latest NuGet executable](https://dist.nuget.org/win-x86-commandline/latest/nuget.exe).
1. Open a command prompt and change the path to where the `nuget.exe` is downloaded.
1. Execute the command:

   ```SH
   NuGet Sources Add -Name "telerik.com" -Source "https://nuget.telerik.com/v3/index.json" -UserName "api-key" -Password "YOUR-NUGET-API-KEY" -StorePasswordInClearText
   ```

    The command adds the Telerik NuGet source, uses your NuGet API key for authentication, and stores the API key in plain text in the global config file (in `%AppData%\NuGet\NuGet.config`).
    

#### Add the Feed with the NuGet Package Manager

To register the Telerik NuGet Feed on your system by using the NuGet package manager: 

1. Open Visual Studio.
1. Go to **Tools** > **NuGet Package Manager** > **Package Manager Settings**, select **Package Manager Sources** and then click the **+** button.
1. Select the feed **Name**, set the feed URL to https://nuget.telerik.com/v3/index.json, and click **OK**.

    ![Kendo UI for jQuery Resources](../../images/add-nuget-package-source.png)

1. Select the **Browse** list of packages.
1. In the Windows authentication prompt:

   5.1. Enter `api-key` in the **User Name** field.

   5.2. Enter your [NuGet API key](#generate-a-nuget-api-key) in the **Password** field.

   5.3. Check the **Remember My Password** checkbox.

### Use Package Source Mapping

When a project restores packages from both nuget.org and the Telerik NuGet Feed, NuGet can resolve the `KendoUIProfessional` package from either source. In addition, if a build restores packages only from nuget.org (for example, because it uses a different `NuGet.Config` file) and the project references a minimum version that is older than 2026.3.811, NuGet resolves the nearest higher version from nuget.org and displays a warning similar to:

`warning NU1603: MyProject depends on KendoUIProfessional (>= 2025.4.1217) but KendoUIProfessional 2025.4.1217 was not found. KendoUIProfessional 2026.3.811 was resolved instead.`

To ensure that every package download uses the intended source, configure <a href="https://learn.microsoft.com/en-us/nuget/consume-packages/package-source-mapping" target="_blank">package source mapping</a> in the `NuGet.Config` file. When package source mapping is enabled, NuGet downloads each package only from the sources that the package is mapped to. If a package matches patterns from several sources, NuGet uses the most specific pattern. The following examples omit the credentials for the Telerik NuGet Feed.

>important Package source mapping requires NuGet 6.0 or later, for example, Visual Studio 2022 (17.0) or later, the .NET 6 SDK or later, or `nuget.exe` 6.0 or later. Older NuGet clients, including Visual Studio 2019, ignore the mapping and can download the packages from any configured source.

The following example restores `KendoUIProfessional` 2026.3.811 or later and all other public packages from nuget.org, and keeps the Telerik NuGet Feed for other packages that are available only there. Replace the `YOUR-PRIVATE-PACKAGE-ID.*` placeholder with the IDs or ID prefixes of those packages. If you do not use such packages, remove the `telerik.com` source and its mapping.

```XML
<?xml version="1.0" encoding="utf-8"?>
<configuration>
    <packageSources>
        <clear />
        <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
        <add key="telerik.com" value="https://nuget.telerik.com/v3/index.json" />
    </packageSources>
    <packageSourceMapping>
        <packageSource key="nuget.org">
            <package pattern="*" />
            <package pattern="KendoUIProfessional" />
        </packageSource>
        <packageSource key="telerik.com">
            <package pattern="YOUR-PRIVATE-PACKAGE-ID.*" />
        </packageSource>
    </packageSourceMapping>
</configuration>
```

The following example restores `KendoUIProfessional` versions that are older than 2026.3.811 from the Telerik NuGet Feed and all other packages, including jQuery, from nuget.org.

```XML
<?xml version="1.0" encoding="utf-8"?>
<configuration>
    <packageSources>
        <clear />
        <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
        <add key="telerik.com" value="https://nuget.telerik.com/v3/index.json" />
    </packageSources>
    <packageSourceMapping>
        <packageSource key="nuget.org">
            <package pattern="*" />
        </packageSource>
        <packageSource key="telerik.com">
            <package pattern="KendoUIProfessional" />
        </packageSource>
    </packageSourceMapping>
</configuration>
```

When the `KendoUIProfessional` package is mapped to `telerik.com`, NuGet does not download it from nuget.org, even if you select nuget.org as the package source. To switch to nuget.org later, use the first example.

Package source mapping applies only when NuGet downloads a package. Packages that already exist in the NuGet caches are reused regardless of the source they were originally downloaded from. To verify that a source change takes effect, clear the NuGet caches (**Tools** > **NuGet Package Manager** > **Package Manager Settings** > **Clear All NuGet Storage**), delete the `packages` folder of the solution, and then restore the packages.

## 3. Install the Packages

After setting up the package source on your computer, install the Kendo UI for jQuery packages by using either of the following utilities:

* [The Package Manager Dialog](#install-with-the-package-manager-dialog)
* [The Package Manager Console](#install-with-the-package-manager-console)

Regardless of the package installation approach you choose, after the installation, the content scripts and stylesheets will be copied to your application as follows:

* `/Scripts/kendo/<version>/`&mdash;Contains the minified JavaScript files.
* `/Content/kendo/<version>/`&mdash;Contains the minified CSS files and theme images.

![Kendo UI for jQuery Folder Structure](../../images/kendo-folder-structure.png)

> The installation approach with the NuGet works only with .NET MVC projects that have the `Content` and `Scripts` folders. In a .NET Core(and newer) projects, the resources(scripts and styles) must be copied manually in the `wwwroot` folder.

### Install with the Package Manager Dialog

To install the Kendo UI for jQuery packages by using the **Package Manager** dialog:  

1. Right-click **Solution** or a specific project in **Solution**, and navigate to **Manage NuGet Packages**.

    ![Kendo UI for jQuery Manage NuGet Packages](../../images/manage-nuget-packages.png)

1. Set the package source to `nuget.org` or `telerik.com` and install the package that you selected in [step 1](#1-choose-the-required-package), for example, `KendoUIProfessional`.

### Install with the Package Manager Console

To install the Kendo UI for jQuery packages by using the **Package Manager** console:

1. Open the project or solution in Visual Studio, and open the console by selecting **Tools** > **NuGet Package Manager** > **Package Manager Console**.
1. To install the package from nuget.org, substitute `WebApplication` with the name of your project from the following command and run it. The `-Source` parameter ensures that the package is downloaded from nuget.org regardless of the package source that is currently selected in the console.

    ```
        Install-Package KendoUIProfessional -ProjectName WebApplication -Source nuget.org
    ```

    To install the open-source distribution, replace `KendoUIProfessional` with `KendoUICore` in the command.

1. To install a `KendoUIProfessional` version that is older than 2026.3.811 from the Telerik NuGet Feed:

    1. Configure [package source mapping](#use-package-source-mapping) so that `KendoUIProfessional` is mapped to the Telerik NuGet Feed and jQuery is mapped to nuget.org.
    1. In the **Package source** drop-down of the Package Manager Console, select **All**. Without the `-Source` parameter, the console searches only the selected package source.
    1. Run the command without the `-Source` parameter and specify the version with the `-Version` parameter:

        ```
            Install-Package KendoUIProfessional -ProjectName WebApplication -Version 2025.4.1217
        ```

## Next Steps

* [Create Your Own Custom Bundles]({% slug include_only_what_you_need_kendoui_scripts %})
* [Create Your Own Custom Components]({% slug createcustomkendouiwidgets_gettingstarted %})
* [Initialize Components as jQuery Plugins]({% slug initialize_widgets_using_jquery_plugins_installation %})
* [Initialize Components with MVVM]({% slug mvvm_initialization_kendoui %})

## See Also

* [Hosting Kendo UI for jQuery in Your Project]({% slug hosting_kendoui %})
* [Installing Kendo UI for jQuery with Bower]({% slug kendoui_bower_packages_kendoui_installation %})
* [Installing Kendo UI for jQuery by Using the CDN Services]({% slug kendoui_cdn_services_installation %})
* [Installing Kendo UI for jQuery with NPM]({% slug kendoui_npm_packages_kendoui_installation %})
* [Getting Up and Running with Your Kendo UI for jQuery Project (Guide)]({% slug getting_started_installation_kendoui %})
* [Licensing Overview]({% slug licensing-overview %})
