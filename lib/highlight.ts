export type Lang = "cs" | "ts" | "json";

export interface Token {
  text: string;
  type:
    | "keyword"
    | "type"
    | "string"
    | "comment"
    | "number"
    | "property"
    | "plain"
    | "operator";
}

const CS_KEYWORDS = new Set([
  "public",
  "private",
  "protected",
  "internal",
  "class",
  "interface",
  "record",
  "struct",
  "enum",
  "namespace",
  "using",
  "get",
  "set",
  "init",
  "new",
  "return",
  "null",
  "true",
  "false",
  "void",
  "static",
  "readonly",
  "required",
  "override",
  "virtual",
  "abstract",
  "sealed",
  "partial",
  "async",
  "await",
  "var",
  "this",
  "base",
  "if",
  "else",
  "for",
  "foreach",
  "while",
  "do",
  "switch",
  "case",
  "break",
  "continue",
  "throw",
  "try",
  "catch",
  "finally",
  "int",
  "string",
  "bool",
  "decimal",
  "double",
  "float",
  "long",
  "byte",
  "char",
  "object",
  "where",
  "select",
  "from",
  "orderby",
  "in",
]);

const TS_KEYWORDS = new Set([
  "export",
  "import",
  "from",
  "interface",
  "type",
  "class",
  "extends",
  "implements",
  "const",
  "let",
  "var",
  "function",
  "return",
  "new",
  "null",
  "undefined",
  "true",
  "false",
  "void",
  "number",
  "string",
  "boolean",
  "any",
  "unknown",
  "never",
  "readonly",
  "public",
  "private",
  "protected",
  "static",
  "async",
  "await",
  "if",
  "else",
  "for",
  "while",
  "break",
  "continue",
  "throw",
  "try",
  "catch",
  "finally",
  "default",
  "as",
  "of",
  "in",
  "keyof",
  "typeof",
  "instanceof",
]);

const JSON_KEYWORDS = new Set(["true", "false", "null"]);

function tokenizeLine(line: string, lang: Lang): Token[] {
  if (lang === "json") return tokenizeJSONLine(line);

  const keywords = lang === "cs" ? CS_KEYWORDS : TS_KEYWORDS;
  const tokens: Token[] = [];
  const mainPart = line;

  let i = 0;
  while (i < mainPart.length) {
    // Comment
    if (mainPart[i] === "/" && mainPart[i + 1] === "/") {
      tokens.push({ text: mainPart.slice(i), type: "comment" });
      return tokens;
    }

    // String (double quote)
    if (mainPart[i] === '"') {
      let j = i + 1;
      while (j < mainPart.length && mainPart[j] !== '"') {
        if (mainPart[j] === "\\") j++;
        j++;
      }
      tokens.push({ text: mainPart.slice(i, j + 1), type: "string" });
      i = j + 1;
      continue;
    }

    // String (single quote / char)
    if (mainPart[i] === "'") {
      let j = i + 1;
      while (j < mainPart.length && mainPart[j] !== "'") {
        if (mainPart[j] === "\\") j++;
        j++;
      }
      tokens.push({ text: mainPart.slice(i, j + 1), type: "string" });
      i = j + 1;
      continue;
    }

    // Number (only if not preceded by identifier char)
    if (
      /[0-9]/.test(mainPart[i]) &&
      (i === 0 || !/[a-zA-Z_]/.test(mainPart[i - 1]))
    ) {
      let j = i;
      while (j < mainPart.length && /[0-9._mMfFdDlL]/.test(mainPart[j])) j++;
      tokens.push({ text: mainPart.slice(i, j), type: "number" });
      i = j;
      continue;
    }

    // Identifier / keyword / type
    if (/[a-zA-Z_@]/.test(mainPart[i])) {
      let j = i;
      const isAt = mainPart[i] === "@";
      if (isAt) j++;
      while (j < mainPart.length && /[a-zA-Z0-9_]/.test(mainPart[j])) j++;
      const word = mainPart.slice(i, j);
      const bare = isAt ? word.slice(1) : word;
      let type: Token["type"] = "plain";
      if (keywords.has(bare)) {
        type = "keyword";
      } else if (/^[A-Z]/.test(bare)) {
        type = "type";
      }
      tokens.push({ text: word, type });
      i = j;
      continue;
    }

    // Operator chars: keep them plain but separate
    tokens.push({ text: mainPart[i], type: "plain" });
    i++;
  }

  return tokens;
}

function tokenizeJSONLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    if (ch === '"') {
      let j = i + 1;
      while (j < line.length && line[j] !== '"') {
        if (line[j] === "\\") j++;
        j++;
      }
      const str = line.slice(i, j + 1);
      // Check if key (followed by colon)
      let k = j + 1;
      while (k < line.length && line[k] === " ") k++;
      const isKey = k < line.length && line[k] === ":";
      tokens.push({ text: str, type: isKey ? "property" : "string" });
      i = j + 1;
      continue;
    }

    if (/[0-9\-]/.test(ch)) {
      let j = i + (ch === "-" ? 1 : 0);
      while (j < line.length && /[0-9.eE+\-]/.test(line[j])) j++;
      if (j > i + (ch === "-" ? 1 : 0)) {
        tokens.push({ text: line.slice(i, j), type: "number" });
        i = j;
        continue;
      }
    }

    if (/[a-z]/.test(ch)) {
      let j = i;
      while (j < line.length && /[a-z]/.test(line[j])) j++;
      const word = line.slice(i, j);
      tokens.push({
        text: word,
        type: JSON_KEYWORDS.has(word) ? "keyword" : "plain",
      });
      i = j;
      continue;
    }

    tokens.push({ text: ch, type: "plain" });
    i++;
  }

  return tokens;
}

export function tokenize(code: string, lang: Lang): Token[][] {
  return code.split("\n").map((line) => tokenizeLine(line, lang));
}
