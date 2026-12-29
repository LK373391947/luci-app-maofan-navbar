'use strict';
'require view';
'require form';
'require uci';

const ICONS = [
	[ 'house', '首页' ], [ 'network', '网络' ], [ 'wifi', '无线' ],
	[ 'globe', '互联网' ], [ 'server', '服务器' ], [ 'hard-drive', '存储' ],
	[ 'container', '容器' ], [ 'shield', '安全' ], [ 'settings', '设置' ],
	[ 'terminal', '终端' ], [ 'activity', '状态' ], [ 'chart-no-axes-column', '统计' ],
	[ 'app-window', '应用' ], [ 'folder', '文件' ], [ 'download', '下载' ],
	[ 'upload', '上传' ], [ 'refresh-cw', '刷新' ], [ 'clock', '时间' ],
	[ 'users', '用户' ], [ 'camera', '摄像头' ], [ 'cpu', '处理器' ],
	[ 'memory-stick', '内存' ], [ 'database', '数据库' ], [ 'plug', '电源' ],
	[ 'bell', '通知' ], [ 'menu', '菜单' ], [ 'star', '收藏' ],
	[ 'heart', '收藏夹' ], [ 'monitor', '设备' ], [ 'cloud', '云服务' ],
	[ 'package', '软件包' ], [ 'power', '电源管理' ], [ 'gauge', '性能' ]
];

return view.extend({
	load: function() {
		return uci.load('maofan-navbar');
	},

	render: function() {
		let m, s, o;
		m = new form.Map('maofan-navbar', _('底部导航管理'),
			_('自定义导航名称、图标和 LuCI 菜单路径。配置保存在 UCI 中。'));

		s = m.section(form.TypedSection, 'navbar', _('显示与设备适配'));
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

		s = m.section(form.TypedSection, 'item', _('导航项目'));
		s.anonymous = true;
		s.addremove = true;
		s.sortable = true;
		s.addbtntitle = _('添加导航项目');
		s.description = _('可自由添加、删除和排序。路径填写 LuCI 内部路径，不要填写完整网址。');
		o = s.option(form.Flag, 'enabled', _('显示'));
		o.default = '1';
		o.rmempty = false;
		o = s.option(form.Value, 'title', _('显示名称'));
		o.rmempty = false;
		o.maxlength = 24;
		o.placeholder = _('例如：网络');
		o = s.option(form.ListValue, 'icon', _('图标'));
		o.rmempty = false;
		ICONS.forEach(function(icon) { o.value(icon[0], icon[1] + ' (' + icon[0] + ')'); });
		o.value('custom', _('自定义 Lucide 图标名'));
		o.default = 'house';
		o = s.option(form.Value, 'custom_icon', _('自定义图标名称'));
		o.depends('icon', 'custom');
		o.placeholder = 'radio-tower';
		o.description = _('填写 Lucide 图标名称，例如 radio-tower、network、house。');
		o = s.option(form.Value, 'path', _('绑定 LuCI 菜单路径'));
		o.rmempty = false;
		o.placeholder = 'admin/network';
		o.description = _('填写 LuCI 内部路径，例如 admin/status/overview、admin/services/uhttpd。请确认当前固件中存在该菜单。');
		o = s.option(form.Value, 'sort', _('排序值'));
		o.datatype = 'uinteger';
		o.placeholder = '10';
		return m.render();
	}
});
