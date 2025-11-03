import { createRouteHandler } from 'uploadthing/next';

import { ourFileRouter } from './core';

/**
 * UploadThing route handlers
 * Automatically handles file upload requests
 */
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
});
