# Phase 1 Architecture Clarification

This document records the corrections made after the first architecture review.
It is architecture documentation only; no CMS, database, authentication or
production deployment is implemented here.

## 1. Vercel hosting and custom-domain limits

The public architecture uses one Vercel project for the initial agency.

Current Vercel documentation states that Pro supports unlimited custom domains
subject to the documented soft limits. Hobby is the plan with the documented
50-custom-domain limit. A one-hundred-client deployment therefore does not
automatically require multiple projects.

The CMS should still be able to split public infrastructure later:

- keep host-to-client mappings in the database;
- generate Vercel configuration from verified mappings;
- allow a future deployment shard selector;
- avoid per-client frontend code;
- keep one immutable snapshot format across shards.

No split is introduced in the initial architecture.

### Current Vercel constraints

- Pro is a team plan with a $20/month base charge.
- Vercel Pro includes a $20/month usage credit.
- Custom domains are not a reason to create 100 projects.
- The current routing limit is 2048 routes per deployment.
- The static source upload limit for CLI deployment is 1 GB on Pro.
- Deployment storage is 10 GB included, then $0.10/GB-month.
- The public deployment should therefore keep media outside the static output.

Vercel's exact soft limits can change. Before 100 domains are attached, the
agency should verify the account's current domain soft limit in the Vercel
dashboard or with Vercel support.

## 2. Host-based rewrites

The public project uses current Vercel `rewrites` configuration, not legacy
`routes` syntax.

Example:

```json
{
  "rewrites": [
    {
      "source": "/:path*",
      "destination": "/family-smile/:path*",
      "has": [
        {
          "type": "host",
          "value": "family-smile.ma"
        }
      ]
    },
    {
      "source": "/:path*",
      "destination": "/restaurant-atlas/:path*",
      "has": [
        {
          "type": "host",
          "value": "restaurant-atlas.ma"
        }
      ]
    }
  ]
}
```

The CMS generates these entries from verified `domains` records.

Rules:

- host values are exact;
- no wildcard host rewrite is used;
- only `verified` domains are included;
- only `active` domains are included;
- a host is mapped to one client;
- a client may have one canonical host and optional redirects;
- unknown hosts receive Vercel's normal 404 behavior;
- an unverified domain is never added to the rewrite file;
- the rewrite file is regenerated and atomically deployed after validation.

Vercel only serves attached custom domains on the project. The CMS must attach
the exact domain through the Vercel API, verify DNS/TLS, and then add the host
mapping. A domain that is not attached or verified cannot accidentally resolve
to another client's static route.

The public deployment includes a root 404. It must not provide a catch-all
rewrite to a default client.

## 3. Media delivery architecture

### Source of truth

Original files remain in a private Supabase Storage bucket.

Every asset has:

- immutable asset ID;
- immutable version ID;
- content hash;
- MIME type;
- dimensions;
- size;
- localized alt text;
- status;
- usage references.

Replacing an asset creates a new immutable version. It does not overwrite the
old object.

### Publication

The publication workflow performs these steps:

1. Read the immutable client snapshot.
2. Resolve only the asset IDs referenced by that snapshot.
3. Validate the asset version and content hash.
4. Download those exact asset versions from Supabase.
5. Upload them to Vercel Blob at:
   `/{asset-id}/{version}/{content-hash}/{filename}`
6. Generate responsive source sets from the immutable public URLs.
7. Include only those URLs in the public HTML.
8. Deploy the static site.

The public deployment does not contain the entire client media library.

### Public optimization

The public HTML uses Vercel Image Optimization for the immutable Vercel Blob
URLs:

- responsive `srcset`;
- appropriate `sizes`;
- AVIF/WebP where supported;
- immutable cache headers;
- CDN caching;
- localized `alt`;
- width and height to avoid layout shift.

The Vercel project config contains a `remotePatterns` allow-list for the
Vercel Blob host. It does not allow arbitrary remote image hosts.

Vercel Blob storage is used for public delivery because it keeps media outside
the static output and therefore avoids the static source upload limit.

### Safe replacement and rollback

- New asset version: new immutable path.
- Old asset version: retained and available for rollback.
- Published snapshot: references the exact old version.
- Replacement snapshot: references the new version.
- Rollback snapshot: references the old version again.
- Deletion is blocked while any published or rollback-capable snapshot uses
  the asset.

Asset usage records link:

- asset ID;
- version ID;
- client ID;
- snapshot ID;
- section instance ID;
- field path.

### Availability

Public websites do not query Supabase at runtime.

The public HTML references immutable Vercel Blob assets, and Vercel's CDN
retains cached transformations. A Supabase outage does not affect the public
deployment or the source of truth for an already-published snapshot.

The CMS and preview endpoints remain unavailable during a Supabase outage.

## 4. Current cost model

The following is a planning model, not a provider quotation.

Prices are based on current provider documentation as of 2026-12-20. Taxes,
regional pricing, account credits and provider changes are not included.

### Confirmed fixed costs

