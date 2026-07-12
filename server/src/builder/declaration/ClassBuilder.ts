import { ClassDeclaration } from "../../ast/declarations/Class";
import type { ClassMember } from "../../ast/declarations/ClassMember";
import { Modifier } from "../../ast/Modifier";
import type { BuilderContext } from "../BuilderContext";
import { IdentifierBuilder } from "../expressions/IdentifierBuilder";
import type { TSNode } from "../TreeSitter";

export class ClassBuilder {
  private readonly identifierBuilder: IdentifierBuilder;

  constructor(
    private readonly context: BuilderContext,
  ) {
    this.identifierBuilder = new IdentifierBuilder(context);
  }

  build(node: TSNode): ClassDeclaration {
    const nameNode = node.childForFieldName("name");
    if (!nameNode) {
      throw new Error("Missing class name.");
    }

    let parentNode: TSNode | null = null;
    const modifiers: Modifier[] = [];

    for (const child of node.namedChildren) {
      if (child.type === "class_heritage") {
        parentNode = child.childForFieldName("parent");
      }

      if (child.type === "modifier") {
        modifiers.push(
          Modifier.fromText(child.text)
        );
      }
    }

    return new ClassDeclaration(
      this.context.span(node),
      this.identifierBuilder.build(nameNode),
      modifiers,
      parentNode
        ? this.identifierBuilder.build(parentNode)
        : null,

      this.buildMembers(node),
    );
  }

  private buildMembers(
    node: TSNode,
  ): ClassMember[] {
    const body = node.childForFieldName("body");
    if (!body) {
      return [];
    }

    const members: ClassMember[] = [];

    return members;

  }

}