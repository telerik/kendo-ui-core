import '@progress/kendo-ui/src/kendo.data.js';
import { ownKeys } from '@progress/kendo-ui/src/data/observable-object.js';

describe("ObservableObject ownKeys", function() {
    it("ownKeys ignores unsafe keys", function() {
        assert.deepEqual(ownKeys(JSON.parse('{"__proto__":{},"constructor":{},"prototype":{}}'), true), []);
    });
});
