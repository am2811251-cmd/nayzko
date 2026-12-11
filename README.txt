# NAYZKO — starter files

## Included
- `index.html`: mobile-friendly Arabic demo interface with search, categories, condition filter and price sorting.
- `supabase_schema.sql`: starter Supabase tables and row-level security policies.

## Important
The HTML is a front-end demo. It uses clearly marked sample data and does not yet connect to Supabase.
Store registration, authentication, admin approval and product management are not active yet.
Do not publish real store images, descriptions or prices without appropriate permission/authorization.
Do not put Supabase service-role keys in browser code.

## Publish the demo free with Cloudflare Pages
1. Create a GitHub account and a new repository named `nayzko`.
2. Upload `index.html` to the repository root.
3. In Cloudflare, open Workers & Pages > Create > Pages > Connect to Git.
4. Select the repository and deploy. No build command is needed; the output directory is `/`.
5. Your site will receive a `*.pages.dev` address.

## Prepare Supabase
1. Create a Supabase project.
2. Open SQL Editor and run `supabase_schema.sql`.
3. Keep secret/service-role keys private.
4. The front-end still needs integration code and an authentication/admin workflow before real store accounts can be enabled.
