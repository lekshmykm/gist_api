export const endpoints = {
    gists: '/gists',
    gistById: (id: string) => `/gists/${id}`,
    gistIfStarred: (id: string) => `/gists/${id}/star` ,
    gistStarredList: '/gists/starred',
    gistPublicList: '/gists/public',
    gistFork: (id: string) => `/gists/${id}/forks` ,
  };