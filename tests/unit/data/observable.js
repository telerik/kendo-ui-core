import '@progress/kendo-ui/src/kendo.data.js';
import '@progress/kendo-ui/src/kendo.binder.js';
import { ownKeys } from '@progress/kendo-ui/src/data/observable-object.js';

"use strict";

describe("Observable wrapped keys", function() {

    it("does not allow data to replace the observable prototype", function() {
        let observable = kendo.observable(JSON.parse('{"name":"Item","__proto__":{"isAdmin":true}}'));

        assert.isUndefined(observable.isAdmin);
        assert.isFunction(observable.set);
        assert.equal(observable.get("name"), "Item");
    });

    it("does not copy constructor or prototype keys from data", function() {
        let observable = kendo.observable(JSON.parse('{"name":"Item","constructor":{"x":1},"prototype":{"y":1}}'));

        assert.isFalse(Object.prototype.hasOwnProperty.call(observable, "constructor"));
        assert.isFalse(Object.prototype.hasOwnProperty.call(observable, "prototype"));
        assert.equal(observable.get("name"), "Item");
    });

    it("does not let a model inherit its id from a data prototype", function() {
        let Model = kendo.data.Model.define({ id: "id", fields: { id: { type: "number" } } });
        let model = new Model(JSON.parse('{"__proto__":{"id":1337,"name":"attacker"}}'));

        assert.equal(model.id, model._defaultId);
        assert.isUndefined(model.name);
        assert.isFunction(model.toJSON);
    });

    it("ownKeys ignores unsafe keys", function() {
        assert.deepEqual(ownKeys(JSON.parse('{"__proto__":{},"constructor":{},"prototype":{}}'), true), []);
    });

    it("does not let set replace the handlers prototype", function() {
        let observable = kendo.observable({ name: "Item" });

        observable.set("__proto__", { foo: 1 });

        assert.isUndefined(observable._handlers.get);
        assert.isUndefined(observable._handlers.change);
    });

    it("does not let set replace the prototype with an array field", function() {
        let observable = kendo.observable({ name: "Item" });

        observable.set(["__proto__"], { isAdmin: true });

        assert.isUndefined(observable.isAdmin);
        assert.isFunction(observable.set);
    });

    it("reads a DataSource model without inheriting a data prototype", function() {
        let dataSource = new kendo.data.DataSource({
            data: [JSON.parse('{"name":"Item","__proto__":{"id":42}}')],
            schema: { model: { id: "id" } }
        });

        dataSource.read();

        let model = dataSource.data()[0];
        assert.isFunction(model.set);
        assert.notEqual(model.id, 42);
        assert.equal(model.get("name"), "Item");
    });

    it("wraps all keys", function() {
        let observable = kendo.observable({ key: "1", _key: "2" });

        let wrappedKeys = Object.keys(observable);

        assert.isOk(wrappedKeys.indexOf("key") > 0);
        assert.isOk(wrappedKeys.indexOf("_key") > 0);
    });

    it("wraps all non-enumerable keys", function() {
        let object = { _key: "2" };

        Object.defineProperty(object, 'key', {
            value: 1,
            enumerable: false
        });

        let observable = kendo.observable(object);
        let wrappedKeys = Object.keys(observable);

        assert.isOk(wrappedKeys.indexOf("key") > 0);
        assert.isOk(wrappedKeys.indexOf("_key") > 0);
    });

    it("wraps all non-enumerable keys in a class", function() {
        let object = function() {
            this._key = "2";
        };

        Object.defineProperty(object.prototype, 'key', {
            value: 1,
            enumerable: false
        });

        let observable = kendo.observable(new object());
        let wrappedKeys = Object.keys(observable);

        assert.isOk(wrappedKeys.indexOf("key") > 0);
        assert.isOk(wrappedKeys.indexOf("_key") > 0);
    });

    it("excludes Object keys from the wrapped ones", function() {
        let object = {};
        let observable = kendo.observable(object);
        let wrappedKeys = Object.keys(observable);

        // There are 3 injected properties from the ObservableObject
        assert.isOk(wrappedKeys.length === 3);
    });

    it("observable works with undefined or null", function() {
        let object = null;
        let observable = kendo.observable(object);
        let wrappedKeys = Object.keys(observable);

        // There are 3 injected properties from the ObservableObject
        assert.isOk(wrappedKeys.length === 3);
    });

    it("observable preserves toString methods when declared", function() {
        function Hero(name) {
            this.name = name;
        }

        Hero.prototype = {
            toString: function() {
                return this.name;
            }
        };

        let observable = kendo.observable(new Hero("Hero"));
        let wrappedKeys = Object.keys(observable);

        assert.equal(wrappedKeys.length, 5);
        assert.isOk(observable.hasOwnProperty("toString"));
    });

    it("observable preserves toString methods when declared in a Class", function() {
        class Hero {
            constructor(name) {
                this.name = name;
            }

            toString() {
                return "city" + this.name;
            }
        }

        let observable = kendo.observable(new Hero("Hero"));
        let wrappedKeys = Object.keys(observable);

        assert.equal(wrappedKeys.length, 5);
        assert.isOk(observable.hasOwnProperty("toString"));
        assert.isFalse(observable.hasOwnProperty("constructor"));
    });

    it("shouldSerialize honors per-field function serialization options", function() {
        let observable = kendo.observable({
            name: "Jane",
            formatter: function() { return "x"; }
        });

        assert.isTrue(observable.shouldSerialize("formatter", { formatter: true }));
        assert.isFalse(observable.shouldSerialize("formatter", { formatter: false }));
    });

    it("forEach iterates serializable fields", function() {
        let observable = kendo.observable({
            name: "Jane",
            age: 30
        });
        let fields = [];

        observable.forEach(function(value, field) {
            fields.push(field);
        });

        assert.deepEqual(fields.sort(), ["age", "name"]);
    });

    it("get returns the observable itself for this", function() {
        let observable = kendo.observable({ name: "Jane" });

        assert.strictEqual(observable.get("this"), observable);
    });

    it("set wraps plain objects as observable objects", function() {
        let observable = kendo.observable({ item: null });

        observable.set("item", { name: "Jane" });

        assert.isOk(observable.get("item") instanceof kendo.data.ObservableObject);
    });
});
