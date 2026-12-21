import '@progress/kendo-ui/src/kendo.treeview.js';

export function buildDeepTree(depth) {
    if (depth === 0) {
        return { text: "leaf-" + depth, items: [] };
    }
    return { text: "node-" + depth, items: [buildDeepTree(depth - 1)] };
}

export function buildDeepCheckboxTree(depth) {
    if (depth === 0) {
        return {
            text: "leaf-parent", items: [
                { text: "checked-leaf", checked: true },
                { text: "unchecked-leaf" }
            ]
        };
    }
    return { text: "node-" + depth, items: [buildDeepCheckboxTree(depth - 1)] };
}

export function buildChain(depth) {
    if (depth === 0) {
        return { text: "target", items: [] };
    }
    return { text: "chain-" + depth, items: [buildChain(depth - 1)] };
}

export const TreeViewHelpers = {
    fromOptions: function(treeviewOptions, options) {
        let container = Mocha.fixture;

        options = options || {};

        if (options.rtl) {
            container = $("<div class='k-rtl' />").appendTo(container);
        }

        return TreeViewHelpers.fromHtml("<div />", treeviewOptions, container);
    },

    fromHtml: function(html, options, container) {
        container = container || Mocha.fixture;

        let treeview = $(html).appendTo(container).kendoTreeView(options);

        return treeview;
    },

    getTreeViewObject: function(treeview) {
        return treeview.data("kendoTreeView");
    },

    destroy: function() {
        kendo.destroy(Mocha.fixture);
        delete window.treeview;
        delete window.treeviewObject;
    }
};