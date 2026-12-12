'use strict';

const vscode = require('vscode');

/** Create a documented VS Code completion item. */
function createCompletionItem(label, detail, markdown, kind) {
  const completion = new vscode.CompletionItem(
    label,
    kind || vscode.CompletionItemKind.Property
  );
  completion.detail = detail;
  completion.documentation = new vscode.MarkdownString(markdown || detail);
  completion.insertText = label;
  return completion;
}

module.exports = { createCompletionItem };
