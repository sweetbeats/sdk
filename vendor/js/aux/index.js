import {
  decodeAuxMessage
} from "../shared/chunk-SYSBH3GE.js";
import {
  Timestamp,
  isNonNil,
  strongKeys
} from "../shared/chunk-7CEFB4RL.js";

// packages/aux/src/subscriber.ts
import { Option, Schema } from "effect";
import isNil from "lodash/isNil.js";
var BEFORE_EVERYTHING = Schema.decodeUnknownSync(Timestamp)("1970-01-01T00:00:00.000Z");
var DEFAULT_RECONNECT = { minMs: 1e3, maxMs: 3e4 };
var PING_INTERVAL_MS = 3e4;
var defaultOpenSocket = (url, protocols) => new WebSocket(url, [...protocols]);
var dataOf = (event) => typeof event === "object" && event !== null && "data" in event ? event.data : void 0;
var closeCodeOf = (event) => typeof event === "object" && event !== null && "code" in event && typeof event.code === "number" ? event.code : void 0;
var markAfter = (reached, announced) => {
  if (typeof reached !== "object") {
    return announced;
  }
  return reached.complete && announced > reached.mark ? announced : reached.mark;
};
var toWebSocketUrl = (url) => url.replace(/^http/, "ws");
var withAfter = (url, lastEventId) => isNil(lastEventId) ? url : `${url}${url.includes("?") ? "&" : "?"}after=${lastEventId}`;
var stopPing = (state) => {
  if (isNonNil(state.pingTimer)) {
    clearInterval(state.pingTimer);
  }
  state.pingTimer = void 0;
};
var createAuxSubscriber = (options) => {
  const reconnect = options.reconnect ?? DEFAULT_RECONNECT;
  const openSocket = options.openSocket ?? defaultOpenSocket;
  const state = {
    socket: void 0,
    reconnectDelay: reconnect.minMs,
    reconnectTimer: void 0,
    pingTimer: void 0,
    stopped: false,
    snapshotSeen: false,
    everSnapshotted: false,
    lastEventId: options.after
  };
  const known = (entity) => options.vocabulary.isEntity(entity) ? entity : void 0;
  const { appliers, watermarks } = options;
  const parked = /* @__PURE__ */ new Map();
  const resume = (entity) => {
    const watermark = parked.get(entity);
    parked.delete(entity);
    if (state.stopped || isNil(watermark)) {
      return Promise.resolve();
    }
    return applyKnown(entity, watermark);
  };
  const settleAbsentEntities = async (present) => {
    if (isNil(appliers) || isNil(watermarks)) {
      return;
    }
    await Promise.all(
      strongKeys(appliers).filter((entity) => !present.has(entity) && isNil(watermarks.read(entity))).map((entity) => watermarks.write({ entity, watermark: BEFORE_EVERYTHING }))
    );
  };
  const applyKnown = async (entity, watermark) => {
    const applier = appliers?.[entity];
    if (isNil(applier) || isNil(watermarks)) {
      return;
    }
    const since = watermarks.read(entity) ?? BEFORE_EVERYTHING;
    if (watermark <= since) {
      return;
    }
    const newest = parked.get(entity);
    if (isNonNil(newest)) {
      parked.set(entity, watermark > newest ? watermark : newest);
      return;
    }
    const readiness = options.ready?.(entity);
    if (isNonNil(readiness)) {
      parked.set(entity, watermark);
      void readiness.then(() => resume(entity));
      return;
    }
    const reached = await applier(since);
    await watermarks.write({
      entity,
      watermark: markAfter(reached, watermark)
    });
  };
  const applyEntity = async (mark) => {
    const entity = known(mark.entity);
    if (isNil(entity)) {
      return;
    }
    await applyKnown(entity, mark.watermark);
  };
  const snapshot = async (mark) => {
    const entity = known(mark.entity);
    if (isNil(entity) || isNil(appliers?.[entity]) || isNil(watermarks)) {
      return;
    }
    if (isNonNil(watermarks.read(entity))) {
      if (state.everSnapshotted) {
        await applyEntity(mark);
      }
      return;
    }
    await watermarks.write({ entity, watermark: mark.watermark });
  };
  const handle = (raw) => {
    if (typeof raw !== "string" || raw === "pong") {
      return;
    }
    const parsed = Option.getOrUndefined(decodeAuxMessage(safeParse(raw)));
    if (isNil(parsed)) {
      return;
    }
    if (parsed.type === "value") {
      const key = parsed.key;
      if (!options.vocabulary.isKey(key)) {
        return;
      }
      const exact = options.values?.[key];
      if (isNonNil(exact)) {
        exact(parsed.value);
        return;
      }
      const prefix = strongKeys(options.valuePrefixes ?? {}).find(
        (candidate) => key.startsWith(candidate)
      );
      if (isNonNil(prefix)) {
        options.valuePrefixes?.[prefix]?.(key, parsed.value);
      }
      return;
    }
    if (parsed.type === "event") {
      if (isNil(state.lastEventId) || parsed.id > state.lastEventId) {
        state.lastEventId = parsed.id;
      }
      const name = parsed.name;
      if (options.vocabulary.isEvent(name)) {
        options.onEvent?.(name, parsed.data, parsed);
      }
      return;
    }
    if (!state.snapshotSeen) {
      state.snapshotSeen = true;
      void Promise.all(parsed.watermarks.map(snapshot)).then(
        () => settleAbsentEntities(new Set(parsed.watermarks.map((mark) => mark.entity)))
      );
      state.everSnapshotted = true;
      options.onSnapshot?.();
      return;
    }
    parsed.watermarks.forEach((mark) => {
      void applyEntity(mark);
    });
  };
  const connect = () => {
    if (state.stopped) {
      return;
    }
    const socket = openSocket(
      withAfter(toWebSocketUrl(options.url), state.lastEventId),
      options.protocols ?? []
    );
    state.socket = socket;
    state.snapshotSeen = false;
    socket.addEventListener("open", () => {
      state.reconnectDelay = reconnect.minMs;
      state.pingTimer = setInterval(() => socket.send("ping"), PING_INTERVAL_MS);
    });
    socket.addEventListener("message", (event) => handle(dataOf(event)));
    socket.addEventListener("close", (event) => {
      stopPing(state);
      if (state.stopped) {
        return;
      }
      const code = closeCodeOf(event);
      if (isNonNil(code) && options.terminalCloseCodes?.includes(code)) {
        state.stopped = true;
        options.onTerminalClose?.(code);
        return;
      }
      state.reconnectTimer = setTimeout(connect, state.reconnectDelay);
      state.reconnectDelay = Math.min(state.reconnectDelay * 2, reconnect.maxMs);
    });
  };
  connect();
  return () => {
    state.stopped = true;
    parked.clear();
    stopPing(state);
    if (isNonNil(state.reconnectTimer)) {
      clearTimeout(state.reconnectTimer);
    }
    state.socket?.close();
  };
};
var safeParse = (raw) => {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};
export {
  createAuxSubscriber
};
