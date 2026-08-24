sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "../model/formatter"
], (Controller, Filter, FilterOperator, formatter) => {

    "use strict";

    return Controller.extend(
        "raven.day1.productcatalog.controller.ProductCatalog",
        {

            formatter: formatter,

            onInit() {
                // Initialization
            },

            onSearch(oEvent) {

                const sQuery = oEvent.getParameter("newValue");

                const oTable = this.byId("productTable");

                const oBinding = oTable.getBinding("items");

                if (!sQuery) {
                    oBinding.filter([]);
                    return;
                }

                const oFilter = new Filter(
                    "ProductName",
                    FilterOperator.Contains,
                    sQuery
                );

                oBinding.filter([oFilter]);
            }

        }
    );
});