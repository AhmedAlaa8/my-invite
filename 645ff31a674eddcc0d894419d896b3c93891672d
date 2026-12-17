// Temporary: gallery test updates. Deleted after use.
const fs = require("fs");
let f, s;
const rep = (a, b) => { if (!s.includes(a)) throw new Error(f + ": " + a.slice(0, 70)); s = s.split(a).join(b); };

f = "tests/unit/gallery.test.ts"; s = fs.readFileSync(f, "utf8");
rep('import { designs } from "@/data/designs";', 'import { listedDesigns as designs } from "@/data/designs";');
rep('expect(all.slice(0, 2)).toEqual(["yousef-maryam", "ahmed-abeer"]);', 'expect(all.slice(0, 3)).toEqual(["rayan-lama", "yousef-maryam", "ahmed-abeer"]);\n    // Each real invitation is listed once; its second artwork is an unlisted variant.\n    expect(all).not.toContain("ahmed-abeer-luxury");');
rep('    // The default design is published in both languages, so it appears under both.\n    expect(run("en").sort()).toEqual(["adam-sarah", "english-collection", "omar-lina", "yousef-maryam"]);', '    // Template designs are published in both languages, so they appear under both.\n    expect(run("en").sort()).toEqual(["adam-sarah", "english-collection", "omar-lina", "rayan-lama", "yousef-maryam"]);');
rep('expect(run("all", "default design")).toEqual(["yousef-maryam"]);', 'expect(run("all", "default design")).toEqual(["rayan-lama"]);');
rep('expect(run("all", "التصميم الافتراضي")).toEqual(["yousef-maryam"]);', 'expect(run("all", "التصميم الافتراضي")).toEqual(["rayan-lama"]);');
rep('    expect(newest[0]).toBe("yousef-maryam"); // the approved design, added last\n    expect(newest[1]).toBe("omar-lina"); // file 19', '    expect(newest[0]).toBe("rayan-lama"); // the Soft Romantic default, added last\n    expect(newest[1]).toBe("yousef-maryam"); // the approved design\n    expect(newest[2]).toBe("omar-lina"); // file 19');
fs.writeFileSync(f, s);

f = "tests/components/gallery.test.tsx"; s = fs.readFileSync(f, "utf8");
rep('import { designs } from "@/data/designs";', 'import { listedDesigns as designs } from "@/data/designs";');
rep('    expect(real).toHaveAttribute("target", "_blank");\n  });', '    expect(real).toHaveAttribute("target", "_blank");\n    // One card for the real couple, never a duplicate.\n    expect(screen.getAllByRole("heading", { name: /Ahmed & Abeer/ })).toHaveLength(1);\n  });');
rep('expect(first).toHaveTextContent("Yousef & Maryam");', 'expect(first).toHaveTextContent("Soft Romantic");');
rep(`expect(first.querySelector('a[href="/en/invitations/yousef-maryam"]')).not.toBeNull();`, `expect(first.querySelector('a[href="/en/invitations/rayan-lama"]')).not.toBeNull();`);
rep('expect(cards()).toHaveLength(4); // the three English designs + the bilingual default design', 'expect(cards()).toHaveLength(5); // the three English designs + the two bilingual template designs');
rep('toHaveTextContent("4 designs")', 'toHaveTextContent("5 designs")');
fs.writeFileSync(f, s);
console.log("ok");
