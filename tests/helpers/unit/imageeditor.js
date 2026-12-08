export function loadEditor(ImageEditor, element, imageUrl, options) {
    return new Promise(function(resolve, reject) {
        let editor = new ImageEditor(element, $.extend({
            imageUrl: imageUrl,
            imageRendered: function() {
                resolve(editor);
            },
            error: function(e) {
                reject(e.error || new Error("image load failed"));
            }
        }, options));
    });
}

export function imageDataUrl(width, height) {
    let canvas = document.createElement("canvas");
    let ctx = canvas.getContext("2d");

    canvas.width = width;
    canvas.height = height;
    ctx.fillStyle = "#3366cc";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#cc6633";
    ctx.fillRect(0, 0, width / 2, height / 2);

    return canvas.toDataURL("image/png");
}

export function imageBlob(width, height) {
    let parts = imageDataUrl(width, height).split(",");
    let binary = atob(parts[1]);
    let bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }

    return new Blob([bytes], { type: "image/png" });
}

export function settle(ms) {
    return new Promise(function(resolve) {
        setTimeout(resolve, ms || 50);
    });
}

export async function waitFor(condition, timeout) {
    let end = Date.now() + (timeout || 2000);

    while (!condition() && Date.now() < end) {
        await settle(16);
    }
}

export function canvasPoint(editor, nx, ny) {
    let rect = editor.getCanvasElement().getBoundingClientRect();
    return {
        x: rect.left + rect.width * nx,
        y: rect.top + rect.height * ny
    };
}

function targetAt(editor, point) {
    let hit = document.elementFromPoint(point.x, point.y);
    return hit && $.contains(editor.wrapper[0], hit) ? hit : editor.getCanvasElement();
}

export function dispatchPointer(target, type, point, extra) {
    let event = new PointerEvent(type, $.extend({
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
        button: 0,
        buttons: type === "pointerup" ? 0 : 1,
        clientX: point.x,
        clientY: point.y
    }, extra));
    target.dispatchEvent(event);
    return event;
}

export async function dragOnCanvas(editor, from, to, startTarget) {
    editor.getCanvasElement().scrollIntoView({ block: "center", inline: "center" });
    let start = canvasPoint(editor, from[0], from[1]);
    let end = canvasPoint(editor, to[0], to[1]);
    let down = startTarget || targetAt(editor, start);
    let steps = 4;

    dispatchPointer(down, "pointerdown", start);
    for (let i = 1; i <= steps; i++) {
        let point = {
            x: start.x + (end.x - start.x) * i / steps,
            y: start.y + (end.y - start.y) * i / steps
        };
        dispatchPointer(targetAt(editor, point), "pointermove", point);
    }
    dispatchPointer(targetAt(editor, end), "pointerup", end);
    await settle();
}

export async function dragElementBy(editor, element, nx, ny) {
    let canvasRect = editor.getCanvasElement().getBoundingClientRect();
    let rect = element.getBoundingClientRect();
    let start = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    let end = { x: start.x + canvasRect.width * nx, y: start.y + canvasRect.height * ny };
    let steps = 4;

    dispatchPointer(element, "pointerdown", start);
    for (let i = 1; i <= steps; i++) {
        let point = {
            x: start.x + (end.x - start.x) * i / steps,
            y: start.y + (end.y - start.y) * i / steps
        };
        dispatchPointer(targetAt(editor, point), "pointermove", point);
    }
    dispatchPointer(targetAt(editor, end), "pointerup", end);
    await settle();
}

export async function clickOnCanvas(editor, nx, ny) {
    editor.getCanvasElement().scrollIntoView({ block: "center", inline: "center" });
    let point = canvasPoint(editor, nx, ny);
    let target = targetAt(editor, point);

    dispatchPointer(target, "pointerdown", point);
    dispatchPointer(target, "pointerup", point);
    target.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, clientX: point.x, clientY: point.y }));
    await settle();
}

export async function addEngineShape(editor, rect, shape) {
    await editor.engine.executeCommand("addShape", { shape: shape || "rectangle", rect: rect });
    editor.engine.clearSelection();
    await settle();
    let annotations = editor.engine.state.annotations;
    return annotations[annotations.length - 1];
}

export function engineAnnotation(editor, id) {
    return editor.engine.state.annotations.find(function(item) { return item.id === id; });
}

export function pressKey(target, init) {
    let event = new KeyboardEvent("keydown", $.extend({ bubbles: true, cancelable: true }, init));
    target.dispatchEvent(event);
    return event;
}

