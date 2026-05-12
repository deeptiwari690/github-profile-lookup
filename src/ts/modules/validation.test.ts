import { describe, it, expect } from "vitest";
import { validateGithubUsername, ERRORS } from "./validation";

describe("validateGithubUsername", () => {
  it("returns an error for empty inputs", () => {
    const result = validateGithubUsername("");
    expect(result).toBe(ERRORS.blank);
  });
  it("returns an error for whitespace-only inputs", () => {
    const result = validateGithubUsername(" ");
    expect(result).toBe(ERRORS.blank);
  });
  it("returns an error for inputs exceeding 39 characters", () => {
    const result = validateGithubUsername("hsdfhsdjfhdsjhfjds475847hefrh43857dhsf9g");
    expect(result).toBe(ERRORS.tooLong);
  });
  it("returns an error for usernames with a leading hyphen", () => {
    const result = validateGithubUsername("-user");
    expect(result).toBe(ERRORS.invalidFormat);
  });
  it("returns an error for usernames with a trailing hyphen", () => {
    const result = validateGithubUsername("user-");
    expect(result).toBe(ERRORS.invalidFormat);
  });
  it("returns an error for usernames with consecutive hyphens", () => {
    const result = validateGithubUsername("user--name");
    expect(result).toBe(ERRORS.invalidFormat);
  });
  it("returns null for alphabetic usernames", () => {
    const result = validateGithubUsername("username");
    expect(result).toBe(null);
  });
  it("returns null for alphanumeric usernames", () => {
    const result = validateGithubUsername("username1");
    expect(result).toBe(null);
  });
  it("returns null for an alphanumeric usernames with single hyphens", () => {
    const result = validateGithubUsername("user-name");
    expect(result).toBe(null);
  });
  it("returns null for numeric-only usernames", () => {
    const result = validateGithubUsername("12345");
    expect(result).toBe(null);
  });
  it("returns null for usernames exactly 39 character-long", () => {
    const result = validateGithubUsername("hsdfhsdjfhdsjhfjds475847hefrh43857dhsf9");
    expect(result).toBe(null);
  });
});
