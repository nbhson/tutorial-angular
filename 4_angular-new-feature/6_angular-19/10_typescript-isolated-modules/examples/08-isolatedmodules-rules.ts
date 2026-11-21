// ❌ VIOLATION — re-export type only
export { Todo } from './types'; // TypeScript ko thể check được

// ✅ SOLUTION — dùng `export type`
export type { Todo } from './types';

// ❌ VIOLATION — const enum
const enum Status { Active, Inactive }
export const status = Status.Active;

// ✅ SOLUTION — dùng regular enum
export enum Status { Active, Inactive }
export const status = Status.Active;