export function pressKeyCode(target, key, keyCode) {
    let event = new KeyboardEvent("keydown", { key: key, bubbles: true, cancelable: true });
    Object.defineProperty(event, "keyCode", { value: keyCode });
    Object.defineProperty(event, "which", { value: keyCode });
    target.dispatchEvent(event);
    return event;
}

export function wheelOnCanvas(editor, init) {
    let event = new WheelEvent("wheel", $.extend({ bubbles: true, cancelable: true, deltaMode: 0 }, init));
    editor.getCanvasElement().dispatchEvent(event);
    return event;
}

export function spyMethod(target, name, impl) {
    let original = target[name];
    let calls = [];
    target[name] = function() {
        calls.push(Array.prototype.slice.call(arguments));
        return (impl || original).apply(target, arguments);
    };
    calls.restore = function() {
        target[name] = original;
    };
    return calls;
}

export function effectiveExportSettings(editor, settings) {
    return $.extend({}, editor.engine.state.exportSettings, settings || {});
}

export async function openExportDialog(editor) {
    editor.executeCommand({ command: "ExportImageEditorCommand" });
    await settle();
    return editor.exportDialog.wrapper;
}

export function formatInput(dialogElement, format) {
    return dialogElement.find(`input[value='${format}'], input[value='image/${format}'], [data-format='${format}'], [data-format='image/${format}']`);
}

export async function doubleClickOnCanvas(editor, nx, ny) {
    editor.getCanvasElement().scrollIntoView({ block: "center", inline: "center" });
    let point = canvasPoint(editor, nx, ny);
    let target = targetAt(editor, point);

    target.dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true, clientX: point.x, clientY: point.y }));
    await settle();
}

export function hasIcon(element, name) {
    return $(element).find(".k-svg-i-" + name + ", .k-i-" + name).length > 0;
}

export function isDisabled(element) {
    let el = $(element);
    return el.is(":disabled") || el.closest(".k-disabled, [aria-disabled='true']").length > 0;
}

export function fieldDisabled(field) {
    let controls = $(field).find("button, input, .k-draghandle").toArray();
    return controls.length > 0 && controls.every(isDisabled);
}

export function labelText(label) {
    let clone = $(label).clone();
    clone.find(".k-label-optional, .k-field-info").remove();
    return clone.text().trim();
}

export function paneElement(editor) {
    return editor.paneWrapper.children(".k-imageeditor-pane");
}

export function paneTitle(editor) {
    return editor.paneWrapper.find(".k-imageeditor-pane-title").text().trim();
}

export function paneLabels(editor) {
    return editor.paneWrapper.find(".k-imageeditor-pane-content .k-form-label").map(function() {
        return labelText(this);
    }).get();
}

export function paneField(editor, label) {
    return editor.paneWrapper.find(".k-imageeditor-pane-content .k-form-field").filter(function() {
        return labelText($(this).children(".k-form-label").first()) === label;
    }).first();
}

export function paneFooterButton(editor, action) {
    return editor.paneWrapper.find(".k-imageeditor-pane-footer [data-action='" + action + "']");
}

export function paneCloseButton(editor) {
    return editor.paneWrapper.find(".k-imageeditor-pane-header [data-action='cancel']");
}

export function buttonLabels(container) {
    return $(container).find(".k-button").map(function() {
        return $(this).attr("aria-label");
    }).get();
}

export function kendoWidget(container, name) {
    let found = null;

    $(container).find("*").addBack().each(function() {
        found = $(this).data(name) || null;
        return !found;
    });

    return found;
}

export function changeWidget(widget, value) {
    widget.value(value);
    widget.trigger("change", { value: value });
}

export function selectDropDownText(dropdown, text) {
    let field = dropdown.options.dataTextField;

    dropdown.select(function(item) {
        return (field ? item[field] : item) === text;
    });
    dropdown.trigger("change");
}

export function sidebarTool(editor, name) {
    return editor.sidebarItems.find(".k-button[data-options='" + name + "']");
}

export async function clickSidebarTool(editor, name) {
    sidebarTool(editor, name).trigger("click");
    await settle();
}

export function segmentedButton(editor, text) {
    return editor.paneWrapper.find(".k-segmented-control .k-segmented-control-button").filter(function() {
        return $(this).find(".k-segmented-control-button-text").text().trim() === text;
    });
}

export function optionTiles(editor) {
    return editor.paneWrapper.find(".k-imageeditor-option-preview");
}

export function optionTile(editor, label) {
    return optionTiles(editor).filter(function() {
        return $(this).find(".k-imageeditor-option-label").text().trim() === label;
    });
}

export function visiblePaneLabels(editor) {
    return editor.paneWrapper.find(".k-imageeditor-pane-content .k-form-field:visible").children(".k-form-label").map(function() {
        return labelText(this);
    }).get();
}

