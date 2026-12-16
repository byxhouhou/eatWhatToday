# 今天吃啥？

[在线调试工作台](https://byxhouhou.github.io/eatWhatToday/) · [推荐算法与实时算分](https://byxhouhou.github.io/eatWhatToday/#algorithm) · [下载当前菜单 Excel](https://byxhouhou.github.io/eatWhatToday/menu.xlsx) · [反馈问题](https://github.com/byxhouhou/eatWhatToday/issues)

微信小程序根据情绪、睡眠、钱包、场景和减肥状态推荐一份主选、两份备选。网页复用小程序的页面、数据和推荐引擎，可浏览食物库、试选映射、检查总榜和候选筛选过程。

## 一起测试

打开在线工作台即可独立试选，不需要安装工具。点「分享测试」会复制带有当前选择和测试模式的链接。接收者会按当前线上版本重新计算推荐，随机文案可能不同。若食物库更新，旧链接对应的分数也可能改变。

提交 [Issue](https://github.com/byxhouhou/eatWhatToday/issues/new) 时可以附上复现链接、页面上的版本号、实际结果和预期结果。仓库、配置表、讨论和预览公开可见，请勿在表中或反馈中写入个人隐私、密钥或真实用户数据。

## 贡献菜单和代码

1. 从最新 `main` 创建分支；没有写权限时，先 Fork。为避免两人同时修改同一个 Excel，先在 Issue 里说明准备改哪些内容。
2. 维护 [小程序内容.xlsx](outputs/eat-today-preview/小程序内容.xlsx) 中的「食物库」「选项映射」「标签规则」。修改 Excel 后运行下方同步和测试命令，将表格与生成的 `utils/content.js` 一起提交，避免手动改生成文件。
3. 发起 Pull Request，注明改动和复现步骤。检查会从 Excel 重建网页并运行测试。合并到 `main` 后由 [GitHub Actions](https://github.com/byxhouhou/eatWhatToday/actions/workflows/pages.yml) 自动发布网页；检查失败不会替换上一个可用版本。

## 上传与下载 Excel

在「食物库」下载当前 Excel，编辑后点「上传 Excel」。支持不超过 3 MB 的标准 `.xlsx`。三页配置表会同时替换菜单、选项和规则。单页食物库或旧版「完整菜单」只替换全部食物，保留原有选项和规则。确认前请核对新增、修改、移除的条目。

- 网页版：文件在当前页面试用。可以下载试用后的完整配置，也可以恢复线上版。刷新即清除试用，不会上传到 GitHub 或影响其他成员。试用期间暂停生成分享链接。
- 本地版：确认后会替换本地配置表，原表保存在 `outputs/eat-today-preview/.backups/`。请先关闭 Excel。若在确认期间原表已变更，需要重新上传。

下载的 Excel 在本地修改后，必须提交到仓库才会更新线上版本。微信小程序仍需通过微信开发者工具另行发布。

## 本地开发

使用 Node.js 24。Windows 可双击「启动预览.cmd」。其他系统从仓库根目录执行：

```sh
npm ci --prefix preview --ignore-scripts
node preview/sync.js
node --test preview/test.js
node preview/server.js
```

打开 [本机工作台](http://127.0.0.1:5268/)。运行期间保存 Excel 会触发校验与同步。拉取其他人的改动后，重新运行同步或启动工作台。单独执行 `node preview/build.js` 会在 `preview/dist` 生成适用于静态服务器的网页。

首次导入微信开发者工具前，将 `project.config.example.json` 复制为 `project.config.json`，按需填入自己的 AppID。项目根目录即小程序目录。个人配置不提交，网页构建和小程序运行不需要微信密钥。

[维护说明](preview/README.md) · [算法说明与算例](outputs/eat-today-preview/推荐算法说明.md) · [推荐引擎](utils/recommendEngine.js)
