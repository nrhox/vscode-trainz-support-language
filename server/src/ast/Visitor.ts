import type { ClassDeclaration } from "./declarations/Class";
import type { IncludeDeclaration } from "./declarations/Include";
import type { Identifier } from "./expression/Identifier";
import type { StringLiteral } from "./literals/String";
import type { SourceFile } from "./SourceFile";

export interface Visitor<T = void> {
  visitIdentifier(node: Identifier): T;
  visitStringLiteral(node: StringLiteral): T;
  visitIncludeDeclaration(node: IncludeDeclaration): T;
  visitClassDeclaration(node: ClassDeclaration): T;
  visitSourceFile(node: SourceFile): T;
}