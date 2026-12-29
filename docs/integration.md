# MaoFan 主题专用适配

本插件只支持 MaoFan 猫点饭主题。主题模板路径按当前 MaoFan 包布局固定为：

`/usr/share/ucode/luci/template/themes/maofan/footer.ut`

MaoFan 自己的菜单加载器使用 `require ui`、`ui.menu.load()` 和 `ui.menu.getChildren()`。本插件沿用相同 API，从根菜单树开始逐级解析菜单节点，不再使用不存在的 `L.ui.menu.load()` 假设。

## 启用适配

```sh
/usr/libexec/maofan-navbar/adapter enable
```

适配器寻找 MaoFan Footer 中的：

```html
<script>L.require('menu-maofan')</script>
```

仅在该锚点存在时，在其后追加带唯一标记的 CSS/JS 加载片段。已存在标记时不重复添加。修改前会创建带时间戳的备份。

## 状态与撤销

```sh
/usr/libexec/maofan-navbar/adapter status
/usr/libexec/maofan-navbar/adapter disable
```

撤销只删除 `MAOFAN-NAVBAR:BEGIN/END` 之间的代码，不恢复整份旧模板，以免覆盖用户在安装后进行的其他主题修改。

## 兼容边界

- 只对 MaoFan 的 UCode Footer 模板进行适配。
- 如果模板路径不存在或 `menu-maofan` 锚点不匹配，适配器停止，不做任何修改。
- MaoFan 主题升级可能替换 Footer；升级后应检查 `adapter status`，必要时重新启用。
- 不修改 LuCI 核心文件，不覆盖整个主题模板。
