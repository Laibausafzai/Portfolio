import type { IncomingMessage, ServerResponse } from 'node:http'
export type Req = IncomingMessage & { body?: unknown }
export type Res = ServerResponse & { status: (code: number) => Res; json: (data: unknown) => void }
