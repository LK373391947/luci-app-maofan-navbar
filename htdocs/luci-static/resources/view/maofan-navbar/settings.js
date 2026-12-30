'use strict';
'require view';
'require form';
'require uci';
'require ui';

const ICONS = [
	[ 'house', '首页' ], [ 'network', '网络拓扑' ], [ 'wifi', '无线' ],
	[ 'globe', '互联网' ], [ 'server', '服务器' ], [ 'storage', '存储' ],
	[ 'shield', '防火墙/安全' ], [ 'settings', '系统设置' ],
	[ 'terminal', '终端' ], [ 'activity', '实时状态' ], [ 'chart', '流量统计' ],
	[ 'app', '应用' ], [ 'folder', '文件' ], [ 'clock', '时间' ],
	[ 'users', '用户' ], [ 'cpu', 'CPU' ], [ 'plug', '网口/接口' ],
	[ 'cloud', '云服务' ], [ 'package', '软件包' ], [ 'power', '电源' ],
	[ 'monitor', '设备监控' ], [ 'router', '路由器' ], [ 'ethernet', '以太网接口' ],
	[ 'switch', '交换机' ], [ 'firewall', '防火墙' ], [ 'clash', 'OpenClash 代理' ],
	[ 'vpn', 'PassWall / VPN' ], [ 'docker', 'Docker' ], [ 'refresh', '刷新' ],
	[ 'star', '收藏' ], [ 'bell', '通知' ]
];

/*
 * Build selectable destinations from the menu tree returned by admin/menu.
 * getChildren() filters entries whose dependencies/ACLs are not satisfied.
 */
function collectMenuEntries(tree) {
	var entries = [];

	function walk(node, parts) {
		ui.menu.getChildren(node).forEach(function(child) {
			var pathParts = parts.concat(child.name);
			var path = pathParts.join('/');
			var hasAction = child.action && typeof child.action === 'object';

			if (child.title && hasAction)
				entries.push({
					path: path,
					title: _(child.title)
				});

			walk(child, pathParts);
		});
	}

	walk(tree, []);
	entries.sort(function(a, b) {
		return a.path.localeCompare(b.path);
	});
	return entries;
}

