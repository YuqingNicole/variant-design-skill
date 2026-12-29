# Reference handoff, 2026-12-29

Built the website with production visibility and tested the extracted v1.4.0 plugin against `website/dist/library/v1` using the helper's offline mode. No account or external model was involved.

- Loaded 500 Chinese and 390 published English records. 500 Chinese and 133 English records had a published technique. English notes without a reviewed supplement retain their existing observation and application. The public files omit restricted submissions and owner-only videos.
- Chinese search for “定价页 套餐对比” returned Linear Pricing first. “空白输入” returned Lovable first. Early character-pair matching overweighted fragments spanning word boundaries in “AI 写作工具首页”. Word segmentation removed those matches.
- Passed the two records together through the extracted CLI. A retained the plan-alignment request and the dark-background exclusion. B retained the editable example and the instruction to preserve existing drafts. An automated fixture also passed a two-item pack into the actual task validator.
- This checks the reference handoff. It does not measure the quality of agent-generated designs or the improvement in task completion times.
