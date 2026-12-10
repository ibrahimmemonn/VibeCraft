// Set in next.config.mjs. next/image does not add basePath to string srcs,
// so public files need it.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path) => `${basePath}${path}`;
