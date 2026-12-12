# Deployment Cookbook

A reference implementation for running a LangChain agent in production: a full-stack chat app with a streaming UI, subagents, and thread history.

## js-langsmith

[`js-langsmith`](./js-langsmith) runs a deep agent on [LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server). Its Vite + React chat UI streams from the server with [`@langchain/react`](https://www.npmjs.com/package/@langchain/react) 2.0 and deploys to Vercel, Netlify, or Cloudflare Pages.

The agent is a coordinator that delegates to a `researcher` subagent with a `search_web` tool and a `math-whiz` subagent with a `calculator` tool. Both tools are mocks, so the example runs without outside services. Swap in your own tools and models when you build on it.

For the full walkthrough, from a local checkout to a deployed agent and UI, see [Deploy with LangSmith and Vite](https://docs.langchain.com/langsmith/deploy-vite-langsmith).

## Earlier examples

This repository also had Next.js, SvelteKit, Nuxt, Cloudflare Workers, and Deno Deploy apps that hosted the agent inside the web app. Those apps serve the [event streaming protocol](https://docs.langchain.com/langsmith/event-streaming), which is deprecated, and a future release will remove it. Their last version is at commit [`2c3c291`](https://github.com/langchain-ai/deployment-cookbook/tree/2c3c291370ec99cf3e35441a65457586546ac424). With `@langchain/react` 2.0, a custom backend plugs in through a [custom transport](https://github.com/langchain-ai/langgraphjs/blob/main/libs/sdk-react/docs/custom-transport.md).
