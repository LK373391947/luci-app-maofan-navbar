# 主题接入指南（不覆盖、不修改核心）

插件主体只安装静态资源和 UCI 配置。LuCI 的第三方 app 没有通用的全局脚本注入钩子，因此要在主题的页面外壳中显式加载一次适配入口。此操作不修改 luci-base 核心，也不需要覆盖整个主题文件。

## 统一加载代码

在主题自己的页面外壳模板中，找到 LuCI 全局对象 `L` 已创建、且 `luci.js` 已加载的位置，在页面 footer 的脚本区加入：

```html
<link rel="stylesheet" href="/luci-static/resources/maofan-navbar/navbar.css">
<script>
(function () {
  if (!window.L || !L.require) return;
  L.require('maofan-navbar/navbar').then(function (navbar) {
    navbar.init();
  }).catch(function (err) {
    if (window.console) console.warn('Maofan Navbar adapter:', err);
  });
})();
</script>
```

建议放在主题 footer 的 `L.require('menu-...')` 附近，确保 LuCI 已初始化。不同主题模板的实际文件位置可能不同，必须先检查主题版本，不能盲目套用路径。

## 适配器安全原则

- 只追加上述独立加载片段，不替换整个 header/footer。
- 修改前备份目标模板；检测目标片段是否已存在，避免重复插入。
- 不支持自动识别的主题/版本停止操作并提示手动接入。
- 卸载时只移除本插件标记的片段，不恢复整份旧模板，以免覆盖用户后来做的主题修改。
- 主题升级后重新检测加载片段；不自动覆盖更新后的模板。

## 当前适配状态

运行时模块已提供统一入口 `maofan-navbar/navbar`。此仓库尚未包含针对 MaoFan、Argon、KUCAT、Bootstrap 各版本的自动补丁器；在逐一核对用户实际安装的主题模板前，不宣称已完成一键适配。

## 运行机制

运行时从 UCI 读取 `maofan-navbar`，从 LuCI 菜单树核验配置路径，只显示存在的菜单项。最多显示 8 项。导航目标通过 `L.url()` 生成，图标采用内置 SVG，不请求外部 CDN。
