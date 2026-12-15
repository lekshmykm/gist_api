import 'dotenv/config'

export const env = {
  githubToken: process.env.GITHUB_TOKEN as string,
  githubUser: process.env.GITHUB_USER as string,
  githubPass: process.env.GITHUB_PASS as string,
  githubUrl: process.env.GITHUB_URL as string,
  gistUrl: process.env.GIST_URL as string,
  githubVersion: process.env.GITHUB_VERSION as string
}