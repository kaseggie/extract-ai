# UI Start - Chakra UI Project

## Overview
A minimal React + TypeScript project using Chakra UI v3 and Bun runtime, ready for UI development with LLM assistance.

## Project Structure
```
ui-start/
├── package.json         # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── bunfig.toml        # Bun configuration
├── index.html         # HTML entry point
├── src/
│   ├── index.tsx      # React app entry with ChakraProvider
│   ├── App.tsx        # Main app component
│   └── theme/
│       └── index.ts   # Chakra UI theme configuration
```

## Available Commands

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## Key Technologies
- **Bun**: Fast JavaScript runtime and bundler
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Chakra UI v3**: Component library with MCP server integration

## Chakra UI MCP Server
The Chakra UI MCP server is available with:
- Standard components (Button, Box, Container, etc.)
- Pro components from various blocks (ai-code-and-preview, etc.)
- Use the chakra-ui-builder agent for rapid UI development

## Development Notes
- Hot reload enabled via `bun run --hot`
- TypeScript strict mode enabled
- Chakra UI theme customizable in `src/theme/index.ts`
- Ready for component development - just start building!

## Getting Started
1. Run `bun install` to install dependencies
2. Run `bun run dev` to start the development server
3. Open http://localhost:3000 in your browser
4. Start building UI components with Chakra UI!

## Troubleshooting
- The dev server uses a custom server.tsx file to handle transpilation and serving
- Hot reload is enabled automatically with `bun run --hot`
- If you see TypeScript errors from hooks, they can be safely ignored as Bun handles transpilation