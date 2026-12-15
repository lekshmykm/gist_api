import{expect}  from "@playwright/test";
import {BasePage} from "./basePage";


export class GistPage extends BasePage {     
  private clickMenu = this.page.locator('button[aria-labelledby="global-create-menu-tooltip-_r_g_"]');
  private createGist = this.page.locator('a[href="/gist"]');
  private gistDescription = this.page.locator('input[name="gist[description]"]');
  private gistContent = this.page.locator('input[name="gist[contents][][name]"]');
  private gistTextArea = this.page.locator('div.CodeMirror-scroll');
  private commitGist = this.page.locator('div.BtnGroup');
  private createdGist = this.page.locator('strong.user-select-contain');
  private allGists = this.page.locator('a[href="/discover"]');
  private forkedGist = this.page.locator('a[href="/forked"]');
  private starredGist = this.page.locator('a[href="/starred"]');

  /**
   * navigate to createGist
  **/
  async clickGistCreate(): Promise<void>  {
    await this.clickMenu.click();
    await this.createGist.click();
  }

  /**
   * navigate to commitNewGistGist
  **/
  async commitNewGistCreate(description :string,fileName:string,textContent:string): Promise<void>  {
    await this.gistDescription.fill(description);
    await this.gistContent.fill(fileName);
    await this.gistTextArea.click();
    await this.page.keyboard.type(textContent);
    await this.commitGist.click();
  }

  /**
   * verify created gist
  **/
  async verifyGistCreated(description :string): Promise<void>  {
    await this.createdGist.waitFor({ state: 'visible', timeout: 10000 });
    await expect(this.page.getByText(description)).toBeVisible({ timeout: 10000 });
  }
  
  /**
   * list all gists
  **/
  async listAllGists(): Promise<void>  {
    await this.allGists.click();
    }

  /**
   * list forked gists
  **/
  async ListForkedGist(): Promise<void>  {
    await this.forkedGist.click();
  }
  
  /**
   * list starred gists
  **/
  async ListStarredGist(): Promise<void>  {
    await this.starredGist.click();
  }
}