# Ada SDK for JavaScript/TypeScript

**PUBLIC REPOSITORY** - Official JavaScript/TypeScript SDK for Ada intelligence.

## Installation

```bash
npm install @ada-intelligence/sdk
```

or

```bash
yarn add @ada-intelligence/sdk
```

## Quick Start

```typescript
import Ada from '@ada-intelligence/sdk';

const ada = new Ada({
  apiUrl: 'http://localhost:8080'
});

// Analyze a webpage
const result = await ada.analyze('https://example.com');
console.log('Patterns:', result.patterns);
console.log('Intent:', result.intent);

// Get saved patterns
const patterns = await ada.getPatterns();
console.log('Saved patterns:', patterns);

// Execute automation
const automateResult = await ada.automate('pattern-123', {
  username: 'user',
  password: 'pass'
});
console.log('Success:', automateResult.success);
```

## API Reference

### Constructor

```typescript
new Ada(config?: AdaConfig)
```

**Config options:**
- `apiUrl` - Ada API endpoint (default: `http://localhost:8080`)
- `apiKey` - Optional API key for authentication

### Methods

#### `analyze(url: string, html?: string): Promise<AnalyzeResult>`

Analyze a webpage for automation patterns.

```typescript
const result = await ada.analyze('https://github.com/login');
// {
//   patterns: ['login_form', 'oauth'],
//   intent: 'authentication',
//   suggestions: ['Use OAuth', 'Enable 2FA']
// }
```

#### `getPatterns(): Promise<Pattern[]>`

Get all saved automation patterns.

```typescript
const patterns = await ada.getPatterns();
// [
//   {
//     id: 'pattern-123',
//     domain: 'github.com',
//     actions: ['click #login', 'fill #username']
//   }
// ]
```

#### `savePattern(pattern: Pattern): Promise<void>`

Save a new automation pattern.

```typescript
await ada.savePattern({
  id: 'my-pattern',
  domain: 'example.com',
  actions: ['click .button']
});
```

#### `automate(patternId: string, params?: object): Promise<AutomateResult>`

Execute automation using a saved pattern.

```typescript
const result = await ada.automate('login-pattern', {
  username: 'myuser',
  password: 'mypass'
});
// { success: true, result: {...} }
```

#### `health(): Promise<{status: string, version: string}>`

Check API health.

```typescript
const health = await ada.health();
// { status: 'healthy', version: '0.1.0' }
```

## TypeScript Support

This SDK is written in TypeScript and includes full type definitions.

```typescript
import Ada, { Pattern, AnalyzeResult } from '@ada-intelligence/sdk';

const ada = new Ada();
const result: AnalyzeResult = await ada.analyze('https://example.com');
```

## Browser Usage

```html
<script src="https://unpkg.com/@ada-intelligence/sdk"></script>
<script>
  const ada = new Ada.default();
  ada.analyze('https://example.com').then(result => {
    console.log(result);
  });
</script>
```

## Examples

### Node.js Script

```javascript
const Ada = require('@ada-intelligence/sdk');

async function main() {
  const ada = new Ada();

  // Analyze
  const analysis = await ada.analyze('https://example.com/login');

  // Save pattern if intent is login
  if (analysis.intent === 'login') {
    await ada.savePattern({
      id: 'example-login',
      domain: 'example.com',
      actions: ['click #login-btn', 'fill #username', 'fill #password']
    });
  }

  // Execute
  const result = await ada.automate('example-login', {
    username: process.env.USER,
    password: process.env.PASS
  });

  console.log('Automation result:', result);
}

main();
```

## License

MIT License
