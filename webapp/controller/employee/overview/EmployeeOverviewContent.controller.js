sap.ui.define([
    "sap/ui/demo/nav/controller/BaseController"
], function (BaseController) {
    "use strict";
    return BaseController.extend("sap.ui.demo.nav.controller.employee.overview.EmployeeOverviewContent", {
        onPress(oEvent) {
            var oCtx = oEvent.getParameter("listItem").getBindingContext();
            this._getRouter().navTo("resume", {
                employeeId: oCtx.getProperty("EmployeeID")
            });
        }
    })
});