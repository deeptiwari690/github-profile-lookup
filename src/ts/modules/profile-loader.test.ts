import { describe, it, expect, vi, afterEach } from "vitest";
import { loadProfile } from "./profile-loader.ts";
import type {
  GitHubUser,
  RootElements,
  ProfileCardStateElements,
  ProfileCardRenderElements,
} from "../types.ts";

describe("loadProfile", () => {
  const mockUser: GitHubUser = {
    login: "torvalds",
    id: 1,
    name: "Linus Torvalds",
    avatar_url: "https://avatars.githubusercontent.com/u/1024025?v=4",
    html_url: "https://github.com/torvalds",
    company: "Linux Foundation",
    location: "Portland, OR",
    public_repos: 10,
    followers: 100,
    following: 5,
  };
  const mockRootElements: RootElements = {
    lookupForm: document.createElement("form"),
    profileCard: document.createElement("div"),
    srStatus: document.createElement("p"),
  };
  const mockStateElements: ProfileCardStateElements = {
    loading: document.createElement("div"),
    errorOuter: document.createElement("div"),
    errorVisual: document.createElement("p"),
    success: document.createElement("div"),
  };
  const mockRenderElements: ProfileCardRenderElements = {
    avatar: document.createElement("img"),
    title: document.createElement("h2"),
    subtitle: document.createElement("p"),
    repos: document.createElement("span"),
    followers: document.createElement("span"),
    following: document.createElement("span"),
    profileLink: document.createElement("a"),
  };
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });
  it("renders cached user data without fetching", async () => {
    localStorage.setItem("github-user-torvalds", JSON.stringify(mockUser));
    await loadProfile(mockUser.login, mockRootElements, mockStateElements, mockRenderElements);
    expect(mockStateElements.success.hidden).toBe(false);
    expect(mockRenderElements.title.textContent).toBe(mockUser.name);
  });
  it("renders fetched user data", async () => {
    const mockJson = vi.fn().mockResolvedValue(mockUser);
    const mockResponse = { ok: true, json: mockJson };
    const mockFetch = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal("fetch", mockFetch);
    await loadProfile(mockUser.login, mockRootElements, mockStateElements, mockRenderElements);
    expect(mockStateElements.loading.hidden).toBe(true);
    expect(mockStateElements.success.hidden).toBe(false);
    expect(mockRenderElements.title.textContent).toBe(mockUser.name);
  });
  it("shows network error message on fetch failure", async () => {
    const mockFetch = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    vi.stubGlobal("fetch", mockFetch);
    await loadProfile(mockUser.login, mockRootElements, mockStateElements, mockRenderElements);
    expect(mockStateElements.loading.hidden).toBe(true);
    expect(mockStateElements.errorOuter.hidden).toBe(false);
    expect(mockStateElements.errorVisual.textContent).toBe(
      "Something went wrong. Check your internet connection and try again",
    );
    expect(mockRootElements.srStatus.textContent).toBe(
      "Something went wrong. Check your internet connection and try again",
    );
  });
  it("shows not found error message on 404", async () => {
    const mockResponse = { ok: false, status: 404, json: vi.fn() };
    const mockFetch = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal("fetch", mockFetch);
    await loadProfile(mockUser.login, mockRootElements, mockStateElements, mockRenderElements);
    expect(mockStateElements.loading.hidden).toBe(true);
    expect(mockStateElements.errorOuter.hidden).toBe(false);
    expect(mockStateElements.errorVisual.textContent).toBe("No GitHub user found with that username");
    expect(mockRootElements.srStatus.textContent).toBe("No GitHub user found with that username");
  });
  it("shows generic error message on unhandled errors", async () => {
    const mockResponse = { ok: false, status: 999, json: vi.fn() };
    const mockFetch = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal("fetch", mockFetch);
    await loadProfile(mockUser.login, mockRootElements, mockStateElements, mockRenderElements);
    expect(mockStateElements.loading.hidden).toBe(true);
    expect(mockStateElements.errorOuter.hidden).toBe(false);
    expect(mockStateElements.errorVisual.textContent).toBe("An unexpected error occurred. Please try again");
    expect(mockRootElements.srStatus.textContent).toBe("An unexpected error occurred. Please try again");
  });
});