export function rowEditors(field) {
    let row = $(field).find(".k-imageeditor-field-row, .k-imageeditor-adjustment-editor").first();

    return {
        row: row,
        slider: row.find(".k-slider").length ? kendoWidget(row.find(".k-slider"), "kendoSlider") : null,
        numeric: row.find(".k-numerictextbox").length ? kendoWidget(row.find(".k-numerictextbox"), "kendoNumericTextBox") : null
    };
}

export function numericByLabel(container, label) {
    let wrapper = $(container).find(".k-numerictextbox").filter(function() {
        return $(this).find("input[aria-label='" + label + "']").length > 0;
    }).first();

    return wrapper.length ? kendoWidget(wrapper, "kendoNumericTextBox") : null;
}

export function numericText(widget) {
    return widget.wrapper.find("input:visible").first().val();
}

export function radioItem(container, label) {
    return $(container).find(".k-radio-list-item").filter(function() {
        return $(this).find(".k-radio-label").text().trim() === label;
    }).find("input.k-radio");
}

export function previewTiles(editor) {
    return editor.paneWrapper.find(".k-imageeditor-option-grid .k-imageeditor-option-preview");
}

export function previewTile(editor, label) {
    return previewTiles(editor).filter(function() {
        return $(this).attr("aria-label") === label;
    });
}

export function selectedPreviewTiles(editor) {
    return previewTiles(editor).filter(".k-selected").map(function() {
        return $(this).attr("aria-label");
    }).get();
}

export async function clickPaneFooter(editor, action) {
    paneFooterButton(editor, action).trigger("click");
    await settle();
}

export function paneFooterState(editor) {
    let reset = paneFooterButton(editor, "reset");
    let confirm = paneFooterButton(editor, "confirm");

    return {
        reset: reset.text().trim(),
        confirm: confirm.text().trim(),
        disabled: [reset, confirm].map(function(button) {
            return button.prop("disabled") === true && button.hasClass("k-disabled");
        })
    };
}

export function paneFieldButton(editor, label, ariaLabel) {
    return paneField(editor, label).find(".k-button[aria-label='" + ariaLabel + "']");
}

export function pressedStates(container) {
    return $(container).find(".k-button").map(function() {
        return $(this).attr("aria-pressed");
    }).get();
}

export function dataTexts(widget) {
    let field = widget.options.dataTextField;

    return widget.dataSource.data().toJSON().map(function(item) {
        return field ? item[field] : item;
    });
}

export function floatingToolButton(editor, label) {
    return editor.floatingToolBar.element.find(".k-button[aria-label='" + label + "']").first();
}

export function dialogByTitle(title) {
    return $(".k-dialog").filter(function() {
        return $(this).find(".k-dialog-title, .k-window-title").first().text().trim() === title;
    });
}

export async function clickDialogAction(title, text) {
    dialogByTitle(title).find(".k-dialog-actions .k-button").filter(function() {
        return $(this).text().trim() === text;
    }).trigger("click");
    await settle();
}

export function destroyDialogs() {
    $(".k-dialog").each(function() {
        let content = $(this).find(".k-dialog-content, .k-window-content").first();
        let dialog = content.data("kendoDialog");

        if (dialog) {
            dialog.destroy();
        }
        $(this).remove();
    });
    $(".k-overlay").remove();
}

export function trackEngine(editor) {
    let engine = editor.engine;
    let log = {
        executed: [],
        previewed: [],
        commits: 0,
        cancels: 0,
        changes: []
    };

    let executeCommand = engine.executeCommand;
    engine.executeCommand = function(name, args) {
        log.executed.push({ name: name, args: args });
        return executeCommand.apply(engine, arguments);
    };

    let previewCommand = engine.previewCommand;
    engine.previewCommand = function(name, args) {
        log.previewed.push({ name: name, args: args });
        return previewCommand.apply(engine, arguments);
    };

    let commitPreview = engine.commitPreview;
    engine.commitPreview = function() {
        log.commits += 1;
        return commitPreview.apply(engine, arguments);
    };

    let cancelPreview = engine.cancelPreview;
    engine.cancelPreview = function() {
        log.cancels += 1;
        return cancelPreview.apply(engine, arguments);
    };

    editor.bind("change", function(e) {
        log.changes.push({ reason: e.reason, command: e.command });
    });

    log.executedNames = function() {
        return log.executed.map(function(item) { return item.name; });
    };

    log.previewedNames = function() {
        return log.previewed.map(function(item) { return item.name; });
    };

    log.historyNames = function() {
        return engine.history.map(function(record) { return record.name; });
    };

    return log;
}
