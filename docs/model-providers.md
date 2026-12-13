# Model providers

Connect cloud providers such as OpenAI, Anthropic, and Google Gemini, or use models running locally through Ollama or LM Studio. Once you add a provider, you can select its models in chat and switch between providers.

## Add a provider

1. Open Cosmo Studio and go to **Settings → Providers**.
2. Choose **Add Provider**, then select a cloud provider such as OpenAI or Google Gemini, or a local runtime such as Ollama.
3. For a cloud provider, create a key in that provider's account, paste it into Cosmo Studio, and save. Read our [OpenAI key guide](/blog/how-to-get-openai-api-key) or [Gemini key guide](/blog/how-to-get-gemini-api-key) for setup and billing notes.
4. For Ollama, [install Ollama and download a model](https://ollama.com/download) on your computer first. Select Ollama in Cosmo Studio; local inference does not need a cloud API key, but it uses your machine's resources.

Cloud providers process the prompts you send and may charge for API usage. Review their current pricing and privacy policies before sharing sensitive information. The [FAQ](./faq.md) explains the differences between cloud and local models.

## Choose a model

Open a [chat](./chat.md) and select a model from the composer. If a model is missing, check the connection in **Settings → Providers** and confirm the model is available to your account. Return to **Providers** to edit credentials or remove a connection.
