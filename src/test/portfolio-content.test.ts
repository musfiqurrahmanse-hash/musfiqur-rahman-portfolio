import { describe, expect, it } from "vitest";
import { datasets, education, experience, profile, projects, research, socials } from "@/content/portfolio";
describe("Portfolio content", () => {
  it("uses the primary portfolio, current portrait and CV", () => {
    expect(profile.portfolio).toBe("https://musfiq53062.github.io/Portfolio/");
    expect(profile.photo).toBe("images/profile-photo.jpg");
    expect(profile.cv).toBe("documents/Md-Musfiqur-Rahman-CV.pdf");
    expect(socials.find(s => s.label === "GitHub")?.href).toBe("https://github.com/Musfiq53062");
  });
  it("distinguishes accepted research from published data", () => {
    expect(research).toHaveLength(3);
    expect(research.every(item => item.status === "Accepted & Presented")).toBe(true);
    expect(research.map(item => item.authorship)).toEqual(["First author · presenter", "Second author", "Third author"]);
    expect(datasets[0].link).toBe("https://doi.org/10.17632/yp5y4thtfm.1");
  });
  it("distinguishes planned work and retains verified education and tutoring", () => {
    expect(projects.filter(project => project.category === "planned")).toHaveLength(3);
    expect(projects.filter(project => project.category === "planned").every(project => project.note === "Planning only")).toBe(true);
    expect(education[0].period).toContain("Expected");
    expect(experience.map(item => item.role)).toEqual(["Private Home Tutor (Part-Time)"]);
    expect(experience.map(item => item.period)).toEqual(["Oct 2022–Nov 2024"]);
  });
});
