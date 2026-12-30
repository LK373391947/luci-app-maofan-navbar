# luci-app-maofan-navbar

**MF导航设置**：MaoFan LuCI 主题专用的可配置底部快捷导航。

## 2.0.2

- 毛玻璃背景、透明度、模糊程度、尺寸、圆角、图标与字体大小均可配置。
- 导航项支持自定义名称、图标、启停和排序；绑定目标通过 LuCI 菜单树动态选择。\n- 设置页自动读取当前账号可访问且依赖满足的菜单，按菜单名称显示可选目标及实际路径。\n- 已保存但当前菜单树中不存在的旧路径会标记为失效，允许重新选择；运行时继续隐藏失效导航，避免跳转到 404。
- 内置 OpenWrt 常用图标；常用路径参考独立显示，且仅供查询。
- 安装后自动启用主题适配器；系统启动时自动检查并补齐适配。
- UCI 配置保留在系统配置区，软件包升级不覆盖用户设置。
- 只修改 MaoFan Footer 中带标记的加载片段，不修改 LuCI 核心。

## 自动启用

安装软件包后，postinst 会启用 `/etc/init.d/maofan-navbar`，并立即尝试接入 MaoFan Footer。系统启动时服务会再次检查接入状态。正常使用无需手动执行 adapter 命令。

如需手动维护，仍可使用：

```sh
/etc/init.d/maofan-navbar status
/etc/init.d/maofan-navbar restart
/usr/libexec/maofan-navbar/adapter disable
```

## 配置

LuCI 菜单：**服务 → MaoFan 导航插件设置**。

LuCI 内部路径示例：
- MaoFan 首页：`admin/status/overview`
- 网络接口：`admin/network/network`
- 无线：`admin/network/wireless`
- 防火墙：`admin/network/firewall`
- OpenClash：`admin/services/openclash`
- PassWall：`admin/services/passwall`
- PassWall 2：`admin/services/passwall2`
- 系统日志：`admin/status/logs`
- 实时监控：`admin/status/realtime`
- 启动项：`admin/system/startup`
- 定时任务：`admin/system/crontab`

“常用路径参考”区域展示当前可见菜单及实际路径，仅供查询。旧配置中已失效的路径会在设置页以警告选项保留，用户可重新绑定；导航运行时会自动忽略失效目标。插件是否可选以当前 LuCI 菜单树为准，不以静态插件名称列表推断。

## 构建

```sh
make package/luci-app-maofan-navbar/compile V=s
```

## License

GPL-3.0
