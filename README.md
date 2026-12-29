# luci-app-maofan-navbar

**MaoFan 猫点饭主题专用底部导航栏**。本项目只适配 MaoFan LuCI 主题，不再承诺兼容 Argon、KUCAT、Bootstrap 或其他主题。

## 功能

- 在 MaoFan 页面底部显示半透明玻璃风格快捷导航。
- 后台可启停导航，导航项可增删、排序、改名、选择图标、绑定 LuCI 菜单路径。
- 从 LuCI 菜单树校验路径；不存在或当前权限不可见的菜单不显示。
- 内置 SVG 图标，不依赖 CDN。
- UCI 保存配置，主题适配器采用带标记的局部补丁，可重复执行、可单独撤销。

## 安装与启用

安装软件包后，先确认 MaoFan 主题已安装，再执行：

```sh
/usr/libexec/maofan-navbar/adapter enable
```

适配器只在 MaoFan Footer 中找到预期的 `menu-maofan` 加载行后才会修改；会先备份模板，不会覆盖整个主题文件。若主题版本结构不匹配，会停止且不修改。

管理适配器：

```sh
/usr/libexec/maofan-navbar/adapter status
/usr/libexec/maofan-navbar/adapter disable
```

`disable` 只移除本插件标记的代码块，不会用旧备份覆盖后来修改的主题文件。主题升级后如加载入口消失，重新检查后再运行 `enable`。

## 配置

LuCI 菜单：**服务 → 底部导航管理**。

导航路径填写 LuCI 内部路径，例如 `admin/status/overview`、`admin/network/wireless`，不是 Linux 文件目录，也不是完整 URL。

## 构建

放入 ImmortalWrt/OpenWrt 源码的自定义 package/feed 后：

```sh
make menuconfig
make package/luci-app-maofan-navbar/compile V=s
```

## License

Apache-2.0
