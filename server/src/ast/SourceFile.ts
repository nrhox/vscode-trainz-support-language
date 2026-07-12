import type { ClassDeclaration } from "./declarations/Class";
import type { IncludeDeclaration } from "./declarations/Include";
import { Node } from "./Node";
import type { Span } from "./Span";
import type { Visitor } from "./Visitor";

export class SourceFile extends Node {
  constructor(
    span: Span,
    readonly includes: readonly IncludeDeclaration[],
    readonly classDeclaration: readonly ClassDeclaration[],
  ) {
    super(span);
  }
  accept<T>(visitor: Visitor<T>): T {
    return visitor.visitSourceFile(this);
  }
}