import { SourceFile } from "../../ast/SourceFile";
import type { BuilderContext } from "../BuilderContext";
import type { TSNode } from "../TreeSitter";
import { ClassBuilder } from "./ClassBuilder";
import { IncludeBuilder } from "./IncludeBuilder";

export class SourceFileBuilder {
  private readonly includeBuilder: IncludeBuilder;
  private readonly classBuilder: ClassBuilder;

  constructor(
    private readonly context: BuilderContext,
  ) {
    this.includeBuilder = new IncludeBuilder(context);
    this.classBuilder = new ClassBuilder(context);
  }

  build(node: TSNode): SourceFile {
    const includes = [];
    const declarations = [];

    for (const child of node.namedChildren) {
      switch (child.type) {
        case "include":
          includes.push(
            this.includeBuilder.build(child)
          );
          break;
        case "class_declaration":
          declarations.push(
            this.classBuilder.build(child)
          );
          break;
      }
    }

    return new SourceFile(
      this.context.span(node),
      includes,
      declarations,
    );
  }
}