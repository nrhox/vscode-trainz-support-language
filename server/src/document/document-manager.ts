import type { TextDocument } from "vscode-languageserver-textdocument";

export class DocumentManager {
  private documents = new Map<string, TextDocument>();

  open(document: TextDocument) {
    this.documents.set(document.uri, document);
  }

  update(document: TextDocument) {
    this.documents.set(document.uri, document);
  }

  close(uri: string) {
    this.documents.delete(uri);
  }

  get(uri: string): TextDocument | undefined {
    return this.documents.get(uri);
  }

  all(): TextDocument[] {
    return [...this.documents.values()];
  }
}