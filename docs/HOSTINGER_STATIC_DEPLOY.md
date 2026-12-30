# Hostinger Static Deployment Notes

This Next.js project builds to a fully portable static export (`out/`) with `trailingSlash: true` and zero Vercel-specific runtime dependencies.

## Build for Hostinger Production

```bash
NEXT_PUBLIC_SITE_INDEXABLE=true NEXT_PUBLIC_SHOW_DRAFT_BANNER=false npm run build
```

Upload the contents of `out/` to the web root (never upload `docs/`, `src/`, or `node_modules/`).

Before launch, replace `public/robots.txt` (or `out/robots.txt`) with an indexable configuration:

```text
User-agent: *
Allow: /
```

## Equivalent Apache `.htaccess` Rules

Place in the web root after confirming Apache `mod_rewrite` and `mod_headers` are active on Hostinger:

```apache
RewriteEngine On

# Permanent redirect for legacy trauma route
RewriteRule ^heal-trauma-ptsd/?$ /therapy/trauma-ptsd/ [R=301,L]

# Enforce HTTPS and trailing slashes when serving directories
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]

# Security headers (omit X-Robots-Tag in production launch)
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "DENY"
  Header always set Referrer-Policy "no-referrer"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
</IfModule>

ErrorDocument 404 /404.html
```

## Preview-to-Production Checklist

- Keep existing Hostinger MX, SPF, DKIM, and DMARC records untouched.
- Retain a verified private backup of the WordPress site for at least three months post-launch.
- Keep `docs/evolving-mindz/` strictly private and excluded from all build outputs.
- Wire a tested server-side form endpoint (or Hostinger PHP handler) before enabling real web enquiries.
