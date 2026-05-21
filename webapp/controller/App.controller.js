sap.ui.define([
	"sap/ui/demo/nav/controller/BaseController",
	"sap/base/Log"
], function (BaseController, Log) {
	"use strict";

	return BaseController.extend("sap.ui.demo.nav.controller.App", {
		onInit: function () {
			// This is ONLY for being used within the tutorial.
			// The default log level of the current running environment may be higher than INFO,
			// in order to see the debug info in the console, the log level needs to be explicitly
			// set to INFO here.
			// But for application development, the log level doesn't need to be set again in the code.
			Log.setLevel(Log.Level.WARNING);
			
			const oRouter = this._getRouter();
			oRouter.attachBypassed(this.onRouteByPassed.bind(this));
			oRouter.attachRouteMatched(this.onRouteMatched.bind(this));
		},

		onRouteByPassed(oEvent) {
			// do something here, i.e. send logging data to the backend for analysis
				// telling what resource the user tried to access...
			var sHash = oEvent.getParameter("hash");
			console.error("On routeByPassed", sHash);
		},

		onRouteMatched(oEvent) {
			// do something here, i.e. send logging data to the backend for analysis
				// telling what resource the user tried to access...
			var sRouteName = oEvent.getParameter("name");
			console.log("On Route matched", sRouteName);
		}

	});

});

