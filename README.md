# Syncfusion AI SDK TypeScript Demos

A browser app that shows what the Syncfusion AI SDK for TypeScript can do. A catalog page lists six samples. Each sample opens on its own page with four tabs: **Demo** (the running sample), **Code** (the sample's source files), **API** (the SDK classes and methods the sample uses) and **Settings** (options you can change and reset).

> **Upcoming release:** the AI SDK packages (`@syncfusion/ai-contract`, `@syncfusion/ai-core`, `@syncfusion/ai-diagnostics`, `@syncfusion/ai-governance` and `@syncfusion/ai-providers`) come with the upcoming public release. Until they are published, `npm install` fails with a 404 for these packages. Once they are published, the steps below work as written.

## Samples

The app uses the URL hash for routes, so it can be served from any folder.

| Route | Sample |
|---|---|
| `#/` | Catalog with one card per sample |
| `#/ai-workflow` | All functionalities: prompt, tool approval and final response |
| `#/generation` | Generation and streaming |
| `#/tools-approval` | Tool calling, authorization and approval |
| `#/models-fallback` | Providers, model switching and fallback |
| `#/structured-output` | Structured output |
| `#/diagnostics` | Observability and evaluation |

## Prerequisites

- Node.js 20 or later and npm.
- A key for at least one AI provider (Azure OpenAI, OpenAI, Anthropic, Gemini, AWS Bedrock, Mistral or Ollama). Every sample calls a live model.
- Optional: a Syncfusion license key. Without one the app still runs and shows the trial banner. See [license](#license).

## Run the demos

```bash
npm install        # install dependencies
npm run dev        # start the development server
npm run build      # type-check, then build to dist/
npm run preview    # serve the built app
```

## Provide your AI provider key

The app talks to your AI provider through a small server that runs with the dev and preview servers. Keys stay on that server and are never sent to the browser.

1. Copy `.env.example` to `.env`.
2. Fill in the values for the provider you want to use, for example `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_ENDPOINT` and `AZURE_OPENAI_DEPLOYMENT`, or `OPENAI_API_KEY`.
3. Restart `npm run dev`.

You can also connect a provider from the header of the running app. Each configured provider is available in the **Providers, model switching and fallback** sample.

Do not commit `.env`; it is ignored by git.

## License

`npm run dev` and `npm run build` run the Gulp `hide-license` task (copied from `ej-showcase-helper`) to hide the Syncfusion license banner.

To remove the Syncfusion trial banner, set `VITE_SYNCFUSION_LICENSE_KEY` in `.env`. The key is built into the page, so use a key that is meant for client-side use. Get a key from your Syncfusion account. Syncfusion packages require a valid Syncfusion license; see the [Syncfusion licensing documentation](https://help.syncfusion.com/).

## Learn more

See the [AI SDK TypeScript user guide](https://help.syncfusion.com/ai-sdk/typescript/overview).
