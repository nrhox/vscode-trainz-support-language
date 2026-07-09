import { TextDocument } from "vscode-languageserver-textdocument";
import { createConnection, ProposedFeatures, TextDocuments, TextDocumentSyncKind } from "vscode-languageserver/node";

const connection = createConnection(ProposedFeatures.all);
const documents = new TextDocuments(TextDocument);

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
  console.log(event.document.uri);
});

documents.onDidChangeContent(event => {
  console.log(event.document.uri);

  connection.sendDiagnostics({
    uri: event.document.uri,
    diagnostics: []
  });
});


documents.onDidClose(event => {
  connection.sendDiagnostics({
    uri: event.document.uri,
    diagnostics: []
  });
});

documents.listen(connection);
connection.listen();
