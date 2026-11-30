/**
 * A fake WebSocket speaking the tcp-proxy `/ws/exec` wire protocol: binary
 * `0x01` stdout / `0x02` stdin / `0x03` stderr frames and JSON text frames
 * (`init_exec`, `stdin_close`, `exit`). Tests drive the server side via
 * `serverStdout`/`serverStderr`/`serverExit`/`serverClose` and inspect what the
 * client sent.
 */

import type { WebSocketConstructor } from "../src/core/config.js";

const encoder = new TextEncoder();

export interface ExecWsMock {
  webSocketImpl: WebSocketConstructor;
  sockets: MockExecSocket[];
  /** Resolves with the next socket once it has opened. */
  nextSocket(): Promise<MockExecSocket>;
}

export interface MockExecSocket {
  url: string;
  protocols: string[];
  /** 1 = OPEN, 3 = CLOSED (subset of the WebSocket readyState constants). */
  readyState: number;
  bufferedAmount: number;
  /** False while the client has unref'd the socket. */
  refed: boolean;
  /** JSON text frames the client sent (init_exec, stdin_close). */
  sentText: { type: string; data?: unknown }[];
  /** Raw stdin payloads (frame byte stripped) the client sent. */
  sentStdin: Uint8Array[];
  serverOpen(): void;
  serverStdout(data: string | Uint8Array): void;
  serverStderr(data: string | Uint8Array): void;
  serverDurableSession(id: string): void;
  serverExit(exitCode: number, reason?: string): void;
  serverStarted(): void;
  serverFrame(frame: unknown): void;
  serverClose(code: number, reason?: string): void;
  /** A WebSocket ping: counts as a received frame, invisible to the client's handlers. */
  serverPing(): void;
  /** Stop passing traffic either way without closing, like a NAT drop. */
  blackhole(): void;
}

