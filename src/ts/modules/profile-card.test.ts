import { describe, it, expect } from "vitest";
import { renderProfileCard } from "./profile-card";
import type { GitHubUser, ProfileCardRenderElements } from "../types.ts";

describe("renderProfileCard", () => {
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
  const mockRenderElements: ProfileCardRenderElements = {
    avatar: document.createElement("img"),
    title: document.createElement("h2"),
    subtitle: document.createElement("p"),
    repos: document.createElement("span"),
    followers: document.createElement("span"),
    following: document.createElement("span"),
    profileLink: document.createElement("a"),
  };
  it("renders user data into elements", () => {
    renderProfileCard(mockRenderElements, mockUser);
    expect(mockRenderElements.avatar.getAttribute("src")).toBe(mockUser.avatar_url);
    expect(mockRenderElements.title.textContent).toBe(mockUser.name);
    expect(mockRenderElements.subtitle.textContent).toBe(mockUser.company);
    expect(mockRenderElements.repos.textContent).toBe(String(mockUser.public_repos));
    expect(mockRenderElements.followers.textContent).toBe(String(mockUser.followers));
    expect(mockRenderElements.following.textContent).toBe(String(mockUser.following));
    expect(mockRenderElements.profileLink.getAttribute("href")).toBe(mockUser.html_url);
  });
  it("falls back to login when name is null", () => {
    renderProfileCard(mockRenderElements, { ...mockUser, name: null });
    expect(mockRenderElements.title.textContent).toBe(mockUser.login);
  });
  it("falls back to login when name is empty string", () => {
    renderProfileCard(mockRenderElements, { ...mockUser, name: "" });
    expect(mockRenderElements.title.textContent).toBe(mockUser.login);
  });
  it("falls back to location when company is null", () => {
    renderProfileCard(mockRenderElements, { ...mockUser, company: null });
    expect(mockRenderElements.subtitle.textContent).toBe(mockUser.location);
  });
  it("falls back to location when company is empty string", () => {
    renderProfileCard(mockRenderElements, { ...mockUser, company: "" });
    expect(mockRenderElements.subtitle.textContent).toBe(mockUser.location);
  });
  it("falls back to login when company and location are null", () => {
    renderProfileCard(mockRenderElements, { ...mockUser, company: null, location: null });
    expect(mockRenderElements.subtitle.textContent).toBe(mockUser.login);
  });
  it("falls back to login when company and location are empty strings", () => {
    renderProfileCard(mockRenderElements, { ...mockUser, company: "", location: "" });
    expect(mockRenderElements.subtitle.textContent).toBe(mockUser.login);
  });
});
