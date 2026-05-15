/**
 * @docgeni/template 的 GlobalContext 在构造期会读取 window.localStorage / navigator / matchMedia。
 * Angular SSR 在 Node 中做路由提取时没有浏览器全局对象，需在加载应用前补齐最小实现。
 */
const g = globalThis as { window?: unknown; document?: unknown };

const memoryStorage: Record<string, string> = {};

function createElementStub(): {
  classList: { add: (..._tokens: string[]) => void; remove: (..._tokens: string[]) => void };
  style: { setProperty: (..._args: unknown[]) => void; removeProperty: (..._args: unknown[]) => void };
  setAttribute: (..._args: unknown[]) => void;
  removeAttribute: (..._args: unknown[]) => void;
} {
  return {
    classList: {
      add: () => {},
      remove: () => {},
    },
    style: {
      setProperty: () => {},
      removeProperty: () => {},
    },
    setAttribute: () => {},
    removeAttribute: () => {},
  };
}

const memoryLocalStorage: Storage = {
  get length() {
    return Object.keys(memoryStorage).length;
  },
  clear(): void {
    for (const k of Object.keys(memoryStorage)) {
      delete memoryStorage[k];
    }
  },
  getItem(key: string): string | null {
    return Object.prototype.hasOwnProperty.call(memoryStorage, key)
      ? memoryStorage[key]
      : null;
  },
  key(index: number): string | null {
    const keys = Object.keys(memoryStorage);
    return keys[index] ?? null;
  },
  removeItem(key: string): void {
    delete memoryStorage[key];
  },
  setItem(key: string, value: string): void {
    memoryStorage[key] = String(value);
  },
};

function matchMediaPolyfill(query: string): MediaQueryList {
  const noop = (): void => {};
  return {
    media: query,
    matches: false,
    onchange: null,
    addListener: noop,
    removeListener: noop,
    addEventListener: noop,
    removeEventListener: noop,
    dispatchEvent: () => false,
  } as MediaQueryList;
}

if (typeof g.window === 'undefined') {
  g.window = {
    localStorage: memoryLocalStorage,
    navigator: { language: 'en-us' },
    matchMedia: matchMediaPolyfill,
  };
}

if (typeof g.document === 'undefined') {
  const body = createElementStub();
  const documentElement = createElementStub();
  g.document = {
    body,
    documentElement,
    querySelectorAll: () => [],
  };
}
