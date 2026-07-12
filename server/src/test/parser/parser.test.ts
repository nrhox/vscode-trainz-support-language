import assert from "node:assert/strict";
import { Parser } from "web-tree-sitter";
import { TrainzScriptParser } from "../../parser";
import { LoadParser } from "../../parser/LanguageLoader";

let parser: TrainzScriptParser;

describe("TrainzScriptParser", () => {

  before(async () => {
    await Parser.init();

    parser = await LoadParser();
  });

  it("should parse an empty file", () => {
    const ast = parser.parse("");

    assert.ok(ast);
  });

});