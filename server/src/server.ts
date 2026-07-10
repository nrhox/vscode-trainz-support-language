import { TextDocument } from "vscode-languageserver-textdocument";
import { createConnection, ProposedFeatures, TextDocuments, TextDocumentSyncKind } from "vscode-languageserver/node";
import { DocumentManager } from "./document/document-manager";

const connection = createConnection(ProposedFeatures.all);
const documents = new TextDocuments(TextDocument);
const manager = new DocumentManager();

connection.onInitialize(() => {
  return {
    capabilities: {
      textDocumentSync: TextDocumentSyncKind.Incremental,

      completionProvider: {
        resolveProvider: false,
      },
    },
  };
});

documents.onDidOpen((event) => {
  manager.open(event.document);
});

documents.onDidChangeContent(event => {
  manager.update(event.document);

  connection.sendDiagnostics({
    uri: event.document.uri,
    diagnostics: []
  });
});


documents.onDidClose(event => {
  manager.close(event.document.uri);
  connection.sendDiagnostics({
    uri: event.document.uri,
    diagnostics: []
  });
});

documents.listen(connection);
connection.listen();
