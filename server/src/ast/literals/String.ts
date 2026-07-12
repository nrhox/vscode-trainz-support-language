import { Node } from "../Node";
import type { Span } from "../Span";
import type { Visitor } from "../Visitor";

export class StringLiteral extends Node {
  constructor(
    span: Span,
    readonly value: string,
  ) {
    super(span);
  }

  accept<T>(
    visitor: Visitor<T>,
  ): T {
    return visitor.visitStringLiteral(this);
  }
}