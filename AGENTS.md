# SkyModelViewer 本地开发约定

## 界面风格 设计语言
- 桌面界面优先遵循 Windows 11 Fluent / WinUI 规范，再考虑自定义样式。
- 优先使用 WinUI 控件、系统字体、间距、语义图标、命令栏与 `ThemeResource` 颜色。
- 默认视觉应浅色、中性、低眩光，避免接近纯黑的页面背景与装饰性渐变。
- 主题选项固定为 `跟随系统`、`浅色模式`、`深色模式`；切换必须立即生效并持久化。
- 重复操作采用紧凑实用的布局，不堆叠装饰性卡片，也不以文字按钮替代常见图标。

## 双端界面一致性
- 修改 WinUI 或 WebUI 任一端界面时，必须同步检查另一端的对应界面并一起调整。
- 同一功能的控件顺序、信息层级、对齐方式、操作按钮位置和整体视觉分布应大致一致；新增或移动界面元素时两端不能只改一端。
- 允许保留平台差异（如 WinUI 原生控件、WebUI 响应式布局），但对应卡片、工具栏、设置面板和弹窗的布局不能出现明显错位。
- 提交前对照检查两端相关布局；涉及截图或发布说明时，确保两端描述与实际界面一致。

## 本地路径
- 从可选的根目录 `AGENTS.LOCAL.md` 读取每台机器的路径；文件不存在时复制根目录 `AGENTS.LOCAL.example.md`。`AGENTS.LOCAL.md` 已被 gitignore，只保存本机真实路径；`AGENTS.LOCAL.example.md` 是纳入版本管理的模板。
- 示例文件中的 `> 改成你本机的真实路径` 与 `（这里只是示范路径）` 只是说明文字；复制到 `AGENTS.LOCAL.md` 后应替换为纯路径，不要把示例后缀写进路径。
- **软件路径**（如 `D:\SSoftwareFiles`）：
  - 含义：本机已安装软件、SDK、工具链所在的根目录，例如 .NET SDK、Node.js、Inno Setup 等。
  - 用途：开发、构建和排查时优先从这里使用现成的 SDK 与已安装工具，避免重复下载或安装。
  - 当前项目源码没有脚本直接解析该字段；它是给开发者和 Agent 的工具路径约定。
- **缓存路径**（如 `D:\cache`）：
  - 含义：本机用于依赖还原、下载、临时构建和验证输出的根目录，避免把缓存与临时产物写到 `C:` 盘。
  - 源码读取：`SkyModel.Webui/scripts/dev.mjs` 的 `defaultLogDirectory()` 会读取根目录 `AGENTS.LOCAL.md` 中 `# 缓存路径` 下的代码块，并拼出 `<缓存路径>\SkyModelViewerWebui\logs` 作为 WebUI 开发日志目录。
  - WebUI 日志目录优先级：`--log-dir` → `SKYMODEL_LOG_DIR` → `AGENTS.LOCAL.md` 的缓存路径 → 仓库内 `temp/logs`（`temp/` 已被 gitignore）→ 系统临时目录 `%TEMP%\SkyModelViewerWebui\logs`。
  - 日志由 `SkyModel.Webui/scripts/writer.mjs` 写入，按 10 MiB 轮转并只保留最新 5 份；文件日志默认关闭，需通过 `--debug-file-log` 启用。
- 常见默认值为软件路径 `D:\SSoftwareFiles`、缓存路径 `D:\cache`，但以本地配置为准。
- 除非工具或任务要求，不要在 `C:` 创建缓存。

## 版本管理
- WinUI 与 WebUI 的产品版本必须保持一致，以根目录 `Directory.Build.props` 为主版本源。
- 修改版本时统一运行 `uv run python scripts/version/bump.py <SemVer>`，不要手工分别编辑版本字段。
- 提交或发布前运行 `uv run python scripts/version/bump.py --check` 校验版本一致性。

## 发布与 Gitee 同步
- 开发者要求「更新 WinUI release」时，同时等价于要求本机完成 Gitee Release 同步：在仓库内临时目录 `temp/download` 下载最新的 GitHub Release 附件，再由本机上传到 Gitee Release。
- 暂时不在 GitHub Actions 中直接同步 Gitee Release，因为 Actions runner 上传 Gitee Release 的带宽特别低，会长时间卡住 CI；Gitee Release 统一由作者本机下载 GitHub Release 附件后再上传。
- `temp/download` 是仓库内临时目录，已被 `.gitignore` 的 `temp/` 忽略，不要提交其中的附件。
