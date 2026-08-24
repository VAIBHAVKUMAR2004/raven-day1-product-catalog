/*global QUnit*/

sap.ui.define([
	"raven/day1/productcatalog/controller/ProductCatalog.controller"
], function (Controller) {
	"use strict";

	QUnit.module("ProductCatalog Controller");

	QUnit.test("I should test the ProductCatalog controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
