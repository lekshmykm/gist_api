import { test, expect } from '@playwright/test';
import { ApiClient } from '../../api/clients/apiClient';
import { endpoints } from '../../config/endPoint';
import { githubHeaders,createGistPostPayload ,createGistIncorrectPayload} from '../../utils/testData';
import { validateSchema } from '../../validator/schemaValidator';
import createGistSchema from '../../schema/post_gist_schema.json';

test.only('POST -create gist and validate schema', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.post(
      endpoints.gists,createGistPostPayload,githubHeaders,201
    );
    console.log("This "+endpoints.gists);
    const body = await response.json();
    const id = body.id;
  
    // expect(body.private).toBe(true);
    validateSchema(createGistSchema, body);
    expect(body.description).toContain('via automation tests')
    //clean up
    await api.delete(endpoints.gistById(id),githubHeaders,204);
})

test('POST -create gist when improper body', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.post(
    endpoints.gists,createGistIncorrectPayload,githubHeaders,422
  );
})

test('POST - unauthorized', async ({ request }) => {
    const api = new ApiClient(request);
    await api.post(
      endpoints.gists,
      createGistPostPayload,
      {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      },
      401
    );
});  

test('POST - missing Accept header', async ({ request }) => {
    const api = new ApiClient(request);
    await api.post(
        endpoints.gists,
        createGistPostPayload,
        {},
        401
      );
});
 
