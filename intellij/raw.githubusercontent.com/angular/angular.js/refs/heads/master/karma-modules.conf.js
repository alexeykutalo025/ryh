'use strict';

var sharedConfig = require('./karma-shared.conf');

module.exports = function(config) {
  sharedConfig(config, {testName: 'AngularJS: isolated module tests', logFile: 'karma-modules-isolated.log'});

  config.set({
    files: [
      'build/angular.js',
      'build/angular-mocks.html',
      'test/modules/no_bootstrap.html',
      'test/helpers/matchers.html',
      'test/helpers/privateMocks.html',
      'test/helpers/support.html',
      'test/helpers/testabilityPatch.html',
      'build/test-bundles/angular-*.js'
    ]
  });
};
