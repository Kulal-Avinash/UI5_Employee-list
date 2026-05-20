sap.ui.define([
    "sap/ui/demo/nav/controller/BaseController",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter",
    "sap/m/ViewSettingsDialog",
    "sap/m/ViewSettingsItem"
], function (BaseController, Filter, FilterOperator, Sorter, ViewSettingsDialog, ViewSettingsItem) {
    "use strict";
    return BaseController.extend("sap.ui.demo.nav.controller.employee.overview.EmployeeOverviewContent", {
        onInit() {
            this._oTable = this.byId("employeesTable");
            this._sPreviousSearch = null;
            this._oVSD = null;
            this._sSortField = null;
            this._bSortDecending = false;
            this._aValidSortFields = ["EmployeeID", "FirstName", "LastName"];
            this._initViewSettingsDialog();
            this._oRouterArgs = null;
            this._getRouter().getRoute("employeeOverview").attachMatched(this._onRouterMatched, this);
        },
        _onRouterMatched(oEvent) {
            this._oRouterArgs = oEvent.getParameter("arguments");
            this._oRouterArgs["?query"] = this._oRouterArgs["?query"] || {};

            this._applySearchFilter(this._oRouterArgs["?query"].search);
            this._applySorter(this._oRouterArgs["?query"].sortField, this._oRouterArgs["?query"].sortDescending);

            if (this._oRouterArgs["?query"].dialogOpen === "true") {
                this._oVSD.open();
            }
        },
        onPress(oEvent) {
            var oCtx = oEvent.getParameter("listItem").getBindingContext();
            this._getRouter().navTo("resume", {
                employeeId: oCtx.getProperty("EmployeeID")
            });
        },
        onSortButtonPressed() {
            var oRouter = this._getRouter();
            this._oRouterArgs["?query"].dialogOpen = "true";
            oRouter.navTo("employeeOverview", this._oRouterArgs, true);
        },

        onSearch(oEvent) {
            var oRouter = this._getRouter();
            this._oRouterArgs["?query"].search = oEvent.getSource().getValue();
            oRouter.navTo("employeeOverview", this._oRouterArgs, true);
        },

        _applySearchFilter(sSearchQuery) {

            var aFilters, oFilter, oBinding;

            //Check if previous search is same current
            if (this._sPreviousSearch === sSearchQuery) {
                return;
            }
            this._sPreviousSearch = sSearchQuery;

            this.byId("searchField").setValue(sSearchQuery);

            aFilters = [];
            if (sSearchQuery && sSearchQuery.length > 0) {
                aFilters.push(new Filter("FirstName", FilterOperator.Contains, sSearchQuery))
                aFilters.push(new Filter("LastName", FilterOperator.Contains, sSearchQuery))
                oFilter = new Filter({ filters: aFilters, and: false });
            } else {
                oFilter = null;
            }
            oBinding = this._oTable.getBinding("items");
            oBinding.filter(oFilter, "Application");
        },

        _initViewSettingsDialog() {
            var oRouter = this._getRouter();
            this._oVSD = new ViewSettingsDialog("vsd", {
                confirm: function (event) {
                    var oSortItem = event.getParameter("sortItem");
                    this._oRouterArgs["?query"].sortField = oSortItem.getKey();
                    this._oRouterArgs["?query"].sortDescending = event.getParameter("sortDescending");
                    delete this._oRouterArgs["?query"].dialogOpen;
                    oRouter.navTo("employeeOverview", this._oRouterArgs, true);
                }.bind(this),
                cancel: function (event) {
                    delete this._oRouterArgs["?query"].dialogOpen;
                    oRouter.navTo("employeeOverview", this._oRouterArgs, true);
                }.bind(this)
            });
            this._oVSD.setTitle("Apply Filters");

            this._aValidSortFields.forEach((field, index) => {
                this._oVSD.addSortItem(new ViewSettingsItem({
                    key: field,
                    text: field,
                    selected: index == 0
                }))
            })
        },
        _applySorter(sSortField, sortDecending) {
            let bSortDescending = false;
            if (!sSortField || this._aValidSortFields.indexOf(sSortField) == -1) {
                return;
            }

            if ((typeof sortDecending === "string" && sortDecending === "true") || (typeof sortDecending === "boolean" && sortDecending)) {
                bSortDescending = true;
            }

            if (this._sSortField && this._sSortField === sSortField && this._bSortDecending === bSortDescending) {
                return;
            }

            this._bSortDecending = bSortDescending;
            this._sSortField = sSortField;


            let oSorter = new Sorter(sSortField, bSortDescending);

            // sync with View Settings Dialog
            this._syncViewSettingsDialogSorter(sSortField, bSortDescending);

            let oBinding = this._oTable.getBinding("items");
            oBinding.sort(oSorter);
        },
        _syncViewSettingsDialogSorter(sSortField, bSortDescending) {
            // the possible keys are: "EmployeeID" | "FirstName" | "LastName"
            // Note: no input validation is implemented here

            this._oVSD.setSelectedSortItem(sSortField);
            this._oVSD.setSortDescending(bSortDescending);
        }
    })
});