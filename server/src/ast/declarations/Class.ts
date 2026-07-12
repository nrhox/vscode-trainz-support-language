import type { Identifier } from "../expression/Identifier";
import type { Modifier } from "../Modifier";
import type { Span } from "../Span";
import type { Visitor } from "../Visitor";
import type { ClassMember } from "./ClassMember";
import { Declaration } from "./Declaration";

export class ClassDeclaration extends Declaration {
  constructor(
    span: Span,
    name: Identifier,
    readonly modifiers: readonly Modifier[],
    readonly parent: Identifier | null,
    readonly members: readonly ClassMember[],
  ) {
    super(span, name);
  }

  accept<T>(
    visitor: Visitor<T>
  ): T {
    return visitor.visitClassDeclaration(this);
  }
}
