/// <reference types="vite/client" />

import type { EditorSession } from 'mtlx-core/session';

declare global {
  interface Window {
    /** The editor page's live session, for browser-driving agents. Present only while /editor is mounted. */
    mtlx?: EditorSession;
  }
}
