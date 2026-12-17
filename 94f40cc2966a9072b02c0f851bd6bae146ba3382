// Temporary: applies this task's test updates. Deleted after use.
const fs = require("fs");
let f, s;
const rep = (a, b) => {
  if (!s.includes(a)) throw new Error(f + ": " + a.slice(0, 70));
  s = s.replace(a, b);
};

f = "tests/unit/published.test.ts";
s = fs.readFileSync(f, "utf8");
rep(
  `  invitations,
  invitationWebsiteSlugs,
} from "@/data/designs";
import { gardenArchInvitations } from "@/data/garden-arch-invitations";
import { DEFAULT_TEMPLATE_ID, getDefaultTemplate } from "@/data/templates";`,
  `  invitations,
  invitationWebsiteSlugs,
  listedDesigns,
} from "@/data/designs";
import { gardenArchInvitations } from "@/data/garden-arch-invitations";
import { templateInvitations } from "@/data/template-invitations";
import { DEFAULT_TEMPLATE_ID, createInvitation, getDefaultTemplate, invitationTemplates } from "@/data/templates";`,
);
rep(
  `      expect(gardenArchInvitations.map((i) => i.slug)).not.toContain(slug);`,
  `      expect(templateInvitations.map((i) => i.slug)).not.toContain(slug);`,
);
rep(
  `  it("is not a template or the default design", () => {`,
  `  it("is classified as published, never as a demo or template", () => {
    for (const slug of ["ahmed-abeer", "ahmed-abeer-luxury"]) {
      expect(getDesign(slug)).toMatchObject({ type: "invitation", kind: "published" });
    }
    // The explicit kind and the published-URL registry always agree.
    for (const d of invitations) expect(d.kind === "published", d.slug).toBe(isPublishedInvitation(d.slug));
    for (const t of invitationTemplates) expect(t.showcase).not.toMatch(/ahmed-abeer/);
  });

  it("is listed exactly once: the canonical record, with the second artwork as an unlisted variant", () => {
    const listed = listedDesigns.filter((d) => JSON.stringify(d.title).includes("عبير"));
    expect(listed.map((d) => d.slug)).toEqual(["ahmed-abeer"]);
    expect(getDesign("ahmed-abeer-luxury")).toMatchObject({ variantOf: "ahmed-abeer" });
    // The variant is kept (its verified QR artwork and its page), not deleted.
    expect(getDesign("ahmed-abeer-luxury")?.images.qr).toBeDefined();
  });

  it("is not a template or the default design", () => {`,
);
rep(
  `  it.each([
    ["yousef-maryam", "ar"],
    ["yousef-maryam-wax-seal", "ar"],
    ["adam-sarah", "en"],
    ["omar-lina", "en"],
  ] as const)("%s opens its own %s demo", (slug, language) => {
    const design = getDesign(slug)!;
    expect(design.language).toBe(language);
    expect(isPublishedInvitation(slug)).toBe(false);
    for (const locale of ["ar", "en"] as const) {
      const href = \`/\${locale}/invitations/\${slug}\`;`,
  `  it.each([
    ["rayan-lama", "ar", "/invitations/rayan-lama"],
    ["yousef-maryam", "ar", "/demo/yousef-maryam"],
    ["yousef-maryam-wax-seal", "ar", "/invitations/yousef-maryam-wax-seal"],
    ["adam-sarah", "en", "/invitations/adam-sarah"],
    ["omar-lina", "en", "/invitations/omar-lina"],
  ] as const)("%s opens its own %s demo at %s", (slug, language, path) => {
    const design = getDesign(slug)!;
    expect(design.language).toBe(language);
    expect(isPublishedInvitation(slug)).toBe(false);
    expect(design.type === "invitation" && design.kind).toBe("demo");
    for (const locale of ["ar", "en"] as const) {
      const href = \`/\${locale}\${path}\`;`,
);
rep(`    expect(getSampleDemo().slug).toBe("yousef-maryam");`, `    expect(getSampleDemo().slug).toBe("rayan-lama");`);
rep(
  `describe("Garden Arch template invitations", () => {
  it("is the default template, showcased by the default design", () => {
    expect(DEFAULT_TEMPLATE_ID).toBe("garden-arch");
    expect(getDefaultTemplate().showcase).toBe(getDefaultDesign().slug);
  });

  it("renders yousef-maryam with the Garden Arch template and the Wax Seal card with its artwork site", () => {
    expect(getInvitationWebsite("yousef-maryam")).toMatchObject({ kind: "garden-arch" });`,
  `describe("template invitations", () => {
  it("makes Soft Romantic the default template, showcased by the default design", () => {
    expect(DEFAULT_TEMPLATE_ID).toBe("soft-romantic");
    expect(getDefaultTemplate().showcase).toBe(getDefaultDesign().slug);
    expect(getDefaultDesign().website.template).toBe("soft-romantic");
    expect(invitationTemplates.every((t) => t.kind === "template")).toBe(true);
  });

  it("keeps the approved Yousef & Maryam design on its own Garden Arch template", () => {
    expect(gardenArchInvitations.map((i) => i.slug)).toContain("yousef-maryam");
    expect(getDesign("yousef-maryam")).toMatchObject({ website: { template: "garden-arch" } });
    expect(getDesign("yousef-maryam")).not.toMatchObject({ isDefault: true });
  });

  it("starts new invitations on Soft Romantic unless another template is chosen", () => {
    const base = {
      slug: "new-couple",
      couple: { ar: { first: "أ", second: "ب" }, en: { first: "A", second: "B" } },
      event: { date: "2028-01-06", time: "20:00", timeZone: "Asia/Riyadh" },
      venue: { name: { ar: "قاعة", en: "Hall" }, city: { ar: "جدة", en: "Jeddah" }, mapUrl: "https://example.com" },
    };
    expect(createInvitation(base).template).toBe("soft-romantic");
    expect(createInvitation({ ...base, template: "garden-arch" }).template).toBe("garden-arch");
  });

  it("renders each invitation with its own template, and the Wax Seal card with its artwork site", () => {
    expect(getInvitationWebsite("rayan-lama")).toMatchObject({ kind: "soft-romantic" });
    expect(getInvitationWebsite("yousef-maryam")).toMatchObject({ kind: "garden-arch" });`,
);
rep(
  `    expect(invitationWebsiteSlugs).toEqual(expect.arrayContaining(["yousef-maryam", "khaled-layla"]));`,
  `    expect(invitationWebsiteSlugs).toEqual(expect.arrayContaining(["rayan-lama", "yousef-maryam", "khaled-layla"]));`,
);
rep(
  `  it.each(gardenArchInvitations.map((i) => [i.slug, i] as const))("%s is a well-formed sample"`,
  `  it.each(templateInvitations.map((i) => [i.slug, i] as const))("%s is a well-formed sample"`,
);
fs.writeFileSync(f, s);

