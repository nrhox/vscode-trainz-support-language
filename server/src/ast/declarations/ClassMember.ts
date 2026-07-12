import { Node } from "../Node";
import type { Span } from "../Span";

export abstract class ClassMember extends Node {
  constructor(
    span: Span,
  ) {
    super(span);
  }
}