import assert from "assert";
import test from "node:test";
import { Modifier } from "../../ast/Modifier";
import { LoadParser } from "../../parser/LanguageLoader";

test("parse class declaration", async () => {
  const parser = await LoadParser();

  const ast = parser.parse(`
    class GELOCO
    {

    };

    public final class Human
    {

    };

    public class GEU18C isclass Loco
    {

    };    
  `);

  const [geloco, human, geu18c] = ast.classDeclaration;

  assert.equal(
    ast.classDeclaration.length,
    3,
  );
  assert.ok(geloco);
  assert.ok(human);
  assert.ok(geu18c);

  assert.equal(geloco?.name.text, "GELOCO");
  assert.equal(human?.name.text, "Human");
  assert.equal(geu18c?.name.text, "GEU18C");

  assert.equal(geloco?.modifiers.length, 0);
  assert.equal(geloco?.parent, null);
  assert.deepStrictEqual(
    human?.modifiers,
    [Modifier.Public, Modifier.Final],
  );
  assert.equal(geu18c?.parent?.text, "Loco");
  assert.equal(geu18c?.modifiers.at(0), Modifier.Public);
});