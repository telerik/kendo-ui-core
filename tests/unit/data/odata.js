import '@progress/kendo-ui/src/kendo.data.js';
import '@progress/kendo-ui/src/kendo.data.odata.js';
import { vi } from "vitest";

let DataSource = kendo.data.DataSource;
let parameterMap = kendo.data.transports["odata"].parameterMap.bind(kendo.data.transports["odata"]); // I am not sure if the bind is correct. If this breaks anything you can change it.

describe("Odata", function() {

    afterEach(function() {
        vi.restoreAllMocks();
    });

    it("datasource with type odata creates remote transport with parameterMap", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                read: "foo"
            }
        });

        assert.isOk(dataSource.transport.parameterMap === kendo.data.transports["odata"].parameterMap);
    });

    it("datasource with type odata creates remote transport and sets default values for read", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                read: "foo"
            }
        });

        let read = dataSource.transport.options.read;
        assert.equal(read.dataType, "jsonp");
        assert.equal(read.cache, true);
        assert.equal(read.jsonp, "$callback");
    });

    it("datasource with type odata creates remote transport and sets default values for update", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                update: {
                    url: "foo"
                }
            }
        });

        let update = dataSource.transport.options.update;
        assert.equal(update.url, "foo");
        assert.equal(update.dataType, "json");
        assert.equal(update.cache, true);
        assert.equal(update.contentType, "application/json");
        assert.equal(update.type, "PUT");
    });

    it("datasource with type odata creates remote transport and sets default values for create", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                create: {
                    url: "foo"
                }
            }
        });

        let create = dataSource.transport.options.create;
        assert.equal(create.url, "foo");
        assert.equal(create.dataType, "json");
        assert.equal(create.cache, true);
        assert.equal(create.contentType, "application/json");
        assert.equal(create.type, "POST");
    });

    it("datasource with type odata creates remote transport and sets default values for destroy", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                destroy: {
                    url: "foo"
                }
            }
        });

        let destroy = dataSource.transport.options.destroy;
        assert.equal(destroy.url, "foo");
        assert.equal(destroy.dataType, "json");
        assert.equal(destroy.cache, true);
        assert.equal(destroy.type, "DELETE");
    });

    it("datasource with type odata initializes odata schema", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                read: "foo"
            }
        });

        let schema = dataSource.options.schema;
        assert.equal(schema.total, "d.__count");
        assert.isOk(kendo.isFunction(schema.data));
    });

    it("parameterMap adds $format and $inlinecount to the request", function() {
        let result = parameterMap();
        assert.equal(result.$format, "json");
        assert.equal(result.$inlinecount, "allpages");
    });

    it("$format is not set if dataType is json", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                read: {
                    url: "foo",
                    dataType: "json"
                }
            }
        });

        let result = dataSource.transport.parameterMap();
        assert.isOk(!result.$format);
    });

    it("parameterMap adds $skip when skip is specified", function() {
        let result = parameterMap({ skip: 1 });
        assert.equal(result.$skip, 1);
    });

    it("parameterMap does not add $skip when skip is not specified", function() {
        let result = parameterMap();
        assert.isOk(!result.hasOwnProperty("$skip"), "Skip is not set");
    });

    it("parameterMap adds $top when take is specified", function() {
        let result = parameterMap({ take: 1 });
        assert.equal(result.$top, 1);
    });

    it("parameterMap does not add $top when take is not specified", function() {
        let result = parameterMap();
        assert.isOk(!result.hasOwnProperty("$top"), "Top is not set");
    });

    it("parameterMap adds $orderby when sort is specified", function() {
        let result = parameterMap({ sort: [{ field: "foo", dir: "asc" }] });
        assert.equal(result.$orderby, "foo");
    });

    it("$orderby with nested field", function() {
        let result = parameterMap({ sort: [{ field: "foo.bar", dir: "asc" }] });
        assert.equal(result.$orderby, "foo/bar");
    });

    it("parameterMap does not add $orderby if sort is not specified", function() {
        let result = parameterMap();
        assert.isOk(!result.hasOwnProperty("$orderby"), "orderby is not set");
    });

    it("parameterMap does not add $orderby if sort is empty list", function() {
        let result = parameterMap({ sort: [] });
        assert.isOk(!result.hasOwnProperty("$orderby"), "orderby is not set");
    });

    it("$orderby when direction is descending", function() {
        let result = parameterMap({ sort: [{ field: "foo", dir: "desc" }] });
        assert.equal(result.$orderby, "foo desc");
    });

    it("$orderby when there are multiple order by expressions", function() {
        let result = parameterMap({ sort: [{ field: "bar", dir: "desc" }, { field: "foo", dir: "asc" }] });

        assert.equal(result.$orderby, "bar desc,foo");
    });

    it("$orderby omits sort descriptor with injected field name", function() {
        let result = parameterMap({ sort: [{ field: "startswith(Secret,'a')", dir: "desc" }, { field: "Category.Name", dir: "asc" }] });

        assert.equal(result.$orderby, "Category/Name");
    });

    it("$orderby keeps allowed function call field", function() {
        let result = parameterMap({ sort: [{ field: "year(Order.Date)", dir: "desc" }] });

        assert.equal(result.$orderby, "year(Order/Date) desc");
    });

    it("$orderby omits function call field followed by comma", function() {
        assert.isUndefined(parameterMap({ sort: [{ field: "year(X),Secret", dir: "asc" }] }).$orderby);
        assert.isUndefined(parameterMap({ sort: [{ field: "year(X) desc,Secret", dir: "asc" }] }).$orderby);
    });

    it("$orderby keeps function call field with comma between arguments", function() {
        let result = parameterMap({ sort: [{ field: "concat(A, B)", dir: "desc" }] });

        assert.equal(result.$orderby, "concat(A, B) desc");
    });

    it("parametterMap does not add $filter if no filters is applied", function() {
        let result = parameterMap({ filter: null });
        assert.equal(typeof result["$filter"], "undefined");
    });

    it("parametterMap does not add $filter if empty filter object is applied", function() {
        let result = parameterMap({ filter: { logic: "and", filters: [] } });
        assert.equal(typeof result["$filter"], "undefined");
    });

    it("parameterMap adds $filter if filter is specified", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "startswith", value: "bar" }] } });
        assert.equal(result.$filter, "startswith(Name,'bar')");
    });

    it("parameterMap adds tolower(field) if ignoreCase is true", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "startswith", value: "bar", ignoreCase: true }] } });
        assert.equal(result.$filter, "startswith(tolower(Name),'bar')");
    });

    it("parameterMap does not add $filter if filter is not specified", function() {
        let result = parameterMap();
        assert.isOk(!result.hasOwnProperty("$filter"), "Filter is not present");
    });

    it("$filter and endswith operator", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "endswith", value: "bar" }] } });
        assert.equal(result.$filter, "endswith(Name,'bar')");
    });

    it("$filter on string that contains ' symbol", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "contains", value: "bar'foo" }] } });
        assert.equal(result.$filter, "substringof('bar''foo',Name)");
    });

    it("$filter and contains operator uses substringof", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "contains", value: "bar" }] } });
        assert.isOk(result.$filter, "substringof('bar',Name)");
    });

    it("$filter and doesnotcontain operator uses substringof", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "doesnotcontain", value: "bar" }] } });
        assert.equal(result.$filter, "substringof('bar',Name) eq false");
    });

    it("$filter and neq operator", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "neq", value: "bar" }] } });

        assert.equal(result.$filter, "Name ne 'bar'");
    });

    it("$filter and isempty operator uses eq", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "isempty" }] } });
        assert.equal(result.$filter, "Name eq ''");
    });

    it("$filter and isnotempty operator uses eq", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "isnotempty" }] } });
        assert.equal(result.$filter, "Name ne ''");
    });

    it("$filter and isnull operator uses eq", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "isnull" }] } });
        assert.equal(result.$filter, "Name eq null");
    });

    it("$filter and isnullorempty operator uses eq", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "isnullorempty" }] } });
        assert.equal(result.$filter, "(Name eq null or Name eq '')");
    });


    it("$filter and isnotnull operator uses ne", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "isnotnull" }] } });
        assert.equal(result.$filter, "Name ne null");
    });

    it("$filter and isnotnullorempty operator uses ne", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Name", operator: "isnotnullorempty" }] } });
        assert.equal(result.$filter, "(Name ne null and Name ne '')");
    });

    it("$filter with nested field", function() {
        let result = parameterMap({ filter: { filters: [{ field: "foo.bar", operator: "neq", value: "bar" }] } });

        assert.equal(result.$filter, "foo/bar ne 'bar'");
    });

    it("$filter does not emit field name that injects boolean logic", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Secret eq 'x' or 1 eq 1 or Price", operator: "eq", value: 10 }] } });

        assert.isUndefined(result.$filter);
    });

    it("$filter does not emit field name that breaks out of parentheses", function() {
        let result = parameterMap({ filter: { filters: [{ field: "1 eq 1) or (1", operator: "eq", value: 1 }] } });

        assert.isUndefined(result.$filter);
    });

    it("$filter keeps valid clause and drops invalid sibling clause", function() {
        let result = parameterMap({ filter: { logic: "and", filters: [{ field: "OwnerId", operator: "eq", value: "u1" }, { field: "Secret eq 'x' or 1 eq 1 or Price", operator: "eq", value: 10 }] } });

        assert.equal(result.$filter, "OwnerId eq 'u1'");
    });

    it("$filter drops contains clause with injected field name", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Secret eq 'x' or 1 eq 1 or Price", operator: "contains", value: "a" }] } });

        assert.isUndefined(result.$filter);
    });

    it("$filter drops startswith clause with injected field name", function() {
        let result = parameterMap({ filter: { filters: [{ field: "1 eq 1) or (1", operator: "startswith", value: "a" }] } });

        assert.isUndefined(result.$filter);
    });

    it("$orderby is omitted when only sort field is injected", function() {
        let result = parameterMap({ sort: [{ field: "Price desc,Secret", dir: "asc" }] });

        assert.isUndefined(result.$orderby);
    });

    it("$filter uses and for logic other than or", function() {
        let result = parameterMap({ filter: { logic: "or 1 eq 1 or", filters: [{ field: "A", operator: "eq", value: 1 }, { field: "B", operator: "eq", value: 2 }] } });

        assert.equal(result.$filter, "(A eq 1 and B eq 2)");
    });

    it("$filter drops clause with array value", function() {
        let result = parameterMap({ filter: { filters: [{ field: "A", operator: "eq", value: ["1) or (1 eq 1"] }] } });

        assert.isUndefined(result.$filter);
    });

    it("$filter converts nested unicode field to property path", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Kategorie.Gr\u00f6\u00dfe", operator: "eq", value: 5 }] } });

        assert.equal(result.$filter, "Kategorie/Gr\u00f6\u00dfe eq 5");
    });

    it("$filter keeps field already written as property path", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Category/Name", operator: "eq", value: "Beverages" }] } });

        assert.equal(result.$filter, "Category/Name eq 'Beverages'");
    });

    it("$filter keeps trailing $count segment", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Orders.$count", operator: "gt", value: 2 }] } });

        assert.equal(result.$filter, "Orders/$count gt 2");
    });

    it("$filter keeps allowed function call field with property path arguments", function() {
        let result = parameterMap({ filter: { filters: [{ field: "year(Order.Date)", operator: "eq", value: 2020 }, { field: "concat(FirstName, LastName)", operator: "eq", value: "ab" }] } });

        assert.equal(result.$filter, "(year(Order/Date) eq 2020 and concat(FirstName, LastName) eq 'ab')");
    });

    it("$filter drops function call field with unknown function or non-path arguments", function() {
        let result = parameterMap({
            filter: {
                logic: "or",
                filters: [
                    { field: "foo(Name)", operator: "eq", value: 1 },
                    { field: "startswith(Name,'a')", operator: "eq", value: true },
                    { field: "tolower(trim(Name))", operator: "eq", value: "a" },
                    { field: "year(OrderDate) or 1 eq 1 or year(OrderDate)", operator: "eq", value: 2020 }
                ]
            }
        });

        assert.isUndefined(result.$filter);
    });

    it("$filter drops function call field with unbalanced or nested parentheses", function() {
        assert.isUndefined(parameterMap({ filter: { filters: [{ field: "year(X)) or ((1", operator: "eq", value: 1 }] } }).$filter);
        assert.isUndefined(parameterMap({ filter: { filters: [{ field: "year((X))", operator: "eq", value: 1 }] } }).$filter);
        assert.isUndefined(parameterMap({ filter: { filters: [{ field: "year(X", operator: "eq", value: 1 }] } }).$filter);
    });

    it("$filter drops function call field with literal argument", function() {
        let result = parameterMap({ filter: { filters: [{ field: "substringof('x',Name)", operator: "eq", value: true }] } });

        assert.isUndefined(result.$filter);
    });

    it("$filter drops clause with object value", function() {
        let result = parameterMap({ filter: { filters: [{ field: "OwnerId", operator: "eq", value: "u1" }, { field: "A", operator: "eq", value: { a: "1) or (1 eq 1" } }] } });

        assert.equal(result.$filter, "OwnerId eq 'u1'");
    });

    it("$filter drops ignoreCase clause with invalid field name", function() {
        let result = parameterMap({ filter: { filters: [{ field: "OwnerId", operator: "eq", value: "u1" }, { field: "Name) or (1 eq 1", operator: "contains", value: "a", ignoreCase: true }] } });

        assert.equal(result.$filter, "OwnerId eq 'u1'");
    });

    it("$filter drops isnullorempty and isempty clauses with injected field name", function() {
        assert.isUndefined(parameterMap({ filter: { filters: [{ field: "1 eq 1) or (1", operator: "isnullorempty" }] } }).$filter);
        assert.isUndefined(parameterMap({ filter: { filters: [{ field: "1 eq 1) or (1", operator: "isempty" }] } }).$filter);
    });

    it("$filter drops isnull clause with injected field name", function() {
        let result = parameterMap({ filter: { filters: [{ field: "1 eq 1) or (1", operator: "isnull" }] } });

        assert.isUndefined(result.$filter);
    });

    it("$filter drops clause without field instead of throwing", function() {
        let result = parameterMap({ filter: { filters: [{ operator: "eq", value: 1 }] } });

        assert.isUndefined(result.$filter);
    });

    it("$filter omits nested group whose clauses are all dropped", function() {
        let result = parameterMap({
            filter: {
                logic: "and",
                filters: [
                    { logic: "or", filters: [{ field: "1 eq 1) or (1", operator: "eq", value: 1 }, { field: "A", operator: "eq", value: [1] }, { field: "Orders/$filter", operator: "eq", value: 1 }] },
                    { field: "OwnerId", operator: "eq", value: "user-123" }
                ]
            }
        });

        assert.equal(result.$filter, "OwnerId eq 'user-123'");
    });

    it("$filter emits boolean and bigint values", function() {
        let result = parameterMap({ filter: { filters: [{ field: "Active", operator: "eq", value: true }, { field: "Big", operator: "eq", value: BigInt(5) }] } });

        assert.equal(result.$filter, "(Active eq true and Big eq 5)");
    });

    it("$filter does not quote apostrophe when numberic value is specifed", function() {
        let result = parameterMap({ filter: { filters: [{ field: "ID", operator: "neq", value: 10 }] } });

        assert.equal(result.$filter, "ID ne 10");
    });

    it("$filter does not honour ignoreCase if value is number", function() {
        let result = parameterMap({ filter: { filters: [{ ignoreCase: true, field: "ID", operator: "neq", value: 10 }] } });

        assert.equal(result.$filter, "ID ne 10");
    });

    it("$filter and null value", function() {
        let result = parameterMap({ filter: { filters: [{ field: "ID", operator: "neq", value: null }] } });

        assert.equal(result.$filter, "ID ne null");
    });

    it("$filter or", function() {
        let result = parameterMap({ filter: { logic: "or", filters: [{ field: "ID", operator: "neq", value: 1 }, { field: "ID", operator: "eq", value: 1 }] } });

        assert.equal(result.$filter, "(ID ne 1 or ID eq 1)");
    });

    it("$filter and", function() {
        let result = parameterMap({ filter: { filters: [{ field: "ID", operator: "neq", value: null }, { field: "ID", operator: "neq", value: null }] } });

        assert.equal(result.$filter, "(ID ne null and ID ne null)");
    });

    it("$filter and nested expressions", function() {
        let result = parameterMap({
            filter: {
                logic: "and",
                filters: [{
                    logic: "or",
                    filters: [{
                        field: "ID",
                        operator: "neq",
                        value: 1
                    }, {
                        field: "ID",
                        operator: "neq",
                        value: 2
                    }]
                }, {
                    field: "ID",
                    operator: "eq",
                    value: 3
                }
                ]
            }
        });

        assert.equal(result.$filter, "((ID ne 1 or ID ne 2) and ID eq 3)");
    });

    it("$filter date encoding", function() {
        let result = parameterMap({ filter: { filters: [{ field: "foo", operator: "eq", value: new Date(2011, 1, 1) }] } });

        assert.equal(result.$filter, "foo eq datetime'2011-02-01T00:00:00'");
    });

    it("$filter adjust date to UTC TZ (odata-v4)", function() {
        let useVersionFour = true;
        let date = new Date(2011, 1, 1);
        let result = parameterMap({ filter: { filters: [{ field: "foo", operator: "eq", value: date }] } }, "read", useVersionFour);

        date = kendo.timezone.apply(date, "Etc/UTC");

        assert.equal(result.$filter, "foo eq " + kendo.toString(date, "yyyy-MM-ddTHH:mm:ss+00:00"));
    });

    it("odata-v4 doesnotcontain uses indexof", function() {
        let result = kendo.data.transports["odata-v4"].parameterMap({
            filter: {
                filters: [{ field: "Name", operator: "doesnotcontain", value: "bar" }]
            }
        }, "read");

        assert.equal(result.$filter, "indexof(Name,'bar') eq -1");
    });

    it("odata-v4 parameterMap removes quotes around guid filters", function() {
        let guid = "12345678-abcd-1234-abcd-1234567890ab";
        let result = kendo.data.transports["odata-v4"].parameterMap({
            filter: {
                filters: [{ field: "Id", operator: "eq", value: guid }]
            }
        }, "read");

        assert.equal(result.$filter, "Id eq " + guid);
    });

    it("odata-v4 schema strips metadata from array results", function() {
        let data = [{ "@odata.etag": "etag", id: 1 }];
        let result = kendo.data.schemas["odata-v4"].data(data);

        assert.equal(result.length, 1);
        assert.isUndefined(result[0]["@odata.etag"]);
    });

    it("odata-v4 schema unwraps value collections and total reads @odata.count", function() {
        let result = kendo.data.schemas["odata-v4"].data({
            "@odata.context": "context",
            value: [{ id: 1 }]
        });

        assert.equal(result.length, 1);
        assert.equal(result[0].id, 1);
        assert.equal(kendo.data.schemas["odata-v4"].total({ "@odata.count": 3 }), 3);
    });

    it("odata-v4 submit skips ajax when there are no changes", function() {
        let ajaxSpy = vi.spyOn(kendo.jQuery, "ajax");
        let transport = {
            options: $.extend(true, {}, kendo.data.transports["odata-v4"], {
                batch: { url: "/$batch", type: "POST" }
            })
        };

        kendo.data.transports["odata-v4"].submit.call(transport, {
            data: { updated: [], destroyed: [], created: [] }
        });

        assert.equal(ajaxSpy.mock.calls.length, 0);
    });

    it("odata-v4 submit builds a batch request and routes successful responses", function() {
        let transport = {
            options: $.extend(true, {}, kendo.data.transports["odata-v4"], {
                batch: { url: "/$batch", type: "POST" },
                update: { url: function(item) { return "/items/" + item.id; }, type: "PUT" },
                destroy: { url: "/items/2", type: "DELETE" },
                create: { url: "/items", type: "POST" }
            })
        };
        let success = vi.fn();
        let responseText = [
            "--changesetresponse_1",
            "Content-Type: application/http",
            "Content-Transfer-Encoding: binary",
            "",
            "HTTP/1.1 200 OK",
            "",
            "{\"id\":1}",
            "--changesetresponse_1--",
            "--changesetresponse_2",
            "Content-Type: application/http",
            "Content-Transfer-Encoding: binary",
            "",
            "HTTP/1.1 204 No Content",
            "",
            "--changesetresponse_2--",
            "--changesetresponse_3",
            "Content-Type: application/http",
            "Content-Transfer-Encoding: binary",
            "",
            "HTTP/1.1 201 Created",
            "",
            "{\"id\":3}",
            "--changesetresponse_3--"
        ].join("\r\n");

        vi.spyOn(kendo.jQuery, "ajax").mockImplementation(function(options) {
            assert.equal(options.type, "POST");
            assert.equal(options.url, "/$batch");
            assert.isOk(options.headers["Content-Type"].indexOf("multipart/mixed; boundary=sf_batch_") === 0);
            assert.isOk(options.data.indexOf("PUT /items/1 HTTP/1.1") >= 0);
            assert.isOk(options.data.indexOf("DELETE /items/2 HTTP/1.1") >= 0);
            assert.isOk(options.data.indexOf("POST /items HTTP/1.1") >= 0);
            assert.isOk(options.data.indexOf("Content-ID: 0") >= 0);
            assert.isOk(options.data.indexOf("Content-ID: 1") >= 0);
            assert.isOk(options.data.indexOf("Content-ID: 2") >= 0);
            options.success(responseText);
        });

        kendo.data.transports["odata-v4"].submit.call(transport, {
            data: {
                updated: [{ id: 1, name: "Updated" }],
                destroyed: [{ id: 2 }],
                created: [{ id: 3, name: "Created" }]
            },
            success: success,
            error: vi.fn()
        });

        assert.equal(success.mock.calls.length, 3);
        assert.deepEqual(success.mock.calls[0], [[{ id: 1 }], "update"]);
        assert.deepEqual(success.mock.calls[1], [[], "destroy"]);
        assert.deepEqual(success.mock.calls[2], [[{ id: 3 }], "create"]);
    });

    it("odata-v4 submit forwards ajax errors", function() {
        let error = vi.fn();
        let response = { status: 500 };
        let transport = {
            options: $.extend(true, {}, kendo.data.transports["odata-v4"], {
                batch: { url: "/$batch", type: "POST" },
                update: { url: "/items/1", type: "PUT" }
            })
        };

        vi.spyOn(kendo.jQuery, "ajax").mockImplementation(function(options) {
            options.error(response, "error", "boom");
        });

        kendo.data.transports["odata-v4"].submit.call(transport, {
            data: {
                updated: [{ id: 1 }],
                destroyed: [],
                created: []
            },
            success: vi.fn(),
            error: error
        });

        assert.equal(error.mock.calls.length, 1);
        assert.strictEqual(error.mock.calls[0][0], response);
        assert.equal(error.mock.calls[0][1], "error");
        assert.equal(error.mock.calls[0][2], "boom");
    });

    it("custom arguments are preserved", function() {
        let result = parameterMap({ foo: "bar" });

        assert.equal(result.foo, "bar");
    });

    it("model is stringified if type is update", function() {
        let result = parameterMap({ foo: "bar" }, "update");

        assert.equal(result, kendo.stringify({ foo: "bar" }));
    });

    it("model is stringified if type is create", function() {
        let result = parameterMap({ foo: "bar" }, "create");

        assert.equal(result, kendo.stringify({ foo: "bar" }));
    });

    it("does not proccess the arguments if type is destroy", function() {
        let result = parameterMap({ foo: "bar" }, "destroy");

        assert.isOk(!result);
    });

    it("number values is serialized as string", function() {
        let result = parameterMap({ foo: 1 }, "update");

        assert.equal(result, '{"foo":"1"}');
    });

    it("update with dataType set to jsonp throws an error", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                update: {
                    url: "foo",
                    dataType: "jsonp"
                }
            }
        });

        assert.throws(function() {
            dataSource.transport.parameterMap({ foo: 1 }, "update");
        }, "Only json dataType can be used for update operation.");
    });

    it("create with dataType set to jsonp throws an error", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                create: {
                    url: "foo",
                    dataType: "jsonp"
                }
            }
        });

        assert.throws(function() {
            dataSource.transport.parameterMap({ foo: 1 }, "create");
        }, "Only json dataType can be used for create operation.");
    });

    it("destroy with dataType set to jsonp throws an error", function() {
        let dataSource = new DataSource({
            type: "odata",
            transport: {
                destroy: {
                    url: "foo",
                    dataType: "jsonp"
                }
            }
        });

        assert.throws(function() {
            dataSource.transport.parameterMap({ foo: 1 }, "destroy");
        }, "Only json dataType can be used for destroy operation.");
    });

});
