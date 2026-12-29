// Small bilingual design vocabulary. Query and document share these sparse axes.
// Use phrases rather than inferring mood from the product name.
const axes = {
  editorial:/杂志|刊物|出版|画报|书刊|编排感|社论|\b(editorial|magazines?|zines?|publishing|periodical)\b/,
  artistic:/美术|艺术|策展|画廊|美感|文化空间|\b(artsy|artistic|art|arts|curated|museum|gallery)\b/,
  quiet:/克制|极简|安静|清爽|简约|留白|干净|呼吸感|素雅|\b(understated|quiet|clean|minimal(?:ist)?|restrained|spacious|airy|whitespace)\b/,
  type:/大字|字体|字形|字排|排版|字重|\b(typography|typeface|type|lettering|oversized headlines?)\b/,
  photo:/摄影|照片|大片|实拍|\b(photographic|photography|photos?|photo-led)\b/,
  tactile:/纸张|手作|肌理|颗粒|手工|手绘|\b(grain|texture|handmade|paper|tactile)\b/,
  playful:/俏皮|活泼|童趣|好玩|趣味|\b(playful|whimsical|fun|quirky)\b/,
  luxury:/奢华|高端|高级感|精致|\b(premium|elegant|luxury|upscale)\b/,
  retro:/复古|怀旧|老派|\b(retro|nostalgic|vintage)\b/,
  warm:/温暖|暖色|温馨|\b(warm|cozy|cosy)\b/,
  dark:/深色|暗色|暗黑|黑底|黑色背景|\b(dark|black background|night mode)\b/,
  light:/浅色|亮色|白底|明亮|\b(light|bright|pale|white background)\b/,
  muted:/低饱和|黑白|单色|灰阶|素净|\b(monochrome|muted|grayscale|desaturated)\b/,
  vivid:/高饱和|多彩|鲜艳|撞色|缤纷|\b(colou?rful|vivid|saturated|vibrant)\b/,
  gradient:/渐变|流光|\bgradients?\b/,
  spatial:/三维|立体|3d|空间感|\b(webgl|sculptural|immersive)\b/,
  motion:/动效|动画|转场|微交互|过渡|\b(motion|animated|animation|transitions?|microinteractions?)\b/,
  scroll:/滚动|滚屏|下滑|往下滑|\b(scrolling|scroll|scrollytelling)\b/,
  story:/叙事|故事|讲述|\b(storytelling|narrative|story)\b/,
  pricing:/定价|套餐|月费|年费|付费|档位|价目|划算|资费|收费|\b(pricing|prices?|tiers?|subscriptions?|afford|paid plans?)\b/,
  compare:/对比|比较|权衡|哪[个种档].{0,6}合适|区别|差异|划算|横向看|\b(comparison|compare|versus|differences?|side by side|weigh up|which plan)\b/,
  start:/空白输入|从零|不知道.{0,5}(写|输入|开始)|说不出|第一句|起笔|无从下手|示例填|首屏放输入框|\b(blank inputs?|blank page|writer.s block|prompt box|starting point|what to (write|type))\b/,
  onboarding:/新手|初次|首次使用|上手|引导流程|\b(onboarding|first run|new users?|getting started)\b/,
  trust:/信任|可信|背书|口碑|评价|谁在用|客户标志|\b(trust|credibility|testimonials|social proof|logo wall|reviews)\b/,
  portfolio:/案例|作品集|作品网格|项目展示|项目陈列|\b(portfolios?|case stud(y|ies)|work grid|showreel)\b/,
  browse:/筛选|索引|检索|搜索|快速找到|查找|过滤|\b(search|find|filterable|index|filters?)\b/,
  commerce:/商店|购物|商品|购买|下单|电商|零售|\b(commerce|store|retail|product detail|shop|checkout)\b/,
  data:/数据可视化|仪表盘|图表|看板|趋势|\b(charts?|dashboard|analytics|data visuali[sz]ation|trends)\b/,
  demo:/演示|先试|体验产品|可操作|\b(demo|try before|hands.on|playground)\b/,
  docs:/文档|开发者|代码|安装命令|\b(docs|documentation|developers?|code|api)\b/,
  mobile:/手机|移动端|移动应用|\b(mobile|phone|ios|android)\b/,
};

function vector(parts) {
  const result = new Map();
  for (const [text,weight] of parts) {
    for (const [key,re] of Object.entries(axes)) {
      if (re.test(text)) result.set(key, (result.get(key) ?? 0)+weight);
    }
  }
  return result;
}
const norm = values => Math.hypot(...values.values());

export function intent(q) {
  const excluded = [];
  const positive = q.replace(/(?:不要|避免|排除|不要用|不想要|别用|拒绝|\b(?:avoid|without|no|not)\s+)([^,，。.;；!?！？、\n]*?)(?=但|只要|改用|\bbut\b|[,，。.;；!?！？、\n]|$)/g,
    (_,s)=>{ excluded.push([s,1]); return ' '; }).trim();
  return {positive, wants:vector([[positive,1]]), excludes:vector(excluded)};
}

export function relevance({wants,excludes}, tags, use, summary, signals) {
  const doc=vector([[tags.join('\n'),1],[use,1.3],[summary,0.55]]);
  const {meanLuma:l,meanChroma:c,edgePercent:e}=signals ?? {};
  for (const [key,condition] of Object.entries({
    dark:l<=70, light:l>=190, muted:c<=12, vivid:c>=80, quiet:e<=6
  })) if (condition && !doc.has(key)) doc.set(key,0.4);
  const blocked=[...excludes.keys()].some(k=>doc.has(k));
  const concepts=[...wants.keys()].filter(k=>doc.has(k));
  const dot=concepts.reduce((sum,k)=>sum+doc.get(k),0);
  const cosine=dot/(norm(wants)*Math.max(1,norm(doc))||1);
  // Coverage keeps one incidental word from outranking several reviewed facets.
  return {blocked,concepts,score:cosine*22+dot*7};
}
