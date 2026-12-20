const ALLOWED = /^(\/\s*<(reference|amd-)|!|\s*(@ts-expect-error|@ts-nocheck|eslint-(disable|enable)|@vite-ignore|[@#]__PURE__|(v8|c8|istanbul) ignore|@vitest-environment|@license|@preserve))/

export default {
  meta: { type: 'suggestion', schema: [], messages: { comment: 'No code comments. Use a clearer name, or put the fact in docs/.' } },
  create: (context) => ({
    Program() {
      for (const c of context.sourceCode.getAllComments()) {
        if (c.type !== 'Shebang' && !ALLOWED.test(c.value)) context.report({ loc: c.loc, messageId: 'comment' })
      }
    },
  }),
}
