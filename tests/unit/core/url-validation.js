import '@progress/kendo-ui/src/kendo.core.js';
import { htmlService } from '@progress/kendo-ui/core/services/html.service.js';
import { isSafeUrl, resolveUrlProtocol } from '@progress/kendo-ui/src/utils/url.js';

const linkUrls = [
    "mailto:user@example.test",
    "tel:+1234567890",
    "sms:+1234567890",
    "xmpp:user@example.test",
    "matrix:u/user:example.test",
    "callto:user",
    "MaIlTo:user@example.test"
];

describe("saveAs proxy URL", function() {
    it("rejects a javascript proxy URL without submitting a form", function() {
        let submitted = false;
        $(document).on("submit.proxy-test", "form", function(e) {
            submitted = true;
            e.preventDefault();
        });

        try {
            assert.throws(function() {
                kendo.saveAs({
                    dataURI: "data:text/plain;base64,SGVsbG8=",
                    fileName: "test.txt",
                    forceProxy: true,
                    proxyURL: "javascript:alert(1)"
                });
            });
            assert.isFalse(submitted);
        } finally {
            $(document).off(".proxy-test");
        }
    });

    ["java\nscript:alert(1)", "data:text/html,hello", "ftp://example.test/file", "https://[::1"].forEach(function(url) {
        it(`rejects unsafe or invalid proxy URL ${JSON.stringify(url)}`, function() {
            assert.throws(function() {
                kendo.saveAs({
                    dataURI: "data:text/plain;base64,SGVsbG8=",
                    fileName: "test.txt",
                    forceProxy: true,
                    proxyURL: url
                });
            });
        });
    });

    ["/export?first=1&second=2", "https://example.test/export"].forEach(function(url) {
        it(`submits to ${url}`, function() {
            let action;
            $(document).on("submit.proxy-test", "form", function(e) {
                action = $(this).attr("action");
                e.preventDefault();
            });

            try {
                kendo.saveAs({
                    dataURI: "data:text/plain;base64,SGVsbG8=",
                    fileName: "test.txt",
                    forceProxy: true,
                    proxyURL: url
                });
                assert.equal(action, url);
            } finally {
                $(document).off(".proxy-test");
            }
        });
    });
});

describe("sanitize iframe URL", function() {
    ["http://example.test/", "https://example.test/", "/content", "about:blank"].forEach(function(url) {
        it(`allows ${url}`, function() {
            assert.equal(htmlService.sanitizeIframeUrl(url), url);
        });
    });

    linkUrls.concat([
        "cid:logo@example.test",
        "blob:https://example.test/id",
        "data:image/png;base64,AAAA",
        "javascript:alert(1)"
    ]).forEach(function(url) {
        it(`rejects the non-iframe protocol in ${url}`, function() {
            assert.equal(htmlService.sanitizeIframeUrl(url), "#INVALIDLINK");
            assert.equal(htmlService.sanitizeIframeUrl(url, false), "#INVALIDLINK");
        });
    });

    it("encodes iframe attributes by default", function() {
        assert.equal(htmlService.sanitizeIframeUrl("/content?first=1&second=\"two\""), "/content?first=1&amp;second=%22two%22");
    });

    it("supports DOM assignment without HTML encoding", function() {
        assert.equal(htmlService.sanitizeIframeUrl("/content?first=1&second=\"two\"", false), "/content?first=1&second=%22two%22");
    });
});

describe("shared URL validation", function() {
    it("resolves relative URLs against a fixed HTTPS base", function() {
        assert.equal(resolveUrlProtocol("/content"), "https:");
        assert.equal(resolveUrlProtocol(""), "https:");
    });

    it("returns null for malformed URLs", function() {
        assert.isNull(resolveUrlProtocol("https://[::1"));
    });

    it("allows cid URLs only for images", function() {
        assert.isTrue(isSafeUrl("cid:logo@example.test", "image"));
        assert.isFalse(isSafeUrl("cid:logo@example.test", "link"));
        assert.equal(kendo.sanitizeLink("cid:logo@example.test"), "#INVALIDLINK");
    });

    ["data:image/png;base64,AAAA", "blob:https://example.test/id"].forEach(function(url) {
        it(`allows ${url} only for images`, function() {
            assert.isTrue(isSafeUrl(url, "image"));
            assert.isFalse(isSafeUrl(url, "link"));
            assert.equal(kendo.sanitizeLink(url), "#INVALIDLINK");
        });
    });

    [" \thttps://example.test/resource\r\n", "h\ttt\nps:\r//example.test/resource"].forEach(function(url) {
        it(`uses browser protocol normalization for ${JSON.stringify(url)}`, function() {
            assert.isTrue(isSafeUrl(url, "link"));
            assert.isTrue(isSafeUrl(url, "image"));
        });
    });

    [undefined, null, "", "video"].forEach(function(context) {
        it(`rejects invalid context ${JSON.stringify(context)}`, function() {
            assert.isFalse(isSafeUrl("https://example.test", context));
        });
    });
});
