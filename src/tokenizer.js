/**
 * Tokenizer - converts template strings into tokens with line/column tracking
 * Author: Omaine Lewis
 * Company: Lewis Advirtising & Marketing
 *
 * The Tokenizer scans a template string and breaks it into tokens, tracking
 * line and column positions for error reporting. It recognizes:
 * - Text nodes (literal content)
 * - Variable expressions: [[variable]] (escaped) or [[[variable]]] (raw)
 * - Directives: [[#if condition]], [[#each items]], [[/if]], [[/each]]
 *
 * Each token includes its type, value/expression, line, and column position.
 *
 * Example:
 * const tokenizer = new Tokenizer();
 * const tokens = tokenizer.tokenize('Hello [[user.name]]');
 */

/**
 * Token type constants.
 * @type {Object}
 */
export const TOKEN_TYPES = {
  TEXT: 'TEXT',
  VAR: 'VAR',                    // [[variable]]
  RAW: 'RAW',                    // [[[variable]]]
  IF_START: 'IF_START',          // <<#if condition>>
  IF_END: 'IF_END',              // [[/if]]
  EACH_START: 'EACH_START',      // [[#each items]]
  EACH_END: 'EACH_END',          // [[/each]]
};

export class Tokenizer {
  /**
   * Tokenize a template string into a token array.
   * Scans the template and produces tokens for text, variables, and directives.
   * Maintains accurate line and column tracking for error reporting.
   *
   * @param {string} template - Template string to tokenize.
   * @returns {Array<Object>} Array of token objects with type, value/expression, line, col.
   * @throws {Error} If template is not a string or contains unclosed expressions.
   */
  tokenize(template) {
    if (typeof template !== 'string') {
      throw new Error('Template must be a string');
    }

    const tokens = [];
    let pos = 0;
    const len = template.length;
    let line = 1;
    let col = 1;
    let textBuffer = '';

    const pushTextToken = () => {
      if (textBuffer) {
        tokens.push({
          type: TOKEN_TYPES.TEXT,
          value: textBuffer,
          line,
          col: col - textBuffer.length // start column of this text
        });
        textBuffer = '';
      }
    };

    while (pos < len) {
      const ch = template[pos];

      if (ch === '[' && pos + 1 < len && template[pos + 1] === '[') {
        pushTextToken();

        let isRaw = false;
        let exprStart = pos + 2;
        if (pos + 2 < len && template[pos + 2] === '[') {
          isRaw = true;
          exprStart = pos + 3;
        }

        const closeMarker = isRaw ? ']]]' : ']]';
        const closePos = template.indexOf(closeMarker, exprStart);
        if (closePos === -1) {
          throw new Error(`Unclosed expression at line ${line}, column ${col}`);
        }

        const expression = template.substring(exprStart, closePos).trim();
        this._processExpression(expression, isRaw, tokens, line, col);

        // Move position past the closing brackets
        const markerLen = closeMarker.length;
        for (let i = 0; i < closePos + markerLen - pos; i++) {
          if (template[pos + i] === '\n') {
            line++;
            col = 1;
          } else {
            col++;
          }
        }
        pos = closePos + markerLen;
      } else {
        if (ch === '\n') {
          line++;
          col = 1;
        } else {
          col++;
        }
        textBuffer += ch;
        pos++;
      }
    }

    pushTextToken();
    return tokens;
  }

  /**
   * Process and classify a template expression.
   * Parses expressions like 'variable', '#if condition', '#each items', '/if', '/each'.
   * Creates appropriate tokens and performs validation.
   *
   * @private
   * @param {string} expr - Expression content (without [[ ]] brackets).
   * @param {boolean} isRaw - True if expression was [[[...]]] (unescaped).
   * @param {Array<Object>} tokens - Token array to append to.
   * @param {number} line - Current line number.
   * @param {number} col - Current column number.
   * @throws {Error} If directive syntax is invalid or unknown.
   */
  _processExpression(expr, isRaw, tokens, line, col) {
    if (isRaw) {
      tokens.push({ type: TOKEN_TYPES.RAW, expression: expr, line, col });
      return;
    }

    if (expr.startsWith('#if ')) {
      const condition = expr.slice(4).trim();
      if (!condition) throw new Error(`If directive requires a condition at line ${line}, col ${col}`);
      tokens.push({ type: TOKEN_TYPES.IF_START, condition, line, col });
    } else if (expr.startsWith('#each ')) {
      const items = expr.slice(6).trim();
      if (!items) throw new Error(`Each directive requires an items expression at line ${line}, col ${col}`);
      tokens.push({ type: TOKEN_TYPES.EACH_START, items, line, col });
    } else if (expr === '/if') {
      tokens.push({ type: TOKEN_TYPES.IF_END, line, col });
    } else if (expr === '/each') {
      tokens.push({ type: TOKEN_TYPES.EACH_END, line, col });
    } else if (expr.startsWith('/')) {
      throw new Error(`Unknown closing directive "${expr}" at line ${line}, col ${col}`);
    } else {
      tokens.push({ type: TOKEN_TYPES.VAR, expression: expr, line, col });
    }
  }
}