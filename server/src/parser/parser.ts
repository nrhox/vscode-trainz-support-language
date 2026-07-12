import type { Parser } from "web-tree-sitter";
import type { SourceFile } from "../ast/SourceFile";
import { ASTBuilder } from "../builder/AstBuilder";

export class TrainzScriptParser {
  private readonly builder = new ASTBuilder();

  constructor(
    private readonly parser: Parser,
  ) { }

  parse(text: string): SourceFile {
    const tree = this.parser.parse(text);
    if (!tree) {
      throw new Error("Failed to parse source.");
    }

    return this.builder.build(tree.rootNode);
  }
}