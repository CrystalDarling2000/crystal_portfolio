# Crystal Darling — Personal Portfolio

A responsive professional portfolio with a compact profile sidebar, structured resume-style sections, and a navy, white, and cyan visual system. Built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Your Content

Most customizable content is centralized in **[`src/data/portfolio.ts`](src/data/portfolio.ts)**:

- **Profile & Socials**: Update `PORTFOLIO_PROFILE` (`profileImageUrl`, `resumeUrl`, and the LinkedIn, GitHub, Medium, and email links).
- **About Me**: Edit `ABOUT_SECTION`.
- **Technical Skills**: Edit `SKILL_CATEGORIES`.
- **Featured Projects**: Update descriptions, `technologies`, `githubUrl`, `liveDemoUrl`, and `status` in `FEATURED_PROJECTS`.
- **Leadership & Community**: Update `COMMUNITY_SECTION.exploreUrl` and add event photos inside `COMMUNITY_SECTION.gallery`.
- **Experience & Education**: Add verified employer names, titles, employment dates, skills, and education details to `PROFESSIONAL_EXPERIENCE` and `EDUCATION_TIMELINE`.
- **Certifications**: Add verified issue dates, credential URLs, and available badge images (`issueDate`, `credentialUrl`, `logoUrl`) in `CERTIFICATIONS`. Certification logos are stored in `certification/`.
- **Community milestones**: Update milestone and partner details in `COMMUNITY_SECTION`.
- **Writing**: Update `TECHNICAL_WRITING.articles` with verified titles, publication dates, descriptions, URLs, and thumbnail URLs; the list is sorted newest-first.
- **Speaking & Contributions**: Add event names, dates, organizations, and photographs (`imageUrl`) in `SPEAKING_SECTION.items`.

## Adding Photos & Resume

1. The profile photo is imported from `assets/crystal.jpg`. Replace that file or update the import in `src/data/portfolio.ts`.
2. Create `public/images/` for community and speaking photographs, then reference them as `"/images/your-photo.jpg"`.
3. The current resume PDF is imported from `assets/Crystal_Updated_Resume_100226_260727_122733.pdf` and configured through `PORTFOLIO_PROFILE.resumeUrl`. Update that import when replacing the resume; the hero and sidebar download it as `Crystal-Darling-Resume.pdf`.

The LinkedIn profile could not be fetched automatically during setup. Add employment history, undergraduate education, certification dates, and verification URLs only after confirming them against your profile or resume. The contact form uses the visitor's email application (`mailto:`); set `social.email` to route messages directly to a published address.
