import assert from "assert/strict";
import { test } from "mocha";
import { LoadParser } from "../../parser/LanguageLoader";

test("parse include declaration", async () => {
  const parser = await LoadParser();

  const ast = parser.parse(`
    include "ge.gs"
    include "train.gs"
  `);

  const [ge, train] = ast.includes;
  assert.ok(ge);
  assert.ok(train);

  assert.equal(ast.includes.length, 2);

  assert.equal(ge.file.value, "ge.gs");
  assert.equal(train.file.value, "train.gs");
});