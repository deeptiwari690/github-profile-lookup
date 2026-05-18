import type { RootElements, FormElements, ProfileCardStateElements, ProfileCardRenderElements } from "../types.ts";
import { validateGithubUsername } from "./validation.ts";
import { loadProfile } from "./profile-loader.ts";

let hasValidationError = false;

export function setupFormHandlers(
  rootElements: RootElements,
  formElements: FormElements,
  profileCardStateElements: ProfileCardStateElements,
  profileCardRenderElements: ProfileCardRenderElements,
) {
  rootElements.lookupForm.addEventListener("submit", (event) => {
    console.log("event object", event);
    event.preventDefault();
    const username = formElements.lookupInput.value.trim();
    const error = validateGithubUsername(username);
    if (error) {
      formElements.usernameError.textContent = error;
      hasValidationError = true;
      formElements.lookupInput.setAttribute("aria-invalid", "true");
      return;
    }
    hasValidationError = false;
    formElements.lookupInput.setAttribute("aria-invalid", "false");
    loadProfile(username, rootElements, profileCardStateElements, profileCardRenderElements);
  });
  formElements.lookupInput.addEventListener("input", () => {
    if (hasValidationError) {
      const error = validateGithubUsername(formElements.lookupInput.value);
      formElements.usernameError.textContent = error;
    }
    rootElements.profileCard.classList.remove("profile-card--visible");
  });
  rootElements.profileCard.addEventListener("transitionend", () => {
    if (!rootElements.profileCard.classList.contains("profile-card--visible")) {
      rootElements.profileCard.hidden = true;
      profileCardStateElements.success.hidden = true;
      profileCardStateElements.errorOuter.hidden = true;
    }
  });
}
