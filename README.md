# 学术主页与 CV 使用说明

主页：https://zhaoxuliu.github.io/

CV PDF：https://zhaoxuliu.github.io/cv.pdf

HTML 排版预览：https://zhaoxuliu.github.io/cv.html

## 修改一次，主页与 PDF 自动同步

所有个人资料都在 **profile.js**。每次提交到 main 后，GitHub Actions 会读取同一份资料，生成 CV PDF，并将主页和 PDF 一起部署，不需要分别维护。

这不是访客可编辑的后台：你登录 GitHub 后，在 GitHub 网页修改资料，普通访客只能查看。

1. 打开仓库中的 profile.js，点击铅笔图标（Edit this file）。
2. 按中文注释修改资料，保留英文引号、逗号和括号。
3. 点击 Commit changes，填写说明，提交到 main。
4. 等待仓库 Actions 中的 Publish homepage and CV PDF 工作流全部成功。
5. 刷新主页；点击页首或侧栏 CV 会直接打开 PDF。CV 地址附带构建版本，避免复用旧 PDF 缓存；必要时使用 Ctrl+F5。

[直接编辑资料](https://github.com/ZhaoxuLiu/ZhaoxuLiu.github.io/edit/main/profile.js)

不要再分别修改 index.html / cv.html 里的个人资料，它们现在仅负责页面结构。

## About Me 整段编辑

在 profile.js 中找到“About Me 整段编辑区”。整个 About Me 只读取 `about` 这一块文字：

```js
about: `
在这里填写你的第一段完整介绍。

在这里填写第二段研究兴趣或个人背景。

联系方式也直接写在这里，例如 name@example.com。
`,
```

你可以一次粘贴完整介绍，自由增删和调整段落；空一行就会另起一段，同一段内的普通换行会合并成空格。正文中的邮箱会自动变成可点击的邮件链接。删除整段内容时，主页会隐藏 About Me 栏目。

两端的反引号和最后的逗号请保留。这个编辑区可以直接写普通双引号，无需转义；若正文包含反引号，需在前面加反斜杠，若需要原样写 `${`，同样在美元符号前加反斜杠。

About Me 现在完全由你写出的文字决定。修改侧栏的 role、department、institution、email 或 researchInterests，不会再自动添加或改写简介中的句子。侧栏、Research Interests 和 CV 仍使用各自原有的结构化资料；需要更新这些位置时，请修改对应字段。

## 字段说明

| 字段 | 填什么 | 展示位置 |
| --- | --- | --- |
| name | 网站显示姓名，可使用中文 | 主页、CV、浏览器标题 |
| role | 真实身份，例如 Master's Student | 主页侧栏、CV |
| department / institution | 院系与学校全称 | 主页侧栏、CV |
| location / email | 城市国家、愿意公开的邮箱 | 主页、CV |
| homepage | 完整的个人主页网址 | CV 顶部的独立联系方式行 |
| photo | 上传后的照片路径，如 assets/portrait.jpg；可留空 | 主页 |
| links | 各平台的完整 HTTPS 个人主页地址 | 主页、CV |
| about | 一整块完整简介；用空行分段 | 主页 About Me |
| researchInterests | 三个简洁研究关键词 | 主页 Research Interests、CV |
| news | 日期与新闻，最近的在前 | 仅主页 |
| publications | 论文记录，按希望展示的顺序填写 | 主页、CV、复制引用 |
| education | 学校、学位、专业和就读时间，最近的在前 | 主页与 CV 的 Education |
| researchExperience | 科研、实习或工作经历 | CV 的 Experience；showOnHomepage: true 时也出现在主页 Experience |
| skills | 技能，没有就写 [] | 仅 CV |
| awards | 获奖经历；没有就写 [] | 主页、CV |
| lastUpdated | 更新月份，如 Oct 2026 | 仅主页 |
| templatePreview | 真实资料填完后将 true 改为 false | 隐藏主页的模板提示；CV 不再显示模板提示 |

当前任职学校和过去教育记录是不同事实，请分别维护；每一条教育记录只需填写一次，会同步到两页。

### 三个研究方向

```js
researchInterests: ["方向一", "方向二", "方向三"],
```

主页显示三个并列词语，CV 显示同样的词语。

### 论文填写规则

- title：完整标题。
- authors：严格按实际作者顺序填写全部作者，人数不限；本人署名加 me: true，不会改变排序。
- 作者 name 应与论文署名完全一致，不随网站显示姓名自动改变。
- year / venue：年份与期刊、会议或预印本平台。
- paperUrl / projectUrl：论文链接、项目地址；没有项目就留空字符串。
- image：可选的配图路径，没有就留空字符串。

新增论文：在 publications 的方括号内复制一整条花括号记录，记录之间用英文逗号分隔。主页、CV 和每篇论文的 Copy citation 都会同步更新。

主页与 CV 使用同一份论文资料、作者顺序和精简作者规则。作者不超过 6 位时显示全部姓名；超过 6 位时显示前三位、所有标有 me: true 的本人署名以及最后一位，中间使用省略号，实际顺序不变。主页保留 Show all … authors 和 Copy citation，复制引用使用全部作者。CV 则按参考简历使用纯文字引文：引号中的标题、精简作者名单、斜体发表信息；本人姓名加下划线，不再出现按钮或作者展开控件。CV 标题可点击打开论文，Google Scholar 完整列表链接放在 Publications 标题下。

每篇论文只需填写标题、作者、年份、发表平台和链接；不再填写 type、summary 或 status。配图 image 是可选项，没有配图时卡片会以纯文字排版。

### 教育、科研经历与空栏目

每条记录包含 period（时间）、title（学位/职位）、organization（机构）、location（地点）、details（补充说明列表）。同一份记录同步到主页和 CV；主页采用网页布局，CV 按参考简历使用紧凑的纯文字条目，日期靠右、学位斜体、补充说明缩进。地点仍保存在资料中，CV 不额外重复地点行。

教育记录可选填 logo（校徽图片路径），例如：

```js
education: [
  {
    period: "2024 — 2028(expected)",
    title: "B.Eng, Artificial Intelligence",
    organization: "Jilin University",
    logo: "assets/jilin-university.gif",
    location: "Changchun, China",
  },
],
```

校徽只显示在主页的学校信息左侧；CV 为匹配参考简历，使用纯文字教育经历，不显示校徽。手机端会把时间移到学校名称下方。新增学校时，上传图片后修改该条记录的 logo；留空或删除 logo 字段即可使用无校徽排版。图片加载失败时会自动隐藏校徽并收回占位。

吉林大学校徽来自[吉林大学官网的校徽页面](https://www.jlu.edu.cn/info/1010/7275.htm)，资源保存在 assets/jilin-university.gif，不依赖外部图片链接。

details 中需要给导师姓名添加链接时，使用 `[姓名](完整网址)`，例如：

```js
details: ["Advisor: Prof. [Qinggang Zhang](https://qing145.github.io/) · Research group: DEEP Lab"],
```

主页和 CV 会同步显示可点击的姓名。只支持这种简单的 HTTP/HTTPS 链接写法，不需要填写 HTML；其他文字保持原样。

科研经历默认仅显示在 CV；需要在主页也显示时改成 showOnHomepage: true。

Education 与 Experience 是两个独立栏目，均按各自列表的填写顺序展示。教育记录只放在 education 中；科研、实习或工作记录放在 researchExperience 中，不会再混入教育栏目。主页顺序为 Education、Experience、Awards；对应列表为空时，该栏目与导航入口会自动隐藏。

没有内容时使用空列表，标题也会自动隐藏：

```js
researchExperience: [],
awards: [],
news: [],
```

正式模式（templatePreview: false）会隐藏没填写地址的社交链接。CV 链接始终在侧栏最后。

## PDF 导出

CV 的版式以 [Qiusi Zhan 的参考 PDF](https://zqs1943.github.io/images/Resume_QiusiZhan.pdf) 为准：相同的 TeX Gyre Termes X 字体、Letter 纸张、半英寸左右页边距、正常字重的小型大写栏目标题和细横线、紧凑条目与右对齐日期。姓名居中，下一行仅保留带标签的 Email、Homepage、Github 完整地址；Google Scholar 在 Publications 栏目下。其他社交链接仍保留在主页。手机端空间不足时自动换行。

CV 样式独立保存在 cv.css，不再继承主页的配色和卡片样式。字体保存在 assets/fonts/，随网站加载，其来源、版权和许可见该目录的 NOTICE.md、GUST-FONT-LICENSE.txt 和 LPPL-1.3c.txt。

模板中的技能示例已清空为 skills: []。只填写真实且希望展示的技能；没有填写时 Skills 栏目自动隐藏。教育、科研、论文、研究兴趣与获奖记录仍从同一份资料自动同步，不需要分别维护。

主页的两个 CV 链接都直接打开 cv.pdf。PDF 由 GitHub Actions 中的 Chromium 自动从 cv.html 导出，沿用现有字体、Letter 纸张和排版；修改 profile.js 后无需手动上传 PDF。修改 cv.css、profile-render.js、字体或其他网站文件，也会重新构建。

自动流程先检查 JavaScript 语法、CV 是否成功渲染及字体是否完整加载，再生成 PDF，最后将网站和 PDF 一起发布。若资料有漏引号等错误，工作流会失败，线上继续保留上一版完整网站和 PDF；修复后重新提交即可。

网站中的 cv.pdf 是最新成功部署版本。**已下载到你电脑上的旧 PDF 不会被远程替换**，需要从官网重新打开或下载。cv-build.json 记录来源提交和 PDF 哈希，便于排查更新问题。

cv.html 仍保留为排版预览。如需手动导出，可打开它并点击 Print / Save PDF。为匹配参考版式，选择 Letter 纸张、默认 CSS 页边距，并关闭浏览器自带页眉页脚；工具栏不会打印。

### 自动发布配置

仓库 Settings → Pages → Build and deployment → Source 必须选择 **GitHub Actions**。工作流在 .github/workflows/pages.yml，依赖版本在 package-lock.json。使用 GitHub 自动提供的短期 GITHUB_TOKEN，仅授予构建读取、Pages 发布和部署身份验证所需权限，不需要个人令牌或额外服务。

生成的 PDF 和网站位于构建产物 _site，不会反向提交到 main，避免自动提交循环。每次构建来自同一个提交，发布成功后网站与 PDF 一起切换。

## 常见问题

- 普通字段只改英文双引号中的文字，使用英文直引号，不用中文弯引号。
- 普通字段中的双引号要写成反斜杠加引号：`\"`，不能直接在双引号字符串内换行。About Me 的反引号编辑区支持直接换行与普通双引号，填写方式见上文。
- 不要漏掉记录之间的英文逗号。
- 已安装 Node.js 时，可运行 `node --check profile.js` 检查语法。
- 字段不要填 HTML 标签；details 除普通文字外支持上文的 `[姓名](https://...)` 链接写法。
- 链接用完整 https:// 地址；照片路径须与已上传文件一致，注意大小写。
- 页面空白或提示 Profile could not be loaded 时，检查 profile.js 的引号、括号、逗号。
- GitHub 文件 History 可查看旧版本，误改后可以恢复内容。
- 网站和提交历史公开，请勿填写密码、令牌、身份证号、家庭地址等私密信息。

## 文件与本地预览

- profile.js：唯一资料入口，日常只改它。
- profile-render.js：共用排版逻辑。
- index.html / cv.html：页面结构。
- styles.css：样式与打印规则。
- cv.css：CV 独立版式与 Letter 打印规则。
- scripts/build-site.mjs：校验资料、生成 PDF 并准备静态网站。
- .github/workflows/pages.yml：每次提交自动构建和发布。
- package.json / package-lock.json：锁定构建依赖，不需要日常修改。
- script.js：菜单、链接提示、引用复制。
- .nojekyll：静态发布标记，请保留。

直接打开源文件可预览 HTML，但源码中的 __CV_PDF_VERSION__ 是构建占位符，只有构建后才会替换为真实版本并生成 PDF。日常在 GitHub 修改资料无需在电脑上安装任何工具。

本地完整构建：使用 Node.js 22 或更新版本，先运行 npm ci 和 npx playwright install chromium，再运行 npm run build。输出目录为 _site，可使用任意静态服务器预览。构建不会删除现有文件；若 _site 已非空，可以运行 npm run build -- _site-preview2 选择一个新的输出目录。
