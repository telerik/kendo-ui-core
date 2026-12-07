---
title: License Key Errors
page_title: Telerik License Key Errors
description: Troubleshooting Telerik license key errors when using {{ site.product }}.
components: ["general"]
slug: troubleshooting-license-key-errors
tags: license, key, error, troubleshooting
position: 2
---

# License Key Errors

This page provides solutions for license key errors that you may encounter while building {{ site.product_short }} apps.

@[template](/_contentTemplates/licensing-templates.md#ci-cd-support)

## Basics

A Telerik license key error may occur in the following scenarios:

* Missing license key.
* Using an expired subscription license after the end of the subscription term.
* Using a perpetual license with a product version that was released outside the validity period of your license.
* Using an expired trial license.
* Using an outdated license key after making renewals or purchases.
* Using a license key that doesn't include {{ site.product }}.
* Using conflicting license keys in the same environment. For example, using one global license key and one in the app. Or, using a license key file together with an environment variable in CI/CD environment.
* Mismatching versions of the `Kendo.Mvc.dll` and the Kendo UI JavaScript files referenced in the project.

A missing, expired, or invalid license will result in:

* A watermark appearing on application startup.
* A [banner](#banner) appearing on pages that use the {{ site.product_short }} components.
* A warning message in the build log.

The Telerik licensing MSBuild task writes its build-time validation messages under the `[Telerik and Kendo UI Licensing]` prefix. For more information about the validation, enable [build-time diagnostics](#build-time-diagnostics). To investigate the validation performed by the running application, use [runtime diagnostics](#runtime-diagnostics).

Activating a valid license removes the banner and the watermark.

### Banner

The colored accent bar and the action button of the banner reflect the severity of the message. The title, message, and available action vary with the license status. Clicking the action button directs you to start a trial, purchase, or renew a license, depending on the message.

The following example illustrates a client-side missing-license banner for {{ site.product }}.

{% if site.core %}
![Missing-license banner for Telerik UI for ASP.NET Core with a Start Free Trial button](../images/banner.png)
{% else %}
![Missing-license banner for Telerik UI for ASP.NET MVC with a Start Free Trial button](../images/banner-mvc.png)
{% endif %}

Clicking the x (**Close**) button closes the banner. For messages that support snoozing, the banner and the related watermark do not reappear on page reload until the snooze period, which is determined by the licensing package, ends. The browser remembers this choice in its `localStorage`, so clearing the site data resets it. Messages that do not support snoozing appear again on the next page load.

### Trial Notices

With a valid trial license, a dismissible notice banner without a watermark may appear on pages that use the components. The banner can display a badge with the remaining trial days, for example, `19d left`.

The following simulated example illustrates a client-side trial notice for {{ site.product }}.

{% if site.core %}
![Trial notice for Telerik UI for ASP.NET Core with a 19d left badge and a See Plans button](../images/trial-banner.png)
{% else %}
![Trial notice for Telerik UI for ASP.NET MVC with a 19d left badge and a See Plans button](../images/trial-banner-mvc.png)
{% endif %}

The message and available action vary with the trial stage. A trial notice does not indicate that license activation has failed.

## Build-Time Diagnostics

To obtain a detailed licensing build log, add `TelerikLicensingVerbosity` to a `PropertyGroup` in the project file (`.csproj`) of each project that uses the Telerik components:

```xml
<PropertyGroup>
  <TelerikLicensingVerbosity>diagnostic</TelerikLicensingVerbosity>
</PropertyGroup>
```

The available verbosity levels are:

* `quiet` or `q`&mdash;minimum detail.
* `verbose` or `v`&mdash;intermediate detail.
* `diagnostics`, `diagnostic`, `diag`, or `d`&mdash;maximum detail.

If the property is not set, the default output falls between `quiet` and `verbose`.

Clean and rebuild the project, then inspect the **Build** output in the Visual Studio **Output** window. Diagnostic output includes:

* The Telerik assemblies detected in the project and their versions.
* The locations and environment variables checked for a license key.
* The licenses found in the key and the validation results.
* The duration of the licensing MSBuild task.

The diagnostic section starts with `Resolve Telerik Products` and ends with `Resolve Telerik Products. Done`. The following example illustrates its output for an application that uses {{ site.product }}. The output varies with the application, target framework, environment, and license.

#### Telerik licensing build-time diagnostic log

{% if site.core %}
{% assign licensing_package = "Telerik.UI.for.AspNet.Core" %}
{% assign licensing_product_code = "UIASPCORE" %}
{% assign licensing_framework = "net8.0" %}
{% else %}
{% assign licensing_package = "Telerik.UI.for.AspNet.Mvc5" %}
{% assign licensing_product_code = "KENDOUIMVC" %}
{% assign licensing_framework = "net462" %}
{% endif %}

```text
Resolve Telerik Products.

  MSBuildProjectName=MyProjectName
  ...

  PackageReferences
  - {{ licensing_package }} *
  - Telerik.Licensing *
  ...

  Looking for Telerik product metadata in referenced assemblies
      ...

      Unique Products:
      - "{{ site.product }}" ...
      Found a total of 1 referenced Telerik products for {{ licensing_framework }}

  Provision Licensing
        Looking up license file...
        - EnvironmentVariablePath: TELERIK_LICENSE_PATH (NotAvailable)
        - EnvironmentVariable: TELERIK_LICENSE (NotAvailable)
        - EnvironmentVariable: KENDO_UI_LICENSE (NotAvailable)
        - RecursiveFilePath: C:\Projects\MyProjectName\telerik-license.txt (NotAvailable)
        - RecursiveFilePath: C:\Projects\MyProjectName\kendo-ui-license.txt (NotAvailable)
        ...
        - UserDirectory: C:\Users\Example\AppData\Roaming\Telerik\telerik-license.txt (LicenseFound)
        - UserDirectory: C:\Users\Example\AppData\Roaming\Telerik\kendo-ui-license.txt (Skip)

        LicenseKey
        - AUD: ...
        - UserId: ...
        - LicenseId: ...
        - IssuedAt: ...
        - Licenses
          0) Perpetual {{ licensing_product_code }}, expiration ..., type: 'perpetual'
          1) Subscription {{ licensing_product_code }}, expiration ..., type: 'subscription'
          2) Usage UserId: ..., LicenseId: ..., type: 'usage'

  License Resolution
        Messages
          - License OK for "{{ site.product }}" ...

        Licenses
          - License OK for "{{ site.product }}" ...

[Telerik and Kendo UI Licensing]
      Telerik and Kendo UI License Key found at: C:\Users\Example\AppData\Roaming\Telerik\telerik-license.txt (UserDirectory)
      License issued at ... to ...
[Telerik and Kendo UI Licensing]
      Your {{ site.product }} subscription is active. Expiration in 68 days.
Resolve Telerik Products. Done (00:00:00.1695430) for {{ licensing_framework }}
```

## Runtime Diagnostics

Runtime diagnostics are available starting with `Telerik.Licensing` version 1.6.24.

1. Install the `Telerik.Licensing` NuGet package version 1.6.24 or later. We recommend using the latest version.

1. To enable runtime diagnostics, call `Telerik.Licensing.TelerikLicensing.EnableDiagnostics()` as early as possible, before using {{ site.product }} components. Add the call to the application startup code:

{% if site.core %}
   In `Program.cs`, add the call before `WebApplication.CreateBuilder(args)`:
    ```csharp
    Telerik.Licensing.TelerikLicensing.EnableDiagnostics();
    ```
{% else %}
   In `Global.asax.cs`, add the call at the beginning of `Application_Start`, before `KendoMvc.Setup`:
    ```csharp
    Telerik.Licensing.TelerikLicensing.EnableDiagnostics();
    ```
{% endif %}

1. (Optional) If you call `TelerikLicensing.Register()`, do so after enabling diagnostics.

1. Collect the accumulated licensing diagnostics from `Telerik.Licensing.TelerikLicensing.Diagnostics` after loading a page that uses {{ site.product }} components:
{% if site.core %}
   Immediately after `var app = builder.Build();`, temporarily add middleware that writes the diagnostics to the application console after the home page request:
    ```csharp
    app.Use(async (context, next) =>
    {
        await next();

        if (context.Request.Path == "/")
        {
            System.Console.WriteLine(Telerik.Licensing.TelerikLicensing.Diagnostics);
        }
    });
    ```
   Run the application and open `/`. Check the application console or terminal after the page loads. If your components are on another page, change the path check accordingly.
{% else %}
   Temporarily add this method to the `MvcApplication` class to write the diagnostics to the Visual Studio Debug output after each request:
    ```csharp
    protected void Application_EndRequest()
    {
        var diagnostics = Telerik.Licensing.TelerikLicensing.Diagnostics;
        System.Diagnostics.Debug.WriteLine(diagnostics);
    }
    ```
   Run the application in Debug mode and open a page that uses {{ site.product }} components. Inspect **Output > Debug** after the page loads. You can also set a breakpoint on `Debug.WriteLine` and inspect `diagnostics`.
{% endif %}

Remove the diagnostic code and restart the application after the investigation.

## Error Messages

### No Telerik or Kendo UI product references detected in project (TKL001)

This error can occur when a project references `Telerik.Licensing`, but not any other Telerik packages. In this case, remove the `Telerik.Licensing` package from the project. If your scenario is different, [contact Technical Support](https://www.telerik.com/account/support-center).

### No Telerik and Kendo UI License file found (TKL002)

The error means that the license key is missing or not set up correctly. For example, the environment variable is not set, or [the license file may be located in the wrong place]({%slug installation_license_key_aspnetcore%}#manual-installation).

In a production application, a missing-license banner may prompt you to start a trial or configure an existing license key.

[Install a license key]({%slug installation_license_key_aspnetcore%}) again. Also, check how to [set up a license key in CI/CD environments]({%slug deployment_license_key_aspnetcore%}).

### Corrupted Telerik and Kendo UI License Key content (TKL003)

The license key is detected, but its value is invalid and cannot be decrypted. For example, if you have set a `TELERIK_LICENSE` environment variable through the Windows operating system's UI, then it may be truncated. In such cases, remove the environment variable and use a license key file instead.

Follow the [automatic]({%slug installation_license_key_aspnetcore%}#automatic-installation) or [manual]({%slug installation_license_key_aspnetcore%}#manual-installation) installation steps from scratch. Also, check how to [set up a license key in CI/CD environments]({%slug deployment_license_key_aspnetcore%}).

### Unable to locate licenses for all products (TKL004)

Your license is not valid for the detected product(s), because it doesn't include them.

{% if site.core %}
[Review the purchase options for {{ site.product }}](https://www.telerik.com/purchase/aspnet-core-ui). If you have already purchased the required license, then [update your license key]({%slug installation_license_key_aspnetcore%}#license-key-updates).
{% else %}
[Review the purchase options for {{ site.product }}](https://www.telerik.com/purchase/aspnet-mvc). If you have already purchased the required license, then [update your license key]({%slug installation_license_key_aspnetcore%}#license-key-updates).
{% endif %}

### {{ site.product }} is not listed in your current license file (TKL101)

Your license key does not include {{ site.product }}.

{% if site.core %}
[Review the purchase options for {{ site.product }}](https://www.telerik.com/purchase/aspnet-core-ui). If you have already purchased the required license, then [update your license key]({%slug installation_license_key_aspnetcore%}#license-key-updates).
{% else %}
[Review the purchase options for {{ site.product }}](https://www.telerik.com/purchase/aspnet-mvc). If you have already purchased the required license, then [update your license key]({%slug installation_license_key_aspnetcore%}#license-key-updates).
{% endif %}

### Your current license has expired (TKL102)

This error applies to perpetual licenses. It means that you are using a product version released outside the validity period of your license. To remove the error message, do either of the following:

* [Renew your license](https://www.telerik.com/account/your-licenses) and then [update your license key]({%slug installation_license_key_aspnetcore%}#license-key-updates).
* Use a {{ site.product }} version that was released within the subscription period of your perpetual license.

### Your subscription has expired (TKL103, TKL104)

This error applies to subscription licenses. [Renew your subscription](https://www.telerik.com/account/your-licenses) and then [update your license key]({%slug installation_license_key_aspnetcore%}#license-key-updates).

### Your trial expired (TKL105)

{% if site.core %}
[Purchase a commercial license to continue using {{ site.product }}](https://www.telerik.com/purchase/aspnet-core-ui).
{% else %}
[Purchase a commercial license to continue using {{ site.product }}](https://www.telerik.com/purchase/aspnet-mvc).
{% endif %}

### License key is installed but the banner and watermark do not disappear

This is a known issue in version {{ site.product }} 2025.1.211 in scenarios related to deferring the initialization of the components, and in editing scenarios.

The following workaround can be applied to remove the banner and watermark.

1. Go to the [License Keys page](https://www.telerik.com/account/your-licenses/license-keys) in your Telerik account.
2. Click **View Script Keys**.
3. In the dialog, select **Progress Kendo UI for jQuery**.
4. Copy the JavaScript code snippet into a new file, for example, `telerik-license.js`.
5. Save the file using ASCII or UTF-8 encoding.

{% if site.core %}
6. Add the script file to your project, for example, in the `wwwroot\js` folder.
7. Add the file as a script reference right after the `kendo.aspnetmvc.min.js` reference or the Kendo UI scripts you are using.

```html
<script src="https://cdn.jsdelivr.net/npm/@progress/kendo-ui@2024.4.1112/umd/kendo.all.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@progress/kendo-ui@2024.4.1112/umd/kendo.aspnetmvc.min.js"></script>
<script src="~/js/telerik-license.js"></script>

<!-- Rest of the HTML -->
```
{% else %}
6. Add the script file to your project, for example, in the `Scripts` folder.
7. Add the file as a script reference right after the `kendo.aspnetmvc.min.js` reference or the Kendo UI scripts you are using.

```html
<script src="https://cdn.jsdelivr.net/npm/@progress/kendo-ui@2024.4.1112/umd/kendo.all.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@progress/kendo-ui@2024.4.1112/umd/kendo.aspnetmvc.min.js"></script>
<script src="~/Scripts/telerik-license.js"></script>

<!-- Rest of the HTML -->
```
{% endif %}

This issue can also be caused by referencing different versions of the `Kendo.Mvc.dll` and the required Kendo UI JavaScript files. Ensure that the `Kendo.Mvc.dll` and the required client-side resources referenced in the project have an identical version, for example, 2025.1.211.

{% if site.mvc %}
### Could not load file or assembly 'Telerik.Licensing.Runtime'

If you experience the error *"The located assembly's manifest definition does not match the assembly reference."* use the following assembly redirect:

```
    <dependentAssembly>
        <assemblyIdentity name="Telerik.Licensing.Runtime" publicKeyToken="98bb5b04e55c09ef" culture="neutral" />
        <bindingRedirect oldVersion="0.0.0.0-<latest version of Telerik.Licensing package>" newVersion="<latest version of Telerik.Licensing package>" />
    </dependentAssembly>
```
{% endif %}

### Your Deployed Application Shows a Banner and a Watermark

Ensure that you have set up an environment variable by following the steps from the [Use License Keys in CI/CD]({%slug deployment_license_key_aspnetcore%}) article.

Alternatively, if you have included the telerik-license.txt file into the project and the project is under source control, add the license file under source control as well.


## See Also

* [Download and Install License Key]({%slug installation_license_key_aspnetcore%})
* [Licensing FAQ]({%slug licensing-faq%})
* [Use License Keys in CI/CD]({%slug deployment_license_key_aspnetcore%})
