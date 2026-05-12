export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface RootElements {
  lookupForm: HTMLFormElement;
  profileCard: HTMLElement;
  srStatus: HTMLElement;
}

export interface FormElements {
  lookupInput: HTMLInputElement;
  usernameError: HTMLElement;
}

export interface ProfileCardStateElements {
  loading: HTMLElement;
  errorOuter: HTMLElement;
  errorVisual: HTMLElement;
  success: HTMLElement;
}

export interface ProfileCardRenderElements {
  avatar: HTMLImageElement;
  title: HTMLHeadingElement;
  subtitle: HTMLParagraphElement;
  repos: HTMLElement;
  followers: HTMLElement;
  following: HTMLElement;
  profileLink: HTMLAnchorElement;
}
