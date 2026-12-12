'use strict';

const vscode = require('vscode');
const { ELEMENT_ATTRIBUTES, INPUT_TYPES, GLOBAL_ATTRIBUTES, ATTR_DOCS, VALUE_SUGGESTIONS, HTML_TAGS, TAG_DOCS } = require('../data/html');
const { createCompletionItem } = require('../utils/completionItem');

function tagCompletions(document, position) {
  const before = document.getText().slice(0, document.offsetAt(position));
  const open = before.lastIndexOf('<');
  const close = before.lastIndexOf('>');
  if (open < 0 || open < close) return null;
  const fragment = before.slice(open + 1);
  if (/[\s/>]/.test(fragment) || fragment.startsWith('!') || fragment.startsWith('?')) return null;
  const prefix = fragment.toLowerCase();
  const start = position.translate(0, -fragment.length);
  return HTML_TAGS.filter(tag => tag.startsWith(prefix)).map(tag => {
    const description = TAG_DOCS[tag] || `Represents the HTML <${tag}> element.`;
    const c = new vscode.CompletionItem(tag, vscode.CompletionItemKind.Class);
    c.detail = 'HTML element';
    c.documentation = new vscode.MarkdownString(`**<${tag}>**\n\n${description}\n\n**Example**\n\n\`\`\`html\n<${tag}></${tag}>\n\`\`\``);
    c.insertText = tag;
    c.range = new vscode.Range(start, position);
    c.sortText = `0_${tag}`;
    return c;
  });
}

function parseTag(text, offset) {
  const before = text.slice(0, offset);
  const start = before.lastIndexOf('<'), end = before.lastIndexOf('>');
  if (start < 0 || start < end) return null;
  const chunk = before.slice(start + 1);
  if (/^\s*[!/]/.test(chunk)) return null;
  const m = chunk.match(/^([a-zA-Z][\w:-]*)\b([\s\S]*)$/);
  return m ? { name: m[1].toLowerCase(), attrs: m[2] } : null;
}
function parseCurrentValue(attrs) {
  const m = attrs.match(/(?:^|\s)([\w:-]+)\s*=\s*(["'])([^"']*)$/);
  return m ? { attribute: m[1].toLowerCase(), quote: m[2], partial: m[3] } : null;
}
function attrDoc(name, tag) {
  const d = ATTR_DOCS[name];
  if (d) return `**${name}**\n\n${d[0]}\n\n**Accepted value:** ${d[1]}\n\n**Example**\n\n\`\`\`html\n${d[2]}\n\`\`\``;
  return `**${name}**\n\nHTML attribute available on \`<${tag}>\`.\n\n**Example**\n\n\`\`\`html\n<${tag} ${name}="value">\n\`\`\``;
}
function htmlCompletions(document, position, settings) {
  const tagItems = tagCompletions(document, position);
  if (tagItems) return tagItems;
  const tag = parseTag(document.getText(), document.offsetAt(position));
  if (!tag) return [];
  const valueContext = parseCurrentValue(tag.attrs);
  if (valueContext) {
    const key = `${tag.name}:${valueContext.attribute}`;
    const values = VALUE_SUGGESTIONS[key] || (['true','false'].includes(valueContext.partial) ? ['true','false'] : []);
    return values.filter(v => v.toLowerCase().startsWith(valueContext.partial.toLowerCase())).map(v => {
      const c = createCompletionItem(v, `Value for ${tag.name}[${valueContext.attribute}]`, `**${v}**\n\nSuggested value for \`${valueContext.attribute}\` on \`<${tag.name}>\`.\n\n\`\`\`html\n<${tag.name} ${valueContext.attribute}="${v}">\n\`\`\``, vscode.CompletionItemKind.EnumMember);
      c.sortText = `0_${v}`; return c;
    });
  }
  // An unfinished quoted value is not an attribute-name context.
  if (/[=]\s*["'][^"']*$/.test(tag.attrs)) return [];
  let attrs = settings.showElementSpecificAttributes ? [...(ELEMENT_ATTRIBUTES[tag.name] || [])] : [];
  if (tag.name === 'input') {
    const t = (tag.attrs.match(/\btype\s*=\s*["']?([\w-]+)/i) || [])[1] || 'text';
    attrs = [...new Set([...attrs.filter(a => !Object.values(INPUT_TYPES).flat().includes(a)), ...(INPUT_TYPES[t.toLowerCase()] || INPUT_TYPES.text)])];
  }
  if (settings.showGlobalAttributes) attrs = [...new Set([...attrs, ...GLOBAL_ATTRIBUTES])];
  const used = new Set([...tag.attrs.matchAll(/(?:^|\s)([\w:-]+)(?=\s|=|$)/g)].map(m => m[1].toLowerCase()));
  return attrs.filter(a => !used.has(a)).map(a => {
    const documentation = settings.showAttributeDocumentation ? attrDoc(a, tag.name) : `HTML attribute available on <${tag.name}>.`;
    const c = createCompletionItem(a, `HTML attribute · <${tag.name}>`, documentation, vscode.CompletionItemKind.Field);
    c.sortText = `0_${a}`; return c;
  });
}


module.exports = { htmlCompletions };
