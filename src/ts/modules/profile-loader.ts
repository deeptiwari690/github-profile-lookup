import type { RootElements, ProfileCardStateElements, ProfileCardRenderElements } from "../types.ts";
import { fetchGithubUser } from "./github-users.ts";
import { renderProfileCard } from "./profile-card.ts";

let srStatusTimeout: number | null = null;

export async function loadProfile(
  username: string,
  rootElements: RootElements,
  profileCardStateElements: ProfileCardStateElements,
  profileCardRenderElements: ProfileCardRenderElements,
) {
  function setFetchError(message: string) {
    profileCardStateElements.errorVisual.textContent = message;
    rootElements.srStatus.textContent = message;
  }
  rootElements.profileCard.hidden = false;
    requestAnimationFrame(() => {
    rootElements.profileCard.classList.add("profile-card--visible");
  });
  profileCardStateElements.errorOuter.hidden = true;
  profileCardStateElements.success.hidden = true;
  const raw = localStorage.getItem(`github-user-${username}`);
  const cachedUserData = raw ? JSON.parse(raw) : null;
  if (cachedUserData) {
    renderProfileCard(profileCardRenderElements, cachedUserData);
    clearTimeout(srStatusTimeout ?? undefined);
    rootElements.srStatus.textContent = `Profile loaded: ${cachedUserData.name || cachedUserData.login}`;
    srStatusTimeout = setTimeout(() => {
      rootElements.srStatus.textContent = "";
    }, 3000);
    profileCardStateElements.success.hidden = false;
    return;
  }
  try {
    profileCardStateElements.loading.hidden = false;
    const userData = await fetchGithubUser(username);
    localStorage.setItem(`github-user-${username}`, JSON.stringify(userData));
    renderProfileCard(profileCardRenderElements, userData);
    clearTimeout(srStatusTimeout ?? undefined);
    rootElements.srStatus.textContent = `Profile loaded: ${userData.name || userData.login}`;
    srStatusTimeout = setTimeout(() => {
      rootElements.srStatus.textContent = "";
    }, 3000);
    profileCardStateElements.loading.hidden = true;
    profileCardStateElements.success.hidden = false;
  } catch (error) {
    if (error instanceof TypeError) {
      setFetchError("Something went wrong. Check your internet connection and try again");
    } else if (error instanceof Error) {
      if (error.message.includes("404")) {
        setFetchError("No GitHub user found with that username");
      } else if (error.message.includes("403")) {
        setFetchError("Github rate limit reached. Please wait a moment and try again");
      } else if (error.message.includes("500")) {
        setFetchError("Github is experiencing issues. Please try again later");
      } else if (error.message.includes("503")) {
        setFetchError("Github is temporarily unavailable. Please try again later");
      } else {
        setFetchError("An unexpected error occurred. Please try again");
      }
    }
    profileCardStateElements.loading.hidden = true;
    profileCardStateElements.errorOuter.hidden = false;
  }
}
