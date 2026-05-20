sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/routing/History",
	"sap/ui/core/UIComponent"
], function (Controller, History, UIComponent) {
	"use strict";

	return Controller.extend("sap.ui.demo.nav.controller.BaseController", {

		_getRouter() {
			return UIComponent.getRouterFor(this);
		},
		onNavBack() {
			console.log("reach here");
			var oHistory, sPreviousHash;
			oHistory = History.getInstance();
			sPreviousHash = oHistory.getPreviousHash();
			console.log({ sPreviousHash })
			if (sPreviousHash !== undefined) {
				window.history.go(-1);
			} else {
				this._getRouter().navTo("appHome", {}, true);
				//this._getRouter().getTargets().display("home", {}, true);
			}
		}

	});

});

