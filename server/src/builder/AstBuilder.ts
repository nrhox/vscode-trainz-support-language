import type { SourceFile } from "../ast/SourceFile";
import { BuilderContext } from "./BuilderContext";
import { SourceFileBuilder } from "./declaration/SourceFileBuilder";
import type { TSNode } from "./TreeSitter";

export class ASTBuilder {
  private readonly context: BuilderContext;
  private readonly sourceFile: SourceFileBuilder;

  constructor() {
    this.context = new BuilderContext();
    this.sourceFile = new SourceFileBuilder(
      this.context
    );
  }

  build(node: TSNode): SourceFile {
    if (node.type !== "source_file") {
      throw new Error(
        `Expected source_file, got '${node.type}'`
      );
    }
    return this.sourceFile.build(node);
  }
}