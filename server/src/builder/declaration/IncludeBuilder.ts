import { IncludeDeclaration } from "../../ast/declarations/Include";
import type { BuilderContext } from "../BuilderContext";
import { StringBuilder } from "../literals/StringBuilder";
import type { TSNode } from "../TreeSitter";

export class IncludeBuilder {
  private readonly stringBuilder: StringBuilder;
  constructor(
    private readonly context: BuilderContext,
  ) {
    this.stringBuilder = new StringBuilder(
      context
    );
  }

  build(node: TSNode): IncludeDeclaration {
    const file = node.childForFieldName("file");
    if (!file) {
      throw new Error("Missing include file.");
    }

    return new IncludeDeclaration(
      this.context.span(node),
      this.stringBuilder.build(file),
    );
  }
}