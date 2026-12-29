include $(TOPDIR)/rules.mk

LUCI_TITLE:=MaoFan 导航插件设置
LUCI_DEPENDS:=+luci-base +luci-theme-maofan
LUCI_PKGARCH:=all
PKG_NAME:=luci-app-maofan-navbar
PKG_VERSION:=2.0.0
PKG_RELEASE:=1

include $(INCLUDE_DIR)/package.mk

define Package/$(PKG_NAME)
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=Applications
  TITLE:=$(LUCI_TITLE)
  DEPENDS:=$(LUCI_DEPENDS)
  PKGARCH:=all
endef

define Package/$(PKG_NAME)/description
  Configurable MaoFan LuCI bottom navigation with glass appearance controls and automatic theme integration.
endef

define Build/Compile
endef

define Package/$(PKG_NAME)/conffiles
/etc/config/maofan-navbar
endef

define Package/$(PKG_NAME)/install
	$(INSTALL_DIR) $(1)/etc/config
	$(INSTALL_CONF) ./root/etc/config/maofan-navbar $(1)/etc/config/maofan-navbar
	$(INSTALL_DIR) $(1)/usr/share/luci/menu.d
	$(INSTALL_DATA) ./root/usr/share/luci/menu.d/luci-app-maofan-navbar.json $(1)/usr/share/luci/menu.d/luci-app-maofan-navbar.json
	$(INSTALL_DIR) $(1)/usr/share/rpcd/acl.d
	$(INSTALL_DATA) ./root/usr/share/rpcd/acl.d/luci-app-maofan-navbar.json $(1)/usr/share/rpcd/acl.d/luci-app-maofan-navbar.json
	$(INSTALL_DIR) $(1)/www/luci-static/resources/view/maofan-navbar
	$(INSTALL_DATA) ./htdocs/luci-static/resources/view/maofan-navbar/settings.js $(1)/www/luci-static/resources/view/maofan-navbar/settings.js
	$(INSTALL_DIR) $(1)/www/luci-static/resources/maofan-navbar
	$(INSTALL_DATA) ./htdocs/luci-static/resources/maofan-navbar/navbar.js $(1)/www/luci-static/resources/maofan-navbar/navbar.js
	$(INSTALL_DATA) ./htdocs/luci-static/resources/maofan-navbar/navbar.css $(1)/www/luci-static/resources/maofan-navbar/navbar.css
	$(INSTALL_DIR) $(1)/usr/libexec/maofan-navbar
	$(INSTALL_BIN) ./root/usr/libexec/maofan-navbar/adapter $(1)/usr/libexec/maofan-navbar/adapter
	$(INSTALL_DIR) $(1)/etc/init.d
	$(INSTALL_BIN) ./root/etc/init.d/maofan-navbar $(1)/etc/init.d/maofan-navbar
	$(INSTALL_DIR) $(1)/etc/uci-defaults
	$(INSTALL_BIN) ./root/etc/uci-defaults/99-maofan-navbar $(1)/etc/uci-defaults/99-maofan-navbar
endef

define Package/$(PKG_NAME)/postinst
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
	/etc/init.d/maofan-navbar enable >/dev/null 2>&1 || true
	/etc/init.d/maofan-navbar start >/dev/null 2>&1 || true
}
exit 0
endef

define Package/$(PKG_NAME)/prerm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
	if [ "$$1" = "remove" ]; then
		/etc/init.d/maofan-navbar disable >/dev/null 2>&1 || true
		/etc/init.d/maofan-navbar stop >/dev/null 2>&1 || true
		/usr/libexec/maofan-navbar/adapter disable >/dev/null 2>&1 || true
	fi
}
exit 0
endef

$(eval $(call BuildPackage,$(PKG_NAME)))
