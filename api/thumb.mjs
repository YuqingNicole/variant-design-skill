import { handleThumb } from '../website/server/thumb.mjs';
// Vercel entry for /api/thumb (website/server/thumb.mjs): a link preview's image for the image service. It is its own
// function, so it does not depend on the model routes' switches in api/index.mjs.
export default async function handler(request, response) {
  if (!(await handleThumb(request, response))) { response.statusCode = 404; response.end(); }
}
