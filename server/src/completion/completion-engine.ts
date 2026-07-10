import type { CompletionItem, CompletionParams, Connection } from "vscode-languageserver/node";
import { createKeywordItems } from "../language/keyword";

export class CompletionProvider {
  public register(connection: Connection) {
    connection.onCompletion((params) => {
      return this.onCompletion(params);
    });
  }

  private onCompletion(
    _params: CompletionParams,
  ): CompletionItem[] {
    return createKeywordItems();
  }
}