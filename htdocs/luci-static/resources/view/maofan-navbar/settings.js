'use strict';
'require view';
'require form';
'require uci';

const ICONS = [
	[ 'house', '首页' ], [ 'network', '网络' ], [ 'wifi', '无线' ],
	[ 'globe', '互联网' ], [ 'server', '服务器' ], [ 'storage', '存储' ],
	[ 'shield', '防火墙/安全' ], [ 'settings', '系统设置' ],
	[ 'terminal', '终端' ], [ 'activity', '实时状态' ], [ 'chart', '流量统计' ],
	[ 'app', '应用' ], [ 'folder', '文件' ], [ 'clock', '时间' ],
	[ 'users', '用户' ], [ 'cpu', 'CPU' ], [ 'plug', '网口/接口' ],
	[ 'cloud', '云服务' ], [ 'package', '软件包' ], [ 'power', '电源' ],
	[ 'monitor', '设备监控' ], [ 'router', '路由器' ], [ 'ethernet', '以太网' ],
	[ 'switch', '交换机' ], [ 'firewall', '防火墙' ], [ 'clash', '代理' ],
	[ 'vpn', 'VPN' ], [ 'docker', 'Docker' ], [ 'refresh', '刷新' ],
	[ 'star', '收藏' ], [ 'bell', '通知' ]
];

return view.extend({
	load: function() {
		return uci.load('maofan-navbar');
	},

	render: function() {
		let m, s, o;
		m = new form.Map('maofan-navbar', _('MaoFan 导航插件设置'),
			_('自定义底部导航项目、OpenWrt 常用入口和毛玻璃外观。配置保存在 UCI 中，升级插件时保留。'));

		s = m.section(form.TypedSection, 'navbar', _('导航栏与设备适配'));
		s.anonymous = true;
		s.addremove = false;
		o = s.option(form.Flag, 'enabled', _('启用底部导航'));
		o.rmempty = false;
		o = s.option(form.Value, 'mobile_max_width', _('手机断点（像素）'));
		o.datatype = 'range(320,1200)';
		o.placeholder = '767';
		o = s.option(form.Value, 'tablet_max_width', _('平板断点（像素）'));
		o.datatype = 'range(600,1600)';
		o.placeholder = '1024';
		o = s.option(form.ListValue, 'desktop_mode', _('桌面端显示方式'));
		o.value('hide', _('默认隐藏'));
		o.value('show', _('始终显示'));
		o.value('auto', _('根据屏幕宽度自动适配'));

		s = m.section(form.TypedSection, 'navbar', _('毛玻璃与尺寸'));
		s.anonymous = true;
		s.addremove = false;
		o = s.option(form.Value, 'background_color', _('背景颜色（CSS 色值）'));
		o.placeholder = '#20242d';
		o = s.option(form.Value, 'bg_opacity', _('背景透明度'));
		o.placeholder = '68%';
		o.description = _('填写百分比，例如 45%、68%、85%。');
		o = s.option(form.Value, 'blur', _('毛玻璃模糊程度（px）'));
		o.datatype = 'range(0,40)';
		o.placeholder = '16';
		o = s.option(form.Value, 'height', _('导航栏高度（px）'));
		o.datatype = 'range(42,100)';
		o.placeholder = '58';
		o = s.option(form.Value, 'radius', _('圆角大小（px）'));
		o.datatype = 'range(0,40)';
		o.placeholder = '18';
		o = s.option(form.Value, 'icon_size', _('图标大小（px）'));
		o.datatype = 'range(14,36)';
		o.placeholder = '22';
		o = s.option(form.Value, 'font_size', _('文字大小（px）'));
		o.datatype = 'range(8,18)';
		o.placeholder = '11';
		o = s.option(form.Value, 'bottom', _('底部悬浮距离（px）'));
		o.datatype = 'range(0,40)';
		o.placeholder = '10';
		o = s.option(form.Flag, 'shadow', _('显示阴影'));
		o = s.option(form.Flag, 'show_icon', _('显示图标'));
		o = s.option(form.Flag, 'show_text', _('显示文字'));
		o = s.option(form.Flag, 'highlight', _('高亮当前页面'));

		s = m.section(form.TypedSection, 'item', _('导航项目管理'));
		s.anonymous = true;
		s.addremove = true;
		s.sortable = true;
		s.addbtntitle = _('添加导航项目');
		s.description = _('支持自由增删、排序和绑定 LuCI 页面。路径会通过当前 LuCI 菜单树校验，不存在或无权限的菜单不会显示。');
		o = s.option(form.Flag, 'enabled', _('显示'));
		o.default = '1';
		o.rmempty = false;
		o = s.option(form.Value, 'title', _('显示名称'));
		o.rmempty = false;
		o.maxlength = 24;
		o.placeholder = _('例如：OpenClash');
		o = s.option(form.ListValue, 'icon', _('图标'));
		o.rmempty = false;
		ICONS.forEach(function(icon) { o.value(icon[0], icon[1] + ' (' + icon[0] + ')'); });
		o.value('custom', _('自定义图标名称'));
		o.default = 'house';
		o = s.option(form.Value, 'custom_icon', _('自定义图标名称'));
		o.depends('icon', 'custom');
		o.placeholder = 'router';
		o = s.option(form.Value, 'path', _('绑定 LuCI 菜单路径'));
		o.rmempty = false;
		o.placeholder = 'admin/services/openclash';
		o.description = _('常用路径参考：MaoFan 首页 admin/status/overview；网络接口 admin/network/network；无线 admin/network/wireless；防火墙 admin/network/firewall；OpenClash admin/services/openclash；PassWall admin/services/passwall；PassWall 2 admin/services/passwall2；系统日志 admin/status/logs；实时监控 admin/status/realtime；启动项 admin/system/startup；定时任务 admin/system/crontab。以本机实际菜单树为准。');
		o = s.option(form.Value, 'sort', _('排序值'));
		o.datatype = 'uinteger';
		o.placeholder = '10';
		return m.render();
	}
});
