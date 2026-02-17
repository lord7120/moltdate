/**
 * Central LLM service stub.
 * All future LLM calls must go through this module.
 *
 * TODO: Implement provider selection based on process.env.ACTIVE_LLM_PROVIDER
 *       and route calls to OpenAI or Gemini via LangChain.
 */
async function invokeLLM(/* params */) {
  return {
    success: false,
    message: 'LLM service not implemented yet.',
  };
}

module.exports = {
  invokeLLM,
};

