import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { setupFormHandlers } from "./form-handler.ts";
import type { RootElements, FormElements, ProfileCardStateElements, ProfileCardRenderElements } from "../types.ts";
import { ERRORS } from "./validation";

describe("setupFormHandlers", () => {
  const mockRootElements: RootElements = {
    lookupForm: document.createElement("form"),
    profileCard: document.createElement("div"),
    srStatus: document.createElement("p"),
  };
  const mockFormElements: FormElements = {
    lookupInput: document.createElement("input"),
    usernameError: document.createElement("p"),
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
  afterEach(() => vi.unstubAllGlobals());
  beforeEach(() => {
    setupFormHandlers(mockRootElements, mockFormElements, mockStateElements, mockRenderElements);
  });
  it("shows loading state on valid username submit", () => {
    mockFormElements.lookupInput.value = "valid-user";
    mockRootElements.lookupForm.dispatchEvent(new Event("submit"));
    expect(mockFormElements.usernameError.textContent).toBe("");
    expect(mockStateElements.loading.hidden).toBe(false);
    expect(mockRootElements.profileCard.hidden).toBe(false);
  });
  it("shows validation error on invalid username submit", () => {
    mockFormElements.lookupInput.value = "-invalid-user";
    mockRootElements.lookupForm.dispatchEvent(new Event("submit"));
    expect(mockFormElements.usernameError.textContent).not.toBe("");
  });
  it("updates validation error in real time after invalid submit", () => {
    mockFormElements.lookupInput.value = "-invalid-user";
    mockRootElements.lookupForm.dispatchEvent(new Event("submit"));
    mockFormElements.lookupInput.value = " ";
    mockFormElements.lookupInput.dispatchEvent(new Event("input"));
    expect(mockFormElements.usernameError.textContent).toBe(ERRORS.blank);
  });
});
