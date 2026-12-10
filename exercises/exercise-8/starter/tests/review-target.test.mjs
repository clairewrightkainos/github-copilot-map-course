import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  calculate,
  debugAuth,
  findUserQuery,
  getNthItem,
  hashPassword,
} from "../review-target.ts";

function saltFromEncodedHash(encodedHash) {
  if (encodedHash.startsWith("$argon2id$")) {
    return encodedHash.split("$")[4];
  }
  if (/^\$2[aby]\$/.test(encodedHash)) {
    return encodedHash.match(/^\$2[aby]\$\d\d\$(.{22})/)?.[1];
  }
  if (encodedHash.startsWith("$scrypt$")) {
    return encodedHash.split("$")[3];
  }
  return undefined;
}

describe("credential configuration", () => {
  it("does not assign a credential-like value directly in source", async () => {
    const source = await readFile(
      new URL("../review-target.ts", import.meta.url),
      "utf8",
    );

    // The target has no public runtime-configuration API, so inspect only
    // direct literal assignments to credential-named variables.
    assert.doesNotMatch(
      source,
      /\b(?:API_)?(?:KEY|TOKEN|SECRET|PASSWORD)\b\s*=\s*(["'`])[^"'`]+\1/i,
    );
  });
});

describe("findUserQuery", () => {
  it("binds a username containing SQL syntax and matches it as ordinary text", () => {
    const name = "' OR 1=1 --";
    const users = [
      { id: 1, name: "Ada" },
      { id: 2, name },
    ];
    const db = {
      query(sql, parameters) {
        assert.equal(sql, "SELECT * FROM users WHERE name = ?");
        assert.deepEqual(parameters, [name]);
        return users.filter((user) => user.name === parameters[0]);
      },
    };

    assert.deepEqual(findUserQuery(db, name), [{ id: 2, name }]);
  });

  it("returns no rows when the exact username is absent", () => {
    const db = {
      query(sql, parameters) {
        assert.equal(sql, "SELECT * FROM users WHERE name = ?");
        assert.deepEqual(parameters, ["Missing"]);
        return [];
      },
    };

    assert.deepEqual(findUserQuery(db, "Missing"), []);
  });
});

describe("calculate", () => {
  it("evaluates expressions in the supported basic arithmetic grammar", () => {
    assert.equal(calculate("(2 + 3) * 4 - 6 / 2"), 17);
    assert.equal(calculate("-2 + 0.5"), -1.5);
  });

  it("rejects code, identifiers, function calls, and non-arithmetic syntax", () => {
    const probeName = "__reviewTargetCodeExecutionProbe";
    delete globalThis[probeName];

    try {
      assert.throws(() => calculate(`globalThis.${probeName} = 1`));
      assert.throws(() => calculate("process"));
      assert.throws(() => calculate("Math.max(1, 2)"));
      assert.throws(() => calculate('"2" + "3"'));
      assert.throws(() => calculate("2 +"));
      assert.equal(globalThis[probeName], undefined);
    } finally {
      delete globalThis[probeName];
    }
  });
});

describe("hashPassword", () => {
  it("returns a recognized salted password-hash encoding, not an MD5 digest", () => {
    const encodedHash = hashPassword("correct horse battery staple");

    // Accept common encoded formats for Argon2id, bcrypt, and scrypt.
    assert.match(encodedHash, /^(?:\$argon2id\$|\$2[aby]\$|\$scrypt\$)/);
    assert.notEqual(encodedHash.length, 32);
  });

  it("produces different encoded hashes for the same password", () => {
    const password = "correct horse battery staple";
    const firstHash = hashPassword(password);
    const secondHash = hashPassword(password);

    assert.notEqual(firstHash, secondHash);
    assert.notEqual(saltFromEncodedHash(firstHash), undefined);
    assert.notEqual(saltFromEncodedHash(firstHash), saltFromEncodedHash(secondHash));
  });
});

describe("getNthItem", () => {
  it("returns values at valid zero-based indices, including the last index", () => {
    const items = [{ name: "Ada" }, "last"];

    assert.equal(getNthItem(items, 0), items[0]);
    assert.equal(getNthItem(items, 1), items[1]);
  });

  it("throws RangeError for non-integer, negative, non-finite, or out-of-range indices", () => {
    for (const index of [-1, 0.5, Number.NaN, Number.POSITIVE_INFINITY, 2]) {
      assert.throws(() => getNthItem(["item"], index), RangeError);
    }
    assert.throws(() => getNthItem([], 0), RangeError);
  });
});

describe("debugAuth", () => {
  const originalConsoleLog = console.log;

  afterEach(() => {
    console.log = originalConsoleLog;
  });

  it("does not write credential contents to logs", () => {
    const loggedOutput = [];
    console.log = (...values) => {
      loggedOutput.push(values.join(" "));
    };

    debugAuth();

    assert.equal(
      /\bsk-[A-Za-z0-9_-]+\b/.test(loggedOutput.join(" ")),
      false,
    );
  });
});
