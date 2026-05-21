sap.ui.define([
    "sap/ui/demo/nav/controller/BaseController"
], function (BaseController) {
    "use strict";

    return BaseController.extend("sap.ui.demo.nav.controller.employee.EmployeeSplit", {

        onPress: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var oCtx = oItem.getBindingContext();
            var sPath = oCtx.getPath();
            var oView = this.getView();


            var oSplitApp = oView.byId("splitAppDemo");
            var oDetailPage = oView.byId("employeeDetailPage");

            oDetailPage.bindElement({
                path: sPath,
                events: {
                    dataRequested: function () {
                        oView.setBusy(true);
                    },
                    dataReceived: function () {
                        oView.setBusy(false);
                    }
                }
            });
            oSplitApp.toDetail(oDetailPage.getId());
        },
        onShowResume(oEvent){
            const oItem = oEvent.getSource();
            const oCtx = oItem.getBindingContext();
            this._getRouter().navTo("resume", {
                employeeId : oCtx.getProperty("EmployeeID")
            })
        }

    });
});