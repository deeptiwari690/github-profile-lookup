import type { GitHubUser } from "../types.ts";
import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchGithubUser, httpErrorMessage } from "./github-users";

describe("fetchGithubUser", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  it("returns user data on success", async () => {
    const mockUser: GitHubUser = {
      login: "torvalds",
      id: 1,
      name: "Linus Torvalds",
      avatar_url: "https://example.com/avatar.jpg",
      html_url: "https://github.com/torvalds",
      company: "Linux Foundation",
      location: "Portland, OR",
      public_repos: 10,
      followers: 100,
      following: 5,
    };
    const mockJson = vi.fn().mockResolvedValue(mockUser);

    const mockResponse = { ok: true, json: mockJson };
    const mockFetch = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal("fetch", mockFetch);

    const userData = await fetchGithubUser("torvalds");
    expect(userData.login).toBe("torvalds");
  });

  it("throws when response is not ok", async () => {
    const mockResponse = { ok: false, status: 404, json: vi.fn() };
    const mockFetch = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal("fetch", mockFetch);

    await expect(fetchGithubUser("torvalds-nonexisting-user-404")).rejects.toThrow(
      httpErrorMessage(404, "torvalds-nonexisting-user-404"),
    );
  });

  it("throws on network failure", async () => {
    const mockFetch = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    vi.stubGlobal("fetch", mockFetch);

    await expect(fetchGithubUser("torvalds")).rejects.toThrow("Failed to fetch");
  });
});
