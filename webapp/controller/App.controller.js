sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "../model/formatter"
], (Controller, Filter, FilterOperator, formatter) => {

    "use strict";

    return Controller.extend(
        "raven.day1.productcatalog.controller.App",
        {

            formatter: formatter,

            onInit() {
                // Controller initialization
            },

            onSearch(oEvent) {

                // Get the text entered in SearchField
                const sQuery = oEvent.getParameter("newValue");

                // Get the product table
                const oTable = this.byId("productTable");

                // Get the items binding
                const oBinding = oTable.getBinding("items");

                // If search field is empty, remove the filter
                if (!sQuery) {
                    oBinding.filter([]);
                    return;
                }

                // Create filter for ProductName
                const oFilter = new Filter(
                    "ProductName",
                    FilterOperator.Contains,
                    sQuery
                );

                // Apply the filter to the table
                oBinding.filter([oFilter]);
            }

        }
    );
});