/** Important public routes for baseline + smoke coverage. */
export const ROUTES = [
  "/",
  "/about/designer",
  "/about/vision",
  "/about/work",
  "/auth",
  "/contact",
  "/miscellaneous",
  "/meeting-notes-landing-page",
  "/projects/devAI",
  "/projects/devAI/blenderPlugin",
  "/projects/devAI/dandelion",
  "/projects/devAI/vibeData",
  "/projects/productDes",
  "/projects/productDes/pulse",
  "/projects/productDes/rollWell",
  "/projects/productDes/urborist",
  "/projects/webDev",
  "/this-route-does-not-exist-404",
] as const;

export const VIEWPORTS = [
  { name: "360x800", width: 360, height: 800 },
  { name: "390x844", width: 390, height: 844 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
] as const;
