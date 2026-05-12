import type { GitHubUser, ProfileCardRenderElements } from "../types.ts";

export function renderProfileCard(elements: ProfileCardRenderElements, user: GitHubUser) {
  elements.avatar.setAttribute("src", user.avatar_url);
  elements.title.textContent = user.name || user.login;
  elements.subtitle.textContent = user.company || user.location || user.login;
  elements.repos.textContent = String(user.public_repos);
  elements.followers.textContent = String(user.followers);
  elements.following.textContent = String(user.following);
  elements.profileLink.setAttribute("href", user.html_url);
}