return view.extend({
	load: function() {
		var self = this;

		return Promise.all([
			uci.load('maofan-navbar'),
			ui.menu.load()
		]).then(function(results) {
			self.menuTree = results[1];
			self.menuEntries = collectMenuEntries(self.menuTree);
			self.configuredItems = uci.sections('maofan-navbar', 'item') || [];
		});
	},

	render: function() {
		let m, s, o;
		var titleOption;
		var menuEntries = this.menuEntries || [];
		var knownPaths = Object.create(null);

		menuEntries.forEach(function(entry) {
			knownPaths[entry.path] = true;
		});

		m = new form.Map('maofan-navbar', _('MF导航设置'),
			_('配置底部快捷导航、图标和毛玻璃外观。导航目的地从当前账号可访问的 LuCI 菜单中自动读取。'));

		s = m.section(form.TypedSection, 'navbar', _('导航栏外观与显示'));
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

		o = s.option(form.Value, 'background_color', _('背景颜色（CSS 色值）'));
		o.placeholder = '#20242d';
		o = s.option(form.Value, 'bg_opacity', _('背景透明度'));
		o.datatype = 'range(0,100)';
		o.placeholder = '20';
		o.default = '20';
		o.description = _('透明度 20% 表示背景不透明度为 80%。');
		o = s.option(form.Value, 'blur', _('毛玻璃模糊程度（px）'));
		o.datatype = 'range(0,40)';
		o.placeholder = '6';
		o.default = '6';
		o = s.option(form.Value, 'height', _('导航栏高度（px）'));
		o.datatype = 'range(42,100)';
		o.placeholder = '58';
		o.description = _('图标会随导航栏高度等比例缩放，避免高度变化时被挤压。');
		o = s.option(form.Value, 'radius', _('圆角大小（px）'));
		o.datatype = 'range(0,40)';
		o.placeholder = '18';
		o = s.option(form.Value, 'icon_size', _('图标基准大小（px）'));
		o.datatype = 'range(14,36)';
		o.placeholder = '22';
		o = s.option(form.Value, 'font_size', _('文字大小（px）'));
		o.datatype = 'range(8,18)';
		o.placeholder = '11';
		o = s.option(form.Value, 'bottom', _('底部悬浮距离（px）'));
		o.datatype = 'range(0,40)';
		o.placeholder = '10';
		/*
		 * Keep all visual switches together. Explicit defaults and rmempty=false
		 * ensure the saved UCI values match the runtime's 1=on / 0=off checks.
		 */
		o = s.option(form.Flag, 'shadow', _('显示阴影'));
		o.default = '1';
		o.rmempty = false;
		o.description = _('控制导航栏背景阴影，关闭后仅移除阴影，不影响毛玻璃效果。');
		o = s.option(form.Flag, 'show_icon', _('显示图标'));
		o.default = '1';
		o.rmempty = false;
		o.description = _('控制导航项目图标的显示；关闭后保留文字。');
		o = s.option(form.Flag, 'show_text', _('显示文字'));
		o.default = '1';
		o.rmempty = false;
		o.description = _('控制导航项目名称的显示；关闭后保留图标。');
		o = s.option(form.Flag, 'highlight', _('高亮当前页面'));
		o.default = '1';
		o.rmempty = false;
		o.description = _('当前所在菜单对应的导航项目使用主题强调色和背景高亮。');

		s = m.section(form.TypedSection, 'item', _('导航项目管理'));
		s.anonymous = true;
		s.addremove = true;
		s.sortable = true;
		s.addbtntitle = _('添加导航项目');
		s.description = _('导航目标由当前 LuCI 菜单树动态识别；仅列出当前账号可访问且依赖条件满足的菜单。插件未安装、菜单被隐藏或账号无权限时，不会作为可选目标。');
		o = s.option(form.Flag, 'enabled', _('显示'));
		o.default = '1';
		o.rmempty = false;
		titleOption = s.option(form.Value, 'title', _('显示名称'));
		titleOption.rmempty = false;
		titleOption.maxlength = 24;
		titleOption.placeholder = _('例如：OpenClash');
		o = s.option(form.ListValue, 'icon', _('图标'));
		o.rmempty = false;
		ICONS.forEach(function(icon) { o.value(icon[0], icon[1] + ' (' + icon[0] + ')'); });
		o.value('custom', _('自定义内置图标标识'));
		o.default = 'house';
		o = s.option(form.Value, 'custom_icon', _('自定义图标标识'));
		o.depends('icon', 'custom');
		o.placeholder = 'router';
		o.description = _('填写内置图标标识；OpenClash 已提供专用代理节点图标。');

		o = s.option(form.ListValue, 'path', _('绑定 LuCI 菜单'));
		o.rmempty = false;
		o.placeholder = _('请选择当前固件中已存在的菜单');
		o.description = _('列表由 LuCI 实际菜单树生成，不再手动猜测或填写路径。选择项会显示菜单名称及对应路径。');
		menuEntries.forEach(function(entry) {
			o.value(entry.path, entry.title + ' — ' + entry.path);
		});
		o.onchange = function(ev, sectionId, value) {
			var entry = menuEntries.find(function(candidate) { return candidate.path === value; });
			var titleInput = document.getElementById(titleOption.cbid(sectionId));
			if (entry && titleInput && !titleInput.value.trim())
				titleInput.value = entry.title;
		};

		/* Keep stale user values visible and recoverable instead of silently erasing them. */
		(this.configuredItems || []).forEach(function(item) {
			var path = item.path;
			if (path && !knownPaths[path])
				o.value(path, _('⚠ 路径失效（菜单不存在或当前账号不可见）') + ' — ' + path);
		});

		o = s.option(form.Value, 'sort', _('排序值'));
		o.datatype = 'uinteger';
		o.placeholder = '10';

		return m.render();
	}
});
