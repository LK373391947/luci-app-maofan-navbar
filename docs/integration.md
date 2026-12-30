# MaoFan 主题适配与自动启动

本插件只适配 MaoFan 猫点饭主题，模板路径：

`/usr/share/ucode/luci/template/themes/maofan/footer.ut`

## 自动接入机制

- 软件包 postinst 自动 enable 并 start `/etc/init.d/maofan-navbar`。
- init 脚本在系统启动时调用 adapter enable，检查 Footer 标记是否存在。
- 已接入时保持幂等，不重复插入；主题升级覆盖 Footer 后，下次启动或手动 restart 会重新接入。
- 如果主题文件或预期锚点不存在，适配器安全退出，不破坏主题文件。

## 手动维护

```sh
/etc/init.d/maofan-navbar status
/etc/init.d/maofan-navbar restart
/usr/libexec/maofan-navbar/adapter disable
```

adapter 的 enable 仅在 MaoFan Footer 找到 `<script>L.require('menu-maofan')</script>` 锚点时追加带唯一标记的 CSS/JS 加载片段，并在修改前备份原模板。disable 仅移除本插件标记块，不用旧备份覆盖当前主题文件。

## 升级与卸载

UCI 配置位于 `/etc/config/maofan-navbar`，软件包升级不应覆盖已存在配置。卸载时停止并禁用 init 服务；如需卸载后移除 Footer 加载片段，可在主题仍安装时执行 adapter disable。

## 兼容边界

- 不修改 LuCI 核心文件。
- 不覆盖整个 MaoFan Footer。
- 仅支持具有上述 Footer 路径和菜单加载锚点的 MaoFan 主题版本。
