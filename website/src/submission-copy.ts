import type {Localized} from './i18n/localized';
// The short names, the grant, its scope and the reviewer's facts are the terms an author agrees to: reword them only with the policy.
export const submissionCopy={
 // The start
 intro:{zh:'贴上作品链接，回答几个问题，投稿内容就整理好了。你检查之后，再到 GitHub 提交给我们审核。',en:'Paste a link, answer a few questions and your submission is written for you. You check it, then post it on GitHub for review.'},
 pace:{zh:'一次一个问题，最多 {n} 个。可以随时停下，回来接着填。',en:'One question at a time, {n} at most. Stop whenever you like and pick it up later.'},
 privacy:{zh:'回答只存在这个浏览器里，不会自动发送；去 GitHub 提交后，这里就清除。GitHub 投稿和附件会公开，请只填写愿意公开的信息。',en:'Your answers stay in this browser and nothing is sent automatically; they are cleared here once you go to GitHub to submit. GitHub submissions and attachments are public, so include only information you want published.'},
 start:{zh:'开始投稿',en:'Start'},resume:{zh:'接着填',en:'Keep going'},
 noScript:{zh:'表单需要 JavaScript。你也可以直接使用 GitHub 模板投稿：',en:'This form needs JavaScript. You can also submit with the GitHub template:'},
 // Moving through it
 rules:{zh:'投稿与授权规则',en:'Submission and permission rules'},next:{zh:'继续',en:'Continue'},back:{zh:'上一步',en:'Back'},skip:{zh:'跳过',en:'Skip'},
 press:{zh:'按',en:'press'},keys:{zh:'按字母或数字也能选',en:'Letter and number keys work too'},
 place:{zh:'第 {n} 题，共 {all} 题',en:'Question {n} of {all}'},checking:{zh:'检查',en:'Review'},finished:{zh:'最后一步',en:'Last step'},
 work:{zh:'作品与媒体',en:'Work and media'},permission:{zh:'署名与授权',en:'Credit and permission'},
 prefilled:{zh:'已根据前面的回答填好，可以改。',en:'Filled in from an earlier answer. Change it if it is wrong.'},
 foundX:{zh:'这是一条 X 链接。',en:'This is a link to X.'},foundThreads:{zh:'这是一条 Threads 链接。',en:'This is a link to Threads.'},foundWeb:{zh:'这是一个网站：{host}',en:'This is a website: {host}'},foundAuthor:{zh:'署名会先填 {name}，后面可以改。',en:'We will suggest {name} as the credit; you can change it.'},
 foundImage:{zh:'这是一张图片。',en:'This is an image.'},foundVideo:{zh:'这是一段视频，后面会问你要封面。',en:'This is a video. We will ask for a poster too.'},
 today:{zh:'用今天的日期',en:'Use today’s date'},
 // The short name of each answer, in the review
 'title':{zh:'作品名称',en:'Work title'},url:{zh:'作品原始链接',en:'Original work URL'},category:{zh:'分类',en:'Category'},'media.kind':{zh:'媒体类型',en:'Media type'},'media.url':{zh:'图片或视频地址',en:'Image or video URL'},'media.poster':{zh:'视频封面地址',en:'Video poster URL'},'media.alt':{zh:'画面描述（替代文本）',en:'Visual description (alt text)'},
 'credit.name':{zh:'署名名称',en:'Credit name'},'credit.url':{zh:'作者主页',en:'Author URL'},'permission.grantor':{zh:'授权人或团队',en:'Grantor or team'},'permission.authority':{zh:'你有权授权这件作品的依据',en:'Why you can grant permission'},'permission.date':{zh:'授权日期',en:'Permission date'},'permission.withdrawal':{zh:'撤下方式',en:'Withdrawal method'},'permission.display':{zh:'展示授权',en:'Display permission'},notes:{zh:'作品说明（可选）',en:'Work notes (optional)'},
 grant:{zh:'我有权授权以上媒体在本站作品流和详情页展示，并可以随时撤回。',en:'I have the right to permit these media on this site’s feed and detail pages, and can withdraw permission at any time.'},
 scope:{zh:'仅限本站展示。不授予下载、代码复用、MCP、再分发或商业使用权限。授权不会自动通过审核。',en:'Display on this site only. No download, code reuse, MCP, redistribution or commercial-use rights are granted. Permission does not mean automatic acceptance.'},
 withdrawalDefault:{zh:'在投稿 Issue 回复撤回，或提交撤下请求。',en:'Reply on the submission issue to withdraw, or open a takedown request.'},
 image:{zh:'图片',en:'Image'},video:{zh:'视频',en:'Video'},landing:{zh:'落地页',en:'Landing'},product:{zh:'产品界面',en:'Product'},flow:{zh:'关键流程',en:'Flow'},practice:{zh:'动效作品',en:'Motion'},
 // The review
 reviewHeading:{zh:'都填好了，检查一下',en:'All set. Check it over'},unsent:{zh:'还没有发送。按下面的按钮会复制投稿内容，并打开 GitHub 投稿页，由你粘贴并提交。',en:'Nothing has been sent yet. The button below copies your submission and opens the GitHub form, where you paste and submit it.'},
 change:{zh:'修改',en:'Change'},empty:{zh:'未填写',en:'Not provided'},send:{zh:'复制并去 GitHub 提交',en:'Copy and submit on GitHub'},reset:{zh:'清空重填',en:'Clear and start over'},
 body:{zh:'投稿正文',en:'Submission text'},seeBody:{zh:'查看将要提交的正文',en:'See the text you will submit'},preview:{zh:'预览媒体',en:'Preview media'},previewNote:{zh:'预览会从你填写的地址加载媒体。',en:'The preview loads media from the URL you supplied.'},failed:{zh:'媒体无法加载，请检查地址或格式。你的回答仍保留。',en:'Media could not load. Check its URL or format. Your answers are still here.'},
 copy:{zh:'复制投稿内容',en:'Copy submission text'},copied:{zh:'已复制。',en:'Copied.'},copyFailed:{zh:'浏览器没让我们复制。请在下面的文本框里全选并复制，再打开 GitHub。',en:'Your browser did not let us copy. Select and copy the text below manually, then open GitHub.'},
 download:{zh:'下载草稿文件',en:'Download draft file'},downloadFailed:{zh:'无法下载，请复制正文保存。',en:'Download failed. Copy the text to keep it.'},open:{zh:'打开 GitHub 投稿编辑器',en:'Open GitHub submission editor'},
 // The end
 doneHeading:{zh:'谢谢你的作品，还差最后一步',en:'Thank you for sharing your work. One last thing'},doneCopied:{zh:'投稿内容已经复制好。在 GitHub 页面里粘贴，看一眼，点提交，我们就能看到。没有看到 GitHub 页面的话，点下面的按钮。',en:'Your submission is on the clipboard. Paste it into the GitHub page, look it over and submit, and we will see it. If the GitHub page did not open, use the button below.'},doneManual:{zh:'把刚才复制的内容粘贴到 GitHub 页面，看一眼，点提交，我们就能看到。',en:'Paste the text you copied into the GitHub page, look it over and submit, and we will see it.'},
 then:{zh:'接下来',en:'What happens next'},
 then1:{zh:'你在 GitHub 粘贴并提交。在那之前，我们什么也收不到。',en:'You paste and submit on GitHub. Until then, nothing reaches us.'},
 then2:{zh:'我们核对作者身份、授权和媒体，再看它能不能作为一个清晰的设计方向。',en:'We check authorship, permission and media, then whether it works as a clear design direction.'},
 then3:{zh:'收录后，它会带着你的署名出现在灵感流里。你可以随时撤回授权。',en:'If accepted, it appears in the inspiration feed with your credit. You can withdraw permission at any time.'},
 another:{zh:'再投一件',en:'Submit another'}
} satisfies Record<string,Localized>;
// What each screen asks, the line under it, and what it says when the answer will not do.
type Question={ask:Localized;help?:Localized;wrong:Localized};
const link:Localized={zh:'这个地址用不了。请填以 https:// 开头的完整地址，不要带账号或密码。',en:'That address will not work. Use a full one that starts with https://, without a username or password.'};
export const questionCopy={
 url:{ask:{zh:'先贴上作品的链接',en:'First, paste the link to your work'},help:{zh:'网站、X 或 Threads 的帖子都可以。',en:'A website, or a post on X or Threads.'},wrong:link},
 title:{ask:{zh:'这件作品叫什么？',en:'What is the work called?'},wrong:{zh:'给作品写个名字吧，几个字就行。',en:'Give the work a name. A few words will do.'}},
 category:{ask:{zh:'它属于哪一类？',en:'Which category fits it?'},wrong:{zh:'选最接近的一类就好。',en:'Pick the closest one.'}},
 'media.url':{ask:{zh:'用哪张图片或哪段视频来展示它？',en:'Which image or video should we show?'},help:{zh:'粘贴你自己托管的 HTTPS 地址。文件在电脑上？可先打开 GitHub 投稿编辑器，上传图片或视频，再把生成的地址填回这里。',en:'Use an HTTPS URL you host. For a local file, open the GitHub submission editor, upload your image or video, then paste the generated URL here.'},wrong:link},
 'media.kind':{ask:{zh:'这个地址是图片还是视频？',en:'Is that an image or a video?'},wrong:{zh:'选一个，我们才知道怎么展示。',en:'Pick one so we know how to show it.'}},
 'media.poster':{ask:{zh:'视频播放前，先显示哪张封面？',en:'Which still shows before the video plays?'},help:{zh:'视频还需一张静态封面，填它的 HTTPS 地址。',en:'A video also needs a still poster. Add its HTTPS URL.'},wrong:link},
 'media.alt':{ask:{zh:'画面里有什么？',en:'What does it show?'},help:{zh:'用一两句话描述画面，给看不到它的人读（替代文本）。',en:'Describe it in a sentence or two, for people who cannot see it (alt text).'},wrong:{zh:'写一句就够，比如画面里最显眼的东西。',en:'One sentence is enough. Start with what stands out most.'}},
 notes:{ask:{zh:'关于作品，还想说点什么？',en:'Anything else about the work?'},help:{zh:'可选，不想写就跳过。',en:'Optional. Skip it if you like.'},wrong:{zh:'太长了，请缩短到 2000 字以内。',en:'That is too long. Keep it under 2,000 characters.'}},
 'credit.name':{ask:{zh:'署名写谁？',en:'Who should we credit?'},help:{zh:'会和作品一起显示。',en:'Shown with the work.'},wrong:{zh:'写下希望显示的名字。',en:'Add the name you want shown.'}},
 'credit.url':{ask:{zh:'署名链接到哪里？',en:'Where should the credit link?'},help:{zh:'作者主页，例如个人网站或社交账号。',en:'The author’s page, such as a personal site or a social profile.'},wrong:link},
 'permission.grantor':{ask:{zh:'由谁来授权？',en:'Who is granting permission?'},help:{zh:'授权人的姓名或团队名称。',en:'The name of the person or team.'},wrong:{zh:'写下授权人的姓名或团队名称。',en:'Add the name of the person or team.'}},
 'permission.authority':{ask:{zh:'你为什么有权授权这件作品？',en:'Why can you grant permission for it?'},help:{zh:'说明你和作品的关系。',en:'Say how you are connected to the work.'},wrong:{zh:'写一句依据，审核时要核对。',en:'Add a sentence. We check it during review.'}},
 'permission.date':{ask:{zh:'授权日期是哪天？',en:'What is the permission date?'},wrong:{zh:'选一个完整的日期。',en:'Pick a full date.'}},
 'permission.withdrawal':{ask:{zh:'以后想撤下，用什么方式？',en:'How would you withdraw it later?'},help:{zh:'已经写好常用的方式，可以改。',en:'The usual way is filled in. Change it if you prefer another.'},wrong:{zh:'写下撤下的方式。',en:'Say how you would withdraw it.'}},
 'permission.display':{ask:{zh:'最后，确认展示授权',en:'Last, confirm the display permission'},wrong:{zh:'勾选上面这一项，我们才能展示作品。',en:'Tick the box above so that we can show the work.'}}
} satisfies Record<string,Question> as Record<string,Question>;
