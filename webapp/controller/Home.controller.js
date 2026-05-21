sap.ui.define([
	"sap/ui/demo/nav/controller/BaseController",
], function (BaseController) {
	"use strict";

	return BaseController.extend("sap.ui.demo.nav.controller.Home", {

		onDisplayNotFound() {
			this._getRouter().getTargets().display("notFound", {
				fromTarget: "home"
			});
		},

		onShowEmployeeList(oEvent) {
			this._getRouter().navTo("employees", {})
		},

		onShowEmployeeOverview(oEvent) {
			this._getRouter().navTo("employeeOverview");
		},
		
		onShowEmployeeSplitView(oEvent){
			this._getRouter().navTo("employeeSplitView")
		}

	});

});

