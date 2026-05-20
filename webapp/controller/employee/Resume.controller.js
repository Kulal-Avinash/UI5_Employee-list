sap.ui.define([
	"sap/ui/demo/nav/controller/BaseController",
	"sap/ui/model/json/JSONModel"
], function (BaseController, JSONModel) {
	"use strict";
	const _aValidTabKeys = ["Info", "Projects", "Hobbies", "Notes"];
	return BaseController.extend("sap.ui.demo.nav.controller.Resume", {

		onInit: function () {
			var oRouter = this._getRouter();
			this.getView().setModel(new JSONModel(), "view");

			oRouter.getRoute("resume").attachMatched(this._onRouteMatched, this);
		},

		_onRouteMatched(oEvent) {
			console.log("route matched");
			var oArgs, oView, oQuery;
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

			oQuery = oArgs["?query"];
			console.log({ oQuery })
			if (oQuery && _aValidTabKeys.indexOf(oQuery.tab) > -1) {
				oView.getModel("view").setProperty("/selectedTabKey", oQuery.tab);
				if (oQuery.tab === "Hobbies" || oQuery.tab === "Notes"){
					this._getRouter().getTargets().display("resumeTab" + oQuery.tab);
				}
			} else {
				// the default query param should be visible at all time
				// here when no query parameter exist, below navigation will not call onInit again, instead it will just trigger _onRouteMatched event
				//Because SAPUI5 does not recreate your controller on every navigation — it reuses the same instance.
				this._getRouter().navTo("resume", {
					employeeId: oArgs.employeeId,
					"?query": {
						tab: _aValidTabKeys[0]
					}
				}, true /*no history*/);
			}

		},
		_onBindingChange: function (oEvent) {
			if (!this.getView().getBindingContext()) {
				this._getRouter().getTargets().display("notFound");
			}
		},

		onTabSelect: function (oEvent) {
			var oCtx = this.getView().getBindingContext();
			this._getRouter().navTo("resume", {
				employeeId: oCtx.getProperty("EmployeeID"),
				"?query": {
					tab: oEvent.getParameter("selectedKey")
				}
			}, true);
		}

	});

});

