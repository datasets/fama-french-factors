Miss the best 12 months of the past 100 years in US stocks and you lose 90% of the growth. Monthly and annual US Fama–French three-factor returns from Kenneth French's Data Library, with the risk-free rate used alongside the factors. Monthly observations run from July 1926 to October 2026; annual observations cover 1927–2025. This is a frozen snapshot retrieved on 10 December 2026.

## What stands out

A dollar in US stocks in 1927 (market return plus the risk-free rate, compounded annually) grew to about $16,000 by 2025, against about $25 in Treasury bills. The size factor (SMB) compounded $1 to about $5 and the value factor (HML) to about $20 over the same years. The value factor returned about −47% in 2020, its weakest calendar year in this snapshot. Its strongest year was 2000, at about 45%. These are returns on the source's high-minus-low book-to-market factor, not returns on a broad stock index.

## Data

| File | One row per | Coverage | Rows |
| --- | --- | --- | --- |
| `data/factors-monthly.csv` | Month | July 1926–October 2026 | 1,204 |
| `data/factors-annual.csv` | Calendar year | 1927–2025 | 99 |

All four return columns are percentages per observation period: `2.89` means 2.89%, not a decimal return of 2.89. Monthly dates use the first day of the month as a period label. Annual values are copied from the source's annual section, not calculated by summing or compounding the published monthly factor columns. The source explicitly describes annual risk-free returns as compounded January–December monthly Treasury bill returns. Do not mix monthly and annual rows in regressions.

`market_excess_return_pct` is the US market return less the risk-free rate. `smb_pct` is small minus big portfolio returns; `hml_pct` is high minus low book-to-market portfolio returns. `risk_free_return_pct` is the one-month Treasury bill rate in the monthly file and its annual compounded return in the annual file. These research factor returns support asset-pricing analysis; they are not investable products or total returns on a single fund.

The library marks missing data with −99.99 or −999. Those tokens become empty CSV cells; this snapshot has none. The chart filters missing observations before plotting.

## Method and comparability

This snapshot is from the October 2026 CRSP vintage. The source switched its US research-return production from CRSP Legacy Format (FIZ) to Flat File Format 2.0 (CIZ) beginning with the January 2025 release. FIZ monthly returns reinvested dividends at month-end; CIZ compounds daily returns and reinvests dividends on ex-dates. This package preserves the current source vintage across its full history; it does not splice historical FIZ releases into CIZ data. The source reconstructs historical returns when updating its portfolios, so old observations can change between vintages. A release-method change is not a claim that only observations dated after January 2025 were revised.

The source also changed its one-month Treasury bill input from Ibbotson Associates through May 2024 to the ICE BofA US 1-Month Treasury Bill Index starting June 2024. See the [factor construction details](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_factors.html).

## Source and licence

Source: [Kenneth R. French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html), [original ZIP](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/ftp/F-F_Research_Data_Factors_CSV.zip). The original file states: “Copyright 2026 Eugene F. Fama and Kenneth R. French”. No explicit reuse licence or redistribution prohibition was found on the archived library page, construction-details page or data file. The library page's HTML carries a notice that its images and code are the property of Ken French and may not be used without permission; this refers to the site's images and code, not the data files. This package does not claim that the source grants an open licence. Users should consider the original copyright notice and their own intended use.

## Reproduce and maintain

With Node 22 or newer, run `node build.ts` from the repository root. It reads only archived files, verifies their SHA-256 hashes and byte lengths, validates the exact source vintage and both section headers, checks numeric tokens, normalizes documented missing sentinels, and asserts complete consecutive monthly and annual coverage, unique keys and boundary observations. No network or dependency installation is needed. The ZIP, extracted member, source pages and manifest are retained under `archive/` for audit; they are excluded from DataHub page sync.

There is no scheduled refresh. Before replacing this frozen snapshot, archive the new raw source and terms, review any methodology changes, deliberately update the vintage/count/boundary assertions, rebuild, and run DataPressr's validator and `dataset-check.mjs --new`. Run `data-gate.mjs .` against the previous committed data before committing a refresh; the declared floors, unique keys, zero allowed key loss and latest-period checks protect the history. Obtain an independent factual and source-terms check before publishing the replacement.
