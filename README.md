# UI Start - Chakra UI v3 + Bun Template

A minimal React + TypeScript starter template optimized for rapid UI development with LLMs.

## Quick Start

```bash
# Clone this template
git clone <your-repo-url> my-app
cd my-app

# Install dependencies
bun install

# Start dev server
bun run dev
```

Open http://localhost:3000

## Features

- ⚡ Bun runtime for fast development
- 🎨 Chakra UI v3 pre-configured
- 🤖 Optimized for LLM-assisted development
- 🔥 Hot reload enabled
- 📝 TypeScript configured
- 🛠️ MCP server integration ready

## For LLM Development

When working with Claude or other LLMs:
1. The Chakra UI MCP server provides access to Pro components
2. Use the `chakra-ui-builder` agent for rapid UI development
3. CLAUDE.md contains project-specific context

## Template Structure

```
├── src/
│   ├── index.tsx      # App entry point
│   ├── App.tsx        # Main component
│   └── theme/         # Chakra UI theme
├── server.tsx         # Bun dev server
├── CLAUDE.md          # LLM context
└── package.json       # Dependencies
```

## Why This Template?

- **Minimal**: Just enough to start building, no bloat
- **LLM-Ready**: Structured for AI-assisted development
- **Fast**: Bun's speed for quick iterations
- **Modern**: Latest React 18 + Chakra UI v3