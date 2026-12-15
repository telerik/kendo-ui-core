import '@progress/kendo-ui/src/kendo.core.js';

describe("kendo.ui.progress", function() {
    it("renders the loading message as text", function() {
        let div = $("<div>").appendTo(Mocha.fixture);
        let original = kendo.ui.progress.messages.loading;
        let message = "<img src=x onerror=void(0)>";

        try {
            kendo.ui.progress.messages.loading = message;
            kendo.ui.progress(div, true);
            assert.equal(div.find(".k-loading-text").text(), message);
            assert.equal(div.find("img").length, 0);
        } finally {
            kendo.ui.progress.messages.loading = original;
            kendo.ui.progress(div, false);
        }
    });

    it("has proper role", function() {
        let div = $("<div>");

        Mocha.fixture.append(div);

        kendo.ui.progress(div, true);

        assert.equal($(".k-loading-text").attr("role"), "alert");
    });

    it("has aria-live='polite'", function() {
        let div = $("<div>");

        Mocha.fixture.append(div);

        kendo.ui.progress(div, true);

        assert.equal($(".k-loading-text").attr("aria-live"), "polite");
    });
});
