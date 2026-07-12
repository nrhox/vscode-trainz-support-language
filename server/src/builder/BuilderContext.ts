import type { Span } from "../ast/Span";
import type { TSNode } from "./TreeSitter";

export class BuilderContext {
  span(node: TSNode): Span {
    return {
      start: {
        index: node.startIndex,
        row: node.startPosition.row,
        column: node.startPosition.column,
      },

      end: {
        index: node.endIndex,
        row: node.endPosition.row,
        column: node.endPosition.column,
      },
    };

  }
}