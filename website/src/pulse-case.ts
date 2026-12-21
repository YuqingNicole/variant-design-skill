// Editorial reading cues, separate from the verbatim run evidence in content/entries/pulse.json.
export const pulseRoute = '/d/pulse';
export const pulseCase = {
  compare: { zh: '这三版怎么选？', en: 'Which direction fits the job?' },
  choices: [
    { zh: 'A 周一简报：先看两条要处理的异常；要横向对数，就得往下翻。', en: 'A · Monday Briefing: see the two issues first; scroll to compare the numbers.' },
    { zh: 'B 计分卡：四个指标一起看，渠道可按试用或转化排序；异常退到侧栏。', en: 'B · Scorecard: see all four metrics and sort channels by trials or conversion; anomalies move to the sidebar.' },
    { zh: 'C 证据追踪：从异常点进对应日期和指标；原数据没有按群组拆分的流失明细，不能据此判断原因。', en: 'C · Evidence Trace: open an anomaly to find its date and metric; without churn by cohort, the source data cannot establish the cause.' },
  ],
  next: { zh: '用自己的任务比较三版', en: 'Compare three directions for your own brief' },
  docs: '/docs/install',
};
