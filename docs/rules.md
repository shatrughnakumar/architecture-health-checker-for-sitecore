# Rule catalog

References support review guidance; they do not imply official Sitecore rules.

| ID | Category | Severity | Check | Reference |
|---|---|---|---|---|
| SEC-001 | Security | critical | Potential hardcoded credentials | [Documentation](https://nextjs.org/docs/app/guides/environment-variables) |
| SEC-002 | Security | critical | Tracked environment files | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/connect-your-content-sdk-app-to-sitecoreai.html) |
| SEC-003 | Security | critical | Public secret-like environment names | [Documentation](https://nextjs.org/docs/app/guides/environment-variables) |
| SEC-004 | Security | high | Editing and revalidation endpoint authorization | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/the-sitecore-configuration-file.html) |
| ARCH-001 | Architecture | high | Sitecore configuration | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/the-sitecore-configuration-file.html) |
| ARCH-002 | Architecture | high | SDK dependency compatibility | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/what-s-new-in-content-sdk-2-5.html) |
| ARCH-003 | Architecture | high | Environment configuration consistency | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/connect-your-content-sdk-app-to-sitecoreai.html) |
| PERF-001 | Performance | medium | Caching and invalidation | [Documentation](https://nextjs.org/docs/app/guides/caching) |
| PERF-002 | Performance | medium | Image optimization | [Documentation](https://nextjs.org/docs/app/api-reference/components/image) |
| PERF-003 | Performance | medium | API resilience | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/the-sitecore-configuration-file.html) |
| SEO-001 | SEO | medium | Sitemap implementation | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/upgrade-jss-22-0-next-js-apps-to-content-sdk-2-1.html) |
| SEO-002 | SEO | medium | Robots implementation | [Documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/20/upgrade-jss-22-0-next-js-apps-to-content-sdk-2-1.html) |
| QUAL-001 | Quality | medium | TypeScript strict mode | [Documentation](https://nextjs.org/docs/app/api-reference/config/typescript) |
| QUAL-002 | Quality | medium | Automated testing configuration | [Documentation](https://nodejs.org/api/test.html) |
| DEV-001 | DevOps | medium | CI/CD workflow | [Documentation](https://docs.github.com/en/actions) |
