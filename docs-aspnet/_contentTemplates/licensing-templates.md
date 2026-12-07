#license-key-version

>tip Starting with {{ site.product }} 2025 Q1 release, you must activate the UI components by providing a license key file. Previous versions require a [script key]({%slug installation_legacy_licensing_aspnetcore%}) instead of a license key file.

#end

#license-key-update-whenever

>tip Update your license key [whenever you renew or purchase a new Telerik license]({%slug installation_license_key_aspnetcore%}#license-key-updates).

#end

#license-key-manual-steps

To download and install your Telerik license key:

1. Go to the <a href="https://www.telerik.com/account/your-licenses/license-keys" target="_blank">License Keys page</a> in your Telerik account.
1. Select the **Manual Setup** tab and click **Set Up License Key**.
1. In the dialog, click **Download License Key**.
1. Save the `telerik-license.txt` file to:
    * (on Windows) `%AppData%\Telerik\telerik-license.txt`, for example, `C:\Users\...\AppData\Roaming\Telerik\telerik-license.txt`
    * (on Mac or Linux) `~/.telerik/telerik-license.txt`, for example, `/Users/.../.telerik/telerik-license.txt`

This will make the license key available to all Telerik .NET apps that you develop on your local machine.

#end

#license-key-know-more-link

The [Telerik License Key]({%slug installation_license_key_aspnetcore%}) article provides additional details on installing and updating your Telerik license key in different scenarios. [Automatic license key maintenance]({%slug installation_license_key_aspnetcore%}#automatic-installation) is more effective and recommended in the long run.

#end

#ci-cd-support

> The deployment articles in this documentation provide general guidance and fundamentals. Telerik does not provide technical support for setting up CI/CD environments or application publishing infrastructure, except for questions about [using Telerik license keys]({%slug deployment_license_key_aspnetcore%}).

#end