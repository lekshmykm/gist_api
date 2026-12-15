import { test as base,Page } from '@playwright/test';
import { ApiClient } from '../api/clients/apiClient';
import { endpoints } from '../config/endPoint';
import { githubHeaders,createGistPostPayload } from '../utils/testData';
import { env } from '../config/env'

export const test = base.extend<{
    gistId: string;
    loginPage: Page;
  }>({
        gistId: async ({ request }, use) => {
        const api = new ApiClient(request);
        const response = await api.post(
            endpoints.gists,createGistPostPayload,githubHeaders,201
        );   
        const gistId = (await response.json()).id;
        await use(gistId);
        // Cleanup
        await api.delete(
        endpoints.gistById(gistId),
        githubHeaders,
        204
        );
    },
    loginPage: async ({ page }, use) => {
        await page.goto(env.githubUrl || 'https://github.com');
        await page.getByRole('link', { name: 'Sign in' }).click();
        await page.fill('#login_field', env.githubUser);
        await page.fill('#password', env.githubPass);
        await page.click('input[name="commit"]');
        await use(page);
        //logout
        if (!page.isClosed()) {
            try {
                await page.locator('button[aria-label="View profile and more"]').click();
                await page.getByRole('menuitem', { name: 'Sign out' }).click();
            } catch (e) {
            console.warn('Logout skipped:', e);
            }
        }
        

    },
  });