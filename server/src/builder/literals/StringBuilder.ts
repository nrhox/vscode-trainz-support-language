import { StringLiteral } from "../../ast/literals/String";
import type { BuilderContext } from "../BuilderContext";
import type { TSNode } from "../TreeSitter";

export class StringBuilder {
  constructor(
    private readonly context: BuilderContext,
  ) { }

  build(node: TSNode): StringLiteral {
    return new StringLiteral(
      this.context.span(node),
      node.text.slice(1, -1),
    );
  }
}