/**
 * Filesystem entry points for Node.js: read and write `.mtlx` and `.mtlx.zip` files.
 *
 * Everything here is a thin wrapper that reads bytes with `node:fs` and hands them to the pure
 * functions in the root `mtlx-core` entry, which never touch a filesystem themselves.
 *
 * @module mtlx-core/node
 */
export * from './node-files.js';
export { processMaterialX } from './processing.js';
export type { MaterialXProcessingOptions, MaterialXProcessingResult } from './processing.js';