f = "tests/unit/data.test.ts";
s = fs.readFileSync(f, "utf8");
rep(
  `  it("puts the approved Yousef & Maryam design first, as the default", () => {
    expect(getDefaultDesign().slug).toBe("yousef-maryam");
    expect(getDefaultDesign().website.template).toBe("garden-arch");
    expect(getFeaturedDesign().slug).toBe("yousef-maryam");
    expect(designs[0].slug).toBe("yousef-maryam");`,
  `  it("puts the Soft Romantic demo first, as the default", () => {
    expect(getDefaultDesign().slug).toBe("rayan-lama");
    expect(getDefaultDesign().website.template).toBe("soft-romantic");
    expect(getFeaturedDesign().slug).toBe("rayan-lama");
    expect(designs[0].slug).toBe("rayan-lama");`,
);
rep(
  `  it("still features Ahmed & Abeer, right after the default", () => {
    expect(getDesign("ahmed-abeer")?.featured).toBe(true);
    expect(designs[1].slug).toBe("ahmed-abeer");
  });`,
  `  it("still features the approved design and Ahmed & Abeer, right after the default", () => {
    expect(getDesign("ahmed-abeer")?.featured).toBe(true);
    expect(designs.slice(1, 3).map((d) => d.slug)).toEqual(["yousef-maryam", "ahmed-abeer"]);
  });

  it("states every invitation's kind explicitly", () => {
    for (const d of invitations) expect(["published", "demo"], d.slug).toContain(d.kind);
  });`,
);
fs.writeFileSync(f, s);

f = "tests/components/garden-arch.test.tsx";
s = fs.readFileSync(f, "utf8");
rep(
  `  it("start on the Garden Arch template with its defaults", () => {`,
  `  it("start on the default (Soft Romantic) template with its defaults", () => {`,
);
rep(`      template: "garden-arch",\n      status: "sample",`, `      template: "soft-romantic",\n      status: "sample",`);
s = s.trimEnd();
if (!s.endsWith("});\n});") && !s.endsWith("});\r\n});")) throw new Error("garden test tail");
s =
  s.slice(0, -"});".length) +
  `
  it("never move the approved design off its Garden Arch template", () => {
    expect(yousefMaryam.template).toBe("garden-arch");
    expect(khaledLayla.template).toBe("garden-arch");
  });
});
`;
fs.writeFileSync(f, s);
console.log("ok");
