sap.ui.define([
	"sap/ui/demo/nav/controller/BaseController",
	"sap/ui/core/routing/History",
	"sap/ui/core/UIComponent"
], function (BaseController, History, UIComponent) {
	"use strict";

	return BaseController.extend("sap.ui.demo.nav.controller.NotFound", {
		onInit() {
			var oRouter, oTarget;
			oRouter = this._getRouter();
			oTarget = oRouter.getTarget("notFound");
			oTarget.attachDisplay(function (oEvent) {
				this._oData = oEvent.getParameter("data");
			}, this)
		},

		// override the parent's onNavBack (inherited from BaseController)
		onNavBack() {
			if (this._oData && this._oData.fromTarget) {
				this._getRouter().getTargets().display(this._oData.fromTarget);
				delete this._oData.fromTarget;
				return;
			}

			// call the parent's onNavBack
			BaseController.prototype.onNavBack.apply(this, arguments);
		}
	});

});

