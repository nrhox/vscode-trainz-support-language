export interface Position {
  readonly row: number;
  readonly column: number;
  readonly index: number;
}

export interface Span {
  readonly start: Position;
  readonly end: Position;
}