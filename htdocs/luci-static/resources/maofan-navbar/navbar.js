'use strict';

/*
 * MaoFan-only navbar runtime.
 * Loaded by the MaoFan footer adapter after menu-maofan.
 */
'require ui';
'require uci';

var ICONS = {
	house: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
	network: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3h12V9M12 12v3"/>',
	wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.95 16.1a6 6 0 0 1 6.1 0M12 20h.01"/>',
	globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
	server: '<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
	storage: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>',
	shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',
	settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.8z"/>',
	terminal: '<path d="m4 17 6-5-6-5M12 19h8"/>',
	activity: '<path d="M3 12h4l3-9 4 18 3-9h4"/>',
	chart: '<path d="M3 3v18h18M8 16V9M13 16V5M18 16v-4"/>',
	app: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
	folder: '<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
	clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
	users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6"/>',
	cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
	plug: '<path d="M12 22v-5M9 8V2M15 8V2M5 8h14v4a7 7 0 0 1-14 0z"/>',
	bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
	cloud: '<path d="M20 16.2A4.5 4.5 0 0 0 18 7.5a6 6 0 0 0-11.5 1A4 4 0 0 0 7 16.5h12"/>',
	package: '<path d="m12 3 9 5-9 5-9-5zM3 8v9l9 5 9-5V8M12 13v9"/>',
	power: '<path d="M12 2v10M5.6 5.6a9 9 0 1 0 12.8 0"/>',
	monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
	router: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h.01M11 9h.01M15 9h.01M7 15h10"/>',
	ethernet: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v5M12 4v5M16 4v5M8 14v2M12 14v2M16 14v2"/>',
	switch: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h12"/>',
	firewall: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="M4.5 8h15M7 13h10M10 18h4"/>',
	clash: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3v4M21 12h-4M12 21v-4M3 12h4M5.6 5.6l3 3M18.4 5.6l-3 3M18.4 18.4l-3-3M5.6 18.4l3-3"/>',
	vpn: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
	docker: '<path d="M2 13h20M5 9h3v4H5zM9 9h3v4H9zM13 9h3v4h-3zM9 5h3v3H9zM13 5h3v3h-3z"/><path d="M2 14c1 5 4 7 9 7 5 0 8-2 10-7"/>',
	refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/>',
	star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>'
};

function menuChildren(node) {
	return ui.menu.getChildren(node) || [];
}

function findMenuNode(tree, path) {
	var parts = path.split('/').filter(Boolean);
	var node = tree;
	for (var i = 0; i < parts.length; i++) {
		var children = menuChildren(node);
		node = children.find(function(child) { return child.name === parts[i]; });
		if (!node)
			return null;
	}
	return node;
}

function escapeText(value) {
	return String(value == null ? '' : value).replace(/[&<>"']/g, function(ch) {
		return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
	});
}

function iconMarkup(name) {
	var aliases = {
		home: 'house', 'hard-drive': 'storage', database: 'storage',
		'chart-no-axes-column': 'chart', 'app-window': 'app',
		'memory-stick': 'cpu', 'refresh-cw': 'activity',
		download: 'package', upload: 'package'
	};
	var key = aliases[name] || name;
	if (!ICONS[key])
		key = 'app';
	return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[key] + '</g></svg>';
}

function routePath() {
	var path = window.location.pathname || '';
	var marker = path.indexOf('/admin/');
	return marker >= 0 ? path.slice(marker + 1).replace(/\/$/, '') : '';
}

