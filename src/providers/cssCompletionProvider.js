'use strict';

const vscode = require('vscode');
const { CSS_PROPERTIES, CSS_VALUES, PSEUDO_CLASSES, PSEUDO_ELEMENTS } = require('../data/css');
const { createCompletionItem } = require('../utils/completionItem');

function cssPropertyDoc(p) {
  const examples = {
    display: 'display: flex;', 'justify-content': 'justify-content: space-between;', 'align-items': 'align-items: center;',
    'flex-direction': 'flex-direction: column;', 'grid-template-columns': 'grid-template-columns: repeat(3, 1fr);',
    color: 'color: #333333;', 'background-color': 'background-color: #f5f5f5;', margin: 'margin: 1rem;', padding: 'padding: 1rem;',
    position: 'position: relative;', width: 'width: 100%;', height: 'height: auto;'
  };
  return `**${p}**\n\nCSS property used to control ${p.replace(/-/g, ' ')}.\n\n**Example**\n\n\`\`\`css\n.example {\n  ${examples[p] || `${p}: inherit;`}\n}\n\`\`\``;
}
function cssValueDoc(prop, value) {
  return `**${value}**\n\nSuggested value for CSS property \`${prop}\`.\n\n\`\`\`css\n.example { ${prop}: ${value}; }\n\`\`\``;
}
function cssContext(document, position) {
  const before = document.getText().slice(0, document.offsetAt(position));
  const line = document.lineAt(position.line).text.slice(0, position.character);
  const open = before.lastIndexOf('{'), close = before.lastIndexOf('}');
  const insideBlock = open > close;
  if (!insideBlock) {
    const selectorMatch = line.match(/(::?|:)\s*([\w-]*)$/);
    if (selectorMatch) return { kind: 'pseudo', prefix: selectorMatch[2], pseudo: selectorMatch[1] === '::' ? PSEUDO_ELEMENTS : PSEUDO_CLASSES };
    return null;
  }
  const block = before.slice(open + 1);
  const declaration = block.slice(Math.max(block.lastIndexOf(';'), block.lastIndexOf('\n')) + 1);
  const colon = declaration.indexOf(':');
  if (colon < 0) return { kind: 'property', prefix: declaration.trim().match(/[\w-]*$/)?.[0] || '' };
  const prop = declaration.slice(0, colon).trim().toLowerCase();
  const value = declaration.slice(colon + 1).trim();
  return { kind: 'value', prop, prefix: value.match(/[\w#.-]*$/)?.[0] || '' };
}
function cssCompletions(document, position) {
  const ctx = cssContext(document, position);
  if (!ctx) return [];
  if (ctx.kind === 'pseudo') return ctx.pseudo.filter(p => p.startsWith(ctx.prefix)).map(p => createCompletionItem(p, 'CSS selector pseudo', `Pseudo selector \`:${p}\`.`, vscode.CompletionItemKind.Keyword));
  if (ctx.kind === 'property') return CSS_PROPERTIES.filter(p => p.startsWith(ctx.prefix)).map(p => createCompletionItem(p, 'CSS property', cssPropertyDoc(p), vscode.CompletionItemKind.Property));
  const values = CSS_VALUES[ctx.prop] || (ctx.prop.includes('color') || ctx.prop === 'color' ? ['transparent','currentColor','red','blue','black','white','#000000','rgb()','hsl()'] :
    ['auto','none','inherit','initial','unset','revert','0','1rem','100%','fit-content','min-content','max-content']);
  const common = ['inherit','initial','unset','revert'];
  return [...new Set([...values, ...common])].filter(v => v.toLowerCase().startsWith(ctx.prefix.toLowerCase())).map(v => createCompletionItem(v, `CSS value · ${ctx.prop}`, cssValueDoc(ctx.prop, v), vscode.CompletionItemKind.Value));
}


module.exports = { cssCompletions };
