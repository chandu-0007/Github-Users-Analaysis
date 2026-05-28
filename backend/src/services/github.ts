import axios from "axios";
import prisma from "../lib/prisma.js";

  export const analyzeGithubProfile = async (username: string) => {
  
    const userResponse = await axios.get(
      `https://api.github.com/users/${username}`
    );
  
    const user = userResponse.data;
  
    const repoResponse = await axios.get(
      `https://api.github.com/users/${username}/repos`
    );

  const repos = repoResponse.data;

  const totalStars = repos.reduce(
    (acc: number, repo: any) => acc + repo.stargazers_count,
    0
  );


  const languageSet = new Set<string>();

  repos.forEach((repo: any) => {
    if (repo.language) {
      languageSet.add(repo.language);
    }
  });

  const topLanguages = Array.from(languageSet);


  let mostPopularRepo = "";
  let maxStars = 0;

  repos.forEach((repo: any) => {
    if (repo.stargazers_count > maxStars) {
      maxStars = repo.stargazers_count;
      mostPopularRepo = repo.name;
    }
  });

  
  const savedProfile = await prisma.githubProfile.upsert({
    where: {
      username: user.login,
    },

    update: {
      name: user.name,
      bio: user.bio,
      avatarUrl: user.avatar_url,
      githubUrl: user.html_url,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      totalStars,
      topLanguages,
      mostPopularRepo,
    },

    create: {
      githubId: user.id,
      username: user.login,
      name: user.name,
      bio: user.bio,
      avatarUrl: user.avatar_url,
      githubUrl: user.html_url,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      totalStars,
      topLanguages,
      mostPopularRepo,
    },
  });

  return savedProfile;
};