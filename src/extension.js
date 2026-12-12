'use strict';

function activate(context) {
  const config = () => vscode.workspace.getConfiguration('smartHtmlCss');
  const htmlProvider = vscode.languages.registerCompletionItemProvider({ language: 'html' }, {
    provideCompletionItems(document, position) {
      if (!config().get('html.enabled', true)) return [];
      const cfg = config();
      return htmlCompletions(document, position, {
        showGlobalAttributes: cfg.get('html.showGlobalAttributes', false),
        showElementSpecificAttributes: cfg.get('html.showElementSpecificAttributes', true),
        showAttributeDocumentation: cfg.get('html.showAttributeDocumentation', true)
      });
    }
  }, '<', ' ', '"', "'");
  const cssProviders = ['css','scss','less'].map(language => vscode.languages.registerCompletionItemProvider({ language }, {
    provideCompletionItems(document, position) {
      if (!config().get('css.enabled', true)) return [];
      return cssCompletions(document, position);
    }
  }, ':', '-', ' ', ';', '{', '#', '('));
  const toggle = vscode.commands.registerCommand('smartHtmlCss.toggle', async () => {
    const html = config().get('html.enabled', true), css = config().get('css.enabled', true);
    await config().update('html.enabled', !html, vscode.ConfigurationTarget.Global);
    await config().update('css.enabled', !css, vscode.ConfigurationTarget.Global);
    vscode.window.showInformationMessage(`Smart HTML & CSS IntelliSense ${!html && !css ? 'enabled' : 'disabled'}.`);
  });
  context.subscriptions.push(htmlProvider, ...cssProviders, toggle);
}
function deactivate() {}
module.exports = { activate, deactivate };
