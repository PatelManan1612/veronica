# Module development

Implement the `VeronicaModule` interface in `src/core/registry/types.ts`. A module has a unique ID, a description and a synchronous `register` function that receives an MCP SDK server.

Register tools, resources and prompts in that function. Keep domain logic in the module and delegate external access to integration providers. Add the module to the available modules passed to `ModuleRegistry` in `createServer`, then include its ID in `VERONICA_MODULES` to enable it.

Registration failures stop creation of that server instance because the SDK may already have registered some capabilities. Add module tests and an SDK client integration test when introducing capabilities.
