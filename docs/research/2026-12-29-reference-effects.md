# Reference CLI checks for v1.5.0

Built the production site locally with the public cover cache and loaded both indexes through the unpacked, verified skill package. All 500 Chinese and 390 reviewed English rows resolved through the installed adapter. The Chinese feed included 52 site captures, 145 share cards, 95 artwork previews, 206 video posters and two editorial diagrams. Only the 498 stills contributed sampled measurements.

In the Chinese index the top hybrid hits for “克制、有艺术感、像一本独立杂志”, “第一次不知道写什么” and “哪个方案划算” were Album Colors of the Year 2020, Lovable and Linear Pricing. In semantic-only mode the same three ids were in the first five in both languages. These examples were used during development. They are regression cases, not a held-out relevance benchmark.

Resolved Linear Pricing into a private pack for A. Registered a local two-plan HTML fixture, then ran the generated geometry expression in local frames in the in-app browser. The 1200px desktop labels differed in top position by 44px with an extra margin and 0px after removing it. The 390px stacked layout had 0px left-edge spread. Main content had 0px horizontal overflow at both widths. Against a 2px tolerance the CLI returned missed (exit 2) and met (exit 0). An extra index.html harness inside the project changed the dependency fingerprint and invalidated the plan. Kept the harness separate from the entry thereafter.

This tests the helper and controlled browser observations. No independent agent generation study, usability test, inference of motion from posters or automatic judgment of design quality was performed.
