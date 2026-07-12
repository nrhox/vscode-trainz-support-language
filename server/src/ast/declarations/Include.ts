import type { StringLiteral } from "../literals/String";
import { Node } from "../Node";
import type { Span } from "../Span";
import type { Visitor } from "../Visitor";

export class IncludeDeclaration extends Node {
  constructor(
    span: Span,
    readonly file: StringLiteral,
  ) {
    super(span);
  }

  accept<T>(visitor: Visitor<T>): T {
    return visitor.visitIncludeDeclaration(this);
  }

}