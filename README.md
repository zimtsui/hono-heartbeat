# Hono Heartbeat

[![NPM Version](https://img.shields.io/npm/v/@zimtsui/hono-heartbeat?style=flat-square)](https://www.npmjs.com/package/@zimtsui/hono-heartbeat)

## Quick Start

```ts
import { Hono } from 'hono';
import { streamSSE } from 'hono/streaming';
import { Heartbeat } from '@zimtsui/hono-heartbeat';

const app = new Hono();
app.use('/', async honoctx => {
    const heartbeat = new Heartbeat(honoctx);
    return streamSSE(honoctx, async stream => {
        await using heartbeat = new Heartbeat(stream);
        await stream.writeSSE({ data: 'hello' });
    });
});

export default app;
```
