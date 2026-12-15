import { destroyListBox, createListBox, createListBoxWithToolbar } from "../../helpers/unit/listbox-utils.js";
import { spy } from "../../helpers/unit/stub.js";

let ListBox = kendo.ui.ListBox;
let div;
let listbox;
let REMOVE = "remove";

describe("ListBox initialization", function() {
    beforeEach(function() {
        div = $("<select />").appendTo(Mocha.fixture);
    });
    afterEach(function() {
        destroyListBox(listbox);
        kendo.destroy(Mocha.fixture);
    });

    it("renders toolbar messages as attribute text", function() {
        let label = "' onmouseover='void(0)";
        listbox = new ListBox(div, {
            toolbar: { tools: ["moveUp"] },
            messages: { tools: { moveUp: label } }
        });
        let button = listbox.wrapper.find("[data-command=moveUp]");

        assert.equal(button.attr("title"), label);
        assert.equal(button.attr("aria-label"), label);
        assert.isUndefined(button.attr("onmouseover"));
    });

    it("ListBox attaches a listbox object to a target", function() {
        listbox = new ListBox(div);
        assert.isOk(div.data("kendoListBox") instanceof ListBox);
    });

    it("should add k-listbox class to wrapper", function() {
        listbox = new ListBox(div);

        assert.equal(listbox.wrapper.hasClass("k-listbox"), true);
    });

    it("Has selectedable on", function() {
        listbox = new ListBox(div, {
            selectable: true
        });

        assert.isOk(listbox.selectable instanceof kendo.ui.Selectable);
    });

    it("Selectable is always on", function() {
        listbox = new ListBox(div, {
            selectable: false
        });

        assert.isOk(listbox.selectable instanceof kendo.ui.Selectable);
    });

    it("selectable should be destroyed on widget destroy", function() {
        listbox = new ListBox(div);
        let destroySpy = spy(listbox.selectable, "destroy");

        listbox.destroy();

        assert.equal(destroySpy.calls("destroy"), 1);
        assert.equal(listbox.selectable, null);
    });
});

describe("ListBox initialization", function() {
    beforeEach(function() {
    });
    afterEach(function() {
        destroyListBox(listbox);
        kendo.destroy(Mocha.fixture);
    });

    it("toolbar is destroyed on widget destroy", function() {
        listbox = createListBoxWithToolbar();
        let destroySpy = spy(listbox.toolbar, "destroy");

        listbox.destroy();

        assert.equal(destroySpy.calls("destroy"), 1);
        assert.equal(listbox.toolbar, null);
    });

    it("toolbar cannot be initialized without tools", function() {
        listbox = createListBox();

        assert.equal(listbox.toolbar, undefined);
    });

    it("toolbar cannot be initialized with empty list of tools", function() {
        listbox = createListBox({
            toolbar: {
                tools: []
            }
        });

        assert.equal(listbox.toolbar, undefined);
    });

    it("toolbar is configured with default settings", function() {
        listbox = createListBox();

        assert.deepEqual(listbox.options.toolbar, { position: "right", tools: [] });
    });

    it("tollbar should render tool elements", function() {
        listbox = createListBoxWithToolbar({
            toolbar: {
                position: "left",
                tools: [REMOVE]
            }
        });

        assert.equal(listbox.toolbar.element.find("button.k-button").length, 1);
        assert.equal(listbox.toolbar.element.find("button.k-button").data("command"), REMOVE);
    });

    it("tollbar with position left should add k-listbox-actions-left class", function() {
        listbox = createListBoxWithToolbar({
            toolbar: {
                position: "left",
                tools: [REMOVE]
            }
        });

        assert.equal(listbox.wrapper.hasClass("k-listbox-actions-left"), true);
    });

    it("tollbar with position right should add k-listbox-actions-right class", function() {
        listbox = createListBoxWithToolbar({
            toolbar: {
                position: "right",
                tools: [REMOVE]
            }
        });

        assert.equal(listbox.wrapper.hasClass("k-listbox-actions-right"), true);
    });

    it("tollbar with position top should add k-listbox-actions-top class", function() {
        listbox = createListBoxWithToolbar({
            toolbar: {
                position: "top",
                tools: [REMOVE]
            }
        });

        assert.equal(listbox.wrapper.hasClass("k-listbox-actions-top"), true);
    });

    it("tollbar with position bottom should add k-listbox-actions-bottom class", function() {
        listbox = createListBoxWithToolbar({
            toolbar: {
                position: "bottom",
                tools: [REMOVE]
            }
        });

        assert.equal(listbox.wrapper.hasClass("k-listbox-actions-bottom"), true);
    });

    it("tollbar element is inserted before list when position is left", function() {
        listbox = createListBoxWithToolbar({
            toolbar: {
                position: "left",
                tools: [REMOVE]
            }
        });

        assert.equal(listbox.wrapper.find(".k-list-scroller").prev()[0], listbox.toolbar.element[0]);
    });

    it("tollbar element is inserted before list when position is right", function() {
        listbox = createListBoxWithToolbar({
            toolbar: {
                position: "right",
                tools: [REMOVE]
            }
        });

        assert.equal(listbox.wrapper.find(".k-list-scroller").prev()[0], listbox.toolbar.element[0]);
    });

    it("when providing a template function the rendered content is wrapped in a li element", function() {
        listbox = createListBox({
            template: kendo.template(({ text }) => `<div>${kendo.htmlEncode(text)}</div>`)
        });

        assert.equal(listbox.items().first().prop('nodeName').toLowerCase(), "li");
        assert.equal(listbox.items().first().find("span").html(), "<div>item1</div>");
    });

    it("when providing a template string the rendered content is wrapped in a li element", function() {
        listbox = createListBox({
            template: ({ text }) => `<div>${kendo.htmlEncode(text)}</div>`
        });

        assert.equal(listbox.items().first().prop('nodeName').toLowerCase(), "li");
        assert.equal(listbox.items().first().find("span").html(), "<div>item1</div>");
    });

    it("encoding is performed when no template is supplemented with dataSource", function() {
        let markup = "<img src=x onerror=\"alert(1)\">";
        listbox = createListBox({
            dataTextField: "name",
            dataValueField: "name",
            dataSource: [
                { name: markup }
            ]
        });

        assert.equal(listbox.items().first().find("img").length, 0);
    })

    it("encoding is not performed when a template is supplemented with dataSource", function() {
        let markup = "<img src=x onerror=\"alert(1)\">";
        listbox = createListBox({
            dataTextField: "name",
            dataValueField: "name",
            template: ({ name }) => name,
            dataSource: [
                { name: markup }
            ]
        });

        assert.equal(listbox.items().first().find("img").length, 1);
    })
});
