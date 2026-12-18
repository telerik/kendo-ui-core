---
title: Model Binding
page_title: Model Binding
description: "Implement model binding in the Telerik UI RadioButton for {{ site.framework }}."
components: ["radiobutton"]
previous_url: /helpers/navigation/radiobutton/model-binding
slug: modelbinding_radiobutton_aspnetcore
position: 5
---

# Model Binding

You can bind a Telerik UI RadioButton to a model.

1. Create a new action method and pass the instance of the model to the View.

    ```C#
    public class RadioButtonModel
    {
        public bool IAgreeProp { get; set; }
    }

    public partial class ButtonController : Controller
    {
        public ActionResult RadioButton()
        {
            RadioButtonModel myModel = new RadioButtonModel() { IAgreeProp = false };
            return View(myModel);
        }
    }
    ```

1. Make your view strongly typed.

        @model Kendo.Mvc.Examples.Controllers.RadioButtonModel

1. Add two RadioButtons and set the Boolean values for the checked state through the `.Value` setting. The matched Boolean value from model will define the initial checked state.

    The following example demonstrates how the radio button with the **I Disagree** label will be checked because its false value matches the model value.

    ```HtmlHelper
        @(Html.Kendo().RadioButtonFor(m => m.IAgreeProp).Label("I Agree").Value(true))
        @(Html.Kendo().RadioButtonFor(m => m.IAgreeProp).Label("I Disagree").Value(false))
    ```
    {% if site.core %}
    ```TagHelper
        <kendo-radiobutton name="IAgreeProp" label="I Agree" value="true"></kendo-radiobutton>
        <kendo-radiobutton name="IAgreeProp" label="I Disagree" value="false"></kendo-radiobutton>
    ```
    {% endif %}
    
## See Also

* [RadioButton Server-Side API](/api/kendo.mvc.ui.fluent/radiobuttonbuilder)
* [RadioButtonBuilder Server-Side API]({{ site.product_url }}/documentation/api/kendo/mvc/ui/fluent/radiobuttonbuilder)