export function createExecWsMock(options: {
  manualOpen?: boolean;
  manualCapabilities?: boolean;
  manualCredits?: boolean;
  /** Behave like a proxy that predates exec control: a bare exec_hello closes the session. */
  legacyPeer?: boolean;
  /** Grant socket reuse when the hello asks for it, like a proxy with exec control v3. */
  reusePeer?: boolean;
  /** Answer a pipelining hello with `pipeline: true` and send `exec_started` for each init_exec. */
  pipelinePeer?: boolean;
  /** With pipelinePeer, the test sends `exec_started` itself. A `signal` before it closes 1000 "cancelled before start". */
  manualStart?: boolean;
  /** Without ref/unref, like a runtime that cannot stop a socket keeping the process alive. */
  noUnref?: boolean;
  /** Report `lastReceivedAt` and support `terminate()`, like the SDK's Node.js client. */
  liveness?: boolean;
  onSend?: (frame: { type: string }) => void;
} = {}): ExecWsMock {
  const sockets: Socket[] = [];
  let waiters: ((socket: Socket) => void)[] = [];

  class Socket implements MockExecSocket {
    static readonly OPEN = 1;
    static readonly CLOSED = 3;

    url: string;
    protocols: string[];
    sentText: { type: string; data?: unknown }[] = [];
    sentStdin: Uint8Array[] = [];

    binaryType = "blob";
    onopen: (() => void) | null = null;
    onmessage: ((event: { data: unknown }) => void) | null = null;
    onclose: ((event: { code: number; reason: string }) => void) | null = null;
    onerror: ((event: unknown) => void) | null = null;
    readyState = 0;
    bufferedAmount = 0;
    refed = true;
    lastReceivedAt: number | undefined;
    private pipelined = false;
    private awaitingStart = false;
    private blackholed = false;

    constructor(url: string, protocols?: string | string[]) {
      this.url = url;
      this.protocols =
        typeof protocols === "string" ? [protocols] : (protocols ?? []).slice();
      sockets.push(this);
      if (options.noUnref) Object.assign(this, { ref: undefined, unref: undefined });
      if (!options.liveness) Object.assign(this, { terminate: undefined });
      if (!options.manualOpen) queueMicrotask(() => this.serverOpen());
    }

    serverOpen(): void {
      if (this.readyState === Socket.CLOSED) return;
      this.readyState = Socket.OPEN;
      if (options.liveness) this.lastReceivedAt = Date.now();
      this.onopen?.();
      const pending = waiters;
      waiters = [];
      for (const waiter of pending) waiter(this);
    }

    send(data: string | ArrayBufferView): void {
      if (this.readyState !== Socket.OPEN) throw new Error("WebSocket is not open");
      if (typeof data === "string") {
        const frame = JSON.parse(data);
        this.sentText.push(frame);
        options.onSend?.(frame);
        if (this.blackholed) return;
        if (frame.type === "exec_hello" && options.legacyPeer) {
          this.serverClose(1000, "session ended");
          return;
        }
        if (frame.type === "exec_hello") {
          this.pipelined = options.pipelinePeer === true && frame.data?.pipeline === true;
        }
        if (frame.type === "exec_hello" && !options.manualCapabilities) {
          const reuse = options.reusePeer === true && frame.data?.reuse === true;
          this.serverFrame({
            type: "exec_capabilities",
            data: {
              ...(reuse || this.pipelined
                ? { version: 3, stdin_chunks: 8, stdin_chunk_bytes: 16384 }
                : { version: 2, stdin_chunks: 8, stdin_chunk_bytes: 16384 }),
              ...(reuse ? { reuse: true } : {}),
              ...(this.pipelined ? { pipeline: true } : {}),
            },
          });
        }
        if (frame.type === "init_exec" && this.pipelined) {
          this.awaitingStart = true;
          if (!options.manualStart) this.serverStarted();
        }
        if (frame.type === "signal" && this.awaitingStart) this.serverClose(1000, "cancelled before start");
        return;
      }
      const bytes =
        data instanceof Uint8Array
          ? data
          : new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
      // Match the exec bridge's coder/websocket default message limit.
      if (bytes.length > 32 * 1024) {
        this.serverClose(1009, "read limited at 32768 bytes");
        return;
      }
      // 0x02 == stdin frame; record the payload after the frame byte.
      this.sentStdin.push(bytes.subarray(1));
      if (this.blackholed) return;
      if (!options.manualCredits) this.serverFrame({ type: "stdin_credit", data: { chunks: 1 } });
    }

    ref(): void {
      this.refed = true;
    }

    unref(): void {
      this.refed = false;
    }

    close(code = 1000, reason = ""): void {
      if (this.readyState === Socket.CLOSED) return;
      this.readyState = Socket.CLOSED;
      // A blackholed peer never answers the close handshake.
      if (!this.blackholed) queueMicrotask(() => this.onclose?.({ code, reason }));
    }

    terminate(): void {
      if (this.readyState === Socket.CLOSED) return;
      this.readyState = Socket.CLOSED;
      queueMicrotask(() => this.onclose?.({ code: 1006, reason: "" }));
    }

    serverPing(): void {
      if (this.readyState === Socket.OPEN && !this.blackholed && options.liveness) this.lastReceivedAt = Date.now();
    }

    blackhole(): void {
      this.blackholed = true;
    }

    serverStdout(data: string | Uint8Array): void {
      this.deliverBinary(0x01, data);
    }

    serverStderr(data: string | Uint8Array): void {
      this.deliverBinary(0x03, data);
    }

    serverDurableSession(id: string): void {
      this.deliver(
        JSON.stringify({
          type: "durable_session",
          data: { durable_session_name: id },
        }),
      );
    }

    serverFrame(frame: unknown): void {
      this.deliver(JSON.stringify(frame));
    }

    serverExit(exitCode: number, reason = ""): void {
      this.deliver(
        JSON.stringify({ type: "exit", data: { exit_code: exitCode, reason } }),
      );
    }

    serverStarted(): void {
      this.awaitingStart = false;
      this.serverFrame({ type: "exec_started" });
    }

    serverClose(code: number, reason = ""): void {
      if (this.readyState === Socket.CLOSED || this.blackholed) return;
      this.readyState = Socket.CLOSED;
      queueMicrotask(() => this.onclose?.({ code, reason }));
    }

    private deliverBinary(frameByte: number, data: string | Uint8Array): void {
      const payload = typeof data === "string" ? encoder.encode(data) : data;
      const framed = new Uint8Array(payload.length + 1);
      framed[0] = frameByte;
      framed.set(payload, 1);
      this.deliver(framed.buffer);
    }

    private deliver(data: unknown): void {
      if (this.blackholed) return;
      queueMicrotask(() => {
        if (this.readyState !== Socket.OPEN) return;
        if (options.liveness) this.lastReceivedAt = Date.now();
        this.onmessage?.({ data });
      });
    }
  }

  return {
    webSocketImpl: Socket as unknown as WebSocketConstructor,
    sockets,
    nextSocket: () => new Promise(resolve => waiters.push(resolve)),
  };
}
