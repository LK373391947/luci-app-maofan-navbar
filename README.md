# luci-app-maofan-navbar

独立的 LuCI 移动端底部导航栏插件。目标是在不修改 LuCI 核心、不覆盖主题文件的前提下，为 MaoFan、Argon、KUCAT、Bootstrap 等主题提供统一的可配置移动导航。

## 功能规划
- 导航项目可自由新增、删除、排序。
- 每项独立配置显示名称、图标、LuCI 内部菜单路径和显示状态。
- 图标可从内置图标名中选择，也支持填写自定义 Lucide 图标名。
- 手机、平板、桌面端分别控制显示行为。
- 配置保存在 UCI，软件包升级不覆盖用户配置。
- 半透明玻璃效果，尽可能继承当前主题的颜色变量，不固定橙色或固定明暗配色。

## 当前代码状态
当前仓库已有第一版配置页面和 UCI 配置结构：
- 支持导航项新增、删除和排序。
- 支持图标名称、显示名称、菜单路径、排序值和启用状态。
- 支持手机/平板断点和桌面端显示策略。

## 重要的集成边界
仅安装一个普通 LuCI app，并不能自动把任意 JS/CSS 注入所有现有 LuCI 页面。LuCI 的页面外壳由当前主题模板输出；上游 LuCI 没有通用的第三方 app 全局脚本加载钩子。

因此，项目不会在安装/升级时静默修改 LuCI 核心模板或主题目录，也不会覆盖 MaoFan、Argon、KUCAT、Bootstrap 的模板文件。自动全局显示需要单独、可回滚且不覆盖主题文件的集成机制；这部分必须先验证兼容性，再作为独立适配器实现。

在全局加载适配器完成前，当前版本的配置页面可管理 UCI 配置，但不能宣称底部栏已经自动出现在所有页面。

## 配置结构
全局设置使用 config navbar 'main'：enabled、mobile_max_width、tablet_max_width、desktop_mode。
每个 config item：title、icon、custom_icon、path、enabled、sort。

## 构建
将本目录放入 ImmortalWrt/OpenWrt 源码树的自定义 feed 或 package 目录，然后执行：

    make menuconfig
    make package/luci-app-maofan-navbar/compile V=s

## License
Apache-2.0