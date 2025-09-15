// src/utils/createPageUrl.js

export function createPageUrl(page) {
  switch (page) {
    case "Home":
      return "/";
    case "Features":
      return "/features";
    case "Contact":
      return "/contact";
    default:
      return "/";
  }
}