| Component                | Current fixed price |
| ------------------------ | ------------------: |
| Vercel Pro team          |           $20/month |
| Vercel Pro usage credit  |           $20/month |
| Supabase Pro             |           $25/month |
| GitHub Free organization |            $0/month |

GitHub Free organizations include 2,000 Actions minutes/month for private
repositories and 500 MB artifact storage.

### Confirmed usage rates

| Component                                          |                   Current usage rate |
| -------------------------------------------------- | -----------------------------------: |
| GitHub Actions standard Linux runner, private repo | $0.006/minute after included minutes |
| Supabase file storage after 100 GB                 |                     $0.0213/GB-month |
| Supabase database after 8 GB                       |                      $0.125/GB-month |
| Supabase egress after 250 GB                       |                             $0.09/GB |
| Supabase cached egress after 250 GB                |                             $0.03/GB |
| Vercel Blob storage                                |                      $0.023/GB-month |
| Vercel image transformations                       |                             $0.05/1K |
| Vercel image cache reads                           |                             $0.40/1M |
| Vercel image cache writes                          |                                $4/1M |
| Vercel Fluid active CPU                            |                      $0.128/CPU-hour |
| Vercel Fluid provisioned memory                    |                      $0.0106/GB-hour |
| Vercel Function invocations                        |                             $0.60/1M |
| Vercel deployment storage after 10 GB              |                       $0.10/GB-month |

Vercel CDN delivery is included in the flat-rate CDN under the current Pro
pricing. The current public pricing does not expose a simple exact per-GB
overage rate for every account. The agency should monitor the Vercel usage
dashboard and treat CDN overage as an estimated variable cost.

### Planning assumptions

- 10,000 page views/client/month.
- 1.5 MB average public transfer/page.
- 2 GB original media/client in Supabase.
- 2 GB public media/client in Vercel Blob.
- 20% image optimizer cache-miss ratio.
- Five optimized image requests/page.
- 1,000 CMS API requests/client/month.
- 200 ms average CPU and 256 MB average memory per CMS request.
- Four GitHub Actions builds/client/month:
  - two publication builds;
  - two preview builds.
- Ten minutes/build.
- Public static output remains below the 10 GB deployment-storage allowance.
- No Supabase PITR add-on.
- No custom SMTP, monitoring, log drain or Enterprise support.
- No domain registration cost.

### Model

| Clients | Public traffic | Original media | Public media | Builds/minutes | Estimated infrastructure/month |
| ------: | -------------: | -------------: | -----------: | -------------: | -----------------------------: |
|       5 |          75 GB |          10 GB |        10 GB |            200 |                         $45–50 |
|      20 |         300 GB |          40 GB |        40 GB |            800 |                         $45–65 |
|      50 |         750 GB |         100 GB |       100 GB |          2,000 |                         $53–90 |
|     100 |         1.5 TB |         200 GB |       200 GB |          4,000 |                        $95–160 |

The ranges include the fixed Vercel and Supabase plans plus the modeled
usage-dependent components. They exclude taxes, domains, Vercel CDN overage
uncertainty, Supabase PITR, monitoring and support.

### Cost breakdown by scale

#### 5 clients

- Vercel Pro: $20 fixed.
- Supabase Pro: $25 fixed.
- GitHub Actions: $0.
- Vercel Blob: about $0.23.
- Image optimization: about $2.50.
- CMS serverless functions: about $0.04.
- Supabase storage/database: $0.
- Estimated total: about $45–50.

#### 20 clients

- Vercel Pro: $20 fixed.
- Supabase Pro: $25 fixed.
- GitHub Actions: $0.
- Vercel Blob: about $0.92.
- Image optimization: about $10.
- CMS serverless functions: about $0.16.
- Supabase storage/database: $0.
- Estimated total: about $45–65.

#### 50 clients

- Vercel Pro: $20 fixed plus usage above the $20 credit.
- Supabase Pro: $25 fixed.
- GitHub Actions: $0.
- Vercel Blob: about $2.30.
- Image optimization: about $25.
- CMS serverless functions: about $0.39.
- Supabase storage/database: $0.
- Estimated total: about $53–90.

#### 100 clients

- Vercel Pro: $20 fixed plus usage above the $20 credit.
- Supabase Pro: $25 fixed plus about $2.13 storage overage.
- GitHub Actions: about $12 after 2,000 extra minutes.
- Vercel Blob: about $4.60.
- Image optimization: about $50.
- CMS serverless functions: about $0.79.
- Estimated total: about $95–160.

The high end of each range is deliberately not a quote. It allows for CDN
usage, cache behavior, traffic spikes and provider-account-specific overages.

## 5. Provider references

- Vercel custom domains:
  https://vercel.com/docs/domains/working-with-domains/add-a-domain
- Vercel rewrites:
  https://vercel.com/docs/project-configuration/vercel-json#rewrites
- Vercel limits:
  https://vercel.com/docs/limits
- Vercel pricing:
  https://vercel.com/pricing
- Supabase pricing:
  https://supabase.com/pricing
- GitHub Actions billing:
  https://docs.github.com/en/billing/concepts/product-billing/github-actions
