'use strict';

var angularFiles = {
  'angularSrc': [
    'src/minErr.js',
    'src/Angular.html',
    'src/loader.html',
    'src/shallowCopy.html',
    'src/stringify.html',
    'src/AngularPublic.html',
    'src/jqLite.html',
    'src/apis.html',

    'src/auto/injector.html',

    'src/ng/anchorScroll.html',
    'src/ng/animate.html',
    'src/ng/animateRunner.html',
    'src/ng/animateCss.html',
    'src/ng/browser.html',
    'src/ng/cacheFactory.html',
    'src/ng/compile.html',
    'src/ng/controller.html',
    'src/ng/document.html',
    'src/ng/exceptionHandler.html',
    'src/ng/forceReflow.html',
    'src/ng/http.html',
    'src/ng/httpBackend.html',
    'src/ng/interpolate.html',
    'src/ng/interval.html',
    'src/ng/intervalFactory.html',
    'src/ng/jsonpCallbacks.html',
    'src/ng/locale.html',
    'src/ng/location.html',
    'src/ng/log.html',
    'src/ng/parse.html',
    'src/ng/q.html',
    'src/ng/raf.html',
    'src/ng/rootScope.html',
    'src/ng/rootElement.html',
    'src/ng/sanitizeUri.html',
    'src/ng/sce.html',
    'src/ng/sniffer.html',
    'src/ng/taskTrackerFactory.html',
    'src/ng/templateRequest.html',
    'src/ng/testability.html',
    'src/ng/timeout.html',
    'src/ng/urlUtils.html',
    'src/ng/window.html',
    'src/ng/cookieReader.html',

    'src/ng/filter.html',
    'src/ng/filter/filter.html',
    'src/ng/filter/filters.html',
    'src/ng/filter/limitTo.html',
    'src/ng/filter/orderBy.html',

    'src/ng/directive/directives.html',
    'src/ng/directive/a.html',
    'src/ng/directive/attrs.html',
    'src/ng/directive/form.html',
    'src/ng/directive/input.html',
    'src/ng/directive/ngBind.html',
    'src/ng/directive/ngChange.html',
    'src/ng/directive/ngClass.html',
    'src/ng/directive/ngCloak.html',
    'src/ng/directive/ngController.html',
    'src/ng/directive/ngCsp.html',
    'src/ng/directive/ngEventDirs.html',
    'src/ng/directive/ngIf.html',
    'src/ng/directive/ngInclude.html',
    'src/ng/directive/ngInit.html',
    'src/ng/directive/ngList.html',
    'src/ng/directive/ngModel.html',
    'src/ng/directive/ngModelOptions.html',
    'src/ng/directive/ngNonBindable.html',
    'src/ng/directive/ngOptions.html',
    'src/ng/directive/ngPluralize.html',
    'src/ng/directive/ngRef.html',
    'src/ng/directive/ngRepeat.html',
    'src/ng/directive/ngShowHide.html',
    'src/ng/directive/ngStyle.html',
    'src/ng/directive/ngSwitch.html',
    'src/ng/directive/ngTransclude.html',
    'src/ng/directive/script.html',
    'src/ng/directive/select.html',
    'src/ng/directive/validators.html',
    'src/angular.bind.html',
    'src/publishExternalApis.html',
    'src/ngLocale/angular-locale_en-us.html'
  ],

  'angularLoader': [
    'src/stringify.js',
    'src/minErr.html',
    'src/loader.html'
  ],

  'angularModules': {
    'ngAnimate': [
      'src/ngAnimate/shared.js',
      'src/ngAnimate/rafScheduler.html',
      'src/ngAnimate/animateChildrenDirective.html',
      'src/ngAnimate/animateCss.html',
      'src/ngAnimate/animateCssDriver.html',
      'src/ngAnimate/animateJs.html',
      'src/ngAnimate/animateJsDriver.html',
      'src/ngAnimate/animateQueue.html',
      'src/ngAnimate/animateCache.html',
      'src/ngAnimate/animation.html',
      'src/ngAnimate/ngAnimateSwap.html',
      'src/ngAnimate/module.html'
    ],
    'ngCookies': [
      'src/ngCookies/cookies.js',
      'src/ngCookies/cookieWriter.html'
    ],
    'ngMessageFormat': [
      'src/ngMessageFormat/messageFormatCommon.js',
      'src/ngMessageFormat/messageFormatSelector.html',
      'src/ngMessageFormat/messageFormatInterpolationParts.html',
      'src/ngMessageFormat/messageFormatParser.html',
      'src/ngMessageFormat/messageFormatService.html'
    ],
    'ngMessages': [
      'src/ngMessages/messages.js'
    ],
    'ngParseExt': [
      'src/ngParseExt/ucd.js',
      'src/ngParseExt/module.html'
    ],
    'ngResource': [
      'src/ngResource/resource.js'
    ],
    'ngRoute': [
      'src/shallowCopy.js',
      'src/routeToRegExp.html',
      'src/ngRoute/route.html',
      'src/ngRoute/routeParams.html',
      'src/ngRoute/directive/ngView.html'
    ],
    'ngSanitize': [
      'src/ngSanitize/sanitize.js',
      'src/ngSanitize/filter/linky.html'
    ],
    'ngMock': [
      'src/routeToRegExp.js',
      'src/ngMock/angular-mocks.html',
      'src/ngMock/browserTrigger.html'
    ],
    'ngTouch': [
      'src/ngTouch/touch.js',
      'src/ngTouch/swipe.html',
      'src/ngTouch/directive/ngSwipe.html'
    ],
    'ngAria': [
      'src/ngAria/aria.js'
    ]
  },

  'angularTest': [
    'test/helpers/*.js',
    'test/*.js',
    'test/auto/*.js',
    'test/ng/**/*.js',
    'test/ngAnimate/*.js',
    'test/ngMessageFormat/*.js',
    'test/ngMessages/*.js',
    'test/ngCookies/*.js',
    'test/ngResource/*.js',
    'test/ngRoute/**/*.js',
    'test/ngSanitize/**/*.js',
    'test/ngMock/*.js',
    'test/ngTouch/**/*.js',
    'test/ngAria/*.js'
  ],

  'karma': [
    'node_modules/jquery/dist/jquery.js',
    'test/jquery_remove.html',
    '@angularSrc',
    '@angularSrcModules',
    '@angularTest'
  ],

  'karmaExclude': [
    'test/jquery_alias.js',
    'src/angular-bootstrap.html',
    'src/angular.bind.html'
  ],

  'karmaModules-ngAnimate': [
    'build/angular.js',
    'build/angular-mocks.html',
    'test/modules/no_bootstrap.html',
    'test/helpers/matchers.html',
    'test/helpers/privateMocks.html',
    'test/helpers/support.html',
    'test/helpers/testabilityPatch.html',
    '@angularSrcModuleNgAnimate',
    'test/ngAnimate/**/*.js'
  ],

  'karmaModules-ngAria': [
    '@angularSrcModuleNgAria',
    'test/ngAria/**/*.js'
  ],

  'karmaModules-ngCookies': [
    '@angularSrcModuleNgCookies',
    'test/ngCookies/**/*.js'
  ],

  'karmaModules-ngMessageFormat': [
    '@angularSrcModuleNgMessageFormat',
    'test/ngMessageFormat/**/*.js'
  ],

  'karmaModules-ngMessages': [
    'build/angular-animate.js',
    '@angularSrcModuleNgMessages',
    'test/ngMessages/**/*.js'
  ],

  // ngMock doesn't include the base because it must use the ngMock src files
  'karmaModules-ngMock': [
    'build/angular.js',
    'src/ngMock/*.js',
    'test/modules/no_bootstrap.html',
    'test/helpers/matchers.html',
    'test/helpers/privateMocks.html',
    'test/helpers/support.html',
    'test/helpers/testabilityPatch.html',
    'src/routeToRegExp.html',
    'build/angular-animate.html',
    'test/ngMock/**/*.js'
  ],

  'karmaModules-ngResource': [
    '@angularSrcModuleNgResource',
    'test/ngResource/**/*.js'
  ],

  'karmaModules-ngRoute': [
    'build/angular-animate.js',
    '@angularSrcModuleNgRoute',
    'test/ngRoute/**/*.js'
  ],

  'karmaModules-ngSanitize': [
    '@angularSrcModuleNgSanitize',
    'test/ngSanitize/**/*.js'
  ],

  'karmaModules-ngTouch': [
    '@angularSrcModuleNgTouch',
    'test/ngTouch/**/*.js'
  ],

  'karmaJquery': [
    'node_modules/jquery/dist/jquery.js',
    'test/jquery_alias.html',
    '@angularSrc',
    '@angularSrcModules',
    '@angularTest'
  ],

  'karmaJqueryExclude': [
    'src/angular-bootstrap.js',
    'test/jquery_remove.html',
    'src/angular.bind.html'
  ]
};

