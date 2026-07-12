import type Parser from "web-tree-sitter";

export type TSTree = Parser.Tree;
export type TSNode = Parser.Tree["rootNode"];
export type TSPoint = Parser.Point;