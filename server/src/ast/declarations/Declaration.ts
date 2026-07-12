import type { Identifier } from "../expression/Identifier";
import { Node } from "../Node";
import type { Span } from "../Span";

export abstract class Declaration extends Node {
  constructor(
    span: Span,
    readonly name: Identifier,
  ) {
    super(span);
  }
}