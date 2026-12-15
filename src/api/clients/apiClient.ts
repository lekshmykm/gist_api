import { APIRequestContext, expect } from '@playwright/test';

export class ApiClient {
  constructor(private request: APIRequestContext) {}

  async get(
    url: string,
    headers: Record<string, string>,
    expectedStatus : number
  ) {
    const response = await this.request.get(url, {
      headers
    });
    console.log('This is get')
    expect(response.status()).toBe(expectedStatus);
    return response;
  }

  async post(
    url: string,
    body: object,
    headers: Record<string, string>,
    expectedStatus : number
  ) {
    const response = await this.request.post(url, {
      data: body,
      headers
    });
    expect(response.status()).toBe(expectedStatus);
    return response;
  }

  async patch(
    url: string,
    body: object,
    headers: Record<string, string>,
    expectedStatus : number
  ) {
    const response = await this.request.patch(url, {
      data: body,
      headers
    });

    expect(response.status()).toBe(expectedStatus);
    return response;
  }

  async delete(
    url: string,
    headers: Record<string, string>,
    expectedStatus : number
  ){
    const response = await this.request.delete(url, { headers });
    expect(response.status(),`DELETE ${url} status`).toBe(expectedStatus);
    return response;
  }
  
  async put(
    url: string,
    headers: Record<string, string>,
    expectedStatus : number
  ){
    const response = await this.request.put(url, { headers });
    expect(response.status(),`PUT ${url} status`).toBe(expectedStatus);
    return response;
  }
}