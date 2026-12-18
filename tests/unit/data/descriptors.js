import '@progress/kendo-ui/src/kendo.data.js';
import { convertDescriptorsField, convertFilterDescriptorsField } from '@progress/kendo-ui/src/data/utils/descriptors.js';

describe("descriptor field conversion", function() {
    let model = { fields: { name: { from: "Name" } } };

    it("does not copy unsafe filter descriptor keys", function() {
        let result = convertFilterDescriptorsField(JSON.parse('{"field":"name","value":"a","__proto__":{"operator":"neq"}}'), model);

        assert.equal(Object.getPrototypeOf(result), Object.prototype);
        assert.isUndefined(result.operator);
        assert.equal(result.field, "Name");
    });

    it("does not copy unsafe sort descriptor keys", function() {
        let result = convertDescriptorsField([JSON.parse('{"field":"name","__proto__":{"dir":"desc"}}')], model);

        assert.equal(Object.getPrototypeOf(result[0]), Object.prototype);
        assert.isUndefined(result[0].dir);
        assert.equal(result[0].field, "Name");
    });
});