function render(items, settings, tree) {
	var old = document.getElementById('maofan-navbar-root');
	if (old)
		old.remove();

	document.documentElement.classList.remove('maofan-navbar-enabled');
	var width = window.innerWidth;
	var tablet = parseInt(settings.tablet_max_width || '1024', 10);
	var desktopMode = settings.desktop_mode || 'hide';
	if (settings.enabled !== '1' || (width > tablet && desktopMode === 'hide') ||
		(width > tablet && desktopMode === 'auto' && width > 1280))
		return;

	var valid = items.filter(function(item) {
		return item.enabled !== '0' && item.path &&
			/^[a-zA-Z0-9_/-]+$/.test(item.path) && findMenuNode(tree, item.path);
	}).sort(function(a, b) {
		return (parseInt(a.sort || '0', 10) || 0) - (parseInt(b.sort || '0', 10) || 0);
	}).slice(0, 8);
	if (!valid.length)
		return;

	var current = routePath();
	var root = document.createElement('nav');
	root.id = 'maofan-navbar-root';
	root.className = 'maofan-navbar';
	if (settings.show_text === '0') root.classList.add('hide-text');
	if (settings.show_icon === '0') root.classList.add('hide-icon');
	if (settings.highlight === '0') root.classList.add('no-highlight');
	if (settings.shadow === '0') root.classList.add('no-shadow');
	var transparency = String(settings.bg_opacity || '20').replace('%', '');
	var transparencyValue = Math.max(0, Math.min(100, parseFloat(transparency)));
	if (!isFinite(transparencyValue)) transparencyValue = 20;
	var opacity = (100 - transparencyValue) + '%';
	root.style.setProperty('--mnb-bg', settings.background_color || '#20242d');
	root.style.setProperty('--mnb-opacity', opacity);
	root.style.setProperty('--mnb-blur', (parseInt(settings.blur || '16', 10) || 0) + 'px');
	var navHeight = parseInt(settings.height || '58', 10) || 58;
	root.style.setProperty('--mnb-height', navHeight + 'px');
	document.documentElement.style.setProperty('--mnb-body-offset', (navHeight + 34) + 'px');
	root.style.setProperty('--mnb-radius', (parseInt(settings.radius || '18', 10) || 0) + 'px');
	var baseIconSize = parseInt(settings.icon_size || '22', 10) || 22;
	var scaledIconSize = Math.round(baseIconSize * navHeight / 58);
	scaledIconSize = Math.max(14, Math.min(38, scaledIconSize));
	root.style.setProperty('--mnb-icon-size', scaledIconSize + 'px');
	root.style.setProperty('--mnb-font-size', (parseInt(settings.font_size || '11', 10) || 11) + 'px');
	root.style.setProperty('--mnb-bottom', (parseInt(settings.bottom || '10', 10) || 0) + 'px');
	root.setAttribute('aria-label', '快捷导航');
	var inner = document.createElement('div');
	inner.className = 'maofan-navbar__inner';

	valid.forEach(function(item) {
		var path = item.path.replace(/^\/+|\/+$/g, '');
		var link = document.createElement('a');
		var active = current === path || current.indexOf(path + '/') === 0;
		link.className = 'maofan-navbar__item' + (active ? ' is-active' : '');
		link.href = L.url(path);
		link.title = item.title || path;
		link.setAttribute('aria-label', item.title || path);
		link.innerHTML = iconMarkup(item.icon === 'custom' ? item.custom_icon : item.icon) + '<span>' + escapeText(item.title || path.split('/').pop()) + '</span>';
		inner.appendChild(link);
	});

	root.appendChild(inner);
	document.body.appendChild(root);
	document.documentElement.classList.add('maofan-navbar-enabled');
}

return L.Class.extend({
	init: function() {
		if (window.__maofanNavbarInit)
			return;
		window.__maofanNavbarInit = true;

		Promise.all([ uci.load('maofan-navbar'), ui.menu.load() ]).then(function(results) {
			var items = uci.sections('maofan-navbar', 'item') || [];
			var settings = uci.get('maofan-navbar', 'main') || {};
			var tree = results[1];
			var draw = function() { render(items, settings, tree); };
			draw();
			window.addEventListener('resize', draw);
			window.addEventListener('popstate', draw);
			window.addEventListener('hashchange', draw);
		}).catch(function(err) {
			if (window.console && console.warn)
				console.warn('MaoFan Navbar: unable to load configuration/menu tree', err);
		});
	}
});