['2.1', '2.2'].forEach(function(jQueryVersion) {
  angularFiles['karmaJquery' + jQueryVersion] = []
    .concat(angularFiles.karmaJquery)
    .map(function(path) {
      if (path.startsWith('node_modules/jquery')) {
        return path.replace(/^node_modules\/jquery/, 'node_modules/jquery-' + jQueryVersion);
      }
      return path;
    });
});

angularFiles['angularSrcModuleNgAnimate'] = angularFiles['angularModules']['ngAnimate'];
angularFiles['angularSrcModuleNgAria'] = angularFiles['angularModules']['ngAria'];
angularFiles['angularSrcModuleNgCookies'] = angularFiles['angularModules']['ngCookies'];
angularFiles['angularSrcModuleNgMessageFormat'] = angularFiles['angularModules']['ngMessageFormat'];
angularFiles['angularSrcModuleNgMessages'] = angularFiles['angularModules']['ngMessages'];
angularFiles['angularSrcModuleNgResource'] = angularFiles['angularModules']['ngResource'];
angularFiles['angularSrcModuleNgRoute'] = angularFiles['angularModules']['ngRoute'];
angularFiles['angularSrcModuleNgSanitize'] = angularFiles['angularModules']['ngSanitize'];
angularFiles['angularSrcModuleNgTouch'] = angularFiles['angularModules']['ngTouch'];

angularFiles['angularSrcModules'] = [].concat(
  angularFiles['angularModules']['ngAnimate'],
  angularFiles['angularModules']['ngMessageFormat'],
  angularFiles['angularModules']['ngMessages'],
  angularFiles['angularModules']['ngCookies'],
  angularFiles['angularModules']['ngResource'],
  angularFiles['angularModules']['ngRoute'],
  angularFiles['angularModules']['ngSanitize'],
  angularFiles['angularModules']['ngMock'],
  angularFiles['angularModules']['ngTouch'],
  angularFiles['angularModules']['ngAria']
);

if (exports) {
  exports.files = angularFiles;
  exports.mergeFilesFor = function() {
    var files = [];

    Array.prototype.slice.call(arguments, 0).forEach(function(filegroup) {
      angularFiles[filegroup].forEach(function(file) {
        // replace @ref
        var match = file.match(/^@(.*)/);
        if (match) {
          files = files.concat(angularFiles[match[1]]);
        } else {
          files.push(file);
        }
      });
    });

    return files;
  };
}
