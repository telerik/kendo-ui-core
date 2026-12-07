---
title: Enabling Update Button After Server-Side Validation in UI for ASP.NET MVC Grid Popup Editor
description: Learn how to enable the Update button in the UI for ASP.NET MVC Grid's Popup Editor after server-side validation clears and ensure smooth validation handling.
type: how-to
page_title: Fix Disabled Update Button After Server Validation in Kendo UI Grid Popup
meta_title: Fix Disabled Update Button After Server Validation in Kendo UI Grid Popup
slug: enable-update-button-after-server-validation-mvc-grid
tags: grid, ui for asp.net mvc, popup editor, validation, update button
res_type: kb
ticketid: 1720879
---

## Environment
<table>
<tbody>
<tr>
<td> Product </td>
<td> Grid for UI for ASP.NET MVC </td>
</tr>
<tr>
<td> Version </td>
<td> 2026.3.811 </td>
</tr>
</tbody>
</table>

## Description

When using the Kendo UI for ASP.NET MVC Grid with a [Popup Editing](https://docs.telerik.com/aspnet-mvc/html-helpers/data-management/grid/editing/popup) mode, the Update button can remain disabled if a server-side validation error occurs and then clears after being corrected. This happens when client-side validation is implemented using the `RemoteAttribute` and server-side validation is done using the `IValidatableObject.Validate()` method.

This knowledge base article also answers the following questions:
- How to keep the Kendo UI Grid popup editor open after a server-side validation failure?
- How to re-enable the Update button in the Kendo UI Grid popup after correcting validation errors?
- How to integrate server-side and client-side validation in the Kendo UI Grid popup editor?

## Solution

To address this issue, follow these steps: 

1. **Handle the DataSource's `Error` Event**  
   Use the `Error` event to keep the popup editor open and display validation errors when the server-side validation fails. Use the `dataBinding` event to prevent the popup from closing.

2. **Enable or Disable the Update Button**  
   Use JavaScript to manage the state of the Update button based on the server's validation response. Toggle the `k-disabled` class on the Update button to enable or disable it.

3. **Implement Live Validation**  
   Start live validation by re-validating the form on the server whenever the user edits a field. This ensures that the validation summary and Update button state are always up-to-date.

Here is a complete implementation:

### JavaScript Functions

```javascript
var validationUrl = "@Url.Action('TaskItems_Validate', 'Home')";
var liveValidationTimer = null;
var liveValidationRequestId = 0;

function getValidationSummary() {
    var grid = $("#taskItemsGrid").data("kendoGrid");
    return grid && grid.editable ? grid.editable.element.find(".validation-summary") : $();
}

function showValidationErrors(editor, messages) {
    var summary = editor.find(".validation-summary");
    var list = summary.find(".validation-list").empty();

    messages.forEach(function(message) {
        list.append($("<li></li>").text(message));
    });

    summary.toggle(messages.length > 0);
}

function setPopupUpdateEnabled(editor, enabled) {
    var container = editor.closest(".k-window");
    if (!container.length) {
        container = editor.parent();
    }

    container.find("[ref-update-button], .k-grid-update")
        .toggleClass("k-disabled", !enabled)
        .attr("aria-disabled", !enabled);
}

function stopLiveValidation() {
    clearTimeout(liveValidationTimer);
    liveValidationRequestId++;
}

function startLiveValidation(editor) {
    editor.off(".liveValidation").on("input.liveValidation change.liveValidation", function() {
        clearTimeout(liveValidationTimer);
        liveValidationTimer = setTimeout(function () {
            validateOnServer(editor);
        }, 300);
    });
}

function validateOnServer(editor) {
    var requestId = ++liveValidationRequestId;

    $.post(validationUrl, {
        Title: editor.find("input[name='Title']").val(),
        IsApproved: editor.find("input[name='IsApproved']").is(":checked")
    }).done(function(result) {
        if (requestId !== liveValidationRequestId || !$.contains(document.documentElement, editor[0])) {
            return;
        }

        showValidationErrors(editor, result.Errors);
        setPopupUpdateEnabled(editor, result.IsValid);
    }).fail(function() {
        if (requestId === liveValidationRequestId) {
            setPopupUpdateEnabled(editor, true);
        }
    });
}

function onSave() {
    stopLiveValidation();
    var summary = getValidationSummary();
    summary.find(".validation-list").empty();
    summary.hide();
}

function onError(e) {
    if (!e.errors) {
        return;
    }

    var grid = $("#taskItemsGrid").data("kendoGrid");
    grid.one("dataBinding", function(e) {
        e.preventDefault();
    });

    if (!grid.editable) {
        return;
    }

    var messages = [];
    $.each(e.errors, function(_, fieldErrors) {
        fieldErrors.errors.forEach(function(message) {
            messages.push(message);
        });
    });

    var editor = grid.editable.element;
    showValidationErrors(editor, messages);
    startLiveValidation(editor);
}
```

### Grid Configuration

```html
@(Html.Kendo().Grid<TaskItemViewModel>()
    .Name("taskItemsGrid")
    .Columns(columns =>
    {
        columns.Bound(t => t.Title);
        columns.Bound(t => t.IsApproved).Width(150);
        columns.Command(command =>
        {
            command.Edit();
            command.Destroy();
        }).Width(200);
    })
    .ToolBar(toolbar => toolbar.Create())
    .Editable(editable => editable
        .Mode(GridEditMode.PopUp)
        .TemplateName("TaskItemPopup"))
    .Pageable()
    .Sortable()
    .Events(events =>
    {
        events.Save("onSave");
        events.Error("onError");
    })
    .DataSource(dataSource => dataSource
        .Ajax()
        .PageSize(10)
        .ServerOperation(true)
        .Model(model =>
        {
            model.Id(t => t.Id);
            model.Field(t => t.Id).Editable(false);
        })
        .Read(read => read.Action("TaskItems_Read", "Home"))
        .Create(create => create.Action("TaskItems_Create", "Home"))
        .Update(update => update.Action("TaskItems_Update", "Home"))
        .Destroy(destroy => destroy.Action("TaskItems_Destroy", "Home"))
    )
)
```

### Validation Summary in Editor Template

```html
<div class="validation-summary" style="display: none;">
    <ul class="validation-list"></ul>
</div>
```

## See Also
- [Kendo UI for ASP.NET MVC Grid Documentation](https://docs.telerik.com/aspnet-mvc/html-helpers/data-management/grid/overview)
- [Popup Editing in Kendo UI Grid](https://docs.telerik.com/aspnet-mvc/html-helpers/data-management/grid/editing/popup)
