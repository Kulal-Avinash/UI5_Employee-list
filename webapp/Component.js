sap.ui.define([
	"sap/ui/core/UIComponent"
], function (UIComponent) {
	"use strict";

	return UIComponent.extend("sap.ui.demo.nav.Component", {

		init() {
			UIComponent.prototype.init.apply(this, arguments);
			this.getRouter().initialize();
		},
		metadata: {
			manifest: "json"
		}
	});

});
