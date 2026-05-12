import "../css/main.css";
import type { RootElements, FormElements, ProfileCardStateElements, ProfileCardRenderElements } from "./types.ts";
import { setupFormHandlers } from "./modules/form-handler.ts";

const lookupForm = document.querySelector<HTMLFormElement>("[data-lookup-form]");
if (!lookupForm) throw new Error("Lookup form element not found");
const profileCard = document.querySelector<HTMLElement>("[data-profile-card]");
if (!profileCard) throw new Error("Profile card element not found");

const rootElements: RootElements = {
  lookupForm,
  profileCard,
  srStatus: document.querySelector<HTMLElement>("[data-sr-status]")!,
};

const formElements: FormElements = {
  lookupInput: lookupForm.querySelector<HTMLInputElement>("[data-lookup-input]")!,
  usernameError: lookupForm.querySelector<HTMLElement>("[data-username-error]")!,
};

const profileCardStateElements: ProfileCardStateElements = {
  loading: profileCard.querySelector<HTMLElement>("[data-profile-card-loading]")!,
  errorOuter: profileCard.querySelector<HTMLElement>("[data-profile-card-error-outer]")!,
  errorVisual: profileCard.querySelector<HTMLElement>("[data-profile-card-error-visual]")!,
  success: profileCard.querySelector<HTMLElement>("[data-profile-card-success]")!,
};

const profileCardRenderElements: ProfileCardRenderElements = {
  avatar: profileCard.querySelector<HTMLImageElement>("[data-avatar]")!,
  title: profileCard.querySelector<HTMLHeadingElement>("[data-title]")!,
  subtitle: profileCard.querySelector<HTMLParagraphElement>("[data-subtitle]")!,
  repos: profileCard.querySelector<HTMLElement>("[data-repos]")!,
  followers: profileCard.querySelector<HTMLElement>("[data-followers]")!,
  following: profileCard.querySelector<HTMLElement>("[data-following]")!,
  profileLink: profileCard.querySelector<HTMLAnchorElement>("[data-profile-link]")!,
};

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.documentElement.dataset.ready = "";
  });
});

setupFormHandlers(rootElements, formElements, profileCardStateElements, profileCardRenderElements);
