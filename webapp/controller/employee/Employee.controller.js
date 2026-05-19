sap.ui.define([
	"sap/ui/demo/nav/controller/BaseController",
], function (BaseController) {
	"use strict";

	return BaseController.extend("sap.ui.demo.nav.controller.Employee", {
		onInit: function () {
			var oRouter = this._getRouter();
			oRouter.getRoute("employee").attachMatched(this._onRouteMatched, this);
		},

		_onRouteMatched(oEvent) {
			var oArgs, oView;
			oArgs = oEvent.getParameter("arguments");
			oView = this.getView();

			oView.bindElement({
				path: `/Employees(${oArgs.employeeId})`,
				events: {
					change: this._onBindingChange.bind(this),
					dataRequested: function (oEvent) {
						oView.setBusy(true);
					},
					dataReceived: function (oEvent) {
						oView.setBusy(false);
					}
				}
			});

		},
		_onBindingChange  : function(oEvent){
			if (!this.getView().getBindingContext()) {
				this._getRouter().getTargets().display("notFound");
			}
		},

		onShowResume(){
			var oCtx = this.getView().getElementBinding().getBoundContext();
			this._getRouter().navTo("resume", {
				employeeId: oCtx.getProperty("EmployeeID")
			})
		}

	});

});

