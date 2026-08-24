sap.ui.define([], () => {

    "use strict";

    return {

        formatStockText: function (value) {

            if (value === 0) {
                return "Out of Stock";
            }

            return "In Stock";
        },

        formatStockState: function (value) {

            if (value === 0) {
                return "Error";
            }

            return "Success";
        },

        formatDiscontinuedText: function (value) {

            return value ? "Discontinued" : "Active";
        }

    };

});