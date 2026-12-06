import { setTimeout } from 'node:timers/promises';
import type { SSEStreamingApi } from 'hono/streaming';


export class Heartbeat implements AsyncDisposable {
    protected promise: Promise<void>;
    protected ac = new AbortController();

    public signal: AbortSignal;

    public constructor(
        protected stream: SSEStreamingApi,
        protected interval = 10_000,
    ) {
        this.signal = this.ac.signal;
        this.promise = this.loop().catch(e => void this.ac.abort(e));
    }

    protected async loop(): Promise<void> {
        for (;;) {
            await setTimeout(this.interval, undefined, { signal: this.ac.signal });
            await this.stream.writeln(':\n');
        }
    }

    public async [Symbol.asyncDispose](): Promise<void> {
        this.ac.abort();
        await this.promise.catch(() => {});
    }
}
