import { vi } from 'vitest';
import { tzTest } from '../../helpers/unit/timezone.js';

describe("timezone test registration", function() {
    let registerTest;

    beforeEach(function() {
        registerTest = vi.spyOn(globalThis, "it").mockImplementation(vi.fn());
    });

    afterEach(function() {
        vi.restoreAllMocks();
    });

    function setTimezone(timeZone, displayName) {
        const options = new Intl.DateTimeFormat().resolvedOptions();
        vi.spyOn(Intl.DateTimeFormat.prototype, "resolvedOptions").mockReturnValue({ ...options, timeZone });
        vi.spyOn(Date.prototype, "toString").mockReturnValue("Tue Nov 10 2026 12:00:00 (" + displayName + ")");
    }

    it("registers New York cases by IANA identifier even with a localized display name", function() {
        setTimezone("America/New_York", "heure normale de l'Est nord-americain");
        const callback = vi.fn();

        tzTest("NewYork", "DST case", callback);

        assert.equal(registerTest.mock.calls.length, 1);
        assert.equal(registerTest.mock.calls[0][0], "DST case (Timezone: NewYork)");
        assert.strictEqual(registerTest.mock.calls[0][1], callback);
    });

    [
        { zone: "Australia/Sydney", name: "Australian Eastern Standard Time" },
        { zone: "Australia/Sydney", name: "Australian Eastern Daylight Time" },
        { zone: "Australia/Melbourne", name: "Australian Eastern Daylight Time" },
        { zone: "Australia/Brisbane", name: "Australian Eastern Standard Time" },
        { zone: "UTC", name: "Coordinated Universal Time" }
    ].forEach(function(timezone) {
        it("does not register New York cases in " + timezone.zone + " with " + timezone.name, function() {
            setTimezone(timezone.zone, timezone.name);

            tzTest("NewYork", "DST case", vi.fn());

            assert.equal(registerTest.mock.calls.length, 0);
        });
    });

    it("retains the four-argument registration form for New York", function() {
        setTimezone("America/New_York", "Eastern Standard Time");
        const callback = vi.fn();

        tzTest("NewYork", "DST case", 2, callback);

        assert.equal(registerTest.mock.calls.length, 1);
        assert.strictEqual(registerTest.mock.calls[0][1], callback);
    });

    it("preserves display-name matching for existing aliases", function() {
        setTimezone("America/Los_Angeles", "PST");
        const callback = vi.fn();

        tzTest("Pacific", "Pacific case", callback);

        assert.equal(registerTest.mock.calls.length, 1);
        assert.equal(registerTest.mock.calls[0][0], "Pacific case (Timezone: Pacific)");
        assert.strictEqual(registerTest.mock.calls[0][1], callback);
    });
});
