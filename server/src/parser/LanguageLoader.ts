import path from "path";
import { Language, Parser } from "web-tree-sitter";
import { TrainzScriptParser } from "./parser";

let parser: TrainzScriptParser | null = null;

export async function LoadParser(): Promise<TrainzScriptParser> {
  if (parser) {
    return parser;
  }

  await Parser.init();

  const wasmPath = path.join(
    process.cwd(),
    "server",
    "src",
    "grammars",
    "tree-sitter-trainzscript.wasm",
  );

  const language = await Language.load(wasmPath);
  const tsParser = new Parser();
  tsParser.setLanguage(language);
  parser = new TrainzScriptParser(tsParser);
  return parser;

}