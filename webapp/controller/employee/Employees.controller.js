sap.ui.define([
	"sap/ui/demo/nav/controller/BaseController",
], function (BaseController) {
	"use strict";

	return BaseController.extend("sap.ui.demo.nav.controller.Employees", {
		onInit: function () {
		},

		onPress(oEvent) {
			var oItem, oCtx;

			oItem = oEvent.getSource();
			oCtx = oItem.getBindingContext();
			this._getRouter().navTo("employee", {
				employeeId: oCtx.getProperty("EmployeeID")
			})
		}
	});

});

