import { env } from '../config/env'

export const githubHeaders = {
     Authorization: `Bearer ${env.githubToken}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
    'Accept': 'application/vnd.github+json',
  };

  export const createGistPostPayload = {
    description: 'This is a description for gist via automation tests by Lekshmy',
    public: false,
    files: {
      'README.md': {
        content: 'This is a sample gist file created via automation tests by Lekshmy'
      }
    }
  };
  export const updateGistPatchPayload = {
    description: 'updated description by Lekshmy'
  };

  export const createGistIncorrectPayload = {
    description: 'This is a description for gist via automation tests by Lekshmy',
    public: false,
    files: {
    }
  };