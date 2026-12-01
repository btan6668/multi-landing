# CARIDUIT8 多代理落地页

根目录的 index.html 是原首页。原有五个按钮的网址已移到同层的 links.js。双击 index.html 就能在电脑预览。

## 新增一个代理

1. 复制整个 _template 文件夹，改名为 agent-a，放在 _template 同一层。
2. 打开 agent-a/links.js，把各平台网址填入对应引号。请把空白网址填成以 https:// 开头的完整链接。
3. 在 agent-a/img/ 替换 logo.png 和 background.png，保留文件名及 PNG 格式。
4. 上传 agent-a 文件夹到网站发布目录。公开网址为 https://nzd7.com/agent-a/（使用原有自定义域名时）。

新增 Agent B、C 时重复以上步骤。样板会把文件夹名自动显示为页面标题。想用固定显示名称，可将该代理 index.html 里的 <h1 data-folder-name>Agent</h1> 改成 <h1>显示名称</h1>，再同步更新 <title>。

## 链接字段

| links.js 字段 | 页面按钮 |
| --- | --- |
| website | CARIDUIT8 |
| tiktok | TikTok |
| instagram | Instagram |
| telegram | Telegram |
| facebook | Facebook |

每个代理只加载自己文件夹里的 links.js。未填的按钮点下去会显示 Link belum tersedia.（链接暂未设置）。修改首页链接时，编辑根目录的 links.js。

## 部署

压缩包内容放在 GitHub Pages 原发布目录。根目录的 styles.css 和 page.js 供所有代理共用，CNAME 保留原域名。保留 .nojekyll 和代理文件夹的层级。已有代理上线后可只上传新增的代理文件夹。

## TikTok 浏览器引导

双击根目录 index.html，点击绿色 CARIDUIT8 按钮查看马来语弹窗。弹窗中的两张图为手机操作示意。填写代理的 website 网址后，该代理的绿色按钮也会显示同一个弹窗。Teruskan 和 Salin pautan 使用当前页面的 website 网址。
