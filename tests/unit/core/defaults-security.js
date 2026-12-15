import '@progress/kendo-ui/src/kendo.core.js';

describe("global defaults security", function() {
    it("rejects prototype paths without modifying Object.prototype", function() {
        try {
            assert.throws(function() {
                kendo.setDefaults("__proto__.kendoSecurityTest", true);
            });
            assert.isUndefined({}.kendoSecurityTest);
        } finally {
            delete Object.prototype.kendoSecurityTest;
        }
    });

    it("rejects constructor prototype paths", function() {
        assert.throws(function() {
            kendo.setDefaults("constructor.prototype.kendoSecurityTest", true);
        });
        assert.isUndefined({}.kendoSecurityTest);
    });

    it("still sets and merges ordinary nested defaults", function() {
        kendo.setDefaults("securityTest.component", { first: 1 });
        kendo.setDefaults("securityTest.component", { second: 2 });
        assert.deepEqual(kendo.defaults.securityTest.component, { first: 1, second: 2 });
        delete kendo.defaults.securityTest;
    });
});
