# Documentation Map (`docs/DOCMAP.md`)

Bản đồ truy vết theo quy trình `/writer-docs` (`open-sdlc-skills`), gắn mỗi tài liệu với mã nguồn, route và lệnh thực thi tương ứng để phát hiện tài liệu cũ bằng `git diff`.

| Document | Covers (Source paths / Routes / Commands) | Last Verified Date |
| :--- | :--- | :---: |
| `README.md` | `package.json`, `Dockerfile`, `docker-compose.yml`, `src/app/api/**`, `src/components/**`, commands: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e` | 2026-11-30 |
| `docs/product/team-website-srs.md` | `user-story-team-website.md`, `data/team-members-seed.json`, GitHub Issues `#1`–`#10` | 2026-11-30 |
| `docs/architecture/team-website.md` | `src/contracts/member.ts`, `src/server/**`, `src/app/api/**`, `src/lib/api-client.ts`, `.github/workflows/ci.yml` | 2026-11-30 |
| `e2e/E2E-REPORT.md` | `e2e/happy-path.spec.ts`, `e2e/screenshots/20261130-mvp/**`, route `/` | 2026-11-30 |
