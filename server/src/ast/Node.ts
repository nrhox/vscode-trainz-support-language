import type { Span } from "./Span";
import type { Visitor } from "./Visitor";

export abstract class Node {
  constructor(
    readonly span: Span
  ) { }

  abstract accept<T>(
    visitor: Visitor<T>
  ): T;

}