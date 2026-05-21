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
            this._aValidGroupFields = ["Country", "City"];

            this._groupField = null;
            this._groupDescending = null;
            this._prevGroupField = null;
            this._prevGroupDescending = null;

            this._initViewSettingsDialog();
            this._oRouterArgs = null;
            this._getRouter().getRoute("employeeOverview").attachMatched(this._onRouterMatched, this);
        },
        _onRouterMatched(oEvent) {
            this._oRouterArgs = oEvent.getParameter("arguments");
            this._oRouterArgs["?query"] = this._oRouterArgs["?query"] || {};

            this._applySearchFilter(this._oRouterArgs["?query"].search);
            this._applySorter(this._oRouterArgs["?query"].sortField, this._oRouterArgs["?query"].sortDescending, this._groupField, this._groupDescending);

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
                    var oGroupItem = event.getParameter("groupItem");

                    this._oRouterArgs["?query"].sortField = oSortItem.getKey();
                    this._oRouterArgs["?query"].sortDescending = event.getParameter("sortDescending");

                    delete this._oRouterArgs["?query"].dialogOpen;
                    this._prevGroupDescending = this._groupDescending;
                    this._prevGroupField = this._groupField;

                    this._groupField = oGroupItem ? oGroupItem.getKey() : null;
                    this._groupDescending = event.getParameter("groupDescending");

                    // Apply grouping/sorting locally (no URL param for group)
                    this._applySorter(this._oRouterArgs["?query"].sortField, this._oRouterArgs["?query"].sortDescending, this._groupField, this._groupDescending);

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
            });

            this._aValidGroupFields.forEach((field, index) => {
                this._oVSD.addGroupItem(new ViewSettingsItem({
                    key: field,
                    text: field,
                    selected: index == 0
                }))
            })

        },
        _applySorter(sSortField, sortDecending, groupField, groupDescending) {
            let bSortDescending = false;
            if (!sSortField || this._aValidSortFields.indexOf(sSortField) == -1) {
                return;
            }

            if ((typeof sortDecending === "string" && sortDecending === "true") || (typeof sortDecending === "boolean" && sortDecending)) {
                bSortDescending = true;
            }

            // detect group descending flag
            let bGroupDescending = false;
            if ((typeof groupDescending === "string" && groupDescending === "true") || (typeof groupDescending === "boolean" && groupDescending)) {
                bGroupDescending = true;
            }

            // avoid unnecessary reapply
            if (this._sSortField && this._sSortField === sSortField && this._bSortDecending === bSortDescending && this._prevGroupField === groupField && this._prevGroupDescending === bGroupDescending) {
                console.log("RETURN");
                return;
            }

            this._bSortDecending = bSortDescending;
            this._sSortField = sSortField;
            this._groupField = groupField || null;
            this._groupDescending = bGroupDescending;

            var aSorters = [];

            // If grouping is active, create a grouping sorter first
            if (this._groupField && this._aValidGroupFields.indexOf(this._groupField) !== -1) {
                aSorters.push(new Sorter(this._groupField, this._groupDescending, function (oContext) {
                    var sValue = oContext.getProperty(this._groupField) || "";
                    console.log({ sValue: sValue })
                    return {
                        key: sValue,
                        text: sValue
                    };
                }.bind(this)));
            }

            // push the primary sorter
            aSorters.push(new Sorter(sSortField, bSortDescending));

            // sync with View Settings Dialog (include group state)
            this._syncViewSettingsDialogSorter(sSortField, bSortDescending, this._groupField, this._groupDescending);

            var oBinding = this._oTable.getBinding("items");
            oBinding.sort(aSorters);
        },
        _syncViewSettingsDialogSorter(sSortField, bSortDescending, sGroupField, bGroupDescending) {
            // the possible keys are: "EmployeeID" | "FirstName" | "LastName"
            // Note: no input validation is implemented here

            this._oVSD.setSelectedSortItem(sSortField);
            this._oVSD.setSortDescending(bSortDescending);

            this._oVSD.setSelectedGroupItem(sGroupField);
            this._oVSD.setGroupDescending(bGroupDescending);
        }
    })
});