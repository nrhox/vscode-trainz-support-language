import { Identifier } from "../../ast/expression/Identifier";
import type { BuilderContext } from "../BuilderContext";
import type { TSNode } from "../TreeSitter";

export class IdentifierBuilder {
  constructor(
    private readonly context: BuilderContext,
  ) { }

  build(node: TSNode): Identifier {
    return new Identifier(
      this.context.span(node),
      node.text,
    );
  }
}