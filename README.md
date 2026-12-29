# luci-app-maofan-navbar

独立的 LuCI 可配置底部导航插件。目标是在不修改 LuCI 核心、不覆盖主题文件的前提下，为 MaoFan、Argon、KUCAT、Bootstrap 等主题提供统一导航栏。

## 当前功能
- UCI 配置：总开关、手机/平板断点、桌面端显示策略。
- 导航项可新增、删除、排序，配置名称、图标、LuCI 菜单路径和启用状态。
- 运行时从 LuCI 菜单树校验路径；不存在或 ACL 不可见的菜单不会显示。
- 内置离线 SVG 图标，不依赖外部 CDN。
- 半透明玻璃风格，使用主题 CSS 变量并对系统明暗模式提供回退。
- 主题通过显式适配片段加载插件运行时，不修改 LuCI 核心。

## 安装后
1. 在 LuCI 的“系统/管理”或“服务”菜单中打开“底部导航设置”。
2. 配置导航项并保存。
3. 按 `docs/integration.md` 将加载片段追加到当前主题 footer 的脚本区。只需接入一次；不要替换整个模板文件。
4. 刷新 LuCI 页面验证显示。

## 集成边界
普通 LuCI app 没有通用的第三方全局脚本注入钩子。插件不会静默修改或覆盖主题模板。当前提供通用加载入口和手动接入说明；MaoFan、Argon、KUCAT、Bootstrap 的版本化一键适配器仍需逐一验证，不能在未检测模板版本时盲目打补丁。

## 构建
将目录放入 ImmortalWrt/OpenWrt 自定义 feed 或 package 目录，然后执行：

    make menuconfig
    make package/luci-app-maofan-navbar/compile V=s

## License
Apache-2.0
