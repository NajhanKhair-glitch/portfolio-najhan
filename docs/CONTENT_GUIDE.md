# Content Guide

All editable portfolio data lives in `src/content`. Page components should import and render this data rather than repeating profile details directly.

## Profile, Contact, and Images

Edit `src/content/site.ts`.

- `profile.name`: public display name.
- `profile.shortName`: short label used in navigation.
- `profile.professionalTitle`: headline under the name.
- `profile.location`: public location.
- `profile.education`: institution, programme, study period, and CGPA.
- `profile.summary`: paragraph array used by profile/about sections.
- `profile.contact.email`: public email label and `mailto:` link.
- `profile.contact.linkedIn`: public LinkedIn label and URL.
- `profile.image.src`: public profile image path.
- `profile.image.alt`: accessible image description.
- `aboutPage`: biography, motivation statement, career direction, development interests, problem-solving approach, and teamwork approach.
- `languages`: public language list for the resume page.
- `contactPage`: contact page headline and short introduction text.
- `site.resumePath`: public resume file path.
- `site.resumeFileName`: label shown for the resume file.
- `site.url`: production site URL used by canonical links and sitemap metadata.

The current profile image file is `public/images/najhan-profile.png`. Replace that file to update the portrait without changing component code.

The resume download file should be placed at `public/documents/resume-najhan.pdf`. If the PDF is absent, the Resume page shows an elegant placeholder instead of a broken download. Add the final PDF with that exact file name to activate the download button.

Do not store or publish phone number, home address, referee names, referee emails, or referee phone numbers anywhere in this project.

## Projects

Edit `src/content/projects.ts`.

- `title`: public project name.
- `status`: one of `Completed`, `In Development`, or `Concept`.
- `category`: project type.
- `recognition`: optional verified award or placement.
- `summary`: short accurate project description.
- `stack`: technologies used or planned.
- `scope`: verified features or clearly labelled future scope.
- `notes`: guardrails, caveats, and claim limitations.
- `featured`: marks the verified featured project.

Only claim verified scope. For the DevCon 2024 hackathon project, do not claim production deployment, payment gateway, seat selection, commercial customers, public launch, or revenue.

## Skills

Edit `src/content/skills.ts`.

- Add, remove, or rename skill groups in `skillGroups`.
- Keep `description` factual and short.
- Keep `items` aligned with verified education, stack, or project evidence.

## Experience

Edit `src/content/experience.ts`.

- `organization`: source organization or institution.
- `role`: role, programme, or position.
- `location`: public location only.
- `period`: study or work period.
- `summary`: short verified summary.
- `highlights`: factual supporting bullets.

This file imports shared profile fields from `site.ts` so education data is not duplicated.

## Navigation and Page Labels

Edit `src/content/navigation.ts`.

- `navigationItems`: top navigation links and labels.
- `pages`: route title, eyebrow, heading, and description text.

Use `pages` for route-level labels instead of hardcoding page headings in `.astro` files.
