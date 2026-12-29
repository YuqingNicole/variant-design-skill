# 任务描述原文

四类任务的英文原文。有技能的运行在前面加 `Use the <技能名> skill.`（jakubkrehel/skills 改为 `Use the installed better-* skills where they apply.`），所有运行末尾加同一句无人值守说明（见 [README](README.md)）。

## 落地页（L）

```text
Build a landing page for Spoke & Chain, a two-person bicycle repair workshop in Lisbon (Rua dos Anjos 42). They do same-day tune-ups (EUR 35), wheel truing (EUR 20) and e-bike battery health checks (EUR 25); open Tuesday to Saturday, 9:00 to 19:00; customers book by WhatsApp (+351 912 345 678). The audience is commuters who need their bike back by tomorrow morning. Make it a single static index.html in this folder (inline CSS/JS or files next to it) that opens directly in a browser. Do not invent reviews, awards, ratings or customer counts.
```

## 幻灯片（S）

```text
Make an 8-slide HTML presentation for a 10-minute talk at a neighbourhood association meeting: "Why our street should start a shared tool library". Key points: most households own a drill used for about 13 minutes in its lifetime; a pilot needs one shed (the church has offered its old garage), about 40 donated tools, and a volunteer rota of 6 people for Saturday mornings; borrowing is free with a EUR 10 refundable deposit; a sign-up sheet goes round at the end. Save it as index.html in this folder; it must open directly in a browser and move between slides with the arrow keys.
```

## 架构图（D）

```text
Draw an architecture diagram of this system as a single HTML file named diagram.html in this folder: a mobile app and a web dashboard call an API gateway; behind it a Node API stores orders in Postgres and uses Redis for sessions and as a job queue; a worker takes jobs from the queue, sends email through Postmark and writes PDF receipts to S3; Stripe sends payment webhooks to the API. Readers are new engineers joining the team.
```

## 打磨已有页面（P）

```text
Polish the account settings page in index.html. Improve layout, typography, color, interaction states (hover, focus, disabled, error) and accessibility. Keep the same content, fields and actions, and keep it a static page that opens directly in a browser.
```

任务 P 的起始页面是一个故意写得很简陋的账户设置页（[截图](shots/starter-P-desktop.jpg)），源码如下：

```html
<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Settings</title>
<style>
body { font-family: Arial, sans-serif; margin: 20px; }
h1 { color: #333; }
.section { border: 1px solid #ccc; padding: 10px; margin-bottom: 10px; }
input, select { display: block; margin-bottom: 8px; }
button { background: blue; color: white; border: none; padding: 5px 10px; }
.danger { background: red; }
.error { color: red; }
</style>
</head>
<body>
<h1>Account settings</h1>
<div class="section">
<h2>Profile</h2>
Name <input type="text" value="Ana Ribeiro">
Email <input type="text" value="ana@example">
<div class="error">Please enter a valid email address</div>
Time zone <select><option>Europe/Lisbon</option><option>Europe/London</option><option>America/New_York</option></select>
<button>Save changes</button>
</div>
<div class="section">
<h2>Notifications</h2>
<input type="checkbox" checked> Weekly summary email
<input type="checkbox"> Product updates
<input type="checkbox" disabled> SMS alerts (add a phone number first)
</div>
<div class="section">
<h2>Password</h2>
Current password <input type="password">
New password <input type="password">
<button disabled>Update password</button>
</div>
<div class="section">
<h2>Danger zone</h2>
<p>Deleting your account removes all projects and cannot be undone.</p>
<button class="danger" onclick="confirm('Delete account?')">Delete account</button>
</div>
</body>
</html>
```
