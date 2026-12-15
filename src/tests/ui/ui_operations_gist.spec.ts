import { expect } from "@playwright/test";
import { test } from '../../utils/fixtures';
import { GistPage } from "../../ui/pages/gistPage";

test.describe('GitHub Gist - Create Gist UI Sanity', () => {

    test('Create a SECRET gist successfully', async ({ page,loginPage }) => {

        const description = 'Playwright secret gist automation';
        const fileName = `secretgist`;
        const textContent = 'The data for my secret gist automation code';
        const gistPage= new GistPage(page);
        loginPage;
        await gistPage.clickGistCreate();
        await expect(page).toHaveURL(new RegExp(`${process.env.GITHUB_URL}`));
        await gistPage.commitNewGistCreate(description,fileName,textContent);
        await expect(page).toHaveURL(new RegExp(`${process.env.GIST_URL}`));
        await gistPage.verifyGistCreated(description);
        await gistPage.listAllGists();
        await expect(page).toHaveURL(new RegExp(`${process.env.GIST_URL}.*discover`));
        await gistPage.ListForkedGist();
        await expect(page).toHaveURL(new RegExp(`${process.env.GIST_URL}.*forked`));
        await gistPage.ListStarredGist();
        await expect(page).toHaveURL(new RegExp(`${process.env.GIST_URL}.*starred`));
        });

    });