'use strict';

/*
 * Maofan Navbar runtime.
 * Load explicitly from a theme adapter after LuCI's global L object exists:
 * L.require('maofan-navbar/navbar').then(function (navbar) { navbar.init(); });
 */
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
	monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'
};

function escapeText(value) {
	return String(value == null ? '' : value).replace(/[&<>"']/g, function(ch) {
		return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
	});
}

function routePath() {
	var path = window.location.pathname || '';
	var marker = path.indexOf('/admin/');
	if (marker >= 0)
		return path.slice(marker + 1).replace(/\/$/, '');
	return '';
}

function findMenuNode(nodes, path) {
	var parts = path.split('/').filter(Boolean), current = nodes, node = null;
	for (var i = 0; i < parts.length; i++) {
		node = null;
		for (var j = 0; j < current.length; j++) {
			if (current[j].name === parts[i]) { node = current[j]; break; }
		}
		if (!node) return null;
		current = node.children || [];
	}
	return node;
}

function iconMarkup(name) {
	var key = name;
	if (key === 'home' || key === 'house') key = 'house';
	if (key === 'hard-drive' || key === 'database') key = 'storage';
	if (key === 'chart-no-axes-column') key = 'chart';
	if (key === 'app-window') key = 'app';
	if (key === 'memory-stick') key = 'cpu';
	if (key === 'refresh-cw') key = 'activity';
	if (key === 'download' || key === 'upload') key = 'package';
	if (!ICONS[key]) key = 'app';
	return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[key] + '</g></svg>';
}

function render(items, settings, menuTree) {
	var existing = document.getElementById('maofan-navbar-root');
	if (existing) existing.remove();
	var width = window.innerWidth;
	var mobile = parseInt(settings.mobile_max_width || '767', 10);
	var tablet = parseInt(settings.tablet_max_width || '1024', 10);
	var desktopMode = settings.desktop_mode || 'hide';
	if (settings.enabled !== '1' || (width > tablet && desktopMode === 'hide') ||
		(width > tablet && desktopMode === 'auto' && width > 1280))
		return;

	var valid = items.filter(function(item) {
		return item.enabled !== '0' && item.path && /^[a-zA-Z0-9_/-]+$/.test(item.path) &&
			findMenuNode(menuTree, item.path);
	}).sort(function(a, b) {
		return (parseInt(a.sort || '0', 10) || 0) - (parseInt(b.sort || '0', 10) || 0);
	}).slice(0, 8);
	if (!valid.length) return;

	var current = routePath();
	var root = document.createElement('nav');
	root.id = 'maofan-navbar-root';
	root.className = 'maofan-navbar';
	root.setAttribute('aria-label', '快捷导航');
	var inner = document.createElement('div');
	inner.className = 'maofan-navbar__inner';
	valid.forEach(function(item) {
		var link = document.createElement('a');
		var path = item.path.replace(/^\/+|\/+$/g, '');
		var active = current === path || current.indexOf(path + '/') === 0;
		link.className = 'maofan-navbar__item' + (active ? ' is-active' : '');
		link.href = L.url(path);
		link.title = item.title || path;
		link.setAttribute('aria-label', item.title || path);
		link.innerHTML = iconMarkup(item.icon === 'custom' ? item.custom_icon : item.icon) +
			'<span>' + escapeText(item.title || path.split('/').pop()) + '</span>';
		inner.appendChild(link);
	});
	root.appendChild(inner);
	document.body.appendChild(root);
	document.documentElement.classList.add('maofan-navbar-enabled');
}

return L.Class.extend({
	init: function() {
		var self = this;
		if (window.__maofanNavbarInit) return;
		window.__maofanNavbarInit = true;
		Promise.all([
			uci.load('maofan-navbar'),
			L.ui.menu.load()
		]).then(function(results) {
			var sections = uci.sections('maofan-navbar', 'item') || [];
			var main = uci.get('maofan-navbar', 'main') || {};
			var tree = results[1];
			render(sections, main, tree.children || []);
			var rerender = function() { render(sections, main, tree.children || []); };
			window.addEventListener('resize', rerender);
			window.addEventListener('popstate', rerender);
			window.addEventListener('hashchange', rerender);
		}).catch(function(err) {
			if (window.console && console.warn)
				console.warn('Maofan Navbar: unable to load configuration/menu tree', err);
		});
	}
});
