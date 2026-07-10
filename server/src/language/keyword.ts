import { CompletionItemKind } from "vscode-languageserver/node";

export const CONTROL_KEYWORDS = [
  "break",
  "case",
  "continue",
  "default",
  "if",
  "else",
  "for",
  "goto",
  "return",
  "switch",
  "while",
] as const;

export const EVENT_KEYWORDS = [
  "on",
  "wait",
] as const;

export const SPECIAL_KEYWORDS = [
  "game",
  "size",
] as const;

export const DECLARATION_KEYWORDS = [
  "class",
  "include",
  "define",
] as const;

export const MODIFIERS = [
  "public",
  "static",
  "native",
  "final",
  "thread",
] as const;

export const LITERALS = [
  "true",
  "false",
  "null",
] as const;

export const LOGICAL_KEYWORDS = [
  "and",
  "or",
] as const;

export const OBJECT_KEYWORDS = [
  "new",
  "me",
  "inherited",
  "copy",
  "cast",
  "isclass",
] as const;

export const DATA_TYPES = [
  "void",
  "bool",
  "char",
  "int",
  "float",
  "string",
] as const;

export const KEYWORDS = [
  ...CONTROL_KEYWORDS,
  ...LOGICAL_KEYWORDS,
  ...LITERALS,
  ...DATA_TYPES,
  ...DECLARATION_KEYWORDS,
  ...MODIFIERS,
  ...OBJECT_KEYWORDS,
  ...EVENT_KEYWORDS,
  ...SPECIAL_KEYWORDS,
] as const;

export function createKeywordItems() {
  return KEYWORDS.map((keyword) => ({
    label: keyword,
    kind: CompletionItemKind.Keyword,
  }));
}