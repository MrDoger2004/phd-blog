// ESM 桥接:use-sync-external-store/shim 原本是 CJS,浏览器无法直接加载。
// React 19 自带 useSyncExternalStore,这里直接复用,功能完全一致。
import { useSyncExternalStore } from 'react';
export { useSyncExternalStore };