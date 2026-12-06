(function () {
  'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i = n[a](c),
        u = i.value;
    } catch (n) {
      return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function () {
      var t = this,
        e = arguments;
      return new Promise(function (r, o) {
        var a = n.apply(t, e);
        function _next(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
        }
        function _throw(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
        }
        _next(void 0);
      });
    };
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), Object.defineProperty(e, "prototype", {
      writable: false
    }), e;
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true
    }) : e[r] = t, e;
  }
  function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = true,
        o = false;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = !1;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
      } catch (r) {
        o = true, n = r;
      } finally {
        try {
          if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _objectWithoutProperties(e, t) {
    if (null == e) return {};
    var o,
      r,
      i = _objectWithoutPropertiesLoose(e, t);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
    }
    return i;
  }
  function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {};
    var t = {};
    for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
      if (-1 !== e.indexOf(n)) continue;
      t[n] = r[n];
    }
    return t;
  }
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var e,
      t,
      r = "function" == typeof Symbol ? Symbol : {},
      n = r.iterator || "@@iterator",
      o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
      var c = n && n.prototype instanceof Generator ? n : Generator,
        u = Object.create(c.prototype);
      return _regeneratorDefine(u, "_invoke", function (r, n, o) {
        var i,
          c,
          u,
          f = 0,
          p = o || [],
          y = false,
          G = {
            p: 0,
            n: 0,
            v: e,
            a: d,
            f: d.bind(e, 4),
            d: function (t, r) {
              return i = t, c = 0, u = e, G.n = r, a;
            }
          };
        function d(r, n) {
          for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
            var o,
              i = p[t],
              d = G.p,
              l = i[2];
            r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
          }
          if (o || r > 1) return a;
          throw y = true, n;
        }
        return function (o, p, l) {
          if (f > 1) throw TypeError("Generator is already running");
          for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
            i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
            try {
              if (f = 2, i) {
                if (c || (o = "next"), t = i[o]) {
                  if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u = t.value, c < 2 && (c = 0);
                } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                i = e;
              } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
            } catch (t) {
              i = e, c = 1, u = t;
            } finally {
              f = 1;
            }
          }
          return {
            value: t,
            done: y
          };
        };
      }(r, o, i), true), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function () {
        return this;
      }), t),
      u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function () {
      return this;
    }), _regeneratorDefine(u, "toString", function () {
      return "[object Generator]";
    }), (_regenerator = function () {
      return {
        w: i,
        m: f
      };
    })();
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e) {
      i = 0;
    }
    _regeneratorDefine = function (e, r, n, t) {
      function o(r, n) {
        _regeneratorDefine(e, r, function (e) {
          return this._invoke(r, n, e);
        });
      }
      r ? i ? i(e, r, {
        value: n,
        enumerable: !t,
        configurable: !t,
        writable: !t
      }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r);
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _typeof$1(o) {
    "@babel/helpers - typeof";

    return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof$1(o);
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }

  // eslint-disable-next-line
  // @ts-nocheck

  // eslint-disable-next-line @typescript-eslint/ban-types
  function asyncPipeline() {
    for (var _len = arguments.length, fns = new Array(_len), _key = 0; _key < _len; _key++) {
      fns[_key] = arguments[_key];
    }
    return function (arg) {
      return fns.reduce(function (acc, fn) {
        return acc.then(fn);
      }, Promise.resolve(arg));
    };
  }

  // NOTE: This simply updates the version of the data to the one provided.
  function updateVersion(version) {
    return function (options) {
      return _objectSpread2(_objectSpread2({}, options), {}, {
        currentVersion: version
      });
    };
  }
  function migrate(options, opts) {
    var fns = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
    /* If we are already at the target version, return the data as is.
     * AKA stop the migration to the target version.
     * eg. if we wanted to migrate to v3 and we're there, we don't need to migrate to v3.
     * if we don't update the version to a higher one, next migrations will ignore
     * the data, leaving us with the desired version.
     */
    if (options.currentVersion === options.targetVersion) {
      return options;
    }

    /* If the migration does not match the version of the data, return the data as is.
     * AKA skip applying migrations if data does not match the version we're looking for.
     * eg if the data is at version 1, and the migration is v2->v3, skip.
     * read the note above to see a the use case for this.
     */
    if (options.currentVersion !== opts.migrateFrom) {
      return options;
    }
    return asyncPipeline.apply(void 0, _toConsumableArray(fns).concat([updateVersion(opts.migrateTo)]))(options);
  }

  /** Returns a unique string id. The counter is per bundle, so ids from two bundles can collide. */
  var count = 0;
  var generateId = function generateId() {
    return String(new Date().getTime() + count++);
  };

  var createResource = function createResource(mediaUrl, type) {
    var id = generateId();
    return {
      id: id,
      resource: {
        id: id,
        source: 'picsart',
        location: mediaUrl,
        type: type
      }
    };
  };

  var V4SendMessage = /*#__PURE__*/function (V4SendMessage) {
    V4SendMessage["select"] = "select";
    V4SendMessage["apply"] = "apply-res";
    return V4SendMessage;
  }({});
  var V4ReceiveMessage = /*#__PURE__*/function (V4ReceiveMessage) {
    V4ReceiveMessage["apply"] = "apply";
    V4ReceiveMessage["configs"] = "configs";
    V4ReceiveMessage["interaction"] = "interaction";
    V4ReceiveMessage["bootstrapEditing"] = "bootstrap-editing";
    V4ReceiveMessage["bootstrapContent"] = "bootstrap-content";
    V4ReceiveMessage["bootstrapPublishing"] = "bootstrap-publishing";
    return V4ReceiveMessage;
  }({});

  // Historical alias — v5 protocol used IUserInfo which was renamed to IContextUser in types v7

  var V5ReceiveMessages = /*#__PURE__*/function (V5ReceiveMessages) {
    V5ReceiveMessages["openFileChooserResponse"] = "chooser-res";
    V5ReceiveMessages["refreshTokenResponse"] = "refresh-token-res";
    V5ReceiveMessages["remoteSettingsResponse"] = "remote-settings-res";
    V5ReceiveMessages["fetchAlbumsResponse"] = "fetch-media-albums-res";
    V5ReceiveMessages["fetchMediaAssetsResponse"] = "fetch-media-assets-res";
    V5ReceiveMessages["requestPermissionResponse"] = "request-permission-res";
    V5ReceiveMessages["generateResultImageResponse"] = "generate-result-image-res";
    return V5ReceiveMessages;
  }({});

  var SendMessages = /*#__PURE__*/function (SendMessages) {
    SendMessages["error"] = "error";
    SendMessages["share"] = "share";
    SendMessages["ready"] = "ready";
    SendMessages["dialog"] = "dialog";
    SendMessages["close"] = "close-res";
    SendMessages["overlay"] = "overlay";
    SendMessages["notifier"] = "notifier";
    SendMessages["redirect"] = "redirect";
    SendMessages["navigate"] = "navigate";
    SendMessages["analytics"] = "analytics";
    SendMessages["download"] = "download";
    SendMessages["downloadFile"] = "export";
    SendMessages["saveState"] = "save-state";
    SendMessages["openFileChooser"] = "chooser";
    SendMessages["configureUi"] = "configure-ui";
    SendMessages["syncContext"] = "sync-context";
    SendMessages["refreshToken"] = "refresh-token";
    SendMessages["customEvent"] = "custom-event-res";
    SendMessages["resolveMessage"] = "resolve-message";
    SendMessages["zoomIntoLayers"] = "zoom-into-layers";
    SendMessages["fetchAlbums"] = "fetch-media-albums";
    SendMessages["getRemoteSettings"] = "remote-settings";
    SendMessages["fetchMediaAssets"] = "fetch-media-assets";
    SendMessages["requestPermission"] = "request-permission";
    SendMessages["showOverlay"] = "show-overlay";
    SendMessages["generateResultVideo"] = "generate-result-video";
    SendMessages["redirectToPackageId"] = "redirect-to-package-id";
    SendMessages["generateResultImage"] = "generate-result-image";
    SendMessages["calculateTextLayerSizes"] = "calculate-text-layer-sizes";
    SendMessages["calculateTextSizes"] = "calculate-text-sizes";
    SendMessages["requestPlatformBootstrap"] = "request-platform-bootstrap";
    SendMessages["forwardToParent"] = "forward-to-parent";
    SendMessages["getPulseTrackingState"] = "get-pulse-tracking-state";
    SendMessages["drag"] = "drag";
    SendMessages["getVisibleAreaInfo"] = "get-visible-area-info";
    SendMessages["undo"] = "undo";
    SendMessages["redo"] = "redo";
    SendMessages["openAuthScreen"] = "open-auth-screen";
    SendMessages["signout"] = "signout";
    SendMessages["openOfferScreen"] = "open-offer-screen";
    SendMessages["logError"] = "log-error";
    return SendMessages;
  }({});

  var ReceiveMessages = /*#__PURE__*/function (ReceiveMessages) {
    ReceiveMessages["close"] = "close";
    ReceiveMessages["resume"] = "resume";
    ReceiveMessages["bootstrap"] = "bootstrap";
    ReceiveMessages["deactivate"] = "deactivate";
    ReceiveMessages["gotoAction"] = "goto-action";
    ReceiveMessages["syncContext"] = "sync-context";
    ReceiveMessages["syncRequest"] = "sync-request";
    ReceiveMessages["customEvent"] = "custom-event";
    ReceiveMessages["redirectResponse"] = "redirect-res";
    ReceiveMessages["resolveMessage"] = "resolve-message";
    ReceiveMessages["visibilityChanged"] = "visibility-changed";
    return ReceiveMessages;
  }({});

  var DISPATCH_SHARED_STORAGE_CONFIG_KEY = 'DISPATCH_SHARED_STORAGE_CONFIG_KEY';
  _defineProperty({}, DISPATCH_SHARED_STORAGE_CONFIG_KEY, true);
  var searchParams = new URLSearchParams(window.location.search);
  var platformQuery = searchParams.get('platform');
  searchParams.get('child') === 'true';

  var normalizedUserAgent = window.navigator.userAgent.toLowerCase();
  var isAndroidDevice = /android/.test(normalizedUserAgent);
  var isAndroid = function isAndroid() {
    return isAndroidDevice && /; wv\)/.test(normalizedUserAgent) && window.top === window.self;
  };
  var isWindows = function isWindows() {
    var _window;
    return !!((_window = window) !== null && _window !== void 0 && (_window = _window.chrome) !== null && _window !== void 0 && _window.webview);
  };
  var isIOS = function isIOS() {
    var _window$webkit;
    return !!((_window$webkit = window['webkit']) !== null && _window$webkit !== void 0 && _window$webkit.messageHandlers.bridge) && window.top === window.self;
  };
  var isAndroidProtocol$1 = function isAndroidProtocol() {
    return platformQuery === 'android' || isAndroid();
  };
  var isWindowsProtocol = function isWindowsProtocol() {
    return platformQuery === 'windows' || isWindows();
  };
  var isIOSProtocol$1 = function isIOSProtocol() {
    return platformQuery === 'ios' || isIOS();
  };
  var isWebProtocol = function isWebProtocol() {
    return platformQuery === 'web';
  };

  var SUPPORTED_TRANSFERABLE_TYPES = [ImageBitmap];
  var isTransferable = function isTransferable(payload) {
    return SUPPORTED_TRANSFERABLE_TYPES.some(function (type) {
      return payload instanceof type;
    });
  };

  /** Walks an object and returns the transferable values in it, to pass to `postMessage`. Only `ImageBitmap` counts as transferable. */
  var _extractTransferables = function extractTransferables(payload) {
    var visited = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new Set();
    var transferables = [];
    if (payload == null || _typeof$1(payload) !== 'object' || visited.has(payload)) {
      return transferables;
    }
    visited.add(payload);
    if (isTransferable(payload)) return [payload];
    for (var _i = 0, _Object$values = Object.values(payload); _i < _Object$values.length; _i++) {
      var value = _Object$values[_i];
      if (value && _typeof$1(value) === 'object') {
        transferables.push.apply(transferables, _toConsumableArray(_extractTransferables(value, visited)));
      }
    }
    return transferables;
  };

  /** Same shape as `Promise.withResolvers`, which needs Safari 17.4+. Keep this file import-free. */
  function withResolvers() {
    var resolve;
    var reject;
    var promise = new Promise(function (res, rej) {
      resolve = res;
      reject = rej;
    });
    return {
      promise: promise,
      resolve: resolve,
      reject: reject
    };
  }

  // --- Transferable extraction ---

  var getTransferableObjects = function getTransferableObjects(message) {
    if (!message) return [];
    return _extractTransferables(message.payload);
  };

  // --- Platform senders ---

  var sendToWeb = function sendToWeb(data, transferables) {
    return window.parent.postMessage(data, '*', transferables);
  };
  var sendToIos = function sendToIos(data) {
    return window['webkit'].messageHandlers.bridge.postMessage(data);
  };
  var sendToWindows = function sendToWindows(data) {
    return window.chrome.webview.postMessage(data);
  };
  var sendToEmbeddedWeb = function sendToEmbeddedWeb(data, contextOptions) {
    var _contextOptions$pubsu;
    (_contextOptions$pubsu = contextOptions.pubsub) === null || _contextOptions$pubsu === void 0 || _contextOptions$pubsu.publishToPlatform(data);
  };

  // Simplified android send: inline MessageChannel port setup
  // The full SDK version imports from receive/platforms/android.ts which
  // pulls in mainHandler → migrationsLoader (circular dependency).
  var channel = new MessageChannel();
  var nativeJsPortTwo = channel.port2;
  var _withResolvers = withResolvers(),
    androidResolvePromise = _withResolvers.promise,
    resolveAndroid = _withResolvers.resolve;

  // Listen for port capture from Android WebView
  if (typeof window !== 'undefined') {
    window.addEventListener('message', function (event) {
      if (event.data === 'capturePort' && event.ports[0] !== null) {
        nativeJsPortTwo = event.ports[0];
        resolveAndroid();
      }
    });
  }
  var sendToAndroid = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data) {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return androidResolvePromise;
          case 1:
            nativeJsPortTwo.postMessage(data);
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function sendToAndroid(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  // --- Main sender ---

  var handleWebProtocol = function handleWebProtocol(message) {
    var transferableObjects = getTransferableObjects(message);
    transferableObjects.length === 0 ? sendToWeb(JSON.stringify(message)) : sendToWeb(message, transferableObjects);
  };
  var sendMessageStringToPlatform = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(message, contextOptions) {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!contextOptions.isEmbeddedWebProtocol) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2, sendToEmbeddedWeb(message, contextOptions));
          case 1:
            if (!isWebProtocol()) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2, handleWebProtocol(message));
          case 2:
            if (!isIOSProtocol$1()) {
              _context2.n = 3;
              break;
            }
            return _context2.a(2, sendToIos(JSON.stringify(message)));
          case 3:
            if (!isWindowsProtocol()) {
              _context2.n = 4;
              break;
            }
            return _context2.a(2, sendToWindows(JSON.stringify(message)));
          case 4:
            if (!isAndroidProtocol$1()) {
              _context2.n = 5;
              break;
            }
            return _context2.a(2, sendToAndroid(JSON.stringify(message)));
          case 5:
            return _context2.a(2, sendToWeb(JSON.stringify(message)));
        }
      }, _callee2);
    }));
    return function sendMessageStringToPlatform(_x2, _x3) {
      return _ref2.apply(this, arguments);
    };
  }();

  var isBootstrapAction = function isBootstrapAction(data) {
    return data.action === ReceiveMessages.bootstrap;
  };
  var isConfirmAction = function isConfirmAction(data) {
    return data.action === SendMessages.syncContext;
  };
  var isResolveMessageAction = function isResolveMessageAction(data) {
    return data.action === ReceiveMessages.resolveMessage;
  };
  var isGetRemoteSettingsAction = function isGetRemoteSettingsAction(data) {
    return data.action === SendMessages.getRemoteSettings;
  };
  var isRefreshTokenAction = function isRefreshTokenAction(data) {
    return data.action === SendMessages.refreshToken;
  };
  var isFetchAlbumsAction = function isFetchAlbumsAction(data) {
    return data.action === SendMessages.fetchAlbums;
  };
  var isFetchMediaAssetsAction = function isFetchMediaAssetsAction(data) {
    return data.action === SendMessages.fetchMediaAssets;
  };
  var isRequestPermissionAction = function isRequestPermissionAction(data) {
    return data.action === SendMessages.requestPermission;
  };
  var isGenerateResultImageAction = function isGenerateResultImageAction(data) {
    return data.action === SendMessages.generateResultImage;
  };
  var isOpenFileChooserAction = function isOpenFileChooserAction(data) {
    return data.action === SendMessages.openFileChooser;
  };
  var isStickerLayerData = function isStickerLayerData(data) {
    return data.type === 'sticker';
  };
  var isReceiveFileChooserResponseAction = function isReceiveFileChooserResponseAction(data) {
    return data.action === V5ReceiveMessages.openFileChooserResponse;
  };
  var isExportFilesAction = function isExportFilesAction(data) {
    return data.action === SendMessages.downloadFile;
  };
  var isSendDialogMessageAction = function isSendDialogMessageAction(data) {
    return data.action === SendMessages.dialog;
  };
  var isShowNotifierMessageAction = function isShowNotifierMessageAction(data) {
    return data.action === SendMessages.notifier;
  };
  var isOldConfirmAction = function isOldConfirmAction(data) {
    return data.action === V4SendMessage.apply || data.action === V4SendMessage.select;
  };
  var isResolvableAction = function isResolvableAction(data) {
    return typeof data.resolveId === 'string';
  };
  var isGenerateResultImageResponseAction = function isGenerateResultImageResponseAction(data) {
    return data.action === V5ReceiveMessages.generateResultImageResponse;
  };
  var isOpenFileChooserResponseAction = function isOpenFileChooserResponseAction(data) {
    return data.action === V5ReceiveMessages.openFileChooserResponse;
  };
  var isSyncContextAction = function isSyncContextAction(data) {
    return data.action === SendMessages.syncContext;
  };
  var isDownloadFileAction = function isDownloadFileAction(data) {
    return data.action === SendMessages.downloadFile;
  };
  var isConfigureUIAction = function isConfigureUIAction(data) {
    return data.action === SendMessages.configureUi;
  };
  var isRedirectToPackageIdAction = function isRedirectToPackageIdAction(data) {
    return data.action === SendMessages.redirectToPackageId;
  };

  var imageUrlToResource = function imageUrlToResource(options) {
    var data = options.data;
    if (isConfirmAction(data)) {
      var _data$payload$images;
      var resources = {};
      (_data$payload$images = data.payload.images) === null || _data$payload$images === void 0 || _data$payload$images.forEach(function (_ref) {
        var _data$payload$resourc;
        var layer = _ref.layer;
        if ((_data$payload$resourc = data.payload.resources) !== null && _data$payload$resourc !== void 0 && _data$payload$resourc[layer.url]) return;
        var _createResource = createResource(layer.url, 'photo'),
          id = _createResource.id,
          resource = _createResource.resource;
        resources[id] = resource;
        layer.url = id;
      });
      data.payload.resources = _objectSpread2(_objectSpread2({}, data.payload.resources), resources);
    }
    return options;
  };

  var resourceToImageUrl = function resourceToImageUrl(options) {
    var data = options.data;
    if (isBootstrapAction(data) || isReceiveFileChooserResponseAction(data) || isConfirmAction(data)) {
      var _data$payload$images;
      (_data$payload$images = data.payload.images) === null || _data$payload$images === void 0 || _data$payload$images.forEach(function (_ref) {
        var _data$payload$resourc;
        var layer = _ref.layer;
        layer.url = ((_data$payload$resourc = data.payload.resources) === null || _data$payload$resourc === void 0 ? void 0 : _data$payload$resourc[layer.url].location) || '';
      });
      delete data.payload.resources;
    }
    return options;
  };

  var storeKeys$6 = {
    bootstrapPayload: 'v5BootstrapPayload'
  };

  var getMiniappPackageIdAndVersion = function getMiniappPackageIdAndVersion(options) {
    var _options$contextOptio, _options$data$payload, _options$contextOptio2;
    var miniapp = (_options$contextOptio = options.contextOptions) === null || _options$contextOptio === void 0 ? void 0 : _options$contextOptio.internalContext.miniapp;
    var miniappFromPayload = (_options$data$payload = options.data.payload) === null || _options$data$payload === void 0 ? void 0 : _options$data$payload.miniapp;

    // NOTE:: we need to fake the 'contextOptions' object cause the migration script will run for the older
    // versions of the SDK and the 'contextOptions' object will not be provided.

    if (miniappFromPayload && (_options$contextOptio2 = options.contextOptions) !== null && _options$contextOptio2 !== void 0 && _options$contextOptio2.fakeContext) {
      options.contextOptions.internalContext = options.contextOptions.internalContext || {};
      options.contextOptions.internalContext.miniapp = miniappFromPayload;
    }
    return {
      miniappPackageId: (miniapp === null || miniapp === void 0 ? void 0 : miniapp.packageId) || (miniappFromPayload === null || miniappFromPayload === void 0 ? void 0 : miniappFromPayload.packageId),
      miniappVersion: (miniapp === null || miniapp === void 0 ? void 0 : miniapp.appVersion) || (miniappFromPayload === null || miniappFromPayload === void 0 ? void 0 : miniappFromPayload.appVersion)
    };
  };

  var typeMap = new Map([['Content', V4ReceiveMessage.bootstrapContent], ['Edit', V4ReceiveMessage.bootstrapEditing], ['Publish', V4ReceiveMessage.bootstrapPublishing]]);
  var receiveMessages$8 = function receiveMessages(options) {
    var needToStorePayload = isBootstrapAction(options.data) || isConfirmAction(options.data);
    var payload = options.data.payload;
    if (isBootstrapAction(options.data)) {
      var _options$data$payload;
      var changeTheVersion = Number(((_options$data$payload = options.data.payload.platformVersion) === null || _options$data$payload === void 0 ? void 0 : _options$data$payload.split('v')[1]) || 0) < 6;
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: changeTheVersion ? 'v5' : options.data.payload.platformVersion,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: changeTheVersion ? 'v5-v4' : options.data.payload.version
      });
      options.data.action = typeMap.get(payload.miniapp.extensions[0].type);
    }
    if (isConfirmAction(options.data)) {
      options.data.action = V4ReceiveMessage.configs;
    }
    if (needToStorePayload) {
      var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
        miniappVersion = _getMiniappPackageIdA.miniappVersion,
        miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: options.data.payload,
        key: storeKeys$6.bootstrapPayload
      });
    }
    return options;
  };

  var sendMessages = function sendMessages(options) {
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId,
      miniappVersion = _getMiniappPackageIdA.miniappVersion;
    var currentPayload = options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$6.bootstrapPayload
    });
    var data = options.data;
    if (isOldConfirmAction(data)) {
      var _data$payload$images, _data$payload$texts;
      var image = (_data$payload$images = data.payload.images) === null || _data$payload$images === void 0 ? void 0 : _data$payload$images[0];
      var text = (_data$payload$texts = data.payload.texts) === null || _data$payload$texts === void 0 ? void 0 : _data$payload$texts[0];
      var selectedLayerId =
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      data.action === DeprecatedSendMessage.apply ? currentPayload.selectedLayerIds[0] : generateId();
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      if (image) {
        image.layer.id = image.layer.id || selectedLayerId;
      }
      if (text) {
        text.layer.id = text.layer.id || selectedLayerId;
      }
      data.payload.selectedLayerIds = _toConsumableArray(currentPayload.selectedLayerIds);
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      if (data.action === DeprecatedSendMessage.select) {
        data.payload.images = _toConsumableArray(currentPayload.images);
        data.payload.texts = _toConsumableArray(currentPayload.texts);
        if (image) {
          data.payload.images.push(image);
        }
        if (text) {
          data.payload.texts.push(text);
        }
      } else {
        data.payload.images = currentPayload.images.map(function (item) {
          if (image && item.layer.id === (image === null || image === void 0 ? void 0 : image.layer.id)) return _objectSpread2(_objectSpread2(_objectSpread2({}, image), item), {}, {
            layer: _objectSpread2(_objectSpread2({}, item.layer), image.layer)
          });
          return item;
        });
        data.payload.texts = currentPayload.texts.map(function (item) {
          if (text && item.layer.id === (text === null || text === void 0 ? void 0 : text.layer.id)) return _objectSpread2(_objectSpread2(_objectSpread2({}, text), item), {}, {
            layer: _objectSpread2(_objectSpread2({}, item.layer), text.layer)
          });
          return item;
        });
      }
      data.payload.videos = [];
      data.action = SendMessages.syncContext;
    }
    return options;
  };

  var exportFiles$1 = function exportFiles(options) {
    if (isExportFilesAction(options.data)) {
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), (options.data.payload.images || []).reduce(function (acc, image) {
        var _createResource = createResource(image.layer.url, 'photo'),
          id = _createResource.id,
          resource = _createResource.resource;
        acc.images.push(_objectSpread2(_objectSpread2({}, image), {}, {
          layer: _objectSpread2(_objectSpread2({}, image.layer), {}, {
            url: id
          })
        }));
        acc.resources[id] = resource;
        return acc;
      }, {
        images: [],
        resources: {}
      }));
    }
    return options;
  };

  var isServerSupported = function isServerSupported() {
    return isIOS() || isAndroid() || isWindows();
  };

  var receiveProtocols = ['http://', 'https://'];
  var sendProtocols = ['http://', 'https://', 'blob:', 'data:'];
  var useLocalServer = function useLocalServer(url, from) {
    return (from ? receiveProtocols : sendProtocols).every(function (protocol) {
      return !url.startsWith(protocol);
    }) && isServerSupported();
  };
  var canStoredInLocalServer = function canStoredInLocalServer(url) {
    return isServerSupported() && sendProtocols.some(function (protocol) {
      return url.startsWith(protocol);
    });
  };

  /** Returns the part of a MIME type after the slash, for example `png` from `image/png`. Returns `undefined` for a string without a slash. */
  var getExtension = function getExtension(mimeType) {
    return mimeType.split('/')[1];
  };

  // NOTE:: here we are scheduling the out-coming requests, cause there is a limit of browser open tcp count
  // and all the parallel requests coming here must be put into schedule per threshold(maybe configured per browser).
  // The scheduler will try to pick more requests as far as the cycle provides any resolved promise
  var tcpLimit = 6;
  var scheduledQueue = [];
  var activeQueue = [];
  var _schedulerCheck = function schedulerCheck() {
    if (activeQueue.length <= tcpLimit && scheduledQueue.length) {
      var next = scheduledQueue.shift();
      if (next) {
        var promise = next();
        activeQueue.push(promise);
        promise.then(function () {
          activeQueue.splice(activeQueue.indexOf(promise), 1);
          _schedulerCheck();
        });
      }
    }
  };

  /** Wraps an async function so its calls run through a queue with a limit on parallel calls. The queue is per bundle, shared by every wrapped function. */
  var withScheduler = function withScheduler(executor) {
    return function () {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      return new Promise(function (resolve, reject) {
        scheduledQueue.push(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          var result, _t;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.p = _context.n) {
              case 0:
                _context.p = 0;
                _context.n = 1;
                return executor.apply(void 0, args);
              case 1:
                result = _context.v;
                resolve(result);
                _context.n = 3;
                break;
              case 2:
                _context.p = 2;
                _t = _context.v;
                reject(_t);
              case 3:
                return _context.a(2);
            }
          }, _callee, null, [[0, 2]]);
        })));
        _schedulerCheck();
      });
    };
  };

  var baseUrl = 'https://localhost:4000';
  var fileQuery = 'file';

  var setImage = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(filename, file) {
      var formData, response;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            formData = new FormData();
            formData.append('image', file, filename);
            _context.n = 1;
            return fetch("".concat(baseUrl, "/storage"), {
              method: 'POST',
              body: formData
            });
          case 1:
            response = _context.v;
            return _context.a(2, response.ok);
        }
      }, _callee);
    }));
    return function setImage(_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }();
  var setImage$1 = withScheduler(setImage);

  var createLocalServerUrl = function createLocalServerUrl(url) {
    return "".concat(baseUrl, "/storage?").concat(fileQuery, "=").concat(url);
  };
  var getImageUrl = function getImageUrl(url) {
    var from = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    return useLocalServer(url, from) ? createLocalServerUrl(url) : url;
  };

  var urlToLocalServer = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(url) {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            return _context2.a(2, fetch(url).then(function (resp) {
              return resp.blob();
            }).then(/*#__PURE__*/function () {
              var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(blob) {
                var filename;
                return _regenerator().w(function (_context) {
                  while (1) switch (_context.n) {
                    case 0:
                      filename = "".concat(generateId(), ".").concat(getExtension(blob.type));
                      _context.n = 1;
                      return setImage$1(filename, blob);
                    case 1:
                      return _context.a(2, filename);
                  }
                }, _callee);
              }));
              return function (_x2) {
                return _ref2.apply(this, arguments);
              };
            }()));
        }
      }, _callee2);
    }));
    return function urlToLocalServer(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var absoluteUrlToLocalServer = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(options) {
      var data;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            data = options.data;
            if (!isBootstrapAction(data)) {
              _context3.n = 1;
              break;
            }
            _context3.n = 1;
            return Promise.all((data.payload.images || []).map(function (image) {
              var layer = image.layer;
              var promises = [];
              if (canStoredInLocalServer(layer.url)) {
                promises.push(urlToLocalServer(layer.url).then(function (localUrl) {
                  return layer.url === localUrl;
                }));
              }
              if (layer.maskUrl && canStoredInLocalServer(layer.maskUrl)) {
                promises.push(urlToLocalServer(layer.maskUrl).then(function (localUrl) {
                  return layer.maskUrl === localUrl;
                }));
              }
              return Promise.all(promises);
            }));
          case 1:
            return _context3.a(2, options);
        }
      }, _callee3);
    }));
    return function absoluteUrlToLocalServer(_x3) {
      return _ref3.apply(this, arguments);
    };
  }();

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  function runV4ToV5Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v4',
      migrateTo: 'v5'
    }, [sendMessages, exportFiles$1, imageUrlToResource]);
  }

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  function runV5ToV4Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v5',
      migrateTo: 'v4'
    }, [resourceToImageUrl, absoluteUrlToLocalServer, receiveMessages$8]);
  }

  var defaultPoint = {
    x: 0.5,
    y: 0.5
  };
  var defaultFlipped = {
    horizontal: false,
    vertical: false
  };
  var defaultTransform = {
    position: defaultPoint,
    rotation: 0,
    scale: 1,
    aspect_scale: 1,
    scale_type: 'fit',
    flipped: defaultFlipped,
    position_space: 'self'
  };
  var defaultPattern = {
    opacity: 0
  };
  var defaultMask = {
    manual: false,
    inverted: false,
    shapes: []
  };
  var defaultStroke = {
    pattern: defaultPattern,
    width: 0,
    linecap: 'butt',
    linejoin: 'round'
  };
  var defaultImageLayerParams = {
    photo: '',
    transform: defaultTransform,
    opacity: 100,
    blendmode: 'normal',
    stroke: defaultStroke
  };
  var defaultStickerParams = {
    sticker: '',
    transform: defaultTransform,
    opacity: 100,
    blendmode: 'normal',
    stroke: defaultStroke
  };
  var defaultTextLayerParams = {
    text: '',
    lines: [],
    alignment: 'center',
    letter_spacing: 1,
    line_spacing: 1,
    bend: 0,
    fill: defaultPattern,
    opacity: 100,
    transform: defaultTransform,
    blendmode: 'normal',
    format: [],
    perspective_points: []
  };

  var storeKeys$5 = {
    bootstrapPayload: 'v6BootstrapPayload'
  };

  function isV5Sticker(image, currentPayload) {
    if (currentPayload.stickers) {
      return currentPayload.stickers.some(function (sticker) {
        return sticker.uuid === image.layer.id;
      });
    } else {
      return false;
    }
  }
  function toReplayV2(options) {
    var _options$data$payload, _options$data$payload2, _options$data$payload3, _options$data$payload5;
    if (!isConfirmAction(options.data)) return options;
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId,
      miniappVersion = _getMiniappPackageIdA.miniappVersion;
    var currentPayload = options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$5.bootstrapPayload
    });
    var images = [];
    var stickers = [];
    (_options$data$payload = options.data.payload.images) === null || _options$data$payload === void 0 || _options$data$payload.forEach(function (image) {
      var isSticker = isV5Sticker(image, currentPayload);
      if (isSticker) {
        var _currentPayload$stick, _existingLayer$settin, _existingLayer$settin2;
        var existingLayer = (_currentPayload$stick = currentPayload.stickers) === null || _currentPayload$stick === void 0 ? void 0 : _currentPayload$stick.find(function (_ref) {
          var uuid = _ref.uuid;
          return uuid === image.layer.id;
        });
        var haveChanges = (existingLayer === null || existingLayer === void 0 || (_existingLayer$settin = existingLayer.settings) === null || _existingLayer$settin === void 0 ? void 0 : _existingLayer$settin.sticker) !== image.layer.url || (existingLayer === null || existingLayer === void 0 || (_existingLayer$settin2 = existingLayer.settings) === null || _existingLayer$settin2 === void 0 || (_existingLayer$settin2 = _existingLayer$settin2.mask) === null || _existingLayer$settin2 === void 0 ? void 0 : _existingLayer$settin2.mask) !== image.layer.maskUrl;
        stickers.push({
          uuid: image.layer.id,
          type: 'sticker',
          settings: _objectSpread2(_objectSpread2({}, (existingLayer === null || existingLayer === void 0 ? void 0 : existingLayer.settings) || defaultStickerParams), {}, {
            sticker: image.layer.url,
            mask: _objectSpread2(_objectSpread2({}, defaultMask), {}, {
              mask: image.layer.maskUrl
            })
          }),
          meta: _objectSpread2(_objectSpread2({}, (existingLayer === null || existingLayer === void 0 ? void 0 : existingLayer.meta) || {}), haveChanges && {
            miniappPackageId: currentPayload.miniapp.packageId
          })
        });
      } else {
        var _currentPayload$image, _existingLayer$settin3, _existingLayer$settin4;
        var _existingLayer = (_currentPayload$image = currentPayload.images) === null || _currentPayload$image === void 0 ? void 0 : _currentPayload$image.find(function (_ref2) {
          var uuid = _ref2.uuid;
          return uuid === image.layer.id;
        });
        var _haveChanges = (_existingLayer === null || _existingLayer === void 0 || (_existingLayer$settin3 = _existingLayer.settings) === null || _existingLayer$settin3 === void 0 ? void 0 : _existingLayer$settin3.photo) !== image.layer.url || (_existingLayer === null || _existingLayer === void 0 || (_existingLayer$settin4 = _existingLayer.settings) === null || _existingLayer$settin4 === void 0 || (_existingLayer$settin4 = _existingLayer$settin4.mask) === null || _existingLayer$settin4 === void 0 ? void 0 : _existingLayer$settin4.mask) !== image.layer.maskUrl;
        images.push({
          uuid: image.layer.id,
          type: 'photo',
          settings: _objectSpread2(_objectSpread2({}, (_existingLayer === null || _existingLayer === void 0 ? void 0 : _existingLayer.settings) || defaultImageLayerParams), {}, {
            photo: image.layer.url,
            mask: _objectSpread2(_objectSpread2({}, defaultMask), {}, {
              mask: image.layer.maskUrl
            })
          }),
          meta: _objectSpread2(_objectSpread2({}, (_existingLayer === null || _existingLayer === void 0 ? void 0 : _existingLayer.meta) || {}), _haveChanges && {
            miniappPackageId: currentPayload.miniapp.packageId
          })
        });
      }
    });
    var texts = (_options$data$payload2 = options.data.payload.texts) === null || _options$data$payload2 === void 0 ? void 0 : _options$data$payload2.map(function (text) {
      var _currentPayload$texts, _exitingLayer$setting, _exitingLayer$setting2;
      var exitingLayer = (_currentPayload$texts = currentPayload.texts) === null || _currentPayload$texts === void 0 ? void 0 : _currentPayload$texts.find(function (_ref3) {
        var uuid = _ref3.uuid;
        return uuid === text.layer.id;
      });
      var hasTextLayerChanged = (exitingLayer === null || exitingLayer === void 0 || (_exitingLayer$setting = exitingLayer.settings) === null || _exitingLayer$setting === void 0 ? void 0 : _exitingLayer$setting.text) !== text.layer.text || (exitingLayer === null || exitingLayer === void 0 || (_exitingLayer$setting2 = exitingLayer.settings) === null || _exitingLayer$setting2 === void 0 ? void 0 : _exitingLayer$setting2.font) !== text.layer.font;
      return {
        uuid: text.layer.id,
        type: 'text',
        meta: _objectSpread2(_objectSpread2({}, (exitingLayer === null || exitingLayer === void 0 ? void 0 : exitingLayer.meta) || {}), hasTextLayerChanged && {
          miniappPackageId: currentPayload.miniapp.packageId
        }),
        settings: _objectSpread2(_objectSpread2({}, (exitingLayer === null || exitingLayer === void 0 ? void 0 : exitingLayer.settings) || defaultTextLayerParams), {}, {
          text: text.layer.text,
          font: text.layer.font
        })
      };
    });
    (_options$data$payload3 = options.data.payload.texts) === null || _options$data$payload3 === void 0 || _options$data$payload3.forEach(function (text) {
      var _options$data$payload4;
      var resourceId = text.layer.font || '';
      var resource = (_options$data$payload4 = options.data.payload.resources) === null || _options$data$payload4 === void 0 ? void 0 : _options$data$payload4[resourceId];
      if (resource) {
        resource.type = 'font';
      }
    });
    (_options$data$payload5 = options.data.payload.images) === null || _options$data$payload5 === void 0 || _options$data$payload5.forEach(function (image) {
      var _options$data$payload6;
      var resourceId = image.layer.url || '';
      var resource = (_options$data$payload6 = options.data.payload.resources) === null || _options$data$payload6 === void 0 ? void 0 : _options$data$payload6[resourceId];
      if (resource) {
        resource.type = 'photo';
      }
    });
    Object.values(options.data.payload.resources || {}).forEach(function (resource) {
      resource.type = resource.type || '';
    });
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    options.data.payload.images = images;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    options.data.payload.texts = texts;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    options.data.payload.stickers = stickers;
    // NOTE:: this is required for keeping the shape of the payload
    options.data.payload.resources = options.data.payload.resources || {};
    options.data.payload.selectedLayerIds = options.data.payload.selectedLayerIds || [];
    options.data.payload.shapes = options.data.payload.shapes || [];
    options.data.payload.videos = options.data.payload.videos || [];
    return options;
  }

  // V5 miniapps SDK code uses mime type to determine the extension of the image while uploading to local server
  // it means without this code snippet, the image will be uploaded with .jpeg extension
  var getImageMimeType = function getImageMimeType(image, options) {
    var resourceId = isStickerLayerData(image) ? image.settings.sticker : image.settings.photo;
    var resources = options.data.payload.resources;
    if (resources && resources[resourceId] && resources[resourceId].location) {
      var location = resources[resourceId].location;
      var extension = location.split('.').pop();

      // only two types of image were supported
      if ((extension === null || extension === void 0 ? void 0 : extension.toLocaleLowerCase()) === 'png') {
        return 'image/png';
      } else {
        return 'image/jpeg';
      }
    }
    return 'image/jpeg';
  };

  function fromReplayV2(options) {
    var _ref, _options$data$payload;
    var images = (_ref = [].concat(_toConsumableArray(options.data.payload.images || []), _toConsumableArray(options.data.payload.stickers || []))) === null || _ref === void 0 ? void 0 : _ref.map(function (image) {
      var _image$settings$mask;
      var result = {
        layer: {
          id: image.uuid,
          url: isStickerLayerData(image) ? image.settings.sticker : image.settings.photo
        },
        mimeType: getImageMimeType(image, options)
      };
      if ((_image$settings$mask = image.settings.mask) !== null && _image$settings$mask !== void 0 && _image$settings$mask.mask) {
        result.layer.maskUrl = image.settings.mask.mask;
      }
      return result;
    });
    var texts = (_options$data$payload = options.data.payload.texts) === null || _options$data$payload === void 0 ? void 0 : _options$data$payload.map(function (text) {
      return {
        layer: {
          text: text.settings.text,
          font: text.settings.font,
          id: text.uuid,
          fontFamily: ''
        },
        mimeType: 'text/plain'
      };
    });
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    options.data.payload.images = images;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    options.data.payload.texts = texts;
    return options;
  }

  function fileChooserMaxCount(options) {
    if (options.data.action === SendMessages.openFileChooser) {
      options.data.payload.maxCount = options.data.payload.multiSelectEnabled ? 10 : 1;
    }
    return options;
  }

  function receiveMessages$7(options) {
    var needToStorePayload = isBootstrapAction(options.data) || isConfirmAction(options.data);
    if (isBootstrapAction(options.data)) {
      // NOTE: this needed only for v4, should be removed with v5-v4 migrations
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: 'v6',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: 'v6-v5'
      });
    }
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    if (needToStorePayload) {
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: _objectSpread2(_objectSpread2({}, options.getPayloadPerMiniapp({
          packageId: miniappPackageId,
          version: miniappVersion,
          key: storeKeys$5.bootstrapPayload
        }) || {}), JSON.parse(JSON.stringify(options.data.payload))),
        key: storeKeys$5.bootstrapPayload
      });
    }
    options.data.payload = _objectSpread2(_objectSpread2({}, options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$5.bootstrapPayload
    }) || {}), options.data.payload);
    return options;
  }

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  function runV5ToV6Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v5',
      migrateTo: 'v6'
    }, [fileChooserMaxCount, toReplayV2]);
  }

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  function runV6ToV5Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v6',
      migrateTo: 'v5'
    }, [receiveMessages$7, fromReplayV2]);
  }

  var storeKeys$4 = {
    bootstrapPayload: 'v7BootstrapPayload'
  };

  function receiveMessages$6(options) {
    var needToStorePayload = isBootstrapAction(options.data) || isConfirmAction(options.data);
    if (isBootstrapAction(options.data)) {
      // NOTE: this needed only for v4, should be removed with v5-v4 migrations
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: 'v7',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: 'v7-v6'
      });
    }
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    if (needToStorePayload) {
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: _objectSpread2(_objectSpread2({}, options.getPayloadPerMiniapp({
          packageId: miniappPackageId,
          version: miniappVersion,
          key: storeKeys$4.bootstrapPayload
        }) || {}), JSON.parse(JSON.stringify(options.data.payload))),
        key: storeKeys$4.bootstrapPayload
      });
    }
    options.data.payload = _objectSpread2(_objectSpread2({}, options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$4.bootstrapPayload
    }) || {}), options.data.payload);
    return options;
  }

  function fromReplayV2Video(options) {
    var _ref;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    options.data.payload.videos = (_ref = options.data.payload.videos || []) === null || _ref === void 0 ? void 0 : _ref.map(function (video) {
      return _objectSpread2(_objectSpread2({}, video), {}, {
        settings: _objectSpread2(_objectSpread2({}, video.settings), {}, {
          url: video.settings.video
        }),
        mimeType: 'video/mp4'
      });
    });
    return options;
  }

  var defaultVideoLayerParams = {
    video: '',
    transform: defaultTransform,
    blendmode: 'normal',
    visible: true,
    start_time: 0,
    duration: -1,
    trim_start: 0,
    trim_end: -1,
    volume: 100
  };

  function toReplayV2Video(options) {
    var _options$data$payload;
    if (!isConfirmAction(options.data)) return options;
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    var currentPayload = options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$4.bootstrapPayload
    });
    var videos = [];
    (_options$data$payload = options.data.payload.videos) === null || _options$data$payload === void 0 || _options$data$payload.forEach(function (video) {
      var _currentPayload$video, _existingLayer$settin;
      var existingLayer = (_currentPayload$video = currentPayload.videos) === null || _currentPayload$video === void 0 ? void 0 : _currentPayload$video.find(function (_ref) {
        var uuid = _ref.uuid;
        return uuid === video.uuid;
      });
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      var haveChanges = (existingLayer === null || existingLayer === void 0 || (_existingLayer$settin = existingLayer.settings) === null || _existingLayer$settin === void 0 ? void 0 : _existingLayer$settin.video) !== video.settings.url;
      videos.push(_objectSpread2(_objectSpread2({}, video), {}, {
        settings: _objectSpread2(_objectSpread2({}, (existingLayer === null || existingLayer === void 0 ? void 0 : existingLayer.settings) || defaultVideoLayerParams), {}, {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          video: video.settings.url
        }),
        meta: _objectSpread2(_objectSpread2({}, (existingLayer === null || existingLayer === void 0 ? void 0 : existingLayer.meta) || {}), haveChanges && {
          miniappPackageId: currentPayload.miniapp.packageId
        })
      }));
    });
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
          videos: videos
        })
      })
    });
  }

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  function runV6ToV7Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v6',
      migrateTo: 'v7'
    }, [toReplayV2Video]);
  }

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  function runV7ToV6Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v7',
      migrateTo: 'v6'
    }, [receiveMessages$6, fromReplayV2Video]);
  }

  function generateResultImageResponse(options) {
    if (!isGenerateResultImageResponseAction(options.data)) return options;
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
          location: getImageUrl(options.data.payload.resource.location),
          type: options.data.payload.resource.type,
          id: options.data.payload.resource.id,
          source: 'user_generated'
        })
      })
    });
  }

  var storeKeys$3 = {
    bootstrapPayload: 'v8BootstrapPayload',
    dialogResolveIds: 'v8DialogResolveIds'
  };

  function receiveMessages$5(options) {
    var needToStorePayload = isBootstrapAction(options.data) || isConfirmAction(options.data);
    if (isBootstrapAction(options.data)) {
      // NOTE: this needed only for v4, should be removed with v5-v4 migrations
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: 'v8',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: 'v8-v7'
      });
    }
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    if (needToStorePayload) {
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: _objectSpread2(_objectSpread2({}, options.getPayloadPerMiniapp({
          packageId: miniappPackageId,
          version: miniappVersion,
          key: storeKeys$3.bootstrapPayload
        }) || {}), JSON.parse(JSON.stringify(options.data.payload))),
        key: storeKeys$3.bootstrapPayload
      });
    }
    //TODO do not update payload with full context
    // options.data.payload = {
    // ...(options.getPayloadPerMiniapp({
    //     packageId: miniappPackageId,
    //     version: miniappVersion,
    //     key: storeKeys.bootstrapPayload,
    //   }) || {}),
    //   ...options.data.payload,
    // };

    // Automatically respond to unsupported resolvable messages.
    if (isResolvableAction(options.data)) {
      sendMessageStringToPlatform({
        action: SendMessages.resolveMessage,
        resolveId: options.data.resolveId,
        payload: {},
        sid: options.data.sid
      }, options.contextOptions);
    }
    return options;
  }

  function exportFiles(options) {
    if (!isExportFilesAction(options.data)) return options;
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: {
          layers: Object.values(options.data.payload.resources || {}).map(function (resource) {
            return {
              props: {
                image: {
                  value: {
                    location: resource.location
                  }
                }
              },
              uuid: resource.id,
              type: 'image',
              name: 'photo',
              locked: false,
              mediaType: 'photo',
              renderer: {
                packageId: 'system.image',
                version: '1.0.0'
              },
              meta: {}
            };
          })
        }
      })
    });
  }

  function sendDialogMessage(options) {
    if (!isSendDialogMessageAction(options.data)) return options;
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    var dialogResolveIds = options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$3.dialogResolveIds
    }) || [];
    options.storePayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      payload: [].concat(_toConsumableArray(dialogResolveIds), [options.data.resolveId]),
      key: storeKeys$3.dialogResolveIds
    });
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: {
          title: options.data.payload.title,
          description: options.data.payload.description,
          primaryText: options.data.payload.buttons[0].text,
          secondaryText: options.data.payload.buttons[1].text
        }
      })
    });
  }

  var e$2 = Symbol["for"]("immer-nothing"),
    t$2 = Symbol["for"]("immer-draftable"),
    r$2 = Symbol["for"]("immer-state");
  function n$1(e) {
    throw new Error("[Immer] minified error nr: ".concat(e, ". Full error at: https://bit.ly/3cXEKWf"));
  }
  var o$2 = Object.getPrototypeOf;
  function i$2(e) {
    return !!e && !!e[r$2];
  }
  function s$2(e) {
    var _e$constructor;
    return !!e && (l$2(e) || Array.isArray(e) || !!e[t$2] || !!((_e$constructor = e.constructor) !== null && _e$constructor !== void 0 && _e$constructor[t$2]) || m$2(e) || y$2(e));
  }
  var c$2 = Object.prototype.constructor.toString();
  function l$2(e) {
    if (!e || "object" != _typeof$1(e)) return false;
    var t = o$2(e);
    if (null === t) return true;
    var r = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
    return r === Object || "function" == typeof r && Function.toString.call(r) === c$2;
  }
  function d$2(e, t) {
    0 === u$2(e) ? Object.entries(e).forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        r = _ref2[0],
        a = _ref2[1];
      t(r, a, e);
    }) : e.forEach(function (r, a) {
      return t(a, r, e);
    });
  }
  function u$2(e) {
    var t = e[r$2];
    return t ? t.type_ : Array.isArray(e) ? 1 : m$2(e) ? 2 : y$2(e) ? 3 : 0;
  }
  function p$2(e, t) {
    return 2 === u$2(e) ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
  }
  function f$2(e, t, r) {
    var a = u$2(e);
    2 === a ? e.set(t, r) : 3 === a ? e.add(r) : e[t] = r;
  }
  function m$2(e) {
    return e instanceof Map;
  }
  function y$2(e) {
    return e instanceof Set;
  }
  function h$2(e) {
    return e.copy_ || e.base_;
  }
  function _$2(e, t) {
    if (m$2(e)) return new Map(e);
    if (y$2(e)) return new Set(e);
    if (Array.isArray(e)) return Array.prototype.slice.call(e);
    if (!t && l$2(e)) {
      if (!o$2(e)) {
        var _t2 = Object.create(null);
        return Object.assign(_t2, e);
      }
      return _objectSpread2({}, e);
    }
    var a = Object.getOwnPropertyDescriptors(e);
    delete a[r$2];
    var n = Reflect.ownKeys(a);
    for (var _t3 = 0; _t3 < n.length; _t3++) {
      var _r2 = n[_t3],
        _o = a[_r2];
      false === _o.writable && (_o.writable = true, _o.configurable = true), (_o.get || _o.set) && (a[_r2] = {
        configurable: true,
        writable: true,
        enumerable: _o.enumerable,
        value: e[_r2]
      });
    }
    return Object.create(o$2(e), a);
  }
  function b$2(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    return g$2(e) || i$2(e) || !s$2(e) || (u$2(e) > 1 && (e.set = e.add = e.clear = e["delete"] = v$2), Object.freeze(e), t && d$2(e, function (e, t) {
      return b$2(t, true);
    })), e;
  }
  function v$2() {
    n$1(2);
  }
  function g$2(e) {
    return Object.isFrozen(e);
  }
  var x$2,
    k$2 = {};
  function w$2(e) {
    var t = k$2[e];
    return t || n$1(0), t;
  }
  function O$2() {
    return x$2;
  }
  function j$2(e, t) {
    t && (w$2("Patches"), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
  }
  function S$2(e) {
    P$2(e), e.drafts_.forEach(E$2), e.drafts_ = null;
  }
  function P$2(e) {
    e === x$2 && (x$2 = e.parent_);
  }
  function T$2(e) {
    return x$2 = {
      drafts_: [],
      parent_: x$2,
      immer_: e,
      canAutoFreeze_: true,
      unfinalizedDrafts_: 0
    };
  }
  function E$2(e) {
    var t = e[r$2];
    0 === t.type_ || 1 === t.type_ ? t.revoke_() : t.revoked_ = true;
  }
  function z$2(t, a) {
    a.unfinalizedDrafts_ = a.drafts_.length;
    var o = a.drafts_[0];
    return void 0 !== t && t !== o ? (o[r$2].modified_ && (S$2(a), n$1(4)), s$2(t) && (t = D$2(a, t), a.parent_ || I$2(a, t)), a.patches_ && w$2("Patches").generateReplacementPatches_(o[r$2].base_, t, a.patches_, a.inversePatches_)) : t = D$2(a, o, []), S$2(a), a.patches_ && a.patchListener_(a.patches_, a.inversePatches_), t !== e$2 ? t : void 0;
  }
  function D$2(e, t, a) {
    if (g$2(t)) return t;
    var n = t[r$2];
    if (!n) return d$2(t, function (r, o) {
      return M$2(e, n, t, r, o, a);
    }), t;
    if (n.scope_ !== e) return t;
    if (!n.modified_) return I$2(e, n.base_, true), n.base_;
    if (!n.finalized_) {
      n.finalized_ = true, n.scope_.unfinalizedDrafts_--;
      var _t4 = n.copy_;
      var _r3 = _t4,
        _o2 = false;
      3 === n.type_ && (_r3 = new Set(_t4), _t4.clear(), _o2 = true), d$2(_r3, function (r, i) {
        return M$2(e, n, _t4, r, i, a, _o2);
      }), I$2(e, _t4, false), a && e.patches_ && w$2("Patches").generatePatches_(n, a, e.patches_, e.inversePatches_);
    }
    return n.copy_;
  }
  function M$2(e, t, r, a, o, c, l) {
    if (i$2(o)) {
      var _n2 = D$2(e, o, c && t && 3 !== t.type_ && !p$2(t.assigned_, a) ? c.concat(a) : void 0);
      if (f$2(r, a, _n2), !i$2(_n2)) return;
      e.canAutoFreeze_ = false;
    } else l && r.add(o);
    if (s$2(o) && !g$2(o)) {
      if (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1) return;
      D$2(e, o), t && t.scope_.parent_ || I$2(e, o);
    }
  }
  function I$2(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && b$2(t, r);
  }
  var N$2 = {
      get: function get(e, t) {
        if (t === r$2) return e;
        var a = h$2(e);
        if (!p$2(a, t)) return function (e, t, r, _a$get) {
          var a = L$2(t, r);
          return a ? "value" in a ? a.value : (_a$get = a.get) === null || _a$get === void 0 ? void 0 : _a$get.call(e.draft_) : void 0;
        }(e, a, t);
        var n = a[t];
        return e.finalized_ || !s$2(n) ? n : n === A$2(e.base_, t) ? (U$2(e), e.copy_[t] = Y$2(n, e)) : n;
      },
      has: function has(e, t) {
        return t in h$2(e);
      },
      ownKeys: function ownKeys(e) {
        return Reflect.ownKeys(h$2(e));
      },
      set: function set(e, t, a) {
        var n = L$2(h$2(e), t);
        if (n !== null && n !== void 0 && n.set) return n.set.call(e.draft_, a), true;
        if (!e.modified_) {
          var _n3 = A$2(h$2(e), t),
            _s = _n3 === null || _n3 === void 0 ? void 0 : _n3[r$2];
          if (_s && _s.base_ === a) return e.copy_[t] = a, e.assigned_[t] = false, true;
          if (((o = a) === (i = _n3) ? 0 !== o || 1 / o == 1 / i : o != o && i != i) && (void 0 !== a || p$2(e.base_, t))) return true;
          U$2(e), X$2(e);
        }
        var o, i;
        return e.copy_[t] === a && (void 0 !== a || t in e.copy_) || Number.isNaN(a) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = a, e.assigned_[t] = true), true;
      },
      deleteProperty: function deleteProperty(e, t) {
        return void 0 !== A$2(e.base_, t) || t in e.base_ ? (e.assigned_[t] = false, U$2(e), X$2(e)) : delete e.assigned_[t], e.copy_ && delete e.copy_[t], true;
      },
      getOwnPropertyDescriptor: function getOwnPropertyDescriptor(e, t) {
        var r = h$2(e),
          a = Reflect.getOwnPropertyDescriptor(r, t);
        return a ? {
          writable: true,
          configurable: 1 !== e.type_ || "length" !== t,
          enumerable: a.enumerable,
          value: r[t]
        } : a;
      },
      defineProperty: function defineProperty() {
        n$1(11);
      },
      getPrototypeOf: function getPrototypeOf(e) {
        return o$2(e.base_);
      },
      setPrototypeOf: function setPrototypeOf() {
        n$1(12);
      }
    },
    F$2 = {};
  function A$2(e, t) {
    var a = e[r$2];
    return (a ? h$2(a) : e)[t];
  }
  function L$2(e, t) {
    if (!(t in e)) return;
    var r = o$2(e);
    for (; r;) {
      var _e2 = Object.getOwnPropertyDescriptor(r, t);
      if (_e2) return _e2;
      r = o$2(r);
    }
  }
  function X$2(e) {
    e.modified_ || (e.modified_ = true, e.parent_ && X$2(e.parent_));
  }
  function U$2(e) {
    e.copy_ || (e.copy_ = _$2(e.base_, e.scope_.immer_.useStrictShallowCopy_));
  }
  d$2(N$2, function (e, t) {
    F$2[e] = function () {
      return arguments[0] = arguments[0][0], t.apply(this, arguments);
    };
  }), F$2.deleteProperty = function (e, t) {
    return F$2.set.call(this, e, t, void 0);
  }, F$2.set = function (e, t, r) {
    return N$2.set.call(this, e[0], t, r, e[0]);
  };
  function Y$2(e, t) {
    var r = m$2(e) ? w$2("MapSet").proxyMap_(e, t) : y$2(e) ? w$2("MapSet").proxySet_(e, t) : function (e, t) {
      var r = Array.isArray(e),
        a = {
          type_: r ? 1 : 0,
          scope_: t ? t.scope_ : O$2(),
          modified_: false,
          finalized_: false,
          assigned_: {},
          parent_: t,
          base_: e,
          draft_: null,
          copy_: null,
          revoke_: null,
          isManual_: false
        };
      var n = a,
        o = N$2;
      r && (n = [a], o = F$2);
      var _Proxy$revocable = Proxy.revocable(n, o),
        i = _Proxy$revocable.revoke,
        s = _Proxy$revocable.proxy;
      return a.draft_ = s, a.revoke_ = i, s;
    }(e, t);
    return (t ? t.scope_ : O$2()).drafts_.push(r), r;
  }
  function C$2(e) {
    return i$2(e) || n$1(10), R$2(e);
  }
  function R$2(e) {
    if (!s$2(e) || g$2(e)) return e;
    var t = e[r$2];
    var a;
    if (t) {
      if (!t.modified_) return t.base_;
      t.finalized_ = true, a = _$2(e, t.scope_.immer_.useStrictShallowCopy_);
    } else a = _$2(e, true);
    return d$2(a, function (e, t) {
      f$2(a, e, R$2(t));
    }), t && (t.finalized_ = false), a;
  }
  var V$2 = new (/*#__PURE__*/function () {
      function _class(t) {
        var _this = this;
        _classCallCheck(this, _class);
        this.autoFreeze_ = true, this.useStrictShallowCopy_ = false, this.produce = function (t, r, a) {
          if ("function" == typeof t && "function" != typeof r) {
            var _e3 = r;
            r = t;
            var _a = _this;
            return function () {
              var _this2 = this;
              var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : _e3;
              for (var _len2 = arguments.length, n = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                n[_key2 - 1] = arguments[_key2];
              }
              return _a.produce(t, function (e) {
                var _r4;
                return (_r4 = r).call.apply(_r4, [_this2, e].concat(n));
              });
            };
          }
          var o;
          if ("function" != typeof r && n$1(6), void 0 !== a && "function" != typeof a && n$1(7), s$2(t)) {
            var _e4 = T$2(_this),
              _n4 = Y$2(t, void 0);
            var _i = true;
            try {
              o = r(_n4), _i = !1;
            } finally {
              _i ? S$2(_e4) : P$2(_e4);
            }
            return j$2(_e4, a), z$2(o, _e4);
          }
          if (!t || "object" != _typeof$1(t)) {
            if (o = r(t), void 0 === o && (o = t), o === e$2 && (o = void 0), _this.autoFreeze_ && b$2(o, true), a) {
              var _e5 = [],
                _r5 = [];
              w$2("Patches").generateReplacementPatches_(t, o, _e5, _r5), a(_e5, _r5);
            }
            return o;
          }
          n$1(1);
        }, this.produceWithPatches = function (e, t) {
          if ("function" == typeof e) return function (t) {
            for (var _len3 = arguments.length, r = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
              r[_key3 - 1] = arguments[_key3];
            }
            return _this.produceWithPatches(t, function (t) {
              return e.apply(void 0, [t].concat(r));
            });
          };
          var r, a;
          return [_this.produce(e, t, function (e, t) {
            r = e, a = t;
          }), r, a];
        }, "boolean" == typeof (t === null || t === void 0 ? void 0 : t.autoFreeze) && this.setAutoFreeze(t.autoFreeze), "boolean" == typeof (t === null || t === void 0 ? void 0 : t.useStrictShallowCopy) && this.setUseStrictShallowCopy(t.useStrictShallowCopy);
      }
      return _createClass(_class, [{
        key: "createDraft",
        value: function createDraft(e) {
          s$2(e) || n$1(8), i$2(e) && (e = C$2(e));
          var t = T$2(this),
            a = Y$2(e, void 0);
          return a[r$2].isManual_ = true, P$2(t), a;
        }
      }, {
        key: "finishDraft",
        value: function finishDraft(e, t) {
          var a = e && e[r$2];
          a && a.isManual_ || n$1(9);
          var o = a.scope_;
          return j$2(o, t), z$2(void 0, o);
        }
      }, {
        key: "setAutoFreeze",
        value: function setAutoFreeze(e) {
          this.autoFreeze_ = e;
        }
      }, {
        key: "setUseStrictShallowCopy",
        value: function setUseStrictShallowCopy(e) {
          this.useStrictShallowCopy_ = e;
        }
      }, {
        key: "applyPatches",
        value: function applyPatches(e, t) {
          var r;
          for (r = t.length - 1; r >= 0; r--) {
            var _a2 = t[r];
            if (0 === _a2.path.length && "replace" === _a2.op) {
              e = _a2.value;
              break;
            }
          }
          r > -1 && (t = t.slice(r + 1));
          var a = w$2("Patches").applyPatches_;
          return i$2(e) ? a(e, t) : this.produce(e, function (e) {
            return a(e, t);
          });
        }
      }]);
    }())(),
    $$2 = V$2.produce;
  V$2.produceWithPatches.bind(V$2);
  var K$2 = V$2.setAutoFreeze.bind(V$2);
  var W$2;
  V$2.setUseStrictShallowCopy.bind(V$2), V$2.applyPatches.bind(V$2), V$2.createDraft.bind(V$2), V$2.finishDraft.bind(V$2);
  var G$2 = new Uint8Array(16);
  function q$2() {
    if (!W$2 && (W$2 = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !W$2)) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    return W$2(G$2);
  }
  var H$2 = [];
  for (var _e6$1 = 0; _e6$1 < 256; ++_e6$1) H$2.push((_e6$1 + 256).toString(16).slice(1));
  var J$2 = {
    randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
  };
  function B$2(e, t, r) {
    if (J$2.randomUUID && !t && !e) return J$2.randomUUID();
    var a = (e = e || {}).random || (e.rng || q$2)();
    if (a[6] = 15 & a[6] | 64, a[8] = 63 & a[8] | 128, t) ;
    return function (e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return H$2[e[t + 0]] + H$2[e[t + 1]] + H$2[e[t + 2]] + H$2[e[t + 3]] + "-" + H$2[e[t + 4]] + H$2[e[t + 5]] + "-" + H$2[e[t + 6]] + H$2[e[t + 7]] + "-" + H$2[e[t + 8]] + H$2[e[t + 9]] + "-" + H$2[e[t + 10]] + H$2[e[t + 11]] + H$2[e[t + 12]] + H$2[e[t + 13]] + H$2[e[t + 14]] + H$2[e[t + 15]];
    }(a);
  }
  var Q$1 = 0,
    Z$2 = 0,
    ee$2 = 0,
    te$2 = "",
    re$2 = function re() {
      return {};
    },
    ae$1 = 1,
    ne$1 = 1,
    oe$1 = 1,
    ie$1 = function ie() {
      return [];
    },
    se$1 = 0,
    ce$1 = null,
    le$1 = false,
    de$1 = function de() {
      return [];
    },
    ue$1 = false,
    pe$1 = null,
    fe$1 = -1,
    me$1 = 0,
    ye$1 = 100,
    he$1 = function he() {
      return [];
    },
    _e$1 = function _e() {
      return [];
    },
    be$1 = 0,
    ve$1 = "center",
    ge$1 = null,
    xe$1 = "source-over",
    ke$1 = false,
    we$1 = 1,
    Oe$1 = false,
    je$1 = "system.text",
    Se$1 = "system.image",
    Pe$1 = "system.shape",
    Te$1 = "system.group",
    Ee$1 = "system.video",
    Me$1 = function Me(e) {
      return {
        packageId: e,
        version: "1.0.0"
      };
    },
    Ye$1 = 1e6,
    Ce$1 = function Ce(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le$1,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : re$2();
      return {
        value: "number" == typeof e ? Math.floor(e * Ye$1) / Ye$1 : e,
        locked: t,
        meta: r
      };
    },
    Re$1 = function Re(e) {
      var t = e.name,
        _e$meta = e.meta,
        r = _e$meta === void 0 ? re$2() : _e$meta,
        _e$uuid = e.uuid,
        a = _e$uuid === void 0 ? B$2() : _e$uuid,
        _e$locked = e.locked,
        n = _e$locked === void 0 ? le$1 : _e$locked,
        _e$renderer = e.renderer,
        o = _e$renderer === void 0 ? Me$1(Te$1) : _e$renderer,
        i = e.fallbackLayer,
        s = e.mediaType,
        _e$props = e.props,
        c = _e$props.width,
        l = _e$props.height,
        _e$props$x = _e$props.x,
        d = _e$props$x === void 0 ? Q$1 : _e$props$x,
        _e$props$y = _e$props.y,
        u = _e$props$y === void 0 ? Z$2 : _e$props$y,
        _e$props$scaleY = _e$props.scaleY,
        p = _e$props$scaleY === void 0 ? oe$1 : _e$props$scaleY,
        _e$props$hidden = _e$props.hidden,
        f = _e$props$hidden === void 0 ? ue$1 : _e$props$hidden,
        _e$props$scaleX = _e$props.scaleX,
        m = _e$props$scaleX === void 0 ? ne$1 : _e$props$scaleX,
        _e$props$opacity = _e$props.opacity,
        y = _e$props$opacity === void 0 ? ae$1 : _e$props$opacity,
        _e$props$rotation = _e$props.rotation,
        h = _e$props$rotation === void 0 ? se$1 : _e$props$rotation,
        _e$props$children = _e$props.children,
        _ = _e$props$children === void 0 ? de$1() : _e$props$children,
        _e$props$duration = _e$props.duration,
        b = _e$props$duration === void 0 ? fe$1 : _e$props$duration,
        _e$props$startTime = _e$props.startTime,
        v = _e$props$startTime === void 0 ? me$1 : _e$props$startTime,
        _e$props$animations = _e$props.animations,
        g = _e$props$animations === void 0 ? he$1() : _e$props$animations,
        _e$props$effects = _e$props.effects,
        x = _e$props$effects === void 0 ? _e$1() : _e$props$effects,
        _e$props$blendMode = _e$props.blendMode,
        k = _e$props$blendMode === void 0 ? xe$1 : _e$props$blendMode;
      return {
        uuid: a,
        name: t,
        meta: r,
        locked: n,
        type: "group",
        renderer: o,
        fallbackLayer: i,
        mediaType: s,
        props: {
          x: Ce$1(d),
          y: Ce$1(u),
          width: Ce$1(c),
          height: Ce$1(l),
          scaleY: Ce$1(p),
          scaleX: Ce$1(m),
          hidden: Ce$1(f),
          opacity: Ce$1(y),
          rotation: Ce$1(h),
          children: Ce$1(_),
          duration: Ce$1(b),
          startTime: Ce$1(v),
          blendMode: Ce$1(k),
          animations: Ce$1(g),
          effects: Ce$1(x)
        }
      };
    },
    Ve$1 = function Ve(e) {
      var t = e.name,
        _e$meta2 = e.meta,
        r = _e$meta2 === void 0 ? re$2() : _e$meta2,
        _e$uuid2 = e.uuid,
        a = _e$uuid2 === void 0 ? B$2() : _e$uuid2,
        _e$locked2 = e.locked,
        n = _e$locked2 === void 0 ? le$1 : _e$locked2,
        _e$renderer2 = e.renderer,
        o = _e$renderer2 === void 0 ? Me$1(Pe$1) : _e$renderer2,
        i = e.fallbackLayer,
        s = e.mediaType,
        _e$props2 = e.props,
        c = _e$props2.shape,
        l = _e$props2.width,
        d = _e$props2.height,
        _e$props2$x = _e$props2.x,
        u = _e$props2$x === void 0 ? Q$1 : _e$props2$x,
        _e$props2$y = _e$props2.y,
        p = _e$props2$y === void 0 ? Z$2 : _e$props2$y,
        _e$props2$paths = _e$props2.paths,
        f = _e$props2$paths === void 0 ? ie$1() : _e$props2$paths,
        _e$props2$scaleY = _e$props2.scaleY,
        m = _e$props2$scaleY === void 0 ? oe$1 : _e$props2$scaleY,
        _e$props2$stroke = _e$props2.stroke,
        y = _e$props2$stroke === void 0 ? ce$1 : _e$props2$stroke,
        _e$props2$scaleX = _e$props2.scaleX,
        h = _e$props2$scaleX === void 0 ? ne$1 : _e$props2$scaleX,
        _e$props2$hidden = _e$props2.hidden,
        _ = _e$props2$hidden === void 0 ? ue$1 : _e$props2$hidden,
        _e$props2$opacity = _e$props2.opacity,
        b = _e$props2$opacity === void 0 ? ae$1 : _e$props2$opacity,
        _e$props2$shadow = _e$props2.shadow,
        v = _e$props2$shadow === void 0 ? pe$1 : _e$props2$shadow,
        _e$props2$rotation = _e$props2.rotation,
        g = _e$props2$rotation === void 0 ? se$1 : _e$props2$rotation,
        _e$props2$duration = _e$props2.duration,
        x = _e$props2$duration === void 0 ? fe$1 : _e$props2$duration,
        _e$props2$startTime = _e$props2.startTime,
        k = _e$props2$startTime === void 0 ? me$1 : _e$props2$startTime,
        _e$props2$blendMode = _e$props2.blendMode,
        w = _e$props2$blendMode === void 0 ? xe$1 : _e$props2$blendMode,
        _e$props2$animations = _e$props2.animations,
        O = _e$props2$animations === void 0 ? he$1() : _e$props2$animations,
        _e$props2$effects = _e$props2.effects,
        j = _e$props2$effects === void 0 ? _e$1() : _e$props2$effects;
      return {
        uuid: a,
        name: t,
        meta: r,
        locked: n,
        type: "shape",
        renderer: o,
        fallbackLayer: i,
        mediaType: s,
        props: {
          x: Ce$1(u),
          y: Ce$1(p),
          width: Ce$1(l),
          shape: Ce$1(c),
          paths: Ce$1(f),
          stroke: Ce$1(y),
          scaleY: Ce$1(m),
          height: Ce$1(d),
          scaleX: Ce$1(h),
          hidden: Ce$1(_),
          shadow: Ce$1(v),
          opacity: Ce$1(b),
          rotation: Ce$1(g),
          duration: Ce$1(x),
          startTime: Ce$1(k),
          blendMode: Ce$1(w),
          animations: Ce$1(O),
          effects: Ce$1(j)
        }
      };
    },
    $e$1 = function $e(e) {
      var t = e.name,
        _e$meta3 = e.meta,
        r = _e$meta3 === void 0 ? re$2() : _e$meta3,
        _e$uuid3 = e.uuid,
        a = _e$uuid3 === void 0 ? B$2() : _e$uuid3,
        _e$locked3 = e.locked,
        n = _e$locked3 === void 0 ? le$1 : _e$locked3,
        _e$renderer3 = e.renderer,
        o = _e$renderer3 === void 0 ? Me$1(je$1) : _e$renderer3,
        i = e.fallbackLayer,
        s = e.mediaType,
        _e$props3 = e.props,
        c = _e$props3.font,
        l = _e$props3.width,
        d = _e$props3.ranges,
        _e$props3$y = _e$props3.y,
        u = _e$props3$y === void 0 ? Z$2 : _e$props3$y,
        _e$props3$x = _e$props3.x,
        p = _e$props3$x === void 0 ? Q$1 : _e$props3$x,
        _e$props3$bend = _e$props3.bend,
        f = _e$props3$bend === void 0 ? ee$2 : _e$props3$bend,
        _e$props3$path = _e$props3.path,
        m = _e$props3$path === void 0 ? te$2 : _e$props3$path,
        _e$props3$stroke = _e$props3.stroke,
        y = _e$props3$stroke === void 0 ? ce$1 : _e$props3$stroke,
        _e$props3$scaleY = _e$props3.scaleY,
        h = _e$props3$scaleY === void 0 ? oe$1 : _e$props3$scaleY,
        _e$props3$scaleX = _e$props3.scaleX,
        _ = _e$props3$scaleX === void 0 ? ne$1 : _e$props3$scaleX,
        _e$props3$hidden = _e$props3.hidden,
        b = _e$props3$hidden === void 0 ? ue$1 : _e$props3$hidden,
        _e$props3$opacity = _e$props3.opacity,
        v = _e$props3$opacity === void 0 ? ae$1 : _e$props3$opacity,
        _e$props3$shadow = _e$props3.shadow,
        g = _e$props3$shadow === void 0 ? pe$1 : _e$props3$shadow,
        _e$props3$rotation = _e$props3.rotation,
        x = _e$props3$rotation === void 0 ? se$1 : _e$props3$rotation,
        _e$props3$duration = _e$props3.duration,
        k = _e$props3$duration === void 0 ? fe$1 : _e$props3$duration,
        _e$props3$startTime = _e$props3.startTime,
        w = _e$props3$startTime === void 0 ? me$1 : _e$props3$startTime,
        _e$props3$alignment = _e$props3.alignment,
        O = _e$props3$alignment === void 0 ? ve$1 : _e$props3$alignment,
        _e$props3$blendMode = _e$props3.blendMode,
        j = _e$props3$blendMode === void 0 ? xe$1 : _e$props3$blendMode,
        _e$props3$lineHeight = _e$props3.lineHeight,
        S = _e$props3$lineHeight === void 0 ? ye$1 : _e$props3$lineHeight,
        _e$props3$letterSpaci = _e$props3.letterSpacing,
        P = _e$props3$letterSpaci === void 0 ? be$1 : _e$props3$letterSpaci,
        _e$props3$animations = _e$props3.animations,
        T = _e$props3$animations === void 0 ? he$1() : _e$props3$animations,
        _e$props3$effects = _e$props3.effects,
        E = _e$props3$effects === void 0 ? _e$1() : _e$props3$effects,
        _e$props3$perspective = _e$props3.perspectivePoints,
        z = _e$props3$perspective === void 0 ? ge$1 : _e$props3$perspective;
      return {
        uuid: a,
        name: t,
        meta: r,
        locked: n,
        type: "text",
        renderer: o,
        fallbackLayer: i,
        mediaType: s,
        props: {
          x: Ce$1(p),
          y: Ce$1(u),
          font: Ce$1(c),
          bend: Ce$1(f),
          path: Ce$1(m),
          width: Ce$1(l),
          stroke: Ce$1(y),
          scaleY: Ce$1(h),
          ranges: Ce$1(d),
          scaleX: Ce$1(_),
          hidden: Ce$1(b),
          shadow: Ce$1(g),
          opacity: Ce$1(v),
          rotation: Ce$1(x),
          duration: Ce$1(k),
          startTime: Ce$1(w),
          alignment: Ce$1(O),
          blendMode: Ce$1(j),
          lineHeight: Ce$1(S),
          letterSpacing: Ce$1(P),
          perspectivePoints: Ce$1(z),
          animations: Ce$1(T),
          effects: Ce$1(E)
        }
      };
    },
    Ke$1 = function Ke(e) {
      var t = e.name,
        _e$meta4 = e.meta,
        r = _e$meta4 === void 0 ? re$2() : _e$meta4,
        _e$uuid4 = e.uuid,
        a = _e$uuid4 === void 0 ? B$2() : _e$uuid4,
        _e$locked4 = e.locked,
        n = _e$locked4 === void 0 ? le$1 : _e$locked4,
        _e$renderer4 = e.renderer,
        o = _e$renderer4 === void 0 ? Me$1(Se$1) : _e$renderer4,
        i = e.fallbackLayer,
        s = e.mediaType,
        _e$props4 = e.props,
        c = _e$props4.image,
        _e$props4$y = _e$props4.y,
        l = _e$props4$y === void 0 ? Z$2 : _e$props4$y,
        _e$props4$x = _e$props4.x,
        d = _e$props4$x === void 0 ? Q$1 : _e$props4$x,
        _e$props4$stroke = _e$props4.stroke,
        u = _e$props4$stroke === void 0 ? ce$1 : _e$props4$stroke,
        _e$props4$scaleY = _e$props4.scaleY,
        p = _e$props4$scaleY === void 0 ? oe$1 : _e$props4$scaleY,
        _e$props4$hidden = _e$props4.hidden,
        f = _e$props4$hidden === void 0 ? ue$1 : _e$props4$hidden,
        _e$props4$scaleX = _e$props4.scaleX,
        m = _e$props4$scaleX === void 0 ? ne$1 : _e$props4$scaleX,
        _e$props4$opacity = _e$props4.opacity,
        y = _e$props4$opacity === void 0 ? ae$1 : _e$props4$opacity,
        _e$props4$shadow = _e$props4.shadow,
        h = _e$props4$shadow === void 0 ? pe$1 : _e$props4$shadow,
        _e$props4$rotation = _e$props4.rotation,
        _ = _e$props4$rotation === void 0 ? se$1 : _e$props4$rotation,
        _e$props4$duration = _e$props4.duration,
        b = _e$props4$duration === void 0 ? fe$1 : _e$props4$duration,
        _e$props4$startTime = _e$props4.startTime,
        v = _e$props4$startTime === void 0 ? me$1 : _e$props4$startTime,
        _e$props4$blendMode = _e$props4.blendMode,
        g = _e$props4$blendMode === void 0 ? xe$1 : _e$props4$blendMode,
        _e$props4$animations = _e$props4.animations,
        x = _e$props4$animations === void 0 ? he$1() : _e$props4$animations,
        _e$props4$effects = _e$props4.effects,
        k = _e$props4$effects === void 0 ? _e$1() : _e$props4$effects;
      return {
        uuid: a,
        name: t,
        meta: r,
        locked: n,
        type: "image",
        renderer: o,
        fallbackLayer: i,
        mediaType: s,
        props: {
          x: Ce$1(d),
          y: Ce$1(l),
          stroke: Ce$1(u),
          image: Ce$1(c),
          scaleY: Ce$1(p),
          scaleX: Ce$1(m),
          hidden: Ce$1(f),
          shadow: Ce$1(h),
          opacity: Ce$1(y),
          rotation: Ce$1(_),
          duration: Ce$1(b),
          startTime: Ce$1(v),
          blendMode: Ce$1(g),
          animations: Ce$1(x),
          effects: Ce$1(k)
        }
      };
    },
    We$1 = function We(e) {
      var t = e.name,
        _e$uuid5 = e.uuid,
        r = _e$uuid5 === void 0 ? B$2() : _e$uuid5,
        _e$meta5 = e.meta,
        a = _e$meta5 === void 0 ? re$2() : _e$meta5,
        _e$locked5 = e.locked,
        n = _e$locked5 === void 0 ? le$1 : _e$locked5,
        _e$renderer5 = e.renderer,
        o = _e$renderer5 === void 0 ? Me$1(Ee$1) : _e$renderer5,
        i = e.fallbackLayer,
        s = e.mediaType,
        _e$props5 = e.props,
        c = _e$props5.video,
        l = _e$props5.volume,
        d = _e$props5.trimEnd,
        u = _e$props5.trimStart,
        _e$props5$repeat = _e$props5.repeat,
        p = _e$props5$repeat === void 0 ? ke$1 : _e$props5$repeat,
        _e$props5$speed = _e$props5.speed,
        f = _e$props5$speed === void 0 ? we$1 : _e$props5$speed,
        _e$props5$muted = _e$props5.muted,
        m = _e$props5$muted === void 0 ? Oe$1 : _e$props5$muted,
        _e$props5$y = _e$props5.y,
        y = _e$props5$y === void 0 ? Z$2 : _e$props5$y,
        _e$props5$x = _e$props5.x,
        h = _e$props5$x === void 0 ? Q$1 : _e$props5$x,
        _e$props5$hidden = _e$props5.hidden,
        _ = _e$props5$hidden === void 0 ? ue$1 : _e$props5$hidden,
        _e$props5$scaleY = _e$props5.scaleY,
        b = _e$props5$scaleY === void 0 ? oe$1 : _e$props5$scaleY,
        _e$props5$scaleX = _e$props5.scaleX,
        v = _e$props5$scaleX === void 0 ? ne$1 : _e$props5$scaleX,
        _e$props5$opacity = _e$props5.opacity,
        g = _e$props5$opacity === void 0 ? ae$1 : _e$props5$opacity,
        _e$props5$rotation = _e$props5.rotation,
        x = _e$props5$rotation === void 0 ? se$1 : _e$props5$rotation,
        _e$props5$duration = _e$props5.duration,
        k = _e$props5$duration === void 0 ? fe$1 : _e$props5$duration,
        _e$props5$startTime = _e$props5.startTime,
        w = _e$props5$startTime === void 0 ? me$1 : _e$props5$startTime,
        _e$props5$animations = _e$props5.animations,
        O = _e$props5$animations === void 0 ? he$1() : _e$props5$animations,
        _e$props5$effects = _e$props5.effects,
        j = _e$props5$effects === void 0 ? _e$1() : _e$props5$effects,
        _e$props5$blendMode = _e$props5.blendMode,
        S = _e$props5$blendMode === void 0 ? xe$1 : _e$props5$blendMode;
      return {
        uuid: r,
        name: t,
        meta: a,
        locked: n,
        type: "video",
        renderer: o,
        fallbackLayer: i,
        mediaType: s,
        props: {
          x: Ce$1(h),
          y: Ce$1(y),
          video: Ce$1(c),
          scaleY: Ce$1(b),
          scaleX: Ce$1(v),
          hidden: Ce$1(_),
          opacity: Ce$1(g),
          volume: Ce$1(l),
          trimEnd: Ce$1(d),
          rotation: Ce$1(x),
          duration: Ce$1(k),
          trimStart: Ce$1(u),
          startTime: Ce$1(w),
          blendMode: Ce$1(S),
          repeat: Ce$1(p),
          speed: Ce$1(f),
          muted: Ce$1(m),
          animations: Ce$1(O),
          effects: Ce$1(j)
        }
      };
    },
    Je$1 = function Je(e) {
      return "text" === e.type;
    },
    Be$1 = function Be(e) {
      return "video" === e.type;
    },
    Qe$1 = function Qe(e) {
      return "audio" === e.type;
    },
    Ze$1 = function Ze(e) {
      return "shape" === e.type;
    },
    et$1 = function et(e) {
      return "group" === e.type;
    },
    tt$1 = function tt(e) {
      return "image" === e.type;
    },
    at$1 = function at(e) {
      return "PROJECT_ROOT" === e.mediaType;
    },
    ut$1 = function ut(e, t) {
      return Object.values(e.context.layers).find(function (e) {
        return et$1(e) && e.props.children.value.includes(t);
      });
    },
    pt$1 = function pt(e, t) {
      var r = e.context.layers[t];
      if (!et$1(r)) throw new Error("Layer is not a group");
      return r.props.children.value.map(function (t) {
        return e.context.layers[t];
      });
    },
    ft$1 = function ft(e, t) {
      return $$2(e, function (e) {
        var _a$props$children$val;
        var r = e.context.layers[t];
        if (!et$1(r)) return;
        r.props.children.value.map(function (t) {
          return e.context.layers[t];
        }).forEach(function (e) {
          Qe$1(e) || (e.props.scaleX.value *= r.props.scaleX.value, e.props.scaleY.value *= r.props.scaleY.value, e.props.rotation.value += r.props.rotation.value, e.props.x.value += r.props.x.value + r.props.width.value * e.props.x.value, e.props.y.value += r.props.y.value + r.props.height.value * e.props.y.value);
        });
        var a = ut$1(e, t);
        if (!a) return;
        var n = a.props.children.value.indexOf(t);
        (_a$props$children$val = a.props.children.value).splice.apply(_a$props$children$val, [n, 1].concat(_toConsumableArray(r.props.children.value)));
      });
    },
    _mt = function mt(e, t) {
      var _ref3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        _ref3$removeEmptyPare = _ref3.removeEmptyParent,
        r = _ref3$removeEmptyPare === void 0 ? true : _ref3$removeEmptyPare;
      return $$2(e, function (e) {
        delete e.context.layers[t];
        var a = ut$1(e, t);
        a && (a.props.children.value.splice(a.props.children.value.findIndex(function (e) {
          return e === t;
        }), 1), r && 0 === a.props.children.value.length && !at$1(a) && (ft$1(e, a.uuid), _mt(e, a.uuid)));
      });
    };
  K$2(false);

  var parseBlendMode$1 = function parseBlendMode(blendMode) {
    return blendMode === 'normal' ? 'source-over' : blendMode.replaceAll('_', '-');
  };

  var parsePattern$1 = function parsePattern(pattern) {
    var texture = pattern.texture,
      gradient = pattern.gradient,
      solid = pattern.solid;
    var v3Texture = texture ? {
      location: texture,
      type: 'photo',
      id: generateId()
    } : undefined;
    var v3Gradient = gradient && {
      type: 'linear',
      colors: gradient.colors.map(function (value, index, array) {
        var step = 100 / Math.max(array.length - 1, 1);
        return {
          value: value,
          percentage: index * step
        };
      }),
      angle: gradient.angle
    };
    var type = gradient ? 'gradient' : solid ? 'color' : 'image';
    return {
      type: type,
      color: solid,
      gradient: v3Gradient,
      texture: v3Texture
    };
  };

  var parseStroke$1 = function parseStroke(stroke) {
    return _objectSpread2(_objectSpread2({}, stroke), {}, {
      dasharray: null,
      pattern: parsePattern$1(stroke.pattern)
    });
  };

  var parseShadow$1 = function parseShadow(shadow) {
    var offset_y = shadow.offset_y,
      offset_x = shadow.offset_x;
    return _objectSpread2(_objectSpread2({}, shadow), {}, {
      offset: {
        x: offset_x,
        y: offset_y
      }
    });
  };

  var LayerMediaType = /*#__PURE__*/function (LayerMediaType) {
    LayerMediaType["photo"] = "PHOTO";
    LayerMediaType["video"] = "VIDEO";
    LayerMediaType["text"] = "TEXT";
    LayerMediaType["sticker"] = "STICKER";
    LayerMediaType["shape"] = "SHAPE";
    LayerMediaType["backgroundImage"] = "BACKGROUND_IMAGE";
    LayerMediaType["backgroundColor"] = "BACKGROUND_COLOR";
    LayerMediaType["svgSticker"] = "SVG_STICKER";
    LayerMediaType["crop"] = "CROP";
    LayerMediaType["overlay"] = "OVERLAY";
    LayerMediaType["highlight"] = "HIGHLIGHT";
    LayerMediaType["mask"] = "MASK";
    LayerMediaType["collageCellImage"] = "COLLAGE_CELL_IMAGE";
    LayerMediaType["collageCellVideo"] = "COLLAGE_CELL_VIDEO";
    LayerMediaType["collageCell"] = "COLLAGE_CELL";
    LayerMediaType["aoEffect"] = "AO_EFFECT";
    LayerMediaType["isiTextBackground"] = "ISI_TEXT_BACKGROUND";
    LayerMediaType["isiTextCell"] = "ISI_TEXT_CELL";
    LayerMediaType["isiTextPaddingTop"] = "ISI_TEXT_PADDING_TOP";
    LayerMediaType["isiTextPaddingBottom"] = "ISI_TEXT_PADDING_BOTTOM";
    LayerMediaType["projectRoot"] = "PROJECT_ROOT";
    LayerMediaType["canvasGroup"] = "CANVAS_GROUP";
    LayerMediaType["group"] = "GROUP";
    LayerMediaType["textHighlightGroup"] = "TEXT_HIGHLIGHT_GROUP";
    LayerMediaType["overlayGroup"] = "OVERLAY_GROUP";
    LayerMediaType["maskGroup"] = "MASK_GROUP";
    LayerMediaType["cropGroup"] = "CROP_GROUP";
    LayerMediaType["collageGroup"] = "COLLAGE_GROUP";
    LayerMediaType["collageCellGroup"] = "COLLAGE_CELL_GROUP";
    return LayerMediaType;
  }(LayerMediaType || {});

  // This file is autogenerated. It's used to publish ESM to npm.
  function _typeof(obj) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) {
      return typeof obj;
    } : function (obj) {
      return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
    }, _typeof(obj);
  }

  // https://github.com/bgrins/TinyColor
  // Brian Grinstead, MIT License

  var trimLeft = /^\s+/;
  var trimRight = /\s+$/;
  function tinycolor(color, opts) {
    color = color ? color : "";
    opts = opts || {};

    // If input is already a tinycolor, return itself
    if (color instanceof tinycolor) {
      return color;
    }
    // If we are called as a function, call using new instead
    if (!(this instanceof tinycolor)) {
      return new tinycolor(color, opts);
    }
    var rgb = inputToRGB(color);
    this._originalInput = color, this._r = rgb.r, this._g = rgb.g, this._b = rgb.b, this._a = rgb.a, this._roundA = Math.round(100 * this._a) / 100, this._format = opts.format || rgb.format;
    this._gradientType = opts.gradientType;

    // Don't let the range of [0,255] come back in [0,1].
    // Potentially lose a little bit of precision here, but will fix issues where
    // .5 gets interpreted as half of the total, instead of half of 1
    // If it was supposed to be 128, this was already taken care of by `inputToRgb`
    if (this._r < 1) this._r = Math.round(this._r);
    if (this._g < 1) this._g = Math.round(this._g);
    if (this._b < 1) this._b = Math.round(this._b);
    this._ok = rgb.ok;
  }
  tinycolor.prototype = {
    isDark: function isDark() {
      return this.getBrightness() < 128;
    },
    isLight: function isLight() {
      return !this.isDark();
    },
    isValid: function isValid() {
      return this._ok;
    },
    getOriginalInput: function getOriginalInput() {
      return this._originalInput;
    },
    getFormat: function getFormat() {
      return this._format;
    },
    getAlpha: function getAlpha() {
      return this._a;
    },
    getBrightness: function getBrightness() {
      //http://www.w3.org/TR/AERT#color-contrast
      var rgb = this.toRgb();
      return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    },
    getLuminance: function getLuminance() {
      //http://www.w3.org/TR/2008/REC-WCAG20-20081211/#relativeluminancedef
      var rgb = this.toRgb();
      var RsRGB, GsRGB, BsRGB, R, G, B;
      RsRGB = rgb.r / 255;
      GsRGB = rgb.g / 255;
      BsRGB = rgb.b / 255;
      if (RsRGB <= 0.03928) R = RsRGB / 12.92;else R = Math.pow((RsRGB + 0.055) / 1.055, 2.4);
      if (GsRGB <= 0.03928) G = GsRGB / 12.92;else G = Math.pow((GsRGB + 0.055) / 1.055, 2.4);
      if (BsRGB <= 0.03928) B = BsRGB / 12.92;else B = Math.pow((BsRGB + 0.055) / 1.055, 2.4);
      return 0.2126 * R + 0.7152 * G + 0.0722 * B;
    },
    setAlpha: function setAlpha(value) {
      this._a = boundAlpha(value);
      this._roundA = Math.round(100 * this._a) / 100;
      return this;
    },
    toHsv: function toHsv() {
      var hsv = rgbToHsv(this._r, this._g, this._b);
      return {
        h: hsv.h * 360,
        s: hsv.s,
        v: hsv.v,
        a: this._a
      };
    },
    toHsvString: function toHsvString() {
      var hsv = rgbToHsv(this._r, this._g, this._b);
      var h = Math.round(hsv.h * 360),
        s = Math.round(hsv.s * 100),
        v = Math.round(hsv.v * 100);
      return this._a == 1 ? "hsv(" + h + ", " + s + "%, " + v + "%)" : "hsva(" + h + ", " + s + "%, " + v + "%, " + this._roundA + ")";
    },
    toHsl: function toHsl() {
      var hsl = rgbToHsl(this._r, this._g, this._b);
      return {
        h: hsl.h * 360,
        s: hsl.s,
        l: hsl.l,
        a: this._a
      };
    },
    toHslString: function toHslString() {
      var hsl = rgbToHsl(this._r, this._g, this._b);
      var h = Math.round(hsl.h * 360),
        s = Math.round(hsl.s * 100),
        l = Math.round(hsl.l * 100);
      return this._a == 1 ? "hsl(" + h + ", " + s + "%, " + l + "%)" : "hsla(" + h + ", " + s + "%, " + l + "%, " + this._roundA + ")";
    },
    toHex: function toHex(allow3Char) {
      return rgbToHex(this._r, this._g, this._b, allow3Char);
    },
    toHexString: function toHexString(allow3Char) {
      return "#" + this.toHex(allow3Char);
    },
    toHex8: function toHex8(allow4Char) {
      return rgbaToHex(this._r, this._g, this._b, this._a, allow4Char);
    },
    toHex8String: function toHex8String(allow4Char) {
      return "#" + this.toHex8(allow4Char);
    },
    toRgb: function toRgb() {
      return {
        r: Math.round(this._r),
        g: Math.round(this._g),
        b: Math.round(this._b),
        a: this._a
      };
    },
    toRgbString: function toRgbString() {
      return this._a == 1 ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
    },
    toPercentageRgb: function toPercentageRgb() {
      return {
        r: Math.round(bound01(this._r, 255) * 100) + "%",
        g: Math.round(bound01(this._g, 255) * 100) + "%",
        b: Math.round(bound01(this._b, 255) * 100) + "%",
        a: this._a
      };
    },
    toPercentageRgbString: function toPercentageRgbString() {
      return this._a == 1 ? "rgb(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%)" : "rgba(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%, " + this._roundA + ")";
    },
    toName: function toName() {
      if (this._a === 0) {
        return "transparent";
      }
      if (this._a < 1) {
        return false;
      }
      return hexNames[rgbToHex(this._r, this._g, this._b, true)] || false;
    },
    toFilter: function toFilter(secondColor) {
      var hex8String = "#" + rgbaToArgbHex(this._r, this._g, this._b, this._a);
      var secondHex8String = hex8String;
      var gradientType = this._gradientType ? "GradientType = 1, " : "";
      if (secondColor) {
        var s = tinycolor(secondColor);
        secondHex8String = "#" + rgbaToArgbHex(s._r, s._g, s._b, s._a);
      }
      return "progid:DXImageTransform.Microsoft.gradient(" + gradientType + "startColorstr=" + hex8String + ",endColorstr=" + secondHex8String + ")";
    },
    toString: function toString(format) {
      var formatSet = !!format;
      format = format || this._format;
      var formattedString = false;
      var hasAlpha = this._a < 1 && this._a >= 0;
      var needsAlphaFormat = !formatSet && hasAlpha && (format === "hex" || format === "hex6" || format === "hex3" || format === "hex4" || format === "hex8" || format === "name");
      if (needsAlphaFormat) {
        // Special case for "transparent", all other non-alpha formats
        // will return rgba when there is transparency.
        if (format === "name" && this._a === 0) {
          return this.toName();
        }
        return this.toRgbString();
      }
      if (format === "rgb") {
        formattedString = this.toRgbString();
      }
      if (format === "prgb") {
        formattedString = this.toPercentageRgbString();
      }
      if (format === "hex" || format === "hex6") {
        formattedString = this.toHexString();
      }
      if (format === "hex3") {
        formattedString = this.toHexString(true);
      }
      if (format === "hex4") {
        formattedString = this.toHex8String(true);
      }
      if (format === "hex8") {
        formattedString = this.toHex8String();
      }
      if (format === "name") {
        formattedString = this.toName();
      }
      if (format === "hsl") {
        formattedString = this.toHslString();
      }
      if (format === "hsv") {
        formattedString = this.toHsvString();
      }
      return formattedString || this.toHexString();
    },
    clone: function clone() {
      return tinycolor(this.toString());
    },
    _applyModification: function _applyModification(fn, args) {
      var color = fn.apply(null, [this].concat([].slice.call(args)));
      this._r = color._r;
      this._g = color._g;
      this._b = color._b;
      this.setAlpha(color._a);
      return this;
    },
    lighten: function lighten() {
      return this._applyModification(_lighten, arguments);
    },
    brighten: function brighten() {
      return this._applyModification(_brighten, arguments);
    },
    darken: function darken() {
      return this._applyModification(_darken, arguments);
    },
    desaturate: function desaturate() {
      return this._applyModification(_desaturate, arguments);
    },
    saturate: function saturate() {
      return this._applyModification(_saturate, arguments);
    },
    greyscale: function greyscale() {
      return this._applyModification(_greyscale, arguments);
    },
    spin: function spin() {
      return this._applyModification(_spin, arguments);
    },
    _applyCombination: function _applyCombination(fn, args) {
      return fn.apply(null, [this].concat([].slice.call(args)));
    },
    analogous: function analogous() {
      return this._applyCombination(_analogous, arguments);
    },
    complement: function complement() {
      return this._applyCombination(_complement, arguments);
    },
    monochromatic: function monochromatic() {
      return this._applyCombination(_monochromatic, arguments);
    },
    splitcomplement: function splitcomplement() {
      return this._applyCombination(_splitcomplement, arguments);
    },
    // Disabled until https://github.com/bgrins/TinyColor/issues/254
    // polyad: function (number) {
    //   return this._applyCombination(polyad, [number]);
    // },
    triad: function triad() {
      return this._applyCombination(polyad, [3]);
    },
    tetrad: function tetrad() {
      return this._applyCombination(polyad, [4]);
    }
  };

  // If input is an object, force 1 into "1.0" to handle ratios properly
  // String input requires "1.0" as input, so 1 will be treated as 1
  tinycolor.fromRatio = function (color, opts) {
    if (_typeof(color) == "object") {
      var newColor = {};
      for (var i in color) {
        if (color.hasOwnProperty(i)) {
          if (i === "a") {
            newColor[i] = color[i];
          } else {
            newColor[i] = convertToPercentage(color[i]);
          }
        }
      }
      color = newColor;
    }
    return tinycolor(color, opts);
  };

  // Given a string or object, convert that input to RGB
  // Possible string inputs:
  //
  //     "red"
  //     "#f00" or "f00"
  //     "#ff0000" or "ff0000"
  //     "#ff000000" or "ff000000"
  //     "rgb 255 0 0" or "rgb (255, 0, 0)"
  //     "rgb 1.0 0 0" or "rgb (1, 0, 0)"
  //     "rgba (255, 0, 0, 1)" or "rgba 255, 0, 0, 1"
  //     "rgba (1.0, 0, 0, 1)" or "rgba 1.0, 0, 0, 1"
  //     "hsl(0, 100%, 50%)" or "hsl 0 100% 50%"
  //     "hsla(0, 100%, 50%, 1)" or "hsla 0 100% 50%, 1"
  //     "hsv(0, 100%, 100%)" or "hsv 0 100% 100%"
  //
  function inputToRGB(color) {
    var rgb = {
      r: 0,
      g: 0,
      b: 0
    };
    var a = 1;
    var s = null;
    var v = null;
    var l = null;
    var ok = false;
    var format = false;
    if (typeof color == "string") {
      color = stringInputToObject(color);
    }
    if (_typeof(color) == "object") {
      if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
        rgb = rgbToRgb(color.r, color.g, color.b);
        ok = true;
        format = String(color.r).substr(-1) === "%" ? "prgb" : "rgb";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
        s = convertToPercentage(color.s);
        v = convertToPercentage(color.v);
        rgb = hsvToRgb(color.h, s, v);
        ok = true;
        format = "hsv";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
        s = convertToPercentage(color.s);
        l = convertToPercentage(color.l);
        rgb = hslToRgb(color.h, s, l);
        ok = true;
        format = "hsl";
      }
      if (color.hasOwnProperty("a")) {
        a = color.a;
      }
    }
    a = boundAlpha(a);
    return {
      ok: ok,
      format: color.format || format,
      r: Math.min(255, Math.max(rgb.r, 0)),
      g: Math.min(255, Math.max(rgb.g, 0)),
      b: Math.min(255, Math.max(rgb.b, 0)),
      a: a
    };
  }

  // Conversion Functions
  // --------------------

  // `rgbToHsl`, `rgbToHsv`, `hslToRgb`, `hsvToRgb` modified from:
  // <http://mjijackson.com/2008/02/rgb-to-hsl-and-rgb-to-hsv-color-model-conversion-algorithms-in-javascript>

  // `rgbToRgb`
  // Handle bounds / percentage checking to conform to CSS color spec
  // <http://www.w3.org/TR/css3-color/>
  // *Assumes:* r, g, b in [0, 255] or [0, 1]
  // *Returns:* { r, g, b } in [0, 255]
  function rgbToRgb(r, g, b) {
    return {
      r: bound01(r, 255) * 255,
      g: bound01(g, 255) * 255,
      b: bound01(b, 255) * 255
    };
  }

  // `rgbToHsl`
  // Converts an RGB color value to HSL.
  // *Assumes:* r, g, and b are contained in [0, 255] or [0, 1]
  // *Returns:* { h, s, l } in [0,1]
  function rgbToHsl(r, g, b) {
    r = bound01(r, 255);
    g = bound01(g, 255);
    b = bound01(b, 255);
    var max = Math.max(r, g, b),
      min = Math.min(r, g, b);
    var h,
      s,
      l = (max + min) / 2;
    if (max == min) {
      h = s = 0; // achromatic
    } else {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }
    return {
      h: h,
      s: s,
      l: l
    };
  }

  // `hslToRgb`
  // Converts an HSL color value to RGB.
  // *Assumes:* h is contained in [0, 1] or [0, 360] and s and l are contained [0, 1] or [0, 100]
  // *Returns:* { r, g, b } in the set [0, 255]
  function hslToRgb(h, s, l) {
    var r, g, b;
    h = bound01(h, 360);
    s = bound01(s, 100);
    l = bound01(l, 100);
    function hue2rgb(p, q, t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    if (s === 0) {
      r = g = b = l; // achromatic
    } else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      var p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return {
      r: r * 255,
      g: g * 255,
      b: b * 255
    };
  }

  // `rgbToHsv`
  // Converts an RGB color value to HSV
  // *Assumes:* r, g, and b are contained in the set [0, 255] or [0, 1]
  // *Returns:* { h, s, v } in [0,1]
  function rgbToHsv(r, g, b) {
    r = bound01(r, 255);
    g = bound01(g, 255);
    b = bound01(b, 255);
    var max = Math.max(r, g, b),
      min = Math.min(r, g, b);
    var h,
      s,
      v = max;
    var d = max - min;
    s = max === 0 ? 0 : d / max;
    if (max == min) {
      h = 0; // achromatic
    } else {
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }
    return {
      h: h,
      s: s,
      v: v
    };
  }

  // `hsvToRgb`
  // Converts an HSV color value to RGB.
  // *Assumes:* h is contained in [0, 1] or [0, 360] and s and v are contained in [0, 1] or [0, 100]
  // *Returns:* { r, g, b } in the set [0, 255]
  function hsvToRgb(h, s, v) {
    h = bound01(h, 360) * 6;
    s = bound01(s, 100);
    v = bound01(v, 100);
    var i = Math.floor(h),
      f = h - i,
      p = v * (1 - s),
      q = v * (1 - f * s),
      t = v * (1 - (1 - f) * s),
      mod = i % 6,
      r = [v, q, p, p, t, v][mod],
      g = [t, v, v, q, p, p][mod],
      b = [p, p, t, v, v, q][mod];
    return {
      r: r * 255,
      g: g * 255,
      b: b * 255
    };
  }

  // `rgbToHex`
  // Converts an RGB color to hex
  // Assumes r, g, and b are contained in the set [0, 255]
  // Returns a 3 or 6 character hex
  function rgbToHex(r, g, b, allow3Char) {
    var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16))];

    // Return a 3 character hex if possible
    if (allow3Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1)) {
      return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
    }
    return hex.join("");
  }

  // `rgbaToHex`
  // Converts an RGBA color plus alpha transparency to hex
  // Assumes r, g, b are contained in the set [0, 255] and
  // a in [0, 1]. Returns a 4 or 8 character rgba hex
  function rgbaToHex(r, g, b, a, allow4Char) {
    var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16)), pad2(convertDecimalToHex(a))];

    // Return a 4 character hex if possible
    if (allow4Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1) && hex[3].charAt(0) == hex[3].charAt(1)) {
      return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
    }
    return hex.join("");
  }

  // `rgbaToArgbHex`
  // Converts an RGBA color to an ARGB Hex8 string
  // Rarely used, but required for "toFilter()"
  function rgbaToArgbHex(r, g, b, a) {
    var hex = [pad2(convertDecimalToHex(a)), pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16))];
    return hex.join("");
  }

  // `equals`
  // Can be called with any tinycolor input
  tinycolor.equals = function (color1, color2) {
    if (!color1 || !color2) return false;
    return tinycolor(color1).toRgbString() == tinycolor(color2).toRgbString();
  };
  tinycolor.random = function () {
    return tinycolor.fromRatio({
      r: Math.random(),
      g: Math.random(),
      b: Math.random()
    });
  };

  // Modification Functions
  // ----------------------
  // Thanks to less.js for some of the basics here
  // <https://github.com/cloudhead/less.js/blob/master/lib/less/functions.js>

  function _desaturate(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.s -= amount / 100;
    hsl.s = clamp01(hsl.s);
    return tinycolor(hsl);
  }
  function _saturate(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.s += amount / 100;
    hsl.s = clamp01(hsl.s);
    return tinycolor(hsl);
  }
  function _greyscale(color) {
    return tinycolor(color).desaturate(100);
  }
  function _lighten(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.l += amount / 100;
    hsl.l = clamp01(hsl.l);
    return tinycolor(hsl);
  }
  function _brighten(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var rgb = tinycolor(color).toRgb();
    rgb.r = Math.max(0, Math.min(255, rgb.r - Math.round(255 * -(amount / 100))));
    rgb.g = Math.max(0, Math.min(255, rgb.g - Math.round(255 * -(amount / 100))));
    rgb.b = Math.max(0, Math.min(255, rgb.b - Math.round(255 * -(amount / 100))));
    return tinycolor(rgb);
  }
  function _darken(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.l -= amount / 100;
    hsl.l = clamp01(hsl.l);
    return tinycolor(hsl);
  }

  // Spin takes a positive or negative amount within [-360, 360] indicating the change of hue.
  // Values outside of this range will be wrapped into this range.
  function _spin(color, amount) {
    var hsl = tinycolor(color).toHsl();
    var hue = (hsl.h + amount) % 360;
    hsl.h = hue < 0 ? 360 + hue : hue;
    return tinycolor(hsl);
  }

  // Combination Functions
  // ---------------------
  // Thanks to jQuery xColor for some of the ideas behind these
  // <https://github.com/infusion/jQuery-xcolor/blob/master/jquery.xcolor.js>

  function _complement(color) {
    var hsl = tinycolor(color).toHsl();
    hsl.h = (hsl.h + 180) % 360;
    return tinycolor(hsl);
  }
  function polyad(color, number) {
    if (isNaN(number) || number <= 0) {
      throw new Error("Argument to polyad must be a positive number");
    }
    var hsl = tinycolor(color).toHsl();
    var result = [tinycolor(color)];
    var step = 360 / number;
    for (var i = 1; i < number; i++) {
      result.push(tinycolor({
        h: (hsl.h + i * step) % 360,
        s: hsl.s,
        l: hsl.l
      }));
    }
    return result;
  }
  function _splitcomplement(color) {
    var hsl = tinycolor(color).toHsl();
    var h = hsl.h;
    return [tinycolor(color), tinycolor({
      h: (h + 72) % 360,
      s: hsl.s,
      l: hsl.l
    }), tinycolor({
      h: (h + 216) % 360,
      s: hsl.s,
      l: hsl.l
    })];
  }
  function _analogous(color, results, slices) {
    results = results || 6;
    slices = slices || 30;
    var hsl = tinycolor(color).toHsl();
    var part = 360 / slices;
    var ret = [tinycolor(color)];
    for (hsl.h = (hsl.h - (part * results >> 1) + 720) % 360; --results;) {
      hsl.h = (hsl.h + part) % 360;
      ret.push(tinycolor(hsl));
    }
    return ret;
  }
  function _monochromatic(color, results) {
    results = results || 6;
    var hsv = tinycolor(color).toHsv();
    var h = hsv.h,
      s = hsv.s,
      v = hsv.v;
    var ret = [];
    var modification = 1 / results;
    while (results--) {
      ret.push(tinycolor({
        h: h,
        s: s,
        v: v
      }));
      v = (v + modification) % 1;
    }
    return ret;
  }

  // Utility Functions
  // ---------------------

  tinycolor.mix = function (color1, color2, amount) {
    amount = amount === 0 ? 0 : amount || 50;
    var rgb1 = tinycolor(color1).toRgb();
    var rgb2 = tinycolor(color2).toRgb();
    var p = amount / 100;
    var rgba = {
      r: (rgb2.r - rgb1.r) * p + rgb1.r,
      g: (rgb2.g - rgb1.g) * p + rgb1.g,
      b: (rgb2.b - rgb1.b) * p + rgb1.b,
      a: (rgb2.a - rgb1.a) * p + rgb1.a
    };
    return tinycolor(rgba);
  };

  // Readability Functions
  // ---------------------
  // <http://www.w3.org/TR/2008/REC-WCAG20-20081211/#contrast-ratiodef (WCAG Version 2)

  // `contrast`
  // Analyze the 2 colors and returns the color contrast defined by (WCAG Version 2)
  tinycolor.readability = function (color1, color2) {
    var c1 = tinycolor(color1);
    var c2 = tinycolor(color2);
    return (Math.max(c1.getLuminance(), c2.getLuminance()) + 0.05) / (Math.min(c1.getLuminance(), c2.getLuminance()) + 0.05);
  };

  // `isReadable`
  // Ensure that foreground and background color combinations meet WCAG2 guidelines.
  // The third argument is an optional Object.
  //      the 'level' property states 'AA' or 'AAA' - if missing or invalid, it defaults to 'AA';
  //      the 'size' property states 'large' or 'small' - if missing or invalid, it defaults to 'small'.
  // If the entire object is absent, isReadable defaults to {level:"AA",size:"small"}.

  // *Example*
  //    tinycolor.isReadable("#000", "#111") => false
  //    tinycolor.isReadable("#000", "#111",{level:"AA",size:"large"}) => false
  tinycolor.isReadable = function (color1, color2, wcag2) {
    var readability = tinycolor.readability(color1, color2);
    var wcag2Parms, out;
    out = false;
    wcag2Parms = validateWCAG2Parms(wcag2);
    switch (wcag2Parms.level + wcag2Parms.size) {
      case "AAsmall":
      case "AAAlarge":
        out = readability >= 4.5;
        break;
      case "AAlarge":
        out = readability >= 3;
        break;
      case "AAAsmall":
        out = readability >= 7;
        break;
    }
    return out;
  };

  // `mostReadable`
  // Given a base color and a list of possible foreground or background
  // colors for that base, returns the most readable color.
  // Optionally returns Black or White if the most readable color is unreadable.
  // *Example*
  //    tinycolor.mostReadable(tinycolor.mostReadable("#123", ["#124", "#125"],{includeFallbackColors:false}).toHexString(); // "#112255"
  //    tinycolor.mostReadable(tinycolor.mostReadable("#123", ["#124", "#125"],{includeFallbackColors:true}).toHexString();  // "#ffffff"
  //    tinycolor.mostReadable("#a8015a", ["#faf3f3"],{includeFallbackColors:true,level:"AAA",size:"large"}).toHexString(); // "#faf3f3"
  //    tinycolor.mostReadable("#a8015a", ["#faf3f3"],{includeFallbackColors:true,level:"AAA",size:"small"}).toHexString(); // "#ffffff"
  tinycolor.mostReadable = function (baseColor, colorList, args) {
    var bestColor = null;
    var bestScore = 0;
    var readability;
    var includeFallbackColors, level, size;
    args = args || {};
    includeFallbackColors = args.includeFallbackColors;
    level = args.level;
    size = args.size;
    for (var i = 0; i < colorList.length; i++) {
      readability = tinycolor.readability(baseColor, colorList[i]);
      if (readability > bestScore) {
        bestScore = readability;
        bestColor = tinycolor(colorList[i]);
      }
    }
    if (tinycolor.isReadable(baseColor, bestColor, {
      level: level,
      size: size
    }) || !includeFallbackColors) {
      return bestColor;
    } else {
      args.includeFallbackColors = false;
      return tinycolor.mostReadable(baseColor, ["#fff", "#000"], args);
    }
  };

  // Big List of Colors
  // ------------------
  // <https://www.w3.org/TR/css-color-4/#named-colors>
  var names = tinycolor.names = {
    aliceblue: "f0f8ff",
    antiquewhite: "faebd7",
    aqua: "0ff",
    aquamarine: "7fffd4",
    azure: "f0ffff",
    beige: "f5f5dc",
    bisque: "ffe4c4",
    black: "000",
    blanchedalmond: "ffebcd",
    blue: "00f",
    blueviolet: "8a2be2",
    brown: "a52a2a",
    burlywood: "deb887",
    burntsienna: "ea7e5d",
    cadetblue: "5f9ea0",
    chartreuse: "7fff00",
    chocolate: "d2691e",
    coral: "ff7f50",
    cornflowerblue: "6495ed",
    cornsilk: "fff8dc",
    crimson: "dc143c",
    cyan: "0ff",
    darkblue: "00008b",
    darkcyan: "008b8b",
    darkgoldenrod: "b8860b",
    darkgray: "a9a9a9",
    darkgreen: "006400",
    darkgrey: "a9a9a9",
    darkkhaki: "bdb76b",
    darkmagenta: "8b008b",
    darkolivegreen: "556b2f",
    darkorange: "ff8c00",
    darkorchid: "9932cc",
    darkred: "8b0000",
    darksalmon: "e9967a",
    darkseagreen: "8fbc8f",
    darkslateblue: "483d8b",
    darkslategray: "2f4f4f",
    darkslategrey: "2f4f4f",
    darkturquoise: "00ced1",
    darkviolet: "9400d3",
    deeppink: "ff1493",
    deepskyblue: "00bfff",
    dimgray: "696969",
    dimgrey: "696969",
    dodgerblue: "1e90ff",
    firebrick: "b22222",
    floralwhite: "fffaf0",
    forestgreen: "228b22",
    fuchsia: "f0f",
    gainsboro: "dcdcdc",
    ghostwhite: "f8f8ff",
    gold: "ffd700",
    goldenrod: "daa520",
    gray: "808080",
    green: "008000",
    greenyellow: "adff2f",
    grey: "808080",
    honeydew: "f0fff0",
    hotpink: "ff69b4",
    indianred: "cd5c5c",
    indigo: "4b0082",
    ivory: "fffff0",
    khaki: "f0e68c",
    lavender: "e6e6fa",
    lavenderblush: "fff0f5",
    lawngreen: "7cfc00",
    lemonchiffon: "fffacd",
    lightblue: "add8e6",
    lightcoral: "f08080",
    lightcyan: "e0ffff",
    lightgoldenrodyellow: "fafad2",
    lightgray: "d3d3d3",
    lightgreen: "90ee90",
    lightgrey: "d3d3d3",
    lightpink: "ffb6c1",
    lightsalmon: "ffa07a",
    lightseagreen: "20b2aa",
    lightskyblue: "87cefa",
    lightslategray: "789",
    lightslategrey: "789",
    lightsteelblue: "b0c4de",
    lightyellow: "ffffe0",
    lime: "0f0",
    limegreen: "32cd32",
    linen: "faf0e6",
    magenta: "f0f",
    maroon: "800000",
    mediumaquamarine: "66cdaa",
    mediumblue: "0000cd",
    mediumorchid: "ba55d3",
    mediumpurple: "9370db",
    mediumseagreen: "3cb371",
    mediumslateblue: "7b68ee",
    mediumspringgreen: "00fa9a",
    mediumturquoise: "48d1cc",
    mediumvioletred: "c71585",
    midnightblue: "191970",
    mintcream: "f5fffa",
    mistyrose: "ffe4e1",
    moccasin: "ffe4b5",
    navajowhite: "ffdead",
    navy: "000080",
    oldlace: "fdf5e6",
    olive: "808000",
    olivedrab: "6b8e23",
    orange: "ffa500",
    orangered: "ff4500",
    orchid: "da70d6",
    palegoldenrod: "eee8aa",
    palegreen: "98fb98",
    paleturquoise: "afeeee",
    palevioletred: "db7093",
    papayawhip: "ffefd5",
    peachpuff: "ffdab9",
    peru: "cd853f",
    pink: "ffc0cb",
    plum: "dda0dd",
    powderblue: "b0e0e6",
    purple: "800080",
    rebeccapurple: "663399",
    red: "f00",
    rosybrown: "bc8f8f",
    royalblue: "4169e1",
    saddlebrown: "8b4513",
    salmon: "fa8072",
    sandybrown: "f4a460",
    seagreen: "2e8b57",
    seashell: "fff5ee",
    sienna: "a0522d",
    silver: "c0c0c0",
    skyblue: "87ceeb",
    slateblue: "6a5acd",
    slategray: "708090",
    slategrey: "708090",
    snow: "fffafa",
    springgreen: "00ff7f",
    steelblue: "4682b4",
    tan: "d2b48c",
    teal: "008080",
    thistle: "d8bfd8",
    tomato: "ff6347",
    turquoise: "40e0d0",
    violet: "ee82ee",
    wheat: "f5deb3",
    white: "fff",
    whitesmoke: "f5f5f5",
    yellow: "ff0",
    yellowgreen: "9acd32"
  };

  // Make it easy to access colors via `hexNames[hex]`
  var hexNames = tinycolor.hexNames = flip(names);

  // Utilities
  // ---------

  // `{ 'name1': 'val1' }` becomes `{ 'val1': 'name1' }`
  function flip(o) {
    var flipped = {};
    for (var i in o) {
      if (o.hasOwnProperty(i)) {
        flipped[o[i]] = i;
      }
    }
    return flipped;
  }

  // Return a valid alpha value [0,1] with all invalid values being set to 1
  function boundAlpha(a) {
    a = parseFloat(a);
    if (isNaN(a) || a < 0 || a > 1) {
      a = 1;
    }
    return a;
  }

  // Take input from [0, n] and return it as [0, 1]
  function bound01(n, max) {
    if (isOnePointZero(n)) n = "100%";
    var processPercent = isPercentage(n);
    n = Math.min(max, Math.max(0, parseFloat(n)));

    // Automatically convert percentage into number
    if (processPercent) {
      n = parseInt(n * max, 10) / 100;
    }

    // Handle floating point rounding errors
    if (Math.abs(n - max) < 0.000001) {
      return 1;
    }

    // Convert into [0, 1] range if it isn't already
    return n % max / parseFloat(max);
  }

  // Force a number between 0 and 1
  function clamp01(val) {
    return Math.min(1, Math.max(0, val));
  }

  // Parse a base-16 hex value into a base-10 integer
  function parseIntFromHex(val) {
    return parseInt(val, 16);
  }

  // Need to handle 1.0 as 100%, since once it is a number, there is no difference between it and 1
  // <http://stackoverflow.com/questions/7422072/javascript-how-to-detect-number-as-a-decimal-including-1-0>
  function isOnePointZero(n) {
    return typeof n == "string" && n.indexOf(".") != -1 && parseFloat(n) === 1;
  }

  // Check to see if string passed in is a percentage
  function isPercentage(n) {
    return typeof n === "string" && n.indexOf("%") != -1;
  }

  // Force a hex value to have 2 characters
  function pad2(c) {
    return c.length == 1 ? "0" + c : "" + c;
  }

  // Replace a decimal with it's percentage value
  function convertToPercentage(n) {
    if (n <= 1) {
      n = n * 100 + "%";
    }
    return n;
  }

  // Converts a decimal to a hex value
  function convertDecimalToHex(d) {
    return Math.round(parseFloat(d) * 255).toString(16);
  }
  // Converts a hex value to a decimal
  function convertHexToDecimal(h) {
    return parseIntFromHex(h) / 255;
  }
  var matchers = function () {
    // <http://www.w3.org/TR/css3-values/#integers>
    var CSS_INTEGER = "[-\\+]?\\d+%?";

    // <http://www.w3.org/TR/css3-values/#number-value>
    var CSS_NUMBER = "[-\\+]?\\d*\\.\\d+%?";

    // Allow positive/negative integer/number.  Don't capture the either/or, just the entire outcome.
    var CSS_UNIT = "(?:" + CSS_NUMBER + ")|(?:" + CSS_INTEGER + ")";

    // Actual matching.
    // Parentheses and commas are optional, but not required.
    // Whitespace can take the place of commas or opening paren
    var PERMISSIVE_MATCH3 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
    var PERMISSIVE_MATCH4 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
    return {
      CSS_UNIT: new RegExp(CSS_UNIT),
      rgb: new RegExp("rgb" + PERMISSIVE_MATCH3),
      rgba: new RegExp("rgba" + PERMISSIVE_MATCH4),
      hsl: new RegExp("hsl" + PERMISSIVE_MATCH3),
      hsla: new RegExp("hsla" + PERMISSIVE_MATCH4),
      hsv: new RegExp("hsv" + PERMISSIVE_MATCH3),
      hsva: new RegExp("hsva" + PERMISSIVE_MATCH4),
      hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
      hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
    };
  }();

  // `isValidCSSUnit`
  // Take in a single string / number and check to see if it looks like a CSS unit
  // (see `matchers` above for definition).
  function isValidCSSUnit(color) {
    return !!matchers.CSS_UNIT.exec(color);
  }

  // `stringInputToObject`
  // Permissive string parsing.  Take in a number of formats, and output an object
  // based on detected format.  Returns `{ r, g, b }` or `{ h, s, l }` or `{ h, s, v}`
  function stringInputToObject(color) {
    color = color.replace(trimLeft, "").replace(trimRight, "").toLowerCase();
    var named = false;
    if (names[color]) {
      color = names[color];
      named = true;
    } else if (color == "transparent") {
      return {
        r: 0,
        g: 0,
        b: 0,
        a: 0,
        format: "name"
      };
    }

    // Try to match string input using regular expressions.
    // Keep most of the number bounding out of this function - don't worry about [0,1] or [0,100] or [0,360]
    // Just return an object and let the conversion functions handle that.
    // This way the result will be the same whether the tinycolor is initialized with string or object.
    var match;
    if (match = matchers.rgb.exec(color)) {
      return {
        r: match[1],
        g: match[2],
        b: match[3]
      };
    }
    if (match = matchers.rgba.exec(color)) {
      return {
        r: match[1],
        g: match[2],
        b: match[3],
        a: match[4]
      };
    }
    if (match = matchers.hsl.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        l: match[3]
      };
    }
    if (match = matchers.hsla.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        l: match[3],
        a: match[4]
      };
    }
    if (match = matchers.hsv.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        v: match[3]
      };
    }
    if (match = matchers.hsva.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        v: match[3],
        a: match[4]
      };
    }
    if (match = matchers.hex8.exec(color)) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        a: convertHexToDecimal(match[4]),
        format: named ? "name" : "hex8"
      };
    }
    if (match = matchers.hex6.exec(color)) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        format: named ? "name" : "hex"
      };
    }
    if (match = matchers.hex4.exec(color)) {
      return {
        r: parseIntFromHex(match[1] + "" + match[1]),
        g: parseIntFromHex(match[2] + "" + match[2]),
        b: parseIntFromHex(match[3] + "" + match[3]),
        a: convertHexToDecimal(match[4] + "" + match[4]),
        format: named ? "name" : "hex8"
      };
    }
    if (match = matchers.hex3.exec(color)) {
      return {
        r: parseIntFromHex(match[1] + "" + match[1]),
        g: parseIntFromHex(match[2] + "" + match[2]),
        b: parseIntFromHex(match[3] + "" + match[3]),
        format: named ? "name" : "hex"
      };
    }
    return false;
  }
  function validateWCAG2Parms(parms) {
    // return valid WCAG2 parms for isReadable.
    // If input parms are invalid, return {"level":"AA", "size":"small"}
    var level, size;
    parms = parms || {
      level: "AA",
      size: "small"
    };
    level = (parms.level || "AA").toUpperCase();
    size = (parms.size || "small").toLowerCase();
    if (level !== "AA" && level !== "AAA") {
      level = "AA";
    }
    if (size !== "small" && size !== "large") {
      size = "small";
    }
    return {
      level: level,
      size: size
    };
  }

  var DEFAULT_BLACK = '#000000';
  var TRANSPARENT_RGBA = 'rgba(255, 255, 255, 0)';
  var _getPathAttr = function getPathAttr(path, attr) {
    var value = path.getAttribute(attr);
    if (value) {
      return value;
    }
    if (!path.parentElement) {
      return;
    }
    return _getPathAttr(path.parentElement, attr);
  };
  var getPathFill = function getPathFill(path) {
    var _path$style;
    var val = _getPathAttr(path, 'fill');
    if (val === 'none') {
      return {
        type: 'color',
        color: TRANSPARENT_RGBA
      };
    }
    if (!val && (_path$style = path.style) !== null && _path$style !== void 0 && _path$style.fill && path.style.fill.includes('rgb')) {
      val = tinycolor(path.style.fill).toHex8String();
    }
    return {
      type: 'color',
      color: val || DEFAULT_BLACK
    };
  };
  var getAttributesFromSVG = function getAttributesFromSVG(path) {
    var _getPathAttr2;
    return {
      path: path.getAttribute('d') || '',
      stroke: _getPathAttr(path, 'stroke'),
      opacity: Number((_getPathAttr2 = _getPathAttr(path, 'fill-opacity')) !== null && _getPathAttr2 !== void 0 ? _getPathAttr2 : 1),
      strokeWidth: Number(_getPathAttr(path, 'stroke-width')) || 0,
      lineCap: _getPathAttr(path, 'stroke-linecap'),
      lineJoin: _getPathAttr(path, 'stroke-linejoin'),
      fill: getPathFill(path),
      id: generateId()
    };
  };
  function loadSvgForLayer(_x) {
    return _loadSvgForLayer.apply(this, arguments);
  }
  function _loadSvgForLayer() {
    _loadSvgForLayer = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(url) {
      var response, blobSvg, data;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return fetch(url);
          case 1:
            response = _context.v;
            _context.n = 2;
            return response.blob();
          case 2:
            blobSvg = _context.v;
            _context.n = 3;
            return new Promise(function (resolve) {
              var object = document.createElement('object');
              object.type = 'image/svg+xml';
              object.title = 'fake';
              object.addEventListener('load', function () {
                var doc = object.contentDocument;
                var paths = Array.from((doc === null || doc === void 0 ? void 0 : doc.querySelectorAll('path')) || []);
                document.body.removeChild(object);
                resolve({
                  paths: paths.map(getAttributesFromSVG)
                });
              }, false);
              object.data = URL.createObjectURL(blobSvg);
              object.classList.add('visually-hidden');
              document.body.append(object);
            });
          case 3:
            data = _context.v;
            return _context.a(2, data);
        }
      }, _callee);
    }));
    return _loadSvgForLayer.apply(this, arguments);
  }
  var parseFill = function parseFill(fill) {
    if (!fill) {
      return {
        type: 'color',
        color: DEFAULT_BLACK
      };
    }
    if (fill.type === 'color') {
      return {
        type: 'color',
        color: fill.color
      };
    } else if (['linear', 'conic', 'radial'].includes(fill.type)) {
      return {
        type: 'gradient',
        gradient: _objectSpread2(_objectSpread2({}, fill), {}, {
          colors: fill.colors.map(function (stop) {
            return {
              percentage: stop.percentage,
              value: stop.color
            };
          })
        })
      };
    } else if (fill.type === 'texture') {
      return {
        location: fill.resource_url,
        type: 'photo',
        id: fill.resource_id
      };
    }
    return {
      type: 'color',
      color: DEFAULT_BLACK
    };
  };

  var parseOpacity = function parseOpacity(opacity) {
    if (opacity >= 0 && opacity <= 1) return opacity;
    return opacity / 100;
  };

  var parseShape = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(shape, resources, existingData) {
      var replayLayer, props, settings, pathData;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!existingData.replay.context.layers[shape.uuid]) {
              existingData.replay.context.layers[shape.uuid] = Ve$1({
                name: 'shape',
                mediaType: LayerMediaType.shape,
                uuid: shape.uuid,
                props: {
                  width: 1,
                  height: 1,
                  shape: {
                    id: resources[shape.settings.shape].id,
                    location: resources[shape.settings.shape].location,
                    type: 'svg'
                  }
                }
              });
              existingData.replay.context.layers[existingData.selectedCanvasId].props.children.value.push(shape.uuid);
            }
            replayLayer = existingData.replay.context.layers[shape.uuid];
            props = replayLayer.props;
            settings = shape.settings;
            props.opacity.value = Ce$1(parseOpacity(settings.opacity)).value;
            props.blendMode.value = parseBlendMode$1(settings.blendmode);
            if (settings.stroke) {
              props.stroke.value = parseStroke$1(settings.stroke);
            }
            if (settings.shadow) {
              props.shadow.value = parseShadow$1(settings.shadow);
            }
            if (!settings.adjust.length) {
              _context.n = 1;
              break;
            }
            props.paths.value = settings.adjust.map(function (adjust) {
              return _objectSpread2(_objectSpread2({}, adjust), {}, {
                d: adjust.path,
                stroke: adjust.stroke ? parseStroke$1(adjust.stroke) : null,
                fill: parsePattern$1(adjust.fill)
              });
            });
            _context.n = 3;
            break;
          case 1:
            if (!resources[settings.shape].location) {
              _context.n = 3;
              break;
            }
            _context.n = 2;
            return loadSvgForLayer(resources[settings.shape].location);
          case 2:
            pathData = _context.v.paths;
            props.paths.value = pathData.map(function (path) {
              return {
                d: path.path,
                stroke: null,
                id: generateId(),
                fill: parseFill(path.fill)
              };
            });
          case 3:
            if (settings.rect.w) {
              props.width.value = Ce$1(settings.rect.w / existingData.replay.context.layout.width).value;
            }
            if (settings.rect.h) {
              props.height.value = Ce$1(settings.rect.h / existingData.replay.context.layout.height).value;
            }
            props.shape.value = {
              id: resources[settings.shape].id,
              location: resources[settings.shape].location,
              type: 'svg'
            };
          case 4:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function parseShape(_x, _x2, _x3) {
      return _ref.apply(this, arguments);
    };
  }();

  var loadImage = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(url) {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            return _context.a(2, new Promise(function (resolve, reject) {
              var image = new Image();
              image.crossOrigin = 'anonymous';
              image.onload = function () {
                image.onload = null;
                resolve(image);
              };
              image.onerror = reject;
              image.src = url;
            }));
        }
      }, _callee);
    }));
    return function loadImage(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var loadImage$1 = withScheduler(loadImage);

  var hasProtocol = function hasProtocol(url) {
    return url.includes(':');
  };

  var isAndroidProtocol = function isAndroidProtocol() {
    return platformQuery === 'android';
  };
  var isIOSProtocol = function isIOSProtocol() {
    return platformQuery === 'ios';
  };
  var _findMediaTypeUntilCanvasGroup = function findMediaTypeUntilCanvasGroup(replay, replayLayer, mediaType) {
    var parentReplayLayer = ut$1(replay, replayLayer.uuid);
    if (parentReplayLayer) {
      if (parentReplayLayer.mediaType === LayerMediaType.canvasGroup) {
        return null;
      }
      if (parentReplayLayer.mediaType === mediaType) {
        return parentReplayLayer;
      }
      return _findMediaTypeUntilCanvasGroup(replay, parentReplayLayer, mediaType);
    }
    return null;
  };
  var parseImage = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(photo, resources, existingData) {
      var _settings$mask;
      var imageSize, _existingData$selecte, location, newReplayLayer, sanitizedLocation, _yield$loadImage, width, height, scale, replayLayer, props, settings, imageLocation, renderedWidth, renderedHeight, _yield$loadImage2, _width, _height, parentLayer, maskGroup, uuid, maskImageLayer, maskGroupReplayLayer, layers, maskLayer, _maskGroupReplayLayer, maskLayerId;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            imageSize = isIOSProtocol() || isAndroidProtocol() ? 0 : 1;
            if (existingData.replay.context.layers[photo.uuid]) {
              _context.n = 2;
              break;
            }
            location = resources[photo.settings.photo].location;
            newReplayLayer = Ke$1({
              name: 'image',
              mediaType: LayerMediaType.photo,
              uuid: photo.uuid,
              meta: photo.meta,
              props: {
                image: {
                  id: resources[photo.settings.photo].id,
                  location: location,
                  type: 'photo',
                  width: imageSize,
                  height: imageSize
                }
              }
            }); // selecting the newly created layer here
            (_existingData$selecte = existingData.selectedLayerIds) === null || _existingData$selecte === void 0 || _existingData$selecte.push(photo.uuid);

            // location of the image with localhost if needed
            sanitizedLocation = hasProtocol(location) ? location : getImageUrl(location);
            _context.n = 1;
            return loadImage$1(sanitizedLocation);
          case 1:
            _yield$loadImage = _context.v;
            width = _yield$loadImage.width;
            height = _yield$loadImage.height;
            if (width && height) {
              scale = Math.min(existingData.replay.context.layout.width / width, existingData.replay.context.layout.height / height) * 0.9;
              newReplayLayer.props.scaleX.value = scale;
              newReplayLayer.props.scaleY.value = scale;
            }
            existingData.replay.context.layers[photo.uuid] = newReplayLayer;
            existingData.replay.context.layers[existingData.selectedCanvasId].props.children.value.push(photo.uuid);
          case 2:
            replayLayer = existingData.replay.context.layers[photo.uuid];
            props = replayLayer.props;
            settings = photo.settings;
            imageLocation = resources[settings.photo].location;
            if (!(props.image.value.location !== imageLocation)) {
              _context.n = 4;
              break;
            }
            renderedWidth = props.image.value.width * props.scaleX.value;
            renderedHeight = props.image.value.height * props.scaleY.value;
            _context.n = 3;
            return loadImage$1(imageLocation);
          case 3:
            _yield$loadImage2 = _context.v;
            _width = _yield$loadImage2.width;
            _height = _yield$loadImage2.height;
            props.scaleX.value = renderedWidth / _width;
            props.scaleY.value = renderedHeight / _height;
            props.image.value = _objectSpread2(_objectSpread2({}, props.image.value), {}, {
              location: imageLocation,
              width: _width,
              height: _height,
              type: 'photo'
            });
            props.image.meta.originalUrl = imageLocation;
          case 4:
            props.opacity.value = Ce$1(parseOpacity(settings.opacity)).value;
            props.blendMode.value = parseBlendMode$1(settings.blendmode);
            if (settings.stroke) {
              props.stroke.value = parseStroke$1(settings.stroke);
            }
            if (settings.shadow) {
              props.shadow.value = parseShadow$1(settings.shadow);
            }
            if ((_settings$mask = settings.mask) !== null && _settings$mask !== void 0 && _settings$mask.mask) {
              if (!_findMediaTypeUntilCanvasGroup(existingData.replay, replayLayer, LayerMediaType.maskGroup)) {
                parentLayer = ut$1(existingData.replay, replayLayer.uuid);
                maskGroup = Re$1({
                  name: 'mask',
                  mediaType: LayerMediaType.maskGroup,
                  props: {
                    width: props.image.value.width * props.scaleX.value / existingData.replay.context.layout.width,
                    height: props.image.value.height * props.scaleY.value / existingData.replay.context.layout.height
                  }
                });
                uuid = generateId();
                maskImageLayer = Ke$1({
                  name: 'mask-image',
                  mediaType: LayerMediaType.mask,
                  uuid: uuid,
                  props: {
                    blendMode: 'xor',
                    image: {
                      id: uuid,
                      type: 'photo',
                      location: '',
                      width: imageSize,
                      height: imageSize
                    }
                  }
                });
                maskGroup.props.children.value.push(maskImageLayer.uuid, replayLayer.uuid);
                parentLayer.props.children.value = parentLayer.props.children.value.map(function (childUuid) {
                  return childUuid === replayLayer.uuid ? maskGroup.uuid : childUuid;
                });
              }
              maskGroupReplayLayer = _findMediaTypeUntilCanvasGroup(existingData.replay, replayLayer, LayerMediaType.maskGroup);
              layers = pt$1(existingData.replay, maskGroupReplayLayer.uuid);
              maskLayer = layers.find(function (layer) {
                return layer.mediaType === LayerMediaType.mask;
              });
              if (maskLayer) {
                maskLayer.props.image.value = _objectSpread2(_objectSpread2({}, maskLayer.props.image.value), {}, {
                  location: resources[settings.mask.mask].location
                });
              }
            } else {
              _maskGroupReplayLayer = _findMediaTypeUntilCanvasGroup(existingData.replay, replayLayer, LayerMediaType.maskGroup);
              if (_maskGroupReplayLayer) {
                maskLayerId = _maskGroupReplayLayer.props.children.value.find(function (id) {
                  return existingData.replay.context.layers[id].mediaType === LayerMediaType.mask;
                });
                if (maskLayerId) {
                  existingData.replay = _mt(existingData.replay, maskLayerId);
                }
                existingData.replay = ft$1(existingData.replay, _maskGroupReplayLayer.uuid);
                existingData.replay = _mt(existingData.replay, _maskGroupReplayLayer.uuid);
              }
            }
          case 5:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function parseImage(_x, _x2, _x3) {
      return _ref.apply(this, arguments);
    };
  }();

  var blackListedLayers = [LayerMediaType.backgroundColor, LayerMediaType.collageCellGroup, LayerMediaType.canvasGroup, LayerMediaType.collageGroup, LayerMediaType.collageCell, LayerMediaType.cropGroup, LayerMediaType.crop, LayerMediaType.overlay, LayerMediaType.overlayGroup];
  var isBlackListedLayer = function isBlackListedLayer(layer) {
    return blackListedLayers.includes(layer.mediaType);
  };
  var isSimpleLayer = function isSimpleLayer(layer) {
    return Ze$1(layer) || Be$1(layer) || Je$1(layer) || tt$1(layer);
  };

  var DEFAULT_FONT_SIZE = 64;
  var hasLayersChange = function hasLayersChange(context) {
    return typeof context.images !== 'undefined' || typeof context.stickers !== 'undefined' || typeof context.shapes !== 'undefined' || typeof context.videos !== 'undefined' || typeof context.texts !== 'undefined' || typeof context.resources !== 'undefined';
  };
  var toReplayV3FromV2 = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var _getMiniappPackageIdA, miniappVersion, miniappPackageId, existingData, layersChanged, asyncFunctions, resources, _options$data$payload, _options$data$payload2, _options$data$payload3, _options$data$payload4, _options$data$payload5, allLayersIds;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options), miniappVersion = _getMiniappPackageIdA.miniappVersion, miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
            existingData = options.getPayloadPerMiniapp({
              packageId: miniappPackageId,
              version: miniappVersion,
              key: storeKeys$3.bootstrapPayload
            }) || {};
            if (!(isConfirmAction(options.data) && existingData.replay)) {
              _context.n = 2;
              break;
            }
            layersChanged = hasLayersChange(options.data.payload);
            asyncFunctions = [];
            existingData.selectedLayerIds = existingData.selectedLayerIds || [];
            resources = options.data.payload.resources || {};
            if (layersChanged) {
              allLayersIds = [];
              (_options$data$payload = options.data.payload.videos) === null || _options$data$payload === void 0 || _options$data$payload.forEach(function (video) {
                allLayersIds.push(video.uuid);
                if (!existingData.replay.context.layers[video.uuid]) {
                  var _existingData$selecte;
                  existingData.replay.context.layers[video.uuid] = We$1({
                    uuid: video.uuid,
                    name: 'video',
                    mediaType: LayerMediaType.video,
                    props: {
                      muted: false,
                      repeat: false,
                      speed: 1,
                      volume: 1,
                      trimEnd: 1,
                      trimStart: 0,
                      video: {},
                      blendMode: parseBlendMode$1(video.settings.blendmode)
                    }
                  });
                  existingData.replay.context.layers[existingData.selectedCanvasId].props.children.value.push(video.uuid);
                  (_existingData$selecte = existingData.selectedLayerIds) === null || _existingData$selecte === void 0 || _existingData$selecte.push(video.uuid);
                }
                var replayLayer = existingData.replay.context.layers[video.uuid];
                var props = replayLayer.props;
                var settings = video.settings;
                props.duration.value = Ce$1(video.settings.duration).value;
                props.startTime.value = Ce$1(settings.start_time).value;
                props.trimStart.value = Ce$1(settings.trim_start).value;
                props.trimEnd.value = Ce$1(settings.trim_end).value;
                props.volume.value = Ce$1(settings.volume).value;
                props.video.value = _objectSpread2(_objectSpread2({}, props.video.value), {}, {
                  location: resources[settings.video].location,
                  type: 'video'
                });
                props.blendMode.value = parseBlendMode$1(settings.blendmode);
              });
              (_options$data$payload2 = options.data.payload.images) === null || _options$data$payload2 === void 0 || _options$data$payload2.forEach(function (photo) {
                allLayersIds.push(photo.uuid);
                asyncFunctions.push(parseImage(photo, resources, existingData));
              });
              (_options$data$payload3 = options.data.payload.stickers) === null || _options$data$payload3 === void 0 || _options$data$payload3.forEach(function (sticker) {
                allLayersIds.push(sticker.uuid);
                var resource = resources[sticker.settings.sticker];
                if (resource.type === 'photo') {
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  // @ts-ignore
                  asyncFunctions.push(parseImage(_objectSpread2(_objectSpread2({}, sticker), {}, {
                    settings: _objectSpread2(_objectSpread2({}, sticker.settings), {}, {
                      photo: sticker.settings.sticker
                    })
                  }), resources, existingData));
                } else {
                  asyncFunctions.push(parseShape(_objectSpread2(_objectSpread2({}, sticker), {}, {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    settings: _objectSpread2(_objectSpread2({}, sticker.settings), {}, {
                      shape: sticker.settings.sticker
                    })
                  }), resources, existingData));
                }
              });
              (_options$data$payload4 = options.data.payload.texts) === null || _options$data$payload4 === void 0 || _options$data$payload4.forEach(function (text) {
                var _props$ranges$value$;
                allLayersIds.push(text.uuid);
                if (!existingData.replay.context.layers[text.uuid]) {
                  var _existingData$selecte2;
                  existingData.replay.context.layers[text.uuid] = $e$1({
                    uuid: text.uuid,
                    name: 'text',
                    mediaType: LayerMediaType.text,
                    props: {
                      ranges: [],
                      width: 1,
                      font: {}
                    }
                  });
                  existingData.replay.context.layers[existingData.selectedCanvasId].props.children.value.push(text.uuid);
                  (_existingData$selecte2 = existingData.selectedLayerIds) === null || _existingData$selecte2 === void 0 || _existingData$selecte2.push(text.uuid);
                }
                var replayLayer = existingData.replay.context.layers[text.uuid];
                var props = replayLayer.props;
                var settings = text.settings;
                props.alignment.value = settings.alignment === 'justify' ? 'center' : settings.alignment;
                props.letterSpacing.value = Ce$1(settings.letter_spacing).value;
                props.lineHeight.value = Ce$1(settings.line_spacing).value;
                props.bend.value = Ce$1(settings.bend).value;
                if (settings.stroke) {
                  props.stroke.value = parseStroke$1(settings.stroke);
                }
                if (settings.shadow) {
                  props.shadow.value = parseShadow$1(settings.shadow);
                }
                props.opacity.value = Ce$1(parseOpacity(settings.opacity)).value;
                props.blendMode.value = parseBlendMode$1(settings.blendmode);
                props.ranges.value = [_objectSpread2(_objectSpread2({}, props.ranges.value[0]), {}, {
                  text: settings.text,
                  fill: parsePattern$1(settings.fill),
                  format: settings.format,
                  fontSize: ((_props$ranges$value$ = props.ranges.value[0]) === null || _props$ranges$value$ === void 0 ? void 0 : _props$ranges$value$.fontSize) || DEFAULT_FONT_SIZE
                })];
                if (settings.font) {
                  props.font.value = _objectSpread2(_objectSpread2({}, resources[settings.font]), {}, {
                    id: text.meta.fontFamily || resources[settings.font].id,
                    type: 'font'
                  });
                }
                //   highlight?: V6TextHighlight;
              });
              (_options$data$payload5 = options.data.payload.shapes) === null || _options$data$payload5 === void 0 || _options$data$payload5.forEach(function (shape) {
                allLayersIds.push(shape.uuid);
                asyncFunctions.push(parseShape(shape, resources, existingData));
              });
              Object.values(existingData.replay.context.layers).forEach(function (layer) {
                if (!isBlackListedLayer(layer) && isSimpleLayer(layer) && !allLayersIds.includes(layer.uuid) && layer.mediaType !== LayerMediaType.mask) {
                  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- guarded by `if (existingData.replay)` above; narrowing is lost inside this forEach callback
                  existingData.replay = _mt(existingData.replay, layer.uuid);
                }
              });
            }
            if (options.data.payload.artboard) {
              existingData.replay.context.layout.width = options.data.payload.artboard.width;
              existingData.replay.context.layout.height = options.data.payload.artboard.height;
            }
            _context.n = 1;
            return Promise.all(asyncFunctions);
          case 1:
            return _context.a(2, _objectSpread2(_objectSpread2({}, options), {}, {
              data: _objectSpread2(_objectSpread2({}, options.data), {}, {
                payload: _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
                  replay: layersChanged ? existingData.replay : undefined,
                  selectedCanvasId: existingData.selectedCanvasId
                })
              })
            }));
          case 2:
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function toReplayV3FromV2(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  var jsonToStringJson = function jsonToStringJson(json) {
    return Object.entries(json).reduce(function (acc, _ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        key = _ref2[0],
        value = _ref2[1];
      acc[key] = JSON.stringify(value);
      return acc;
    }, {});
  };
  var parseBlendMode = function parseBlendMode(blendMode) {
    return blendMode === 'source-over' ? 'normal' : blendMode.replaceAll('-', '_');
  };

  // const blackListedLayers = [
  //   LayerMediaType.backgroundColor,
  //   LayerMediaType.collageCellGroup,
  //   LayerMediaType.canvasGroup,
  //   LayerMediaType.backgroundImage,
  //   LayerMediaType.collageGroup,
  // ];

  var parseTransform = function parseTransform(layer) {
    if (Qe$1(layer)) return defaultTransform;
    return _objectSpread2(_objectSpread2({}, defaultTransform), {}, {
      position: {
        x: layer.props.x.value,
        y: layer.props.y.value
      },
      scale: layer.props.scaleX.value,
      rotation: layer.props.rotation.value,
      aspect_scale: layer.props.scaleX.value / layer.props.scaleY.value,
      flipped: {
        horizontal: layer.props.scaleX.value < 0,
        vertical: layer.props.scaleY.value < 0
      }
    });
  };
  var parseStroke = function parseStroke(stroke) {
    if (!stroke) return;
    return {
      pattern: parsePattern(stroke.pattern),
      width: stroke.width,
      linecap: stroke.linecap,
      linejoin: stroke.linejoin
    };
  };
  var parseShadow = function parseShadow(shadow) {
    if (!shadow) return;
    var color = shadow.color,
      offset = shadow.offset,
      blur = shadow.blur;
    return {
      color: color,
      offset_x: offset.x,
      offset_y: offset.y,
      blur: blur
    };
  };
  var parsePattern = function parsePattern(pattern) {
    var _pattern$gradient, _pattern$texture;
    var gradient = (_pattern$gradient = pattern.gradient) !== null && _pattern$gradient !== void 0 && _pattern$gradient.colors ? pattern.gradient : undefined;
    var v6Gradient = gradient && {
      colors: gradient.colors.map(function (_ref3) {
        var value = _ref3.value;
        return value;
      }),
      angle: gradient.angle
    };
    return {
      solid: pattern.color,
      gradient: v6Gradient,
      texture: (_pattern$texture = pattern.texture) === null || _pattern$texture === void 0 ? void 0 : _pattern$texture.location,
      opacity: 1
    };
  };
  function fromReplayV3toV2(options) {
    if (!isConfirmAction(options.data) && !isBootstrapAction(options.data)) return options;
    var replay = options.data.payload.replay;
    var replayLayers = replay === null || replay === void 0 ? void 0 : replay.context.layers;
    var resources = {};
    var v2Layers = replayLayers && Object.values(replayLayers).reduce(function (acc, layer) {
      if (isBlackListedLayer(layer)) return acc;
      if (Be$1(layer)) {
        var resourceId = layer.props.video.value.id;
        resources[resourceId] = _objectSpread2(_objectSpread2({}, layer.props.video.value), {}, {
          source: 'picsart'
        });
        var v2Layer = {
          settings: {
            video: resourceId,
            visible: true,
            start_time: layer.props.startTime.value,
            duration: layer.props.duration.value,
            trim_start: layer.props.trimStart.value,
            trim_end: layer.props.trimEnd.value,
            transform: parseTransform(layer),
            volume: layer.props.volume.value,
            blendmode: parseBlendMode(layer.props.blendMode.value)
          },
          meta: jsonToStringJson(layer.meta),
          type: 'video',
          uuid: layer.uuid
        };
        acc.videos.push(v2Layer);
      } else if (tt$1(layer) && layer.mediaType !== LayerMediaType.mask) {
        var isSticker = layer.mediaType === 'STICKER';
        var _resourceId = layer.props.image.value.id;
        resources[_resourceId] = _objectSpread2(_objectSpread2({}, layer.props.image.value), {}, {
          source: 'picsart'
        });
        var parentReplayLayer = ut$1(replay, layer.uuid);
        var isInCropGroup = parentReplayLayer.mediaType === 'CROP_GROUP';
        var possibleMaskGroup = isInCropGroup ? ut$1(replay, parentReplayLayer.uuid) : parentReplayLayer;
        var isInMaskGroup = possibleMaskGroup.mediaType === LayerMediaType.maskGroup;
        var maskLayerId = isInMaskGroup && possibleMaskGroup.props.children.value.find(function (childId) {
          return replay.context.layers[childId].mediaType === 'MASK';
        });
        var maskLayer = !!maskLayerId && replayLayers[maskLayerId];
        var maskResourceId = maskLayer ? maskLayer.props.image.value.id || maskLayer.uuid : '';
        if (maskLayer) {
          resources[maskResourceId] = _objectSpread2(_objectSpread2({}, maskLayer.props.image.value), {}, {
            source: 'picsart'
          });
        }
        var props = {
          transform: parseTransform(layer),
          opacity: layer.props.opacity.value,
          blendmode: parseBlendMode(layer.props.blendMode.value),
          mask: _objectSpread2(_objectSpread2({}, defaultMask), {}, {
            mask: maskResourceId
          }),
          stroke: parseStroke(layer.props.stroke.value),
          shadow: parseShadow(layer.props.shadow.value)
        };
        if (isSticker) {
          var _v2Layer = {
            settings: _objectSpread2({
              sticker: _resourceId
            }, props),
            meta: jsonToStringJson(layer.meta),
            type: 'sticker',
            uuid: layer.uuid
          };
          acc.stickers.push(_v2Layer);
          return acc;
        }
        var _v2Layer2 = {
          settings: _objectSpread2({
            photo: _resourceId
          }, props),
          meta: jsonToStringJson(layer.meta),
          type: isSticker ? 'sticker' : 'photo',
          uuid: layer.uuid
        };
        acc.images.push(_v2Layer2);
      } else if (Je$1(layer)) {
        var _resourceId2 = layer.props.font.value.id;
        resources[_resourceId2] = _objectSpread2(_objectSpread2({}, layer.props.font.value), {}, {
          source: 'picsart'
        });
        var _v2Layer3 = {
          settings: {
            text: layer.props.ranges.value.map(function (_ref4) {
              var text = _ref4.text;
              return text;
            }).join(''),
            lines: [],
            font: _resourceId2,
            alignment: layer.props.alignment.value,
            letter_spacing: layer.props.letterSpacing.value,
            line_spacing: layer.props.lineHeight.value,
            bend: layer.props.bend.value,
            stroke: parseStroke(layer.props.stroke.value),
            shadow: parseShadow(layer.props.shadow.value),
            fill: parsePattern(layer.props.ranges.value[0].fill),
            opacity: layer.props.opacity.value,
            transform: parseTransform(layer),
            blendmode: parseBlendMode(layer.props.blendMode.value),
            format: layer.props.ranges.value[0].format,
            perspective_points: []
          },
          meta: jsonToStringJson(layer.meta),
          type: 'text',
          uuid: layer.uuid
        };
        acc.texts.push(_v2Layer3);
      } else if (Ze$1(layer)) {
        var _resourceId3 = layer.props.shape.value.id;
        resources[_resourceId3] = _objectSpread2(_objectSpread2({}, layer.props.shape.value), {}, {
          source: 'picsart'
        });
        var _v2Layer4 = {
          settings: {
            shape: _resourceId3,
            transform: parseTransform(layer),
            opacity: layer.props.opacity.value,
            blendmode: parseBlendMode(layer.props.blendMode.value),
            drawing_mode: 'fill_inside',
            stroke: parseStroke(layer.props.stroke.value),
            shadow: parseShadow(layer.props.shadow.value),
            adjust: layer.props.paths.value.map(function (adjust) {
              return _objectSpread2(_objectSpread2({}, adjust), {}, {
                path: adjust.d,
                fill: parsePattern(adjust.fill),
                stroke: parseStroke(adjust.stroke)
              });
            }),
            rect: {
              w: layer.props.width.value * (replay === null || replay === void 0 ? void 0 : replay.context.layout.width),
              h: layer.props.height.value * (replay === null || replay === void 0 ? void 0 : replay.context.layout.height),
              x: 0,
              y: 0
            }
          },
          meta: jsonToStringJson(layer.meta),
          type: 'shape',
          uuid: layer.uuid
        };
        acc.shapes.push(_v2Layer4);
      }
      return acc;
    }, {
      videos: [],
      images: [],
      stickers: [],
      texts: [],
      shapes: []
    });
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: _objectSpread2(_objectSpread2(_objectSpread2({}, options.data.payload), v2Layers), {}, {
          resources: resources
        }, replay && {
          artboard: {
            width: replay.context.layout.width,
            height: replay.context.layout.height
          }
        })
      })
    });
  }

  var sendDialogMessageResolver = function sendDialogMessageResolver(options) {
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    var dialogResolveIds = options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: 'v8DialogResolveIds'
    }) || [];
    if (!dialogResolveIds.length) return options;
    if (!dialogResolveIds.includes(options.data.payload.resolveId)) return options;
    var payload = options.data.payload;
    var _ref = payload.result,
      result = _ref.result;
    var isDismissed = result === 'dismissed';
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: _objectSpread2(_objectSpread2({}, payload), {}, {
          result: {
            reason: isDismissed ? 'dismiss' : 'success',
            buttonIndex: isDismissed ? -1 : result === 'primary' ? 0 : 1
          }
        })
      })
    });
  };

  function sendNotifierMessage(options) {
    if (!isShowNotifierMessageAction(options.data)) return options;
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: {
          type: options.data.payload.type,
          params: options.data.payload.options
        }
      })
    });
  }

  function openFileChooserResponse(options) {
    if (!isOpenFileChooserResponseAction(options.data)) return options;
    var photoResources = options.data.payload.resources.filter(function (resource) {
      return resource.type === 'photo';
    });
    var videoResources = options.data.payload.resources.filter(function (resource) {
      return resource.type === 'video';
    });
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        payload: {
          images: photoResources.map(function (resource) {
            return {
              settings: _objectSpread2(_objectSpread2({}, defaultImageLayerParams), {}, {
                photo: resource.id
              }),
              uuid: generateId(),
              type: 'photo',
              meta: {}
            };
          }),
          videos: videoResources.map(function (resource) {
            return {
              settings: _objectSpread2(_objectSpread2({}, defaultVideoLayerParams), {}, {
                video: resource.id
              }),
              uuid: generateId(),
              type: 'video',
              meta: {}
            };
          }),
          texts: [],
          resources: options.data.payload.resources.reduce(function (acc, resource) {
            acc[resource.id] = {
              location: hasProtocol(resource.location) ? resource.location : getImageUrl(resource.location),
              type: resource.type,
              id: resource.id,
              source: 'user_generated'
            };
            return acc;
          }, {})
        }
      })
    });
  }

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  function runV7ToV8Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v7',
      migrateTo: 'v8'
    }, [exportFiles, sendDialogMessage, sendNotifierMessage, toReplayV3FromV2]);
  }

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  function runV8ToV7Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v8',
      migrateTo: 'v7'
    }, [receiveMessages$5, sendDialogMessageResolver, generateResultImageResponse, fromReplayV3toV2, openFileChooserResponse]);
  }

  var _excluded$2 = ["hidden", "locked", "type"],
    _excluded2$2 = ["hidden", "locked", "type"];
  var e$1 = Symbol["for"]("immer-nothing"),
    t$1 = Symbol["for"]("immer-draftable"),
    r$1 = Symbol["for"]("immer-state");
  function o$1(e) {
    throw new Error("[Immer] minified error nr: ".concat(e, ". Full error at: https://bit.ly/3cXEKWf"));
  }
  var a = Object.getPrototypeOf;
  function i$1(e) {
    return !!e && !!e[r$1];
  }
  function c$1(e) {
    var _e$constructor;
    return !!e && (u$1(e) || Array.isArray(e) || !!e[t$1] || !!((_e$constructor = e.constructor) !== null && _e$constructor !== void 0 && _e$constructor[t$1]) || y$1(e) || h$1(e));
  }
  var s$1 = Object.prototype.constructor.toString();
  function u$1(e) {
    if (!e || "object" != _typeof$1(e)) return false;
    var t = a(e);
    if (null === t) return true;
    var r = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
    return r === Object || "function" == typeof r && Function.toString.call(r) === s$1;
  }
  function l$1(e, t) {
    0 === p$1(e) ? Object.entries(e).forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        r = _ref2[0],
        n = _ref2[1];
      t(r, n, e);
    }) : e.forEach(function (r, n) {
      return t(n, r, e);
    });
  }
  function p$1(e) {
    var t = e[r$1];
    return t ? t.type_ : Array.isArray(e) ? 1 : y$1(e) ? 2 : h$1(e) ? 3 : 0;
  }
  function f$1(e, t) {
    return 2 === p$1(e) ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
  }
  function d$1(e, t, r) {
    var n = p$1(e);
    2 === n ? e.set(t, r) : 3 === n ? e.add(r) : e[t] = r;
  }
  function y$1(e) {
    return e instanceof Map;
  }
  function h$1(e) {
    return e instanceof Set;
  }
  function v$1(e) {
    return e.copy_ || e.base_;
  }
  function _$1(e, t) {
    if (y$1(e)) return new Map(e);
    if (h$1(e)) return new Set(e);
    if (Array.isArray(e)) return Array.prototype.slice.call(e);
    if (!t && u$1(e)) {
      if (!a(e)) {
        var _t2 = Object.create(null);
        return Object.assign(_t2, e);
      }
      return _objectSpread2({}, e);
    }
    var n = Object.getOwnPropertyDescriptors(e);
    delete n[r$1];
    var o = Reflect.ownKeys(n);
    for (var _t3 = 0; _t3 < o.length; _t3++) {
      var _r3 = o[_t3],
        _a = n[_r3];
      false === _a.writable && (_a.writable = true, _a.configurable = true), (_a.get || _a.set) && (n[_r3] = {
        configurable: true,
        writable: true,
        enumerable: _a.enumerable,
        value: e[_r3]
      });
    }
    return Object.create(a(e), n);
  }
  function b$1(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    return g$1(e) || i$1(e) || !c$1(e) || (p$1(e) > 1 && (e.set = e.add = e.clear = e["delete"] = m$1), Object.freeze(e), t && l$1(e, function (e, t) {
      return b$1(t, true);
    })), e;
  }
  function m$1() {
    o$1(2);
  }
  function g$1(e) {
    return Object.isFrozen(e);
  }
  var j$1,
    O$1 = {};
  function w$1(e) {
    var t = O$1[e];
    return t || o$1(0), t;
  }
  function A$1() {
    return j$1;
  }
  function S$1(e, t) {
    t && (w$1("Patches"), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
  }
  function x$1(e) {
    z$1(e), e.drafts_.forEach(E$1), e.drafts_ = null;
  }
  function z$1(e) {
    e === j$1 && (j$1 = e.parent_);
  }
  function P$1(e) {
    return j$1 = {
      drafts_: [],
      parent_: j$1,
      immer_: e,
      canAutoFreeze_: true,
      unfinalizedDrafts_: 0
    };
  }
  function E$1(e) {
    var t = e[r$1];
    0 === t.type_ || 1 === t.type_ ? t.revoke_() : t.revoked_ = true;
  }
  function k$1(t, n) {
    n.unfinalizedDrafts_ = n.drafts_.length;
    var a = n.drafts_[0];
    return void 0 !== t && t !== a ? (a[r$1].modified_ && (x$1(n), o$1(4)), c$1(t) && (t = I$1(n, t), n.parent_ || F$1(n, t)), n.patches_ && w$1("Patches").generateReplacementPatches_(a[r$1].base_, t, n.patches_, n.inversePatches_)) : t = I$1(n, a, []), x$1(n), n.patches_ && n.patchListener_(n.patches_, n.inversePatches_), t !== e$1 ? t : void 0;
  }
  function I$1(e, t, n) {
    if (g$1(t)) return t;
    var o = t[r$1];
    if (!o) return l$1(t, function (r, a) {
      return D$1(e, o, t, r, a, n);
    }), t;
    if (o.scope_ !== e) return t;
    if (!o.modified_) return F$1(e, o.base_, true), o.base_;
    if (!o.finalized_) {
      o.finalized_ = true, o.scope_.unfinalizedDrafts_--;
      var _t4 = o.copy_;
      var _r4 = _t4,
        _a2 = false;
      3 === o.type_ && (_r4 = new Set(_t4), _t4.clear(), _a2 = true), l$1(_r4, function (r, i) {
        return D$1(e, o, _t4, r, i, n, _a2);
      }), F$1(e, _t4, false), n && e.patches_ && w$1("Patches").generatePatches_(o, n, e.patches_, e.inversePatches_);
    }
    return o.copy_;
  }
  function D$1(e, t, r, n, a, s, u) {
    if (i$1(a)) {
      var _o3 = I$1(e, a, s && t && 3 !== t.type_ && !f$1(t.assigned_, n) ? s.concat(n) : void 0);
      if (d$1(r, n, _o3), !i$1(_o3)) return;
      e.canAutoFreeze_ = false;
    } else u && r.add(a);
    if (c$1(a) && !g$1(a)) {
      if (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1) return;
      I$1(e, a), t && t.scope_.parent_ || F$1(e, a);
    }
  }
  function F$1(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && b$1(t, r);
  }
  var N$1 = {
      get: function get(e, t) {
        if (t === r$1) return e;
        var n = v$1(e);
        if (!f$1(n, t)) return function (e, t, r, _n$get) {
          var n = M$1(t, r);
          return n ? "value" in n ? n.value : (_n$get = n.get) === null || _n$get === void 0 ? void 0 : _n$get.call(e.draft_) : void 0;
        }(e, n, t);
        var o = n[t];
        return e.finalized_ || !c$1(o) ? o : o === T$1(e.base_, t) ? (C$1(e), e.copy_[t] = L$1(o, e)) : o;
      },
      has: function has(e, t) {
        return t in v$1(e);
      },
      ownKeys: function ownKeys(e) {
        return Reflect.ownKeys(v$1(e));
      },
      set: function set(e, t, n) {
        var o = M$1(v$1(e), t);
        if (o !== null && o !== void 0 && o.set) return o.set.call(e.draft_, n), true;
        if (!e.modified_) {
          var _o4 = T$1(v$1(e), t),
            _c = _o4 === null || _o4 === void 0 ? void 0 : _o4[r$1];
          if (_c && _c.base_ === n) return e.copy_[t] = n, e.assigned_[t] = false, true;
          if (((a = n) === (i = _o4) ? 0 !== a || 1 / a == 1 / i : a != a && i != i) && (void 0 !== n || f$1(e.base_, t))) return true;
          C$1(e), U$1(e);
        }
        var a, i;
        return e.copy_[t] === n && (void 0 !== n || t in e.copy_) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = n, e.assigned_[t] = true), true;
      },
      deleteProperty: function deleteProperty(e, t) {
        return void 0 !== T$1(e.base_, t) || t in e.base_ ? (e.assigned_[t] = false, C$1(e), U$1(e)) : delete e.assigned_[t], e.copy_ && delete e.copy_[t], true;
      },
      getOwnPropertyDescriptor: function getOwnPropertyDescriptor(e, t) {
        var r = v$1(e),
          n = Reflect.getOwnPropertyDescriptor(r, t);
        return n ? {
          writable: true,
          configurable: 1 !== e.type_ || "length" !== t,
          enumerable: n.enumerable,
          value: r[t]
        } : n;
      },
      defineProperty: function defineProperty() {
        o$1(11);
      },
      getPrototypeOf: function getPrototypeOf(e) {
        return a(e.base_);
      },
      setPrototypeOf: function setPrototypeOf() {
        o$1(12);
      }
    },
    R$1 = {};
  function T$1(e, t) {
    var n = e[r$1];
    return (n ? v$1(n) : e)[t];
  }
  function M$1(e, t) {
    if (!(t in e)) return;
    var r = a(e);
    for (; r;) {
      var _e2 = Object.getOwnPropertyDescriptor(r, t);
      if (_e2) return _e2;
      r = a(r);
    }
  }
  function U$1(e) {
    e.modified_ || (e.modified_ = true, e.parent_ && U$1(e.parent_));
  }
  function C$1(e) {
    e.copy_ || (e.copy_ = _$1(e.base_, e.scope_.immer_.useStrictShallowCopy_));
  }
  l$1(N$1, function (e, t) {
    R$1[e] = function () {
      return arguments[0] = arguments[0][0], t.apply(this, arguments);
    };
  }), R$1.deleteProperty = function (e, t) {
    return R$1.set.call(this, e, t, void 0);
  }, R$1.set = function (e, t, r) {
    return N$1.set.call(this, e[0], t, r, e[0]);
  };
  function L$1(e, t) {
    var r = y$1(e) ? w$1("MapSet").proxyMap_(e, t) : h$1(e) ? w$1("MapSet").proxySet_(e, t) : function (e, t) {
      var r = Array.isArray(e),
        n = {
          type_: r ? 1 : 0,
          scope_: t ? t.scope_ : A$1(),
          modified_: false,
          finalized_: false,
          assigned_: {},
          parent_: t,
          base_: e,
          draft_: null,
          copy_: null,
          revoke_: null,
          isManual_: false
        };
      var o = n,
        a = N$1;
      r && (o = [n], a = R$1);
      var _Proxy$revocable = Proxy.revocable(o, a),
        i = _Proxy$revocable.revoke,
        c = _Proxy$revocable.proxy;
      return n.draft_ = c, n.revoke_ = i, c;
    }(e, t);
    return (t ? t.scope_ : A$1()).drafts_.push(r), r;
  }
  function $$1(e) {
    return i$1(e) || o$1(10), V$1(e);
  }
  function V$1(e) {
    if (!c$1(e) || g$1(e)) return e;
    var t = e[r$1];
    var n;
    if (t) {
      if (!t.modified_) return t.base_;
      t.finalized_ = true, n = _$1(e, t.scope_.immer_.useStrictShallowCopy_);
    } else n = _$1(e, true);
    return l$1(n, function (e, t) {
      d$1(n, e, V$1(t));
    }), t && (t.finalized_ = false), n;
  }
  var B$1 = new (/*#__PURE__*/function () {
      function _class(t) {
        var _this = this;
        _classCallCheck(this, _class);
        this.autoFreeze_ = true, this.useStrictShallowCopy_ = false, this.produce = function (t, r, n) {
          if ("function" == typeof t && "function" != typeof r) {
            var _e3 = r;
            r = t;
            var _n2 = _this;
            return function () {
              var _this2 = this;
              var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : _e3;
              for (var _len2 = arguments.length, o = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                o[_key2 - 1] = arguments[_key2];
              }
              return _n2.produce(t, function (e) {
                var _r5;
                return (_r5 = r).call.apply(_r5, [_this2, e].concat(o));
              });
            };
          }
          var a;
          if ("function" != typeof r && o$1(6), void 0 !== n && "function" != typeof n && o$1(7), c$1(t)) {
            var _e4 = P$1(_this),
              _o5 = L$1(t, void 0);
            var _i = true;
            try {
              a = r(_o5), _i = !1;
            } finally {
              _i ? x$1(_e4) : z$1(_e4);
            }
            return S$1(_e4, n), k$1(a, _e4);
          }
          if (!t || "object" != _typeof$1(t)) {
            if (a = r(t), void 0 === a && (a = t), a === e$1 && (a = void 0), _this.autoFreeze_ && b$1(a, true), n) {
              var _e5 = [],
                _r6 = [];
              w$1("Patches").generateReplacementPatches_(t, a, _e5, _r6), n(_e5, _r6);
            }
            return a;
          }
          o$1(1);
        }, this.produceWithPatches = function (e, t) {
          if ("function" == typeof e) return function (t) {
            for (var _len3 = arguments.length, r = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
              r[_key3 - 1] = arguments[_key3];
            }
            return _this.produceWithPatches(t, function (t) {
              return e.apply(void 0, [t].concat(r));
            });
          };
          var r, n;
          return [_this.produce(e, t, function (e, t) {
            r = e, n = t;
          }), r, n];
        }, "boolean" == typeof (t === null || t === void 0 ? void 0 : t.autoFreeze) && this.setAutoFreeze(t.autoFreeze), "boolean" == typeof (t === null || t === void 0 ? void 0 : t.useStrictShallowCopy) && this.setUseStrictShallowCopy(t.useStrictShallowCopy);
      }
      return _createClass(_class, [{
        key: "createDraft",
        value: function createDraft(e) {
          c$1(e) || o$1(8), i$1(e) && (e = $$1(e));
          var t = P$1(this),
            n = L$1(e, void 0);
          return n[r$1].isManual_ = true, z$1(t), n;
        }
      }, {
        key: "finishDraft",
        value: function finishDraft(e, t) {
          var n = e && e[r$1];
          n && n.isManual_ || o$1(9);
          var a = n.scope_;
          return S$1(a, t), k$1(void 0, a);
        }
      }, {
        key: "setAutoFreeze",
        value: function setAutoFreeze(e) {
          this.autoFreeze_ = e;
        }
      }, {
        key: "setUseStrictShallowCopy",
        value: function setUseStrictShallowCopy(e) {
          this.useStrictShallowCopy_ = e;
        }
      }, {
        key: "applyPatches",
        value: function applyPatches(e, t) {
          var r;
          for (r = t.length - 1; r >= 0; r--) {
            var _n3 = t[r];
            if (0 === _n3.path.length && "replace" === _n3.op) {
              e = _n3.value;
              break;
            }
          }
          r > -1 && (t = t.slice(r + 1));
          var n = w$1("Patches").applyPatches_;
          return i$1(e) ? n(e, t) : this.produce(e, function (e) {
            return n(e, t);
          });
        }
      }]);
    }())(),
    G$1 = B$1.produce;
  B$1.produceWithPatches.bind(B$1);
  var W$1 = B$1.setAutoFreeze.bind(B$1);
  var J$1;
  B$1.setUseStrictShallowCopy.bind(B$1), B$1.applyPatches.bind(B$1), B$1.createDraft.bind(B$1), B$1.finishDraft.bind(B$1);
  var K$1 = new Uint8Array(16);
  function q$1() {
    if (!J$1 && (J$1 = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !J$1)) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    return J$1(K$1);
  }
  var X$1 = [];
  for (var _e6 = 0; _e6 < 256; ++_e6) X$1.push((_e6 + 256).toString(16).slice(1));
  var Y$1 = {
    randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
  };
  function H$1(e, t, r) {
    if (Y$1.randomUUID && !t && !e) return Y$1.randomUUID();
    var n = (e = e || {}).random || (e.rng || q$1)();
    if (n[6] = 15 & n[6] | 64, n[8] = 63 & n[8] | 128, t) ;
    return function (e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return X$1[e[t + 0]] + X$1[e[t + 1]] + X$1[e[t + 2]] + X$1[e[t + 3]] + "-" + X$1[e[t + 4]] + X$1[e[t + 5]] + "-" + X$1[e[t + 6]] + X$1[e[t + 7]] + "-" + X$1[e[t + 8]] + X$1[e[t + 9]] + "-" + X$1[e[t + 10]] + X$1[e[t + 11]] + X$1[e[t + 12]] + X$1[e[t + 13]] + X$1[e[t + 14]] + X$1[e[t + 15]];
    }(n);
  }
  var Z$1 = "root";
  var ee$1 = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
  function te$1(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e["default"] : e;
  }
  var re$1 = function re() {
    this.__data__ = [], this.size = 0;
  };
  var ne = function ne(e, t) {
      return e === t || e != e && t != t;
    },
    oe = ne;
  var ae = function ae(e, t) {
      for (var r = e.length; r--;) if (oe(e[r][0], t)) return r;
      return -1;
    },
    ie = ae,
    ce = Array.prototype.splice;
  var se = ae;
  var ue = ae;
  var le = ae;
  var pe = re$1,
    fe = function fe(e) {
      var t = this.__data__,
        r = ie(t, e);
      return !(r < 0) && (r == t.length - 1 ? t.pop() : ce.call(t, r, 1), --this.size, true);
    },
    de = function de(e) {
      var t = this.__data__,
        r = se(t, e);
      return r < 0 ? void 0 : t[r][1];
    },
    ye = function ye(e) {
      return ue(this.__data__, e) > -1;
    },
    he = function he(e, t) {
      var r = this.__data__,
        n = le(r, e);
      return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this;
    };
  function ve(e) {
    var t = -1,
      r = null == e ? 0 : e.length;
    for (this.clear(); ++t < r;) {
      var n = e[t];
      this.set(n[0], n[1]);
    }
  }
  ve.prototype.clear = pe, ve.prototype["delete"] = fe, ve.prototype.get = de, ve.prototype.has = ye, ve.prototype.set = he;
  var _e = ve,
    be = _e;
  var me = function me() {
    this.__data__ = new be(), this.size = 0;
  };
  var ge = function ge(e) {
    var t = this.__data__,
      r = t["delete"](e);
    return this.size = t.size, r;
  };
  var je = function je(e) {
    return this.__data__.get(e);
  };
  var Oe = function Oe(e) {
      return this.__data__.has(e);
    },
    we = "object" == _typeof$1(ee$1) && ee$1 && ee$1.Object === Object && ee$1,
    Ae = we,
    Se = "object" == (typeof self === "undefined" ? "undefined" : _typeof$1(self)) && self && self.Object === Object && self,
    xe = Ae || Se || Function("return this")(),
    ze = xe.Symbol,
    Pe = ze,
    Ee = Object.prototype,
    ke = Ee.hasOwnProperty,
    Ie = Ee.toString,
    De = Pe ? Pe.toStringTag : void 0;
  var Fe = function Fe(e) {
      var t = ke.call(e, De),
        r = e[De];
      try {
        e[De] = void 0;
        var n = !0;
      } catch (e) {}
      var o = Ie.call(e);
      return n && (t ? e[De] = r : delete e[De]), o;
    },
    Ne = Object.prototype.toString;
  var Re = Fe,
    Te = function Te(e) {
      return Ne.call(e);
    },
    Me = ze ? ze.toStringTag : void 0;
  var Ue = function Ue(e) {
    return null == e ? void 0 === e ? "[object Undefined]" : "[object Null]" : Me && Me in Object(e) ? Re(e) : Te(e);
  };
  var Ce = function Ce(e) {
      var t = _typeof$1(e);
      return null != e && ("object" == t || "function" == t);
    },
    Le = Ue,
    $e = Ce;
  var Ve,
    Be = function Be(e) {
      if (!$e(e)) return false;
      var t = Le(e);
      return "[object Function]" == t || "[object GeneratorFunction]" == t || "[object AsyncFunction]" == t || "[object Proxy]" == t;
    },
    Ge = xe["__core-js_shared__"],
    We = (Ve = /[^.]+$/.exec(Ge && Ge.keys && Ge.keys.IE_PROTO || "")) ? "Symbol(src)_1." + Ve : "";
  var Je = function Je(e) {
      return !!We && We in e;
    },
    Ke = Function.prototype.toString;
  var qe = function qe(e) {
      if (null != e) {
        try {
          return Ke.call(e);
        } catch (e) {}
        try {
          return e + "";
        } catch (e) {}
      }
      return "";
    },
    Xe = Be,
    Ye = Je,
    He = Ce,
    Qe = qe,
    Ze = /^\[object .+?Constructor\]$/,
    et = Function.prototype,
    tt = Object.prototype,
    rt = et.toString,
    nt = tt.hasOwnProperty,
    ot = RegExp("^" + rt.call(nt).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
  var at = function at(e) {
      return !(!He(e) || Ye(e)) && (Xe(e) ? ot : Ze).test(Qe(e));
    },
    it = function it(e, t) {
      return null == e ? void 0 : e[t];
    };
  var ct = function ct(e, t) {
      var r = it(e, t);
      return at(r) ? r : void 0;
    },
    st = ct(xe, "Map"),
    ut = ct(Object, "create"),
    lt = ut;
  var pt = function pt() {
    this.__data__ = lt ? lt(null) : {}, this.size = 0;
  };
  var ft = function ft(e) {
      var t = this.has(e) && delete this.__data__[e];
      return this.size -= t ? 1 : 0, t;
    },
    dt = ut,
    yt = Object.prototype.hasOwnProperty;
  var ht = function ht(e) {
      var t = this.__data__;
      if (dt) {
        var r = t[e];
        return "__lodash_hash_undefined__" === r ? void 0 : r;
      }
      return yt.call(t, e) ? t[e] : void 0;
    },
    vt = ut,
    _t = Object.prototype.hasOwnProperty;
  var bt = ut;
  var mt = pt,
    gt = ft,
    jt = ht,
    Ot = function Ot(e) {
      var t = this.__data__;
      return vt ? void 0 !== t[e] : _t.call(t, e);
    },
    wt = function wt(e, t) {
      var r = this.__data__;
      return this.size += this.has(e) ? 0 : 1, r[e] = bt && void 0 === t ? "__lodash_hash_undefined__" : t, this;
    };
  function At(e) {
    var t = -1,
      r = null == e ? 0 : e.length;
    for (this.clear(); ++t < r;) {
      var n = e[t];
      this.set(n[0], n[1]);
    }
  }
  At.prototype.clear = mt, At.prototype["delete"] = gt, At.prototype.get = jt, At.prototype.has = Ot, At.prototype.set = wt;
  var St = At,
    xt = _e,
    zt = st;
  var Pt = function Pt(e) {
    var t = _typeof$1(e);
    return "string" == t || "number" == t || "symbol" == t || "boolean" == t ? "__proto__" !== e : null === e;
  };
  var Et = function Et(e, t) {
      var r = e.__data__;
      return Pt(t) ? r["string" == typeof t ? "string" : "hash"] : r.map;
    },
    kt = Et;
  var It = Et;
  var Dt = Et;
  var Ft = Et;
  var Nt = function Nt() {
      this.size = 0, this.__data__ = {
        hash: new St(),
        map: new (zt || xt)(),
        string: new St()
      };
    },
    Rt = function Rt(e) {
      var t = kt(this, e)["delete"](e);
      return this.size -= t ? 1 : 0, t;
    },
    Tt = function Tt(e) {
      return It(this, e).get(e);
    },
    Mt = function Mt(e) {
      return Dt(this, e).has(e);
    },
    Ut = function Ut(e, t) {
      var r = Ft(this, e),
        n = r.size;
      return r.set(e, t), this.size += r.size == n ? 0 : 1, this;
    };
  function Ct(e) {
    var t = -1,
      r = null == e ? 0 : e.length;
    for (this.clear(); ++t < r;) {
      var n = e[t];
      this.set(n[0], n[1]);
    }
  }
  Ct.prototype.clear = Nt, Ct.prototype["delete"] = Rt, Ct.prototype.get = Tt, Ct.prototype.has = Mt, Ct.prototype.set = Ut;
  var Lt = Ct,
    $t = _e,
    Vt = st,
    Bt = Lt;
  var Gt = _e,
    Wt = me,
    Jt = ge,
    Kt = je,
    qt = Oe,
    Xt = function Xt(e, t) {
      var r = this.__data__;
      if (r instanceof $t) {
        var n = r.__data__;
        if (!Vt || n.length < 199) return n.push([e, t]), this.size = ++r.size, this;
        r = this.__data__ = new Bt(n);
      }
      return r.set(e, t), this.size = r.size, this;
    };
  function Yt(e) {
    var t = this.__data__ = new Gt(e);
    this.size = t.size;
  }
  Yt.prototype.clear = Wt, Yt.prototype["delete"] = Jt, Yt.prototype.get = Kt, Yt.prototype.has = qt, Yt.prototype.set = Xt;
  var Ht = Yt;
  var Qt = Lt,
    Zt = function Zt(e) {
      return this.__data__.set(e, "__lodash_hash_undefined__"), this;
    },
    er = function er(e) {
      return this.__data__.has(e);
    };
  function tr(e) {
    var t = -1,
      r = null == e ? 0 : e.length;
    for (this.__data__ = new Qt(); ++t < r;) this.add(e[t]);
  }
  tr.prototype.add = tr.prototype.push = Zt, tr.prototype.has = er;
  var rr = tr,
    nr = function nr(e, t) {
      for (var r = -1, n = null == e ? 0 : e.length; ++r < n;) if (t(e[r], r, e)) return true;
      return false;
    },
    or = function or(e, t) {
      return e.has(t);
    };
  var ar = function ar(e, t, r, n, o, a) {
    var i = 1 & r,
      c = e.length,
      s = t.length;
    if (c != s && !(i && s > c)) return false;
    var u = a.get(e),
      l = a.get(t);
    if (u && l) return u == t && l == e;
    var p = -1,
      f = true,
      d = 2 & r ? new rr() : void 0;
    for (a.set(e, t), a.set(t, e); ++p < c;) {
      var y = e[p],
        h = t[p];
      if (n) var v = i ? n(h, y, p, t, e, a) : n(y, h, p, e, t, a);
      if (void 0 !== v) {
        if (v) continue;
        f = false;
        break;
      }
      if (d) {
        if (!nr(t, function (e, t) {
          if (!or(d, t) && (y === e || o(y, e, r, n, a))) return d.push(t);
        })) {
          f = false;
          break;
        }
      } else if (y !== h && !o(y, h, r, n, a)) {
        f = false;
        break;
      }
    }
    return a["delete"](e), a["delete"](t), f;
  };
  var ir = function ir(e) {
      var t = -1,
        r = Array(e.size);
      return e.forEach(function (e) {
        r[++t] = e;
      }), r;
    },
    cr = xe.Uint8Array,
    sr = ne,
    ur = ar,
    lr = function lr(e) {
      var t = -1,
        r = Array(e.size);
      return e.forEach(function (e, n) {
        r[++t] = [n, e];
      }), r;
    },
    pr = ir,
    fr = ze ? ze.prototype : void 0,
    dr = fr ? fr.valueOf : void 0;
  var yr = function yr(e, t, r, n, o, a, i) {
    switch (r) {
      case "[object DataView]":
        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return false;
        e = e.buffer, t = t.buffer;
      case "[object ArrayBuffer]":
        return !(e.byteLength != t.byteLength || !a(new cr(e), new cr(t)));
      case "[object Boolean]":
      case "[object Date]":
      case "[object Number]":
        return sr(+e, +t);
      case "[object Error]":
        return e.name == t.name && e.message == t.message;
      case "[object RegExp]":
      case "[object String]":
        return e == t + "";
      case "[object Map]":
        var c = lr;
      case "[object Set]":
        var s = 1 & n;
        if (c || (c = pr), e.size != t.size && !s) return false;
        var u = i.get(e);
        if (u) return u == t;
        n |= 2, i.set(e, t);
        var l = ur(c(e), c(t), n, o, a, i);
        return i["delete"](e), l;
      case "[object Symbol]":
        if (dr) return dr.call(e) == dr.call(t);
    }
    return false;
  };
  var hr = function hr(e, t) {
      for (var r = -1, n = t.length, o = e.length; ++r < n;) e[o + r] = t[r];
      return e;
    },
    vr = Array.isArray,
    _r = hr,
    br = vr;
  var mr = function mr(e, t, r) {
    var n = t(e);
    return br(e) ? n : _r(n, r(e));
  };
  var gr = function gr(e, t) {
      for (var r = -1, n = null == e ? 0 : e.length, o = 0, a = []; ++r < n;) {
        var i = e[r];
        t(i, r, e) && (a[o++] = i);
      }
      return a;
    },
    jr = function jr() {
      return [];
    },
    Or = Object.prototype.propertyIsEnumerable,
    wr = Object.getOwnPropertySymbols,
    Ar = wr ? function (e) {
      return null == e ? [] : (e = Object(e), gr(wr(e), function (t) {
        return Or.call(e, t);
      }));
    } : jr;
  var Sr = function Sr(e, t) {
    for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
    return n;
  };
  var xr = function xr(e) {
      return null != e && "object" == _typeof$1(e);
    },
    zr = Ue,
    Pr = xr;
  var Er = function Er(e) {
      return Pr(e) && "[object Arguments]" == zr(e);
    },
    kr = xr,
    Ir = Object.prototype,
    Dr = Ir.hasOwnProperty,
    Fr = Ir.propertyIsEnumerable,
    Nr = Er(function () {
      return arguments;
    }()) ? Er : function (e) {
      return kr(e) && Dr.call(e, "callee") && !Fr.call(e, "callee");
    },
    Rr = {
      exports: {}
    };
  var Tr = function Tr() {
    return false;
  };
  !function (e, t) {
    var r = xe,
      n = Tr,
      o = t && !t.nodeType && t,
      a = o && e && !e.nodeType && e,
      i = a && a.exports === o ? r.Buffer : void 0,
      c = (i ? i.isBuffer : void 0) || n;
    e.exports = c;
  }(Rr, Rr.exports);
  var Mr = Rr.exports,
    Ur = /^(?:0|[1-9]\d*)$/;
  var Cr = function Cr(e, t) {
    var r = _typeof$1(e);
    return !!(t = null == t ? 9007199254740991 : t) && ("number" == r || "symbol" != r && Ur.test(e)) && e > -1 && e % 1 == 0 && e < t;
  };
  var Lr = function Lr(e) {
      return "number" == typeof e && e > -1 && e % 1 == 0 && e <= 9007199254740991;
    },
    $r = Ue,
    Vr = Lr,
    Br = xr,
    Gr = {};
  Gr["[object Float32Array]"] = Gr["[object Float64Array]"] = Gr["[object Int8Array]"] = Gr["[object Int16Array]"] = Gr["[object Int32Array]"] = Gr["[object Uint8Array]"] = Gr["[object Uint8ClampedArray]"] = Gr["[object Uint16Array]"] = Gr["[object Uint32Array]"] = true, Gr["[object Arguments]"] = Gr["[object Array]"] = Gr["[object ArrayBuffer]"] = Gr["[object Boolean]"] = Gr["[object DataView]"] = Gr["[object Date]"] = Gr["[object Error]"] = Gr["[object Function]"] = Gr["[object Map]"] = Gr["[object Number]"] = Gr["[object Object]"] = Gr["[object RegExp]"] = Gr["[object Set]"] = Gr["[object String]"] = Gr["[object WeakMap]"] = false;
  var Wr = function Wr(e) {
    return Br(e) && Vr(e.length) && !!Gr[$r(e)];
  };
  var Jr = function Jr(e) {
      return function (t) {
        return e(t);
      };
    },
    Kr = {
      exports: {}
    };
  !function (e, t) {
    var r = we,
      n = t && !t.nodeType && t,
      o = n && e && !e.nodeType && e,
      a = o && o.exports === n && r.process,
      i = function () {
        try {
          var e = o && o.require && o.require("util").types;
          return e || a && a.binding && a.binding("util");
        } catch (e) {}
      }();
    e.exports = i;
  }(Kr, Kr.exports);
  var qr = Kr.exports,
    Xr = Wr,
    Yr = Jr,
    Hr = qr && qr.isTypedArray,
    Qr = Hr ? Yr(Hr) : Xr,
    Zr = Sr,
    en = Nr,
    tn = vr,
    rn = Mr,
    nn = Cr,
    on = Qr,
    an = Object.prototype.hasOwnProperty;
  var cn = function cn(e, t) {
      var r = tn(e),
        n = !r && en(e),
        o = !r && !n && rn(e),
        a = !r && !n && !o && on(e),
        i = r || n || o || a,
        c = i ? Zr(e.length, String) : [],
        s = c.length;
      for (var u in e) !t && !an.call(e, u) || i && ("length" == u || o && ("offset" == u || "parent" == u) || a && ("buffer" == u || "byteLength" == u || "byteOffset" == u) || nn(u, s)) || c.push(u);
      return c;
    },
    sn = Object.prototype;
  var un = function un(e) {
    var t = e && e.constructor;
    return e === ("function" == typeof t && t.prototype || sn);
  };
  var ln = function (e, t) {
      return function (r) {
        return e(t(r));
      };
    }(Object.keys, Object),
    pn = un,
    fn = ln,
    dn = Object.prototype.hasOwnProperty;
  var yn = Be,
    hn = Lr;
  var vn = cn,
    _n = function _n(e) {
      if (!pn(e)) return fn(e);
      var t = [];
      for (var r in Object(e)) dn.call(e, r) && "constructor" != r && t.push(r);
      return t;
    },
    bn = function bn(e) {
      return null != e && hn(e.length) && !yn(e);
    };
  var mn = mr,
    gn = Ar,
    jn = function jn(e) {
      return bn(e) ? vn(e) : _n(e);
    };
  var On = function On(e) {
      return mn(e, jn, gn);
    },
    wn = Object.prototype.hasOwnProperty;
  var An = function An(e, t, r, n, o, a) {
      var i = 1 & r,
        c = On(e),
        s = c.length;
      if (s != On(t).length && !i) return false;
      for (var u = s; u--;) {
        var l = c[u];
        if (!(i ? l in t : wn.call(t, l))) return false;
      }
      var p = a.get(e),
        f = a.get(t);
      if (p && f) return p == t && f == e;
      var d = true;
      a.set(e, t), a.set(t, e);
      for (var y = i; ++u < s;) {
        var h = e[l = c[u]],
          v = t[l];
        if (n) var _ = i ? n(v, h, l, t, e, a) : n(h, v, l, e, t, a);
        if (!(void 0 === _ ? h === v || o(h, v, r, n, a) : _)) {
          d = false;
          break;
        }
        y || (y = "constructor" == l);
      }
      if (d && !y) {
        var b = e.constructor,
          m = t.constructor;
        b == m || !("constructor" in e) || !("constructor" in t) || "function" == typeof b && b instanceof b && "function" == typeof m && m instanceof m || (d = false);
      }
      return a["delete"](e), a["delete"](t), d;
    },
    Sn = ct(xe, "DataView"),
    xn = st,
    zn = ct(xe, "Promise"),
    Pn = ct(xe, "Set"),
    En = ct(xe, "WeakMap"),
    kn = Ue,
    In = qe,
    Dn = "[object Map]",
    Fn = "[object Promise]",
    Nn = "[object Set]",
    Rn = "[object WeakMap]",
    Tn = "[object DataView]",
    Mn = In(Sn),
    Un = In(xn),
    Cn = In(zn),
    Ln = In(Pn),
    $n = In(En),
    Vn = kn;
  (Sn && Vn(new Sn(new ArrayBuffer(1))) != Tn || xn && Vn(new xn()) != Dn || zn && Vn(zn.resolve()) != Fn || Pn && Vn(new Pn()) != Nn || En && Vn(new En()) != Rn) && (Vn = function Vn(e) {
    var t = kn(e),
      r = "[object Object]" == t ? e.constructor : void 0,
      n = r ? In(r) : "";
    if (n) switch (n) {
      case Mn:
        return Tn;
      case Un:
        return Dn;
      case Cn:
        return Fn;
      case Ln:
        return Nn;
      case $n:
        return Rn;
    }
    return t;
  });
  var Bn = Ht,
    Gn = ar,
    Wn = yr,
    Jn = An,
    Kn = Vn,
    qn = vr,
    Xn = Mr,
    Yn = Qr,
    Hn = "[object Arguments]",
    Qn = "[object Array]",
    Zn = "[object Object]",
    eo = Object.prototype.hasOwnProperty;
  var to = function to(e, t, r, n, o, a) {
      var i = qn(e),
        c = qn(t),
        s = i ? Qn : Kn(e),
        u = c ? Qn : Kn(t),
        l = (s = s == Hn ? Zn : s) == Zn,
        p = (u = u == Hn ? Zn : u) == Zn,
        f = s == u;
      if (f && Xn(e)) {
        if (!Xn(t)) return false;
        i = true, l = false;
      }
      if (f && !l) return a || (a = new Bn()), i || Yn(e) ? Gn(e, t, r, n, o, a) : Wn(e, t, s, r, n, o, a);
      if (!(1 & r)) {
        var d = l && eo.call(e, "__wrapped__"),
          y = p && eo.call(t, "__wrapped__");
        if (d || y) {
          var h = d ? e.value() : e,
            v = y ? t.value() : t;
          return a || (a = new Bn()), o(h, v, r, n, a);
        }
      }
      return !!f && (a || (a = new Bn()), Jn(e, t, r, n, o, a));
    },
    ro = xr;
  var no = function e(t, r, n, o, a) {
      return t === r || (null == t || null == r || !ro(t) && !ro(r) ? t != t && r != r : to(t, r, n, o, e, a));
    },
    oo = no;
  var ao = te$1(function (e, t) {
    return oo(e, t);
  });
  var io = function io(e) {
      return "group" === e.type;
    },
    co = function co(e, t) {
      return Object.values(e.context.layers).find(function (e) {
        return io(e) && e.props.children.value.includes(t);
      });
    },
    _so = function so(e, t) {
      var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return r.push(t.uuid), t.props.children.value.forEach(function (t) {
        var n = e.layers[t];
        io(n) ? _so(e, n, r) : r.push(t);
      }), r;
    },
    uo = ["name", "locked", "mediaType"],
    lo = function lo(e) {
      var t = {};
      return Object.keys(e).forEach(function (r) {
        void 0 !== e[r] && (t[r] = e[r]);
      }), t;
    },
    po = function po(e, t) {
      var r = {};
      return Object.keys(t).forEach(function (n) {
        if ("props" === n) {
          var _n4 = e.props,
            _o6 = t.props;
          Object.entries(_o6).forEach(function (e) {
            var _e8 = _slicedToArray(e, 2),
              t = _e8[0],
              o = _e8[1];
            var a = _n4[t],
              i = {};
            a.locked !== o.locked && (i.locked = o.locked), ao(a.meta, o.meta) || (i.meta = o.meta), ao(a.value, o.value) || (i.value = o.value), Object.keys(i).length && (r.props = r.props || {}, r.props[t] = i);
          });
        }
        if ("meta" === n) {
          var _n5 = lo(e.meta),
            _o7 = lo(t.meta);
          (function (e, t) {
            var r = e.hidden,
              n = e.locked;
              e.type;
              var a = _objectWithoutProperties(e, _excluded$2),
              i = t.hidden,
              c = t.locked;
              t.type;
              var u = _objectWithoutProperties(t, _excluded2$2);
            return !!n == !!c && !!r == !!i && ao(a, u);
          })(_n5, _o7) || (r.meta = _o7);
        }
        "fallbackLayer" === n && (ao(e.fallbackLayer, t.fallbackLayer) || (r.fallbackLayer = t.fallbackLayer)), uo.includes(n) && e[n] !== t[n] && (r[n] = t[n]);
      }), r;
    },
    fo = function fo(e, t) {
      var r = {};
      return _so(t, t.layers[t.projectGroupId]).forEach(function (n) {
        var o = t.layers[n];
        if (e.layers[n]) {
          var _t5 = e.layers[n],
            _i2 = po(_t5, o);
          var a;
          if (Object.keys(_i2).length) r.edit || (r.edit = {
            layers: []
          }), null === (a = r.edit.layers) || void 0 === a || a.push(_objectSpread2(_objectSpread2({}, _i2), {}, {
            uuid: n
          }));
        } else {
          r.add || (r.add = {
            layers: []
          });
          if (n === t.projectGroupId) {
            var i;
            null === (i = r.add.layers) || void 0 === i || i.push({
              node: t.layers[n],
              parentId: Z$1
            });
          } else {
            var c;
            var _e9 = co({
                context: t
              }, n),
              _o8 = _e9.props.children.value.findIndex(function (e) {
                return e === n;
              });
            null === (c = r.add.layers) || void 0 === c || c.push({
              index: _o8,
              parentId: _e9.uuid,
              node: t.layers[n]
            });
          }
        }
      }), Object.keys(e.layers).forEach(function (e) {
        var n;
        t.layers[e] || (r.remove || (r.remove = {
          layerIds: []
        }), null === (n = r.remove.layerIds) || void 0 === n || n.push(e));
      }), e.layout.height === t.layout.height && e.layout.width === t.layout.width || (r.edit = r.edit || {}, r.edit.layout = t.layout), r;
    };
  W$1(false), W$1(false);
  var No = function No(e, t) {
      var r, n, o, a;
      e.context = e.context || {}, e.context.layers = e.context.layers || {};
      var i = [];
      null === (r = t.update.remove) || void 0 === r || null === (r = r.layerIds) || void 0 === r || r.forEach(function (t) {
        delete e.context.layers[t], i.push(t);
        var r = co(e, t);
        r && (r.props.children.value = r.props.children.value.filter(function (e) {
          return e !== t;
        }));
      }), null === (n = t.update.add) || void 0 === n || null === (n = n.layers) || void 0 === n || n.forEach(function (t) {
        var r = t.parentId,
          n = t.index,
          o = t.node;
        if (e.context.layers[o.uuid] = JSON.parse(JSON.stringify(o)), i.push(o.uuid), Z$1 === r) return void (e.context.projectGroupId = o.uuid);
        var a = e.context.layers[r];
        if (io(a)) {
          if (a.props.children.value.includes(o.uuid)) return;
          io(o) && o.props.children.value.forEach(function (t) {
            var r = co(e, t);
            r && r.uuid !== o.uuid && (r.props.children.value = r.props.children.value.filter(function (e) {
              return e !== t;
            }));
          }), void 0 === n ? a.props.children.value.push(o.uuid) : a.props.children.value.splice(n, 0, o.uuid);
        }
      }), null === (o = t.update.edit) || void 0 === o || null === (o = o.layers) || void 0 === o || o.forEach(function (t) {
        if (e.context.layers[t.uuid]) {
          var _r7 = JSON.parse(JSON.stringify(t));
          e.context.layers[t.uuid] = function (e, t, r) {
            return Object.keys(t).forEach(function (n) {
              if ("props" === n) {
                var _n6 = {};
                Object.keys(t.props).forEach(function (o) {
                  _n6[o] = _objectSpread2(_objectSpread2({}, e.props[o]), t.props[o]);
                }), e.props = _objectSpread2(_objectSpread2({}, e.props), _n6);
              } else e[n] = t[n];
            }), e;
          }(e.context.layers[t.uuid], _r7);
        }
      }), null !== (a = t.update.edit) && void 0 !== a && a.layout && (e.context.layout = t.update.edit.layout);
    },
    Ro = function Ro(e) {
      return G$1(e, function (t) {
        t.context = {
          layers: {}
        }, e.actions.forEach(function (e) {
          No(t, e);
        });
      });
    },
    To = function To(e) {
      return _objectSpread2({
        id: H$1(),
        timestamp: Date.now()
      }, e);
    },
    Mo = function Mo(e, t) {
      var r;
      if (null !== (r = e.actions) && void 0 !== r && r.some(function (e) {
        return e.id === t.id;
      })) return e;
      return G$1(e, function (e) {
        e.actions = e.actions || [];
        var r = To(t);
        e.actions.push(r), No(e, r);
      });
    },
    Uo = function Uo(e) {
      return G$1(e, function (e) {
        e.actions.length && (e.actions.length -= 1, e.context = Ro($$1(e)).context);
      });
    },
    $o = function $o(e) {
      return Object.keys(e).some(function (t) {
        return !!Object.keys(e[t] || {}).length;
      });
    },
    _Vo = function Vo(e, t) {
      if (e.actions.length < t) throw new Error("Step is out of bounds");
      return e.actions.length === t + 1 ? e : _Vo(Uo(e), t);
    },
    Bo = function Bo(e, t) {
      if (!t.previousActionId) return Mo(e, t);
      var r = e.actions.findIndex(function (e) {
        var r = e.id;
        return r === t.previousActionId;
      });
      if (-1 === r) return e;
      var n = e.actions.filter(function (e, t) {
        return t > r;
      });
      n.push(t);
      var o = n.sort(function (e, t) {
          return e.timestamp === t.timestamp ? (console.warn("Two replay actions have the same timestamp, using id to sort them deterministically"), e.id.localeCompare(t.id)) : e.timestamp - t.timestamp;
        }),
        a = _Vo(e, r),
        _o$reduce = o.reduce(function (e, r) {
          if (r.id === t.id && (e.isExternalActionApplied = true), e.isExternalActionApplied) {
            var _t7 = Mo(e.currentReplay, r),
              _n8 = e.currentReplay.context,
              _o0 = fo(_n8, _t7.context);
            $o(_o0) && (e.currentReplay = Mo(e.currentReplay, {
              id: r.id,
              timestamp: r.timestamp,
              previousActionId: e.currentReplay.actions[e.currentReplay.actions.length - 1].id,
              meta: r.meta,
              params: r.params,
              update: _o0
            }));
          } else e.currentReplay = Mo(e.currentReplay, r);
          return e;
        }, {
          currentReplay: a,
          isExternalActionApplied: false
        }),
        i = _o$reduce.currentReplay;
      return i;
    };

  var storeKeys$2 = {
    lastSyncedReplay: 'v9LastSyncedReplay',
    miniappData: 'v9miniappData'
  };

  function receiveMessages$4(options) {
    if (isBootstrapAction(options.data)) {
      // NOTE: this needed only for v4, should be removed with v5-v4 migrations
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: 'v9',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: 'v9-v8'
      });
    }
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    if (isBootstrapAction(options.data)) {
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: options.data.payload.miniapp,
        key: storeKeys$2.miniappData
      });
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: options.data.payload.replay,
        key: storeKeys$2.lastSyncedReplay
      });
    }
    var lastSyncedReplay = options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$2.lastSyncedReplay
    });
    if (lastSyncedReplay && isConfirmAction(options.data) && options.data.payload.action) {
      var updatedReplay = Mo(lastSyncedReplay, options.data.payload.action);
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: updatedReplay,
        key: storeKeys$2.lastSyncedReplay
      });
      options.data.payload.replay = updatedReplay;
    }
    return options;
  }

  var generateAction = function generateAction(options) {
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    var lastSyncedReplay = options.getPayloadPerMiniapp({
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys$2.lastSyncedReplay
    });
    var replay = options.data.payload.replay;
    if (replay && lastSyncedReplay) {
      var update = fo(lastSyncedReplay.context, options.data.payload.replay.context);
      var miniapp = options.getPayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        key: storeKeys$2.miniappData
      });
      if (miniapp && $o(update)) {
        options.data.payload.action = To({
          previousActionId: lastSyncedReplay.actions[lastSyncedReplay.actions.length - 1].id,
          meta: {
            packageId: miniapp.packageId,
            source: 'miniapp',
            version: miniapp.appVersion
          },
          params: options.data.payload.replayActionParams || {},
          update: update
        });
        if (options.data.payload.action) {
          var updatedReplay = Mo(lastSyncedReplay, options.data.payload.action);
          options.storePayloadPerMiniapp({
            packageId: miniappPackageId,
            version: miniappVersion,
            payload: updatedReplay,
            key: storeKeys$2.lastSyncedReplay
          });
        }
      }
    }
    return options;
  };

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  function runV8ToV9Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v8',
      migrateTo: 'v9'
    }, [generateAction]);
  }

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  function runV9ToV8Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v9',
      migrateTo: 'v8'
    }, [receiveMessages$4]);
  }

  var resolveIdReceiverMap = new Map();

  function receiveMessages$3(options) {
    var data = options.data;
    if (!isResolveMessageAction(data)) {
      return options;
    }
    var resolveId = data.payload.resolveId;
    var receiver = resolveIdReceiverMap.get(resolveId);
    if (receiver) {
      resolveIdReceiverMap["delete"](resolveId);
      return receiver(options);
    }
    return options;
  }

  var receiverRemoteSettings = function receiverRemoteSettings(payload) {
    return function (options) {
      var data = options.data;
      var _data$payload = data.payload,
        result = _data$payload.result,
        success = _data$payload.success;
      options.contextOptions.processMessage(data);
      var settings = success ? (result === null || result === void 0 ? void 0 : result.settings) || '{}' : '{}';
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, options.data), {}, {
          action: V5ReceiveMessages.remoteSettingsResponse,
          payload: _objectSpread2(_objectSpread2({}, payload), {}, {
            settings: settings
          })
        })
      });
    };
  };
  var registerRemoteSettings = function registerRemoteSettings(options) {
    var data = options.data;
    if (isGetRemoteSettingsAction(data)) {
      var receiver = receiverRemoteSettings(data.payload);
      resolveIdReceiverMap.set(data.resolveId, receiver);
    }
    return options;
  };

  var receiverRefreshToken = function receiverRefreshToken(options) {
    var data = options.data;
    var _data$payload = data.payload,
      result = _data$payload.result,
      success = _data$payload.success;
    if (!success || !result) {
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, options.data), {}, {
          action: V5ReceiveMessages.refreshTokenResponse,
          payload: {
            headers: {},
            error: true
          }
        })
      });
    }
    options.contextOptions.processMessage(data);
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        action: V5ReceiveMessages.refreshTokenResponse,
        payload: {
          headers: result.headers,
          error: false
        }
      })
    });
  };
  var registerRefreshToken = function registerRefreshToken(options) {
    var data = options.data;
    if (isRefreshTokenAction(data)) {
      resolveIdReceiverMap.set(data.resolveId, receiverRefreshToken);
    }
    return options;
  };

  var receiverFetchAlbums = function receiverFetchAlbums(sid) {
    return function (options) {
      var data = options.data;
      var _data$payload = data.payload,
        result = _data$payload.result,
        success = _data$payload.success,
        errorMessage = _data$payload.errorMessage;
      if (!success || !result || errorMessage) {
        return _objectSpread2(_objectSpread2({}, options), {}, {
          data: _objectSpread2(_objectSpread2({}, options.data), {}, {
            payload: _objectSpread2(_objectSpread2({}, data.payload), {}, {
              result: undefined,
              success: false,
              errorMessage: errorMessage !== null && errorMessage !== void 0 ? errorMessage : 'unknown error'
            })
          })
        });
      }
      options.contextOptions.processMessage(data);
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, options.data), {}, {
          action: V5ReceiveMessages.fetchAlbumsResponse,
          payload: {
            sid: sid,
            albums: result.albums
          }
        })
      });
    };
  };
  var registerFetchAlbums = function registerFetchAlbums(options) {
    var data = options.data;
    if (isFetchAlbumsAction(data)) {
      var receiver = receiverFetchAlbums(data.payload.sid);
      resolveIdReceiverMap.set(data.resolveId, receiver);
    }
    return options;
  };

  var receiverFetchMediaAssets = function receiverFetchMediaAssets(sid) {
    return function (options) {
      var data = options.data;
      var _data$payload = data.payload,
        result = _data$payload.result,
        success = _data$payload.success,
        errorMessage = _data$payload.errorMessage;
      if (!success || !result || errorMessage) {
        return _objectSpread2(_objectSpread2({}, options), {}, {
          data: _objectSpread2(_objectSpread2({}, options.data), {}, {
            payload: _objectSpread2(_objectSpread2({}, data.payload), {}, {
              result: undefined,
              success: false,
              errorMessage: errorMessage !== null && errorMessage !== void 0 ? errorMessage : 'unknown error'
            })
          })
        });
      }
      options.contextOptions.processMessage(data);
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, options.data), {}, {
          action: V5ReceiveMessages.fetchMediaAssetsResponse,
          payload: {
            sid: sid,
            assets: result.assets
          }
        })
      });
    };
  };
  var registerFetchMediaAssets = function registerFetchMediaAssets(options) {
    var data = options.data;
    if (isFetchMediaAssetsAction(data)) {
      var receiver = receiverFetchMediaAssets(data.payload.sid);
      resolveIdReceiverMap.set(data.resolveId, receiver);
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, options.data), {}, {
          payload: _objectSpread2({}, data.payload.params)
        })
      });
    }
    return options;
  };

  var receiverRequestPermission = function receiverRequestPermission(sid) {
    return function (options) {
      var data = options.data;
      var _data$payload = data.payload,
        success = _data$payload.success,
        errorMessage = _data$payload.errorMessage;
      if (!success || errorMessage) {
        return _objectSpread2(_objectSpread2({}, options), {}, {
          data: _objectSpread2(_objectSpread2({}, options.data), {}, {
            payload: _objectSpread2(_objectSpread2({}, data.payload), {}, {
              success: false,
              errorMessage: errorMessage !== null && errorMessage !== void 0 ? errorMessage : 'rejected'
            })
          })
        });
      }
      options.contextOptions.processMessage(data);
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, options.data), {}, {
          action: V5ReceiveMessages.requestPermissionResponse,
          payload: {
            sid: sid,
            result: 'granted'
          }
        })
      });
    };
  };
  var registerRequestPermission = function registerRequestPermission(options) {
    var data = options.data;
    if (isRequestPermissionAction(data)) {
      var receiver = receiverRequestPermission(data.payload.sid);
      resolveIdReceiverMap.set(data.resolveId, receiver);
    }
    return options;
  };

  var receiverGenerateResultImage = function receiverGenerateResultImage(sid) {
    return function (options) {
      var data = options.data;
      var _data$payload = data.payload,
        result = _data$payload.result,
        success = _data$payload.success,
        errorMessage = _data$payload.errorMessage;
      if (!success || !result || errorMessage) {
        return _objectSpread2(_objectSpread2({}, options), {}, {
          data: _objectSpread2(_objectSpread2({}, options.data), {}, {
            payload: _objectSpread2(_objectSpread2({}, data.payload), {}, {
              result: undefined,
              success: false,
              errorMessage: errorMessage !== null && errorMessage !== void 0 ? errorMessage : 'unknown error'
            })
          })
        });
      }
      options.contextOptions.processMessage(data);
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, options.data), {}, {
          action: V5ReceiveMessages.generateResultImageResponse,
          payload: {
            sid: sid,
            resource: result.resource
          }
        })
      });
    };
  };
  var registerGenerateResultImage = function registerGenerateResultImage(options) {
    var data = options.data;
    if (isGenerateResultImageAction(data)) {
      var receiver = receiverGenerateResultImage(data.payload.sid);
      resolveIdReceiverMap.set(data.resolveId, receiver);
    }
    return options;
  };

  var receiverOpenFileChooser = function receiverOpenFileChooser(options) {
    var data = options.data;
    var result = data.payload.result;
    options.contextOptions.processMessage(data);
    return _objectSpread2(_objectSpread2({}, options), {}, {
      data: _objectSpread2(_objectSpread2({}, options.data), {}, {
        action: V5ReceiveMessages.openFileChooserResponse,
        payload: {
          resources: (result === null || result === void 0 ? void 0 : result.resources) || []
        }
      })
    });
  };
  var registerOpenFileChooser = function registerOpenFileChooser(options) {
    var data = options.data;
    if (isOpenFileChooserAction(data)) {
      resolveIdReceiverMap.set(data.resolveId, receiverOpenFileChooser);
    }
    return options;
  };

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  function runV9ToV10Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v9',
      migrateTo: 'v10'
    }, [registerRemoteSettings, registerRefreshToken, registerFetchAlbums, registerFetchMediaAssets, registerRequestPermission, registerGenerateResultImage, registerOpenFileChooser]);
  }

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  function runV10ToV9Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v10',
      migrateTo: 'v9'
    }, [receiveMessages$3]);
  }

  function receiveMessages$2(options) {
    if (isBootstrapAction(options.data)) {
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: 'v11',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: 'v11-v10'
      });
    }
    return options;
  }

  var iconNameMap = new Map([['Icon16x9', 'Icon16x9Text'], ['Icon1x1', 'Icon1x1Text'], ['Icon2x1', 'Icon2x1Text'], ['Icon3x2', 'Icon3x2Text'], ['Icon3x4', 'Icon3x4Text'], ['IconAddPhoto', 'IconAddPhotoOutline'], ['IconAdmin', 'IconAdminFilled'], ['IconAdminFilled', 'IconAdminOutline'], ['IconAI', 'IconAi'], ['IconAIAvatar', 'IconAiAvatar'], ['IconAIGen', 'IconAiGen'], ['IconAIMusic', 'IconAiMusic'], ['IconAITools', 'IconAiTools'], ['IconAmazonLogo', 'IconAmazonSquare'], ['IconAmazonMonochrome', 'IconAmazon'], ['IconArrowCircleDownFilled', 'IconArrowDown'], ['IconArrowCircleLeftFilled', 'IconArrowLeft'], ['IconArrowCircleRightFilled', 'IconArrowRight'], ['IconArrowCircleUpFilled', 'IconArrowUp'], ['IconArrowDownLarge', 'IconArrowDown'], ['IconArrowDownLeftLarge', 'IconArrowDownLeft'], ['IconArrowDownOutline', 'IconArrowDown'], ['IconArrowDownRightLarge', 'IconArrowDownRight'], ['IconArrowDownSmall', 'IconArrowDown'], ['IconArrowLeftLarge', 'IconArrowLeft'], ['IconArrowLeftOutline', 'IconArrowLeft'], ['IconArrowLeftRight', 'IconArrowLeftRightFilled'], ['IconArrowLeftSmall', 'IconArrowLeft'], ['IconArrowRightLarge', 'IconArrowRight'], ['IconArrowRightOutline', 'IconArrowRight'], ['IconArrowRightSmall', 'IconArrowRight'], ['IconArrowShare', 'IconShareOutline'], ['IconArrowShareFilled', 'IconShareFilled'], ['IconArrowUpLarge', 'IconArrowUp'], ['IconArrowUpLeftLarge', 'IconArrowUpLeft'], ['IconArrowUpOutline', 'IconArrowUp'], ['IconArrowUpRightLarge', 'IconArrowUpRight'], ['IconArrowUpSmall', 'IconArrowUp'], ['IconBlog', 'IconBlogBanner'], ['IconBookmark', 'IconBookOpen'], ['IconBrilliant', 'IconDiamond'], ['IconBurger', 'IconMenu'], ['IconChevronCircleDownFilled', 'IconChevronDown'], ['IconChevronCircleLeftFilled', 'IconChevronLeft'], ['IconChevronCircleRightFilled', 'IconChevronRight'], ['IconChevronCircleUpFilled', 'IconChevronUp'], ['IconChevronDownLarge', 'IconChevronDown'], ['IconChevronDownOutline', 'IconChevronDown'], ['IconChevronDownSmall', 'IconChevronDown'], ['IconChevronLeftLarge', 'IconChevronLeft'], ['IconChevronLeftOutline', 'IconChevronLeft'], ['IconChevronLeftSmall', 'IconChevronLeft'], ['IconChevronRightLarge', 'IconChevronRight'], ['IconChevronRightOutline', 'IconChevronRight'], ['IconChevronRightSmall', 'IconChevronRight'], ['IconChevronUpLarge', 'IconChevronUp'], ['IconChevronUpOutline', 'IconChevronUp'], ['IconChevronUpSmall', 'IconChevronUp'], ['IconColorChooser', 'IconColorChooserColored'], ['IconCrop16x9', 'Icon16x9Landscape'], ['IconCrop3x2', 'Icon3x2Landscape'], ['IconCrop3x4', 'Icon3x4Portrait'], ['IconCrossCircleFilled', 'IconCross'], ['IconCrossCircleOutline', 'IconCross'], ['IconCrossLarge', 'IconCross'], ['IconCrossSmall', 'IconCross'], ['IconCrownCircleFilled', 'IconCrownFilled'], ['IconDepopLogo', 'IconDepopSquare'], ['IconDepopMonochrome', 'IconDepop'], ['IconDislike', 'IconDislikeOutline'], ['IconEbayMonochrome', 'IconEbaySquare'], ['IconEdit', 'IconEditOutline'], ['IconEditCircleFilled', 'IconEditFilled'], ['IconEffectsCircleOutline', 'IconEffects'], ['IconEmojiDislike', 'IconEmojiDislikeOutline'], ['IconEmojiLike', 'IconEmojiLikeOutline'], ['IconEmojiLove', 'IconEmojiLikeOutline'], ['IconEmojiLoveFilled', 'IconEmojiLikeFilled'], ['IconEtsy', 'IconEtsySquare'], ['IconEtsyMonochrome', 'IconEtsy'], ['IconExtractAudio', 'IconAudioExtract'], ['IconFBMarketplaceMonochrome', 'IconFBMarketplaceSquare'], ['IconFire', 'IconFireOutline'], ['IconFolder', 'IconFolderOutline'], ['IconFollowHashtagCircleFilled', 'IconFollowHashtagFilled'], ['IconFollowingHashtagCircleFilled', 'IconFollowingHashtagFilled'], ['IconFollowingUserCircleFilled', 'IconFollowingUserFilled'], ['IconFollowUserCircleFilled', 'IconProfileAddFilled'], ['IconGIFCircleFilled', 'IconGif'], ['IconGIF', 'IconGif'], ['IconHDPortrait', 'IconHdPortrait'], ['IconHeartAdd', 'IconHeartOutline'], ['IconImage', 'IconImageOutline'], ['IconImageBackground', 'IconMountain'], ['IconImageCircleFilled', 'IconImageFilled'], ['IconImageCircleOutline', 'IconImageOutline'], ['IconInfluencer', 'IconInfluencerOutline'], ['IconInfoCircleOutline', 'IconInfoOutline'], ['IconLazadaMonochrome', 'IconLazada'], ['IconLeftRightCircleOutline', 'IconArrowLeftRightOutline'], ['IconLike', 'IconLikeOutline'], ['IconLockCircleFilled', 'IconLockFilled'], ['IconLocked', 'IconLockOutline'], ['IconLockLarge', 'IconLockOutline'], ['IconLockLargeFilled', 'IconLockFilled'], ['IconLockSmall', 'IconLockOutline'], ['IconMeme', 'IconEmojiLikeOutline'], ['IconMercadoLibreMonochrome', 'IconMercadoLibre'], ['IconMercariMonochrome', 'IconMercari'], ['IconMessanger', 'IconMessenger'], ['IconMessangerColored', 'IconMessengerColored'], ['IconMinusCircleFilled', 'IconMinus'], ['IconMinusCircleOutline', 'IconMinus'], ['IconMinusLarge', 'IconMinus'], ['IconMinusSmall', 'IconMinus'], ['IconNotification', 'IconNotificationOutline'], ['IconPaginationLeftLarge', 'IconPaginationLeft'], ['IconPaginationRightLarge', 'IconPaginationRight'], ['IconPauseCircleFilled', 'IconPause'], ['IconPauseCircleOutline', 'IconPause'], ['IconPin', 'IconPinOutline'], ['IconPlayCircleFilled', 'IconPlay'], ['IconPlayCircleOutline', 'IconPlay'], ['IconPlusCircleFilled', 'IconPlus'], ['IconPlusCircleOutline', 'IconPlus'], ['IconPlusLarge', 'IconPlus'], ['IconPlusSmall', 'IconPlus'], ['IconPoshmarKMonochrome', 'IconPoshmarkSquare'], ['IconProfileAdd', 'IconProfileAddOutline'], ['IconProfileBlackList', 'IconProfileBlackListOutline'], ['IconProfileReport', 'IconProfileReportOutline'], ['IconQRShare', 'IconQRCode'], ['IconQuestion', 'IconQuestionOutline'], ['IconQuestionCircle', 'IconQuestionFilled'], ['IconQuestionCircleOutline', 'IconQuestionOutline'], ['IconResizeCircleFilled', 'IconResizeDiagonal'], ['IconResolutionX1', 'IconResolutionX1Outline'], ['IconResolutionX2', 'IconResolutionX2Outline'], ['IconResolutionX3', 'IconResolutionX3Outline'], ['IconResolutionX4', 'IconResolutionX4Outline'], ['IconRotateCircleFilled', 'IconRetain'], ['IconSend', 'IconSendOutline'], ['IconSendCircleFilled', 'IconSendFilled'], ['IconShare', 'IconShareOutline'], ['IconShopeeLogo', 'IconShopeeSquare'], ['IconAIBackground', 'IconAiBackground'], ['IconAIExpand', 'IconAiExpand'], ['IconAIBetaMiniapp', 'IconBetaMiniapp'], ['IconShopeeMonochrome', 'IconShopify'], ['IconShopifyLandscapeLogo', 'IconShopifyLandscape'], ['IconShopifyMonochrome', 'IconShopify'], ['IconShopifyPortraitLogo', 'IconShopifyPortrait'], ['IconShopifySquareLogo', 'IconShopifySquare'], ['IconSticker', 'IconStickerOutline'], ['IconStopCircleFilled', 'IconStop'], ['IconTextAI', 'IconAi'], ['IconTshirt', 'IconTShirt'], ['IconDetatch', 'IconUnlink'], ['IconAIReplace', 'IconAiReplace'], ['IconTextBrush', 'IconTextBend'], ['IconAIGenerator', 'IconAiGenerator'], ['IconAIVideoFilters', 'IconAiVideoFilters'], ['IconAIVideoGenerator', 'IconAiVideoGenerator'], ['IconAIVideoMotionStudio', 'IconAiVideoMotionStudio'], ['IconAIVideoStickerGenerator', 'IconAiVideoStickerGenerator'], ['IconTextSize100', 'IconTextSize100Percent'], ['IconTextSize25', 'IconTextSize25Percent'], ['IconTextSize30', 'IconTextSize30Percent'], ['IconTextSize50', 'IconTextSize50Percent'], ['IconTickLarge', 'IconTick'], ['IconTickLargeUnderline', 'IconTick'], ['IconTickSmall', 'IconTick'], ['IconUnlockCircleFilled', 'IconUnlockFilled'], ['IconUnlocked', 'IconUnlink'], ['IconUnlockLarge', 'IconUnlockOutline'], ['IconUnlockLargeFilled', 'IconUnlockFilled'], ['IconUnlinkFilled', 'IconUnlockFilled'], ['IconUnlockSmall', 'IconUnlock'], ['IconVintedMonochrome', 'IconVinted'], ['IconLensFlare', 'IconLensFlare']]);
  var migrateIconNames = function migrateIconNames(options) {
    var _data$payload;
    var data = options.data;
    if (isShowNotifierMessageAction(data) && (_data$payload = data.payload) !== null && _data$payload !== void 0 && (_data$payload = _data$payload.options) !== null && _data$payload !== void 0 && _data$payload.icon) {
      var oldIconName = data.payload.options.icon;
      var newIconName = iconNameMap.get(oldIconName);
      if (newIconName) {
        data.payload.options.icon = newIconName;
      }
    }
    return options;
  };

  function runV10ToV11Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v10',
      migrateTo: 'v11'
    }, [migrateIconNames]);
  }
  function runV11ToV10Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v11',
      migrateTo: 'v10'
    }, [receiveMessages$2]);
  }

  function e() {
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
    return function (e) {
      return t.reduce(function (e, t) {
        return t(e);
      }, e);
    };
  }
  function t(t, r) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
    return t.currentVersion === t.targetVersion || t.currentVersion !== r.migrateFrom ? t : e.apply(void 0, _toConsumableArray(n).concat([(o = r.migrateTo, function (e) {
      return _objectSpread2(_objectSpread2({}, e), {}, {
        currentVersion: o,
        data: _objectSpread2(_objectSpread2({}, e.data), {}, {
          meta: _objectSpread2(_objectSpread2({}, e.data.meta), {}, {
            replayVersion: o
          })
        })
      });
    })]))(t);
    var o;
  }
  var r = Symbol["for"]("immer-nothing"),
    n = Symbol["for"]("immer-draftable"),
    o = Symbol["for"]("immer-state");
  function i(e) {
    throw new Error("[Immer] minified error nr: ".concat(e, ". Full error at: https://bit.ly/3cXEKWf"));
  }
  var c = Object.getPrototypeOf;
  function s(e) {
    return !!e && !!e[o];
  }
  function u(e) {
    var _e$constructor;
    return !!e && (l(e) || Array.isArray(e) || !!e[n] || !!((_e$constructor = e.constructor) !== null && _e$constructor !== void 0 && _e$constructor[n]) || h(e) || m(e));
  }
  var f = Object.prototype.constructor.toString();
  function l(e) {
    if (!e || "object" != _typeof$1(e)) return false;
    var t = c(e);
    if (null === t) return true;
    var r = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
    return r === Object || "function" == typeof r && Function.toString.call(r) === f;
  }
  function p(e, t) {
    0 === d(e) ? Object.entries(e).forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        r = _ref2[0],
        n = _ref2[1];
      t(r, n, e);
    }) : e.forEach(function (r, n) {
      return t(n, r, e);
    });
  }
  function d(e) {
    var t = e[o];
    return t ? t.type_ : Array.isArray(e) ? 1 : h(e) ? 2 : m(e) ? 3 : 0;
  }
  function _(e, t) {
    return 2 === d(e) ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
  }
  function y(e, t, r) {
    var n = d(e);
    2 === n ? e.set(t, r) : 3 === n ? e.add(r) : e[t] = r;
  }
  function h(e) {
    return e instanceof Map;
  }
  function m(e) {
    return e instanceof Set;
  }
  function b(e) {
    return e.copy_ || e.base_;
  }
  function g(e, t) {
    if (h(e)) return new Map(e);
    if (m(e)) return new Set(e);
    if (Array.isArray(e)) return Array.prototype.slice.call(e);
    if (!t && l(e)) {
      if (!c(e)) {
        var _t = Object.create(null);
        return Object.assign(_t, e);
      }
      return _objectSpread2({}, e);
    }
    var r = Object.getOwnPropertyDescriptors(e);
    delete r[o];
    var n = Reflect.ownKeys(r);
    for (var _t2 = 0; _t2 < n.length; _t2++) {
      var _o = n[_t2],
        _a = r[_o];
      false === _a.writable && (_a.writable = true, _a.configurable = true), (_a.get || _a.set) && (r[_o] = {
        configurable: true,
        writable: true,
        enumerable: _a.enumerable,
        value: e[_o]
      });
    }
    return Object.create(c(e), r);
  }
  function v(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    return P(e) || s(e) || !u(e) || (d(e) > 1 && (e.set = e.add = e.clear = e["delete"] = w), Object.freeze(e), t && p(e, function (e, t) {
      return v(t, true);
    })), e;
  }
  function w() {
    i(2);
  }
  function P(e) {
    return Object.isFrozen(e);
  }
  var O,
    S = {};
  function z(e) {
    var t = S[e];
    return t || i(0), t;
  }
  function j() {
    return O;
  }
  function F(e, t) {
    t && (z("Patches"), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
  }
  function E(e) {
    D(e), e.drafts_.forEach(A), e.drafts_ = null;
  }
  function D(e) {
    e === O && (O = e.parent_);
  }
  function N(e) {
    return O = {
      drafts_: [],
      parent_: O,
      immer_: e,
      canAutoFreeze_: true,
      unfinalizedDrafts_: 0
    };
  }
  function A(e) {
    var t = e[o];
    0 === t.type_ || 1 === t.type_ ? t.revoke_() : t.revoked_ = true;
  }
  function k(e, t) {
    t.unfinalizedDrafts_ = t.drafts_.length;
    var n = t.drafts_[0];
    return void 0 !== e && e !== n ? (n[o].modified_ && (E(t), i(4)), u(e) && (e = V(t, e), t.parent_ || T(t, e)), t.patches_ && z("Patches").generateReplacementPatches_(n[o].base_, e, t.patches_, t.inversePatches_)) : e = V(t, n, []), E(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== r ? e : void 0;
  }
  function V(e, t, r) {
    if (P(t)) return t;
    var n = t[o];
    if (!n) return p(t, function (o, a) {
      return I(e, n, t, o, a, r);
    }), t;
    if (n.scope_ !== e) return t;
    if (!n.modified_) return T(e, n.base_, true), n.base_;
    if (!n.finalized_) {
      n.finalized_ = true, n.scope_.unfinalizedDrafts_--;
      var _t3 = n.copy_;
      var _o2 = _t3,
        _a2 = false;
      3 === n.type_ && (_o2 = new Set(_t3), _t3.clear(), _a2 = true), p(_o2, function (o, i) {
        return I(e, n, _t3, o, i, r, _a2);
      }), T(e, _t3, false), r && e.patches_ && z("Patches").generatePatches_(n, r, e.patches_, e.inversePatches_);
    }
    return n.copy_;
  }
  function I(e, t, r, n, o, a, c) {
    if (s(o)) {
      var _i = V(e, o, a && t && 3 !== t.type_ && !_(t.assigned_, n) ? a.concat(n) : void 0);
      if (y(r, n, _i), !s(_i)) return;
      e.canAutoFreeze_ = false;
    } else c && r.add(o);
    if (u(o) && !P(o)) {
      if (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1) return;
      V(e, o), t && t.scope_.parent_ || T(e, o);
    }
  }
  function T(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && v(t, r);
  }
  var M = {
      get: function get(e, t) {
        if (t === o) return e;
        var r = b(e);
        if (!_(r, t)) return function (e, t, r, _n$get) {
          var n = L(t, r);
          return n ? "value" in n ? n.value : (_n$get = n.get) === null || _n$get === void 0 ? void 0 : _n$get.call(e.draft_) : void 0;
        }(e, r, t);
        var n = r[t];
        return e.finalized_ || !u(n) ? n : n === C(e.base_, t) ? (R(e), e.copy_[t] = K(n, e)) : n;
      },
      has: function has(e, t) {
        return t in b(e);
      },
      ownKeys: function ownKeys(e) {
        return Reflect.ownKeys(b(e));
      },
      set: function set(e, t, r) {
        var n = L(b(e), t);
        if (n !== null && n !== void 0 && n.set) return n.set.call(e.draft_, r), true;
        if (!e.modified_) {
          var _n2 = C(b(e), t),
            _c = _n2 === null || _n2 === void 0 ? void 0 : _n2[o];
          if (_c && _c.base_ === r) return e.copy_[t] = r, e.assigned_[t] = false, true;
          if (((a = r) === (i = _n2) ? 0 !== a || 1 / a == 1 / i : a != a && i != i) && (void 0 !== r || _(e.base_, t))) return true;
          R(e), $(e);
        }
        var a, i;
        return e.copy_[t] === r && (void 0 !== r || t in e.copy_) || Number.isNaN(r) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = r, e.assigned_[t] = true), true;
      },
      deleteProperty: function deleteProperty(e, t) {
        return void 0 !== C(e.base_, t) || t in e.base_ ? (e.assigned_[t] = false, R(e), $(e)) : delete e.assigned_[t], e.copy_ && delete e.copy_[t], true;
      },
      getOwnPropertyDescriptor: function getOwnPropertyDescriptor(e, t) {
        var r = b(e),
          n = Reflect.getOwnPropertyDescriptor(r, t);
        return n ? {
          writable: true,
          configurable: 1 !== e.type_ || "length" !== t,
          enumerable: n.enumerable,
          value: r[t]
        } : n;
      },
      defineProperty: function defineProperty() {
        i(11);
      },
      getPrototypeOf: function getPrototypeOf(e) {
        return c(e.base_);
      },
      setPrototypeOf: function setPrototypeOf() {
        i(12);
      }
    },
    x = {};
  function C(e, t) {
    var r = e[o];
    return (r ? b(r) : e)[t];
  }
  function L(e, t) {
    if (!(t in e)) return;
    var r = c(e);
    for (; r;) {
      var _e = Object.getOwnPropertyDescriptor(r, t);
      if (_e) return _e;
      r = c(r);
    }
  }
  function $(e) {
    e.modified_ || (e.modified_ = true, e.parent_ && $(e.parent_));
  }
  function R(e) {
    e.copy_ || (e.copy_ = g(e.base_, e.scope_.immer_.useStrictShallowCopy_));
  }
  p(M, function (e, t) {
    x[e] = function () {
      return arguments[0] = arguments[0][0], t.apply(this, arguments);
    };
  }), x.deleteProperty = function (e, t) {
    return x.set.call(this, e, t, void 0);
  }, x.set = function (e, t, r) {
    return M.set.call(this, e[0], t, r, e[0]);
  };
  function K(e, t) {
    var r = h(e) ? z("MapSet").proxyMap_(e, t) : m(e) ? z("MapSet").proxySet_(e, t) : function (e, t) {
      var r = Array.isArray(e),
        n = {
          type_: r ? 1 : 0,
          scope_: t ? t.scope_ : j(),
          modified_: false,
          finalized_: false,
          assigned_: {},
          parent_: t,
          base_: e,
          draft_: null,
          copy_: null,
          revoke_: null,
          isManual_: false
        };
      var o = n,
        a = M;
      r && (o = [n], a = x);
      var _Proxy$revocable = Proxy.revocable(o, a),
        i = _Proxy$revocable.revoke,
        c = _Proxy$revocable.proxy;
      return n.draft_ = c, n.revoke_ = i, c;
    }(e, t);
    return (t ? t.scope_ : j()).drafts_.push(r), r;
  }
  function W(e) {
    if (!u(e) || P(e)) return e;
    var t = e[o];
    var r;
    if (t) {
      if (!t.modified_) return t.base_;
      t.finalized_ = true, r = g(e, t.scope_.immer_.useStrictShallowCopy_);
    } else r = g(e, true);
    return p(r, function (e, t) {
      y(r, e, W(t));
    }), t && (t.finalized_ = false), r;
  }
  var U = new (/*#__PURE__*/function () {
      function _class(e) {
        var _this = this;
        _classCallCheck(this, _class);
        this.autoFreeze_ = true, this.useStrictShallowCopy_ = false, this.produce = function (e, t, n) {
          if ("function" == typeof e && "function" != typeof t) {
            var _r2 = t;
            t = e;
            var _n3 = _this;
            return function () {
              var _this2 = this;
              var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : _r2;
              for (var _len2 = arguments.length, o = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                o[_key2 - 1] = arguments[_key2];
              }
              return _n3.produce(e, function (e) {
                var _t4;
                return (_t4 = t).call.apply(_t4, [_this2, e].concat(o));
              });
            };
          }
          var o;
          if ("function" != typeof t && i(6), void 0 !== n && "function" != typeof n && i(7), u(e)) {
            var _r3 = N(_this),
              _a3 = K(e, void 0);
            var _i2 = true;
            try {
              o = t(_a3), _i2 = !1;
            } finally {
              _i2 ? E(_r3) : D(_r3);
            }
            return F(_r3, n), k(o, _r3);
          }
          if (!e || "object" != _typeof$1(e)) {
            if (o = t(e), void 0 === o && (o = e), o === r && (o = void 0), _this.autoFreeze_ && v(o, true), n) {
              var _t5 = [],
                _r4 = [];
              z("Patches").generateReplacementPatches_(e, o, _t5, _r4), n(_t5, _r4);
            }
            return o;
          }
          i(1);
        }, this.produceWithPatches = function (e, t) {
          if ("function" == typeof e) return function (t) {
            for (var _len3 = arguments.length, r = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
              r[_key3 - 1] = arguments[_key3];
            }
            return _this.produceWithPatches(t, function (t) {
              return e.apply(void 0, [t].concat(r));
            });
          };
          var r, n;
          return [_this.produce(e, t, function (e, t) {
            r = e, n = t;
          }), r, n];
        }, "boolean" == typeof (e === null || e === void 0 ? void 0 : e.autoFreeze) && this.setAutoFreeze(e.autoFreeze), "boolean" == typeof (e === null || e === void 0 ? void 0 : e.useStrictShallowCopy) && this.setUseStrictShallowCopy(e.useStrictShallowCopy);
      }
      return _createClass(_class, [{
        key: "createDraft",
        value: function createDraft(e) {
          u(e) || i(8), s(e) && (e = function (e) {
            s(e) || i(10);
            return W(e);
          }(e));
          var t = N(this),
            r = K(e, void 0);
          return r[o].isManual_ = true, D(t), r;
        }
      }, {
        key: "finishDraft",
        value: function finishDraft(e, t) {
          var r = e && e[o];
          r && r.isManual_ || i(9);
          var n = r.scope_;
          return F(n, t), k(void 0, n);
        }
      }, {
        key: "setAutoFreeze",
        value: function setAutoFreeze(e) {
          this.autoFreeze_ = e;
        }
      }, {
        key: "setUseStrictShallowCopy",
        value: function setUseStrictShallowCopy(e) {
          this.useStrictShallowCopy_ = e;
        }
      }, {
        key: "applyPatches",
        value: function applyPatches(e, t) {
          var r;
          for (r = t.length - 1; r >= 0; r--) {
            var _n4 = t[r];
            if (0 === _n4.path.length && "replace" === _n4.op) {
              e = _n4.value;
              break;
            }
          }
          r > -1 && (t = t.slice(r + 1));
          var n = z("Patches").applyPatches_;
          return s(e) ? n(e, t) : this.produce(e, function (e) {
            return n(e, t);
          });
        }
      }]);
    }())(),
    G = U.produce;
  U.produceWithPatches.bind(U), U.setAutoFreeze.bind(U), U.setUseStrictShallowCopy.bind(U), U.applyPatches.bind(U), U.createDraft.bind(U), U.finishDraft.bind(U);
  var X = 1e6,
    q = function q(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      return {
        value: "number" == typeof e ? Math.floor(e * X) / X : e,
        locked: t,
        meta: r
      };
    };
  function B(e) {
    var t = G(e.data, function (e) {
      var _t6 = function t(e) {
        if (function (e) {
          return "audio" === e.type || "video" === e.type;
        }(e)) {
          e.props.muted = q(false);
        }
        e.fallbackLayer && "object" == _typeof$1(e.fallbackLayer) && "type" in e.fallbackLayer && _t6(e.fallbackLayer);
      };
      Object.values(e.context.layers).forEach(_t6), e.actions.forEach(function (e) {
        var r;
        null === (r = e.update.add) || void 0 === r || null === (r = r.layers) || void 0 === r || r.forEach(function (e) {
          var r = e.node;
          return _t6(r);
        });
      });
    });
    return _objectSpread2(_objectSpread2({}, e), {}, {
      data: t
    });
  }
  var H = 1e3;
  function J(e) {
    var t = Date.now() - e.data.actions.length * H;
    return G(e, function (e) {
      e.data.actions.forEach(function (r, n) {
        var o = r;
        o.timestamp = t + n * H, o.previousActionId = n > 0 ? e.data.actions[n - 1].id : null;
      });
    });
  }
  function Q(e) {
    var t = G(e.data, function (e) {
      var _t7 = function t(e) {
        if (!function (e) {
          return "audio" === e.type;
        }(e) && !("effects" in e.props)) {
          e.props.effects = q([]);
        }
        e.fallbackLayer && "object" == _typeof$1(e.fallbackLayer) && "type" in e.fallbackLayer && _t7(e.fallbackLayer);
      };
      Object.values(e.context.layers).forEach(_t7), e.actions.forEach(function (e) {
        var r;
        null === (r = e.update.add) || void 0 === r || null === (r = r.layers) || void 0 === r || r.forEach(function (e) {
          var r = e.node;
          return _t7(r);
        });
      });
    });
    return _objectSpread2(_objectSpread2({}, e), {}, {
      data: t
    });
  }
  var Y = new Map([["3.0.0", 300], ["3.1.0", 310], ["3.2.0", 320], ["3.3.0", 330]]),
    Z = function Z(e) {
      return Y.get(e);
    },
    ee = e(function (e) {
      return t(e, {
        migrateFrom: "3.0.0",
        migrateTo: "3.1.0"
      }, [B]);
    }, function (e) {
      return t(e, {
        migrateFrom: "3.1.0",
        migrateTo: "3.2.0"
      }, [J]);
    }, function (e) {
      return t(e, {
        migrateFrom: "3.2.0",
        migrateTo: "3.3.0"
      }, [Q]);
    }),
    te = e(function (e) {
      return t(e, {
        migrateFrom: "3.3.0",
        migrateTo: "3.2.0"
      }, []);
    }, function (e) {
      return t(e, {
        migrateFrom: "3.2.0",
        migrateTo: "3.1.0"
      }, []);
    }, function (e) {
      return t(e, {
        migrateFrom: "3.1.0",
        migrateTo: "3.0.0"
      }, []);
    }),
    re = function re(e, t) {
      var r = e.meta.replayVersion;
      if (r === t) return e;
      var n = Z(r),
        o = Z(t);
      if (!n || !o) return console.error("Invalid version: ".concat(n ? t : r)), e;
      return (n < o ? ee : te)({
        data: e,
        currentVersion: r,
        targetVersion: t
      }).data;
    };

  function downgradeBootstrap$1(_x) {
    return _downgradeBootstrap$1.apply(this, arguments);
  }
  function _downgradeBootstrap$1() {
    _downgradeBootstrap$1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var payload, migratedReplay;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!isBootstrapAction(options.data)) {
              _context.n = 2;
              break;
            }
            options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
              platformVersion: 'v12',
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              version: 'v12-v11'
            });
            payload = options.data.payload;
            if (!payload.replay) {
              _context.n = 2;
              break;
            }
            _context.n = 1;
            return re(payload.replay, '3.0.0');
          case 1:
            migratedReplay = _context.v;
            payload.replay = migratedReplay;
          case 2:
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return _downgradeBootstrap$1.apply(this, arguments);
  }

  var createDummyReplayV3 = function createDummyReplayV3() {
    return {
      actions: [],
      context: {
        layers: {},
        layout: {
          width: 0,
          height: 0
        },
        projectGroupId: ''
      },
      meta: {
        id: 'id',
        replayVersion: '3.0.0'
      },
      settings: {}
    };
  };

  var _excluded$1 = ["withoutHistory"],
    _excluded2$1 = ["withoutHistory"];
  var downgradeSyncContext$1 = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var payload, dummyReplay, _payload$action, withoutHistory, originalAction, migratedReplay, migratedAction;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (isSyncContextAction(options.data)) {
              _context.n = 1;
              break;
            }
            return _context.a(2, options);
          case 1:
            payload = options.data.payload;
            if (!payload.action) {
              _context.n = 3;
              break;
            }
            dummyReplay = createDummyReplayV3();
            _payload$action = payload.action, withoutHistory = _payload$action.withoutHistory, originalAction = _objectWithoutProperties(_payload$action, _excluded$1);
            dummyReplay.actions.push(originalAction);
            _context.n = 2;
            return re(dummyReplay, '3.0.0');
          case 2:
            migratedReplay = _context.v;
            migratedAction = migratedReplay.actions.find(function (action) {
              return action.id === originalAction.id;
            });
            if (migratedAction) {
              options.data.payload.action = _objectSpread2(_objectSpread2({}, migratedAction), {}, {
                withoutHistory: withoutHistory
              });
            }
          case 3:
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function downgradeSyncContext(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var upgradeSyncContext$1 = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(options) {
      var payload, dummyReplay, _payload$action2, withoutHistory, originalAction, migratedReplay, migratedAction;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (isSyncContextAction(options.data)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2, options);
          case 1:
            payload = options.data.payload;
            if (!payload.action) {
              _context2.n = 3;
              break;
            }
            dummyReplay = createDummyReplayV3();
            _payload$action2 = payload.action, withoutHistory = _payload$action2.withoutHistory, originalAction = _objectWithoutProperties(_payload$action2, _excluded2$1);
            dummyReplay.actions.push(originalAction);
            _context2.n = 2;
            return re(dummyReplay, '3.1.0');
          case 2:
            migratedReplay = _context2.v;
            migratedAction = migratedReplay.actions.find(function (action) {
              return action.id === originalAction.id;
            });
            if (migratedAction) {
              options.data.payload.action = _objectSpread2(_objectSpread2({}, migratedAction), {}, {
                withoutHistory: withoutHistory
              });
            }
          case 3:
            return _context2.a(2, options);
        }
      }, _callee2);
    }));
    return function upgradeSyncContext(_x2) {
      return _ref2.apply(this, arguments);
    };
  }();

  var createDefaultReplay = function createDefaultReplay() {
    return {
      actions: [],
      context: {
        layers: {},
        layout: {
          width: 0,
          height: 0
        },
        projectGroupId: ''
      },
      meta: {},
      settings: {}
    };
  };

  var downgradeDownloadFile$1 = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var layers, dummyReplay, migratedReplay;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (isDownloadFileAction(options.data)) {
              _context.n = 1;
              break;
            }
            return _context.a(2, options);
          case 1:
            layers = options.data.payload.layers;
            if (!(layers.length > 0)) {
              _context.n = 3;
              break;
            }
            dummyReplay = createDefaultReplay();
            dummyReplay.context.layers = layers.reduce(function (acc, layer) {
              acc[layer.uuid] = layer;
              return acc;
            }, {});
            _context.n = 2;
            return re(dummyReplay, '3.0.0');
          case 2:
            migratedReplay = _context.v;
            options.data.payload.layers = Object.values(migratedReplay.context.layers);
          case 3:
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function downgradeDownloadFile(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  var runV11ToV12Migrations = function runV11ToV12Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v11',
      migrateTo: 'v12'
    }, [upgradeSyncContext$1]);
  };
  var runV12ToV11Migrations = function runV12ToV11Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v12',
      migrateTo: 'v11'
    }, [downgradeBootstrap$1, downgradeSyncContext$1, downgradeDownloadFile$1]);
  };

  var storeKeys$1 = {
    lastSyncedReplay: 'v12LastSyncedReplay',
    miniappData: 'v12miniappData',
    syncContextResolveIds: 'v12SyncContextResolveIds'
  };

  var enhanceReplayActions = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var payload, _getMiniappPackageIdA, miniappVersion, miniappPackageId, _lastSyncedReplay, lastSyncedReplay;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (isSyncContextAction(options.data)) {
              _context.n = 1;
              break;
            }
            return _context.a(2, options);
          case 1:
            payload = options.data.payload;
            if (payload.action) {
              payload.action.timestamp = Date.now();
              _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options), miniappVersion = _getMiniappPackageIdA.miniappVersion, miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
              if (options.contextOptions.fakeContext) {
                _lastSyncedReplay = options.getPayloadPerMiniapp({
                  packageId: miniappPackageId,
                  version: miniappVersion,
                  key: storeKeys$1.lastSyncedReplay
                });
                if (_lastSyncedReplay) {
                  options.contextOptions.internalContext.lastSyncedReplay = _lastSyncedReplay;
                }
              }
              lastSyncedReplay = options.contextOptions.fakeContext ? options.getPayloadPerMiniapp({
                packageId: miniappPackageId,
                version: miniappVersion,
                key: storeKeys$1.lastSyncedReplay
              }) : options.contextOptions.internalContext.lastSyncedReplay;
              payload.action.previousActionId = lastSyncedReplay ? lastSyncedReplay.actions[lastSyncedReplay.actions.length - 1].id : null;
            }
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function enhanceReplayActions(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  function receiveMessages$1(options) {
    if (isBootstrapAction(options.data)) {
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: 'v13',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: 'v13-v12'
      });
      var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
        miniappVersion = _getMiniappPackageIdA.miniappVersion,
        miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: options.data.payload.miniapp,
        key: storeKeys$1.miniappData
      });
      options.storePayloadPerMiniapp({
        packageId: miniappPackageId,
        version: miniappVersion,
        payload: options.data.payload.replay,
        key: storeKeys$1.lastSyncedReplay
      });
    }
    return options;
  }

  var handleOutgoingAction = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var resolveId, _getMiniappPackageIdA, miniappVersion, miniappPackageId, resolveIdsStore, outgoingAction, lastSyncedReplay, updatedReplay;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (isResolveMessageAction(options.data)) {
              _context.n = 1;
              break;
            }
            return _context.a(2, options);
          case 1:
            resolveId = options.data.resolveId;
            _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options), miniappVersion = _getMiniappPackageIdA.miniappVersion, miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
            resolveIdsStore = options.getPayloadPerMiniapp({
              packageId: miniappPackageId,
              version: miniappVersion,
              key: storeKeys$1.syncContextResolveIds
            });
            if (!(!resolveIdsStore || !resolveIdsStore[resolveId] || !options.data.payload.success)) {
              _context.n = 2;
              break;
            }
            return _context.a(2, options);
          case 2:
            outgoingAction = resolveIdsStore[resolveId];
            lastSyncedReplay = options.getPayloadPerMiniapp({
              packageId: miniappPackageId,
              version: miniappVersion,
              key: storeKeys$1.lastSyncedReplay
            });
            updatedReplay = Bo(lastSyncedReplay, outgoingAction);
            options.storePayloadPerMiniapp({
              packageId: miniappPackageId,
              version: miniappVersion,
              payload: updatedReplay,
              key: storeKeys$1.lastSyncedReplay
            });
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function handleOutgoingAction(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  var handleIncomingAction = function handleIncomingAction(_ref) {
    var fromEditor = _ref.fromEditor;
    return /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
        var payload, _getMiniappPackageIdA, miniappVersion, miniappPackageId, lastSyncedReplay;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              if (isSyncContextAction(options.data)) {
                _context.n = 1;
                break;
              }
              return _context.a(2, options);
            case 1:
              payload = options.data.payload;
              if (!(!payload.action || !options.contextOptions.fakeContext)) {
                _context.n = 2;
                break;
              }
              return _context.a(2, options);
            case 2:
              _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options), miniappVersion = _getMiniappPackageIdA.miniappVersion, miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
              if (fromEditor) {
                lastSyncedReplay = options.getPayloadPerMiniapp({
                  packageId: miniappPackageId,
                  version: miniappVersion,
                  key: storeKeys$1.lastSyncedReplay
                });
                options.contextOptions.internalContext.lastSyncedReplay = Bo(lastSyncedReplay, payload.action);
              } else {
                options.storePayloadPerMiniapp({
                  packageId: miniappPackageId,
                  version: miniappVersion,
                  payload: _objectSpread2(_objectSpread2({}, options.getPayloadPerMiniapp({
                    packageId: miniappPackageId,
                    version: miniappVersion,
                    key: storeKeys$1.syncContextResolveIds
                  })), {}, _defineProperty({}, options.data.resolveId, payload.action)),
                  key: storeKeys$1.syncContextResolveIds
                });
              }
              return _context.a(2, options);
          }
        }, _callee);
      }));
      return function (_x) {
        return _ref2.apply(this, arguments);
      };
    }();
  };

  var runV12ToV13Migrations = function runV12ToV13Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v12',
      migrateTo: 'v13'
    }, [handleIncomingAction({
      fromEditor: false
    }), handleOutgoingAction, enhanceReplayActions]);
  };
  var runV13ToV12Migrations = function runV13ToV12Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v13',
      migrateTo: 'v12'
    }, [receiveMessages$1, handleIncomingAction({
      fromEditor: true
    })]);
  };

  var resolveIdMap = new Map();
  var loadingIdMap = new Map();
  var migrateLoadingFlag = function migrateLoadingFlag(options) {
    var data = options.data;

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (isConfigureUIAction(data) && 'loading' in data.payload) {
      resolveIdMap.set(data.resolveId, data.resolveId);
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      if (data.payload.loading === true) {
        if (loadingIdMap.size === 0) {
          data.payload.loadingId = '';
        }
      }
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      if (data.payload.loading === false && loadingIdMap.size > 0) {
        var _Array$from$ = _slicedToArray(Array.from(loadingIdMap)[0], 1),
          loadingId = _Array$from$[0];
        data.payload.loadingId = loadingId;
        loadingIdMap["delete"](loadingId);
      }
    }
    return options;
  };

  function receiveMessages(options) {
    if (isBootstrapAction(options.data)) {
      // NOTE: this needed only for v4, should be removed with v5-v4 migrations
      options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
        platformVersion: 'v14',
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        version: 'v14-v13'
      });
    }
    if (isResolveMessageAction(options.data)) {
      if (resolveIdMap.has(options.data.resolveId) && options.data.payload.result && _typeof$1(options.data.payload.result) === 'object' && 'loadingId' in options.data.payload.result) {
        resolveIdMap["delete"](options.data.resolveId);
        loadingIdMap.set(options.data.payload.result.loadingId, options.data.payload.result.loadingId);
      }
    }
    return options;
  }

  var storeKeys = {
    redirectToPackageIdResolveIds: 'v13RedirectToPackageIdResolveIds'
  };

  var isMobile = function isMobile() {
    return !isWebProtocol() && (isAndroidProtocol$1() || isIOSProtocol$1());
  };

  var getResolveIdStore = function getResolveIdStore(options) {
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    var payloadIdentity = {
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys.redirectToPackageIdResolveIds
    };
    var originalResolveIdsStore = options.getPayloadPerMiniapp(payloadIdentity);
    var resolveIdsStore = originalResolveIdsStore !== null && originalResolveIdsStore !== void 0 ? originalResolveIdsStore : new Set();
    if (!originalResolveIdsStore) {
      options.storePayloadPerMiniapp(_objectSpread2(_objectSpread2({}, payloadIdentity), {}, {
        payload: resolveIdsStore
      }));
    }
    return resolveIdsStore;
  };
  var handleRedirectToPackageIdRequest = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var resolveIdsStore;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!(!isRedirectToPackageIdAction(options.data) || !isMobile())) {
              _context.n = 1;
              break;
            }
            return _context.a(2, options);
          case 1:
            resolveIdsStore = getResolveIdStore(options);
            resolveIdsStore.add(options.data.resolveId);
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function handleRedirectToPackageIdRequest(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  var isPayloadWithCustomResult = function isPayloadWithCustomResult(payload) {
    return _typeof$1(payload.result) === 'object' && payload.result !== null && 'result' in payload.result;
  };
  var handleRedirectToPackageIdResult = function handleRedirectToPackageIdResult(options) {
    // Process only `resolve-message` from mobile platforms
    if (!isResolveMessageAction(options.data) || !isMobile()) {
      return options;
    }
    var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
      miniappVersion = _getMiniappPackageIdA.miniappVersion,
      miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
    var payloadIdentity = {
      packageId: miniappPackageId,
      version: miniappVersion,
      key: storeKeys.redirectToPackageIdResolveIds
    };
    var resolveIdsStore = options.getPayloadPerMiniapp(payloadIdentity);

    // We didn't register this resolveId, so we can skip migration
    if (!resolveIdsStore || !resolveIdsStore.has(options.data.payload.resolveId)) {
      return options;
    }
    var payload = options.data.payload;
    if (isPayloadWithCustomResult(payload)) {
      options.data.payload.result = payload.result.result;
    }
    resolveIdsStore["delete"](options.data.resolveId);
    return options;
  };

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  var runV13ToV14Migrations = function runV13ToV14Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v13',
      migrateTo: 'v14'
    }, [migrateLoadingFlag, handleRedirectToPackageIdRequest]);
  };

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  var runV14ToV13Migrations = function runV14ToV13Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v14',
      migrateTo: 'v13'
    }, [receiveMessages, handleRedirectToPackageIdResult]);
  };

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  var runV14ToV15Migrations = function runV14ToV15Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v14',
      migrateTo: 'v15'
    }, []);
  };

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  var runV15ToV14Migrations = function runV15ToV14Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v15',
      migrateTo: 'v14'
    }, []);
  };

  // Old custom event names that are being replaced by first-class actions
  var CUSTOM_EVENT_OPEN_REGISTRATION_SCREEN$1 = 'OpenRegistrationScreen';
  var CUSTOM_EVENT_OPEN_OFFER_SCREEN$1 = 'OpenOfferScreen';

  // Transforms old publishEvent({ event: 'OpenRegistrationScreen' | 'OpenOfferScreen' })
  // custom events into first-class open-auth-screen / open-offer-screen actions
  // so the platform can handle them via dedicated handlers instead of the custom event system
  var transformCustomEventsToActions = function transformCustomEventsToActions(options) {
    var _data$payload;
    var data = options.data;
    if (data.action !== SendMessages.customEvent) {
      return options;
    }
    var rawData = (_data$payload = data.payload) === null || _data$payload === void 0 ? void 0 : _data$payload.data;
    if (!rawData) {
      return options;
    }
    var parsed;
    try {
      parsed = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
    } catch (_unused) {
      return options;
    }
    var event = parsed.event;
    if (event === CUSTOM_EVENT_OPEN_REGISTRATION_SCREEN$1) {
      var _parsed$data, _parsed$data2;
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, data), {}, {
          action: SendMessages.openAuthScreen,
          payload: {
            action: (_parsed$data = parsed.data) === null || _parsed$data === void 0 ? void 0 : _parsed$data.action,
            source: (_parsed$data2 = parsed.data) === null || _parsed$data2 === void 0 ? void 0 : _parsed$data2.source
          }
        })
      });
    }
    if (event === CUSTOM_EVENT_OPEN_OFFER_SCREEN$1) {
      var _ref, _parsed$data$source, _parsed$data3, _parsed$data4, _ref2, _parsed$data$toolId, _parsed$data5, _parsed$data6, _parsed$data7, _parsed$data8, _parsed$data9, _parsed$data0, _parsed$data1, _parsed$data10, _parsed$data11;
      var _getMiniappPackageIdA = getMiniappPackageIdAndVersion(options),
        miniappPackageId = _getMiniappPackageIdA.miniappPackageId;
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, data), {}, {
          action: SendMessages.openOfferScreen,
          payload: {
            source: (_ref = (_parsed$data$source = (_parsed$data3 = parsed.data) === null || _parsed$data3 === void 0 ? void 0 : _parsed$data3.source) !== null && _parsed$data$source !== void 0 ? _parsed$data$source : miniappPackageId) !== null && _ref !== void 0 ? _ref : '',
            action: (_parsed$data4 = parsed.data) === null || _parsed$data4 === void 0 ? void 0 : _parsed$data4.action,
            toolId: (_ref2 = (_parsed$data$toolId = (_parsed$data5 = parsed.data) === null || _parsed$data5 === void 0 ? void 0 : _parsed$data5.toolId) !== null && _parsed$data$toolId !== void 0 ? _parsed$data$toolId : miniappPackageId) !== null && _ref2 !== void 0 ? _ref2 : '',
            packagesTitle: (_parsed$data6 = parsed.data) === null || _parsed$data6 === void 0 ? void 0 : _parsed$data6.packagesTitle,
            countPerGeneration: (_parsed$data7 = parsed.data) === null || _parsed$data7 === void 0 ? void 0 : _parsed$data7.countPerGeneration,
            entryPoint: (_parsed$data8 = parsed.data) === null || _parsed$data8 === void 0 ? void 0 : _parsed$data8.entryPoint,
            forceTier: (_parsed$data9 = parsed.data) === null || _parsed$data9 === void 0 ? void 0 : _parsed$data9.forceTier,
            plansDescription: (_parsed$data0 = parsed.data) === null || _parsed$data0 === void 0 ? void 0 : _parsed$data0.plansDescription,
            packagesMedia: (_parsed$data1 = parsed.data) === null || _parsed$data1 === void 0 ? void 0 : _parsed$data1.packagesMedia,
            isOtpOnly: (_parsed$data10 = parsed.data) === null || _parsed$data10 === void 0 ? void 0 : _parsed$data10.isOtpOnly,
            touchpoint: (_parsed$data11 = parsed.data) === null || _parsed$data11 === void 0 ? void 0 : _parsed$data11.touchpoint
          }
        })
      });
    }
    return options;
  };

  // Reverse mapping: new first-class actions back to old custom event names
  var CUSTOM_EVENT_OPEN_REGISTRATION_SCREEN = 'OpenRegistrationScreen';
  var CUSTOM_EVENT_OPEN_OFFER_SCREEN = 'OpenOfferScreen';

  // Transforms new first-class open-auth-screen / signout / open-offer-screen actions
  // back into custom-event-res format for old SDK versions that only understand custom events
  var transformActionsToCustomEvents = function transformActionsToCustomEvents(options) {
    var data = options.data;
    var action = data.action;
    if (action === SendMessages.openAuthScreen) {
      var payload = data.payload;
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, data), {}, {
          action: SendMessages.customEvent,
          payload: {
            data: JSON.stringify({
              event: CUSTOM_EVENT_OPEN_REGISTRATION_SCREEN,
              data: {
                action: payload.action,
                source: payload.source
              }
            }),
            sid: data.sid
          }
        })
      });
    }
    if (action === SendMessages.openOfferScreen) {
      var _payload = data.payload;
      return _objectSpread2(_objectSpread2({}, options), {}, {
        data: _objectSpread2(_objectSpread2({}, data), {}, {
          action: SendMessages.customEvent,
          payload: {
            data: JSON.stringify({
              event: CUSTOM_EVENT_OPEN_OFFER_SCREEN,
              data: _payload
            }),
            sid: data.sid
          }
        })
      });
    }
    return options;
  };

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  // Old miniapps using publishEvent('OpenRegistrationScreen'/'OpenOfferScreen') will have those
  // custom events transformed into first-class open-auth-screen / open-offer-screen actions.
  var runV15ToV16Migrations = function runV15ToV16Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v15',
      migrateTo: 'v16'
    }, [transformCustomEventsToActions]);
  };

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  var runV16ToV15Migrations = function runV16ToV15Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v16',
      migrateTo: 'v15'
    }, [transformActionsToCustomEvents]);
  };

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  var runV16ToV17Migrations = function runV16ToV17Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v16',
      migrateTo: 'v17'
    }, []);
  };

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  var runV17ToV16Migrations = function runV17ToV16Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v17',
      migrateTo: 'v16'
    }, []);
  };

  // NOTE: bootstrap is received from the platform, so it is only ever migrated DOWN
  // (v18 -> v17): a v18 replay (schema 3.3.0, with the effects stack) is relabelled to
  // 3.1.0 for an older v17 SDK. The effects prop is a no-op for older consumers.
  function downgradeBootstrap(_x) {
    return _downgradeBootstrap.apply(this, arguments);
  } // NOTE: kept symmetric with the v11-v12 template. bootstrap is not sent UP by the SDK,
  // so this is not wired into runV17ToV18Migrations, but it documents the inverse mapping.
  function _downgradeBootstrap() {
    _downgradeBootstrap = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var payload, migratedReplay;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!isBootstrapAction(options.data)) {
              _context.n = 2;
              break;
            }
            options.data.payload = _objectSpread2(_objectSpread2({}, options.data.payload), {}, {
              platformVersion: 'v18',
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              version: 'v18-v17'
            });
            payload = options.data.payload;
            if (!payload.replay) {
              _context.n = 2;
              break;
            }
            _context.n = 1;
            return re(payload.replay, '3.1.0');
          case 1:
            migratedReplay = _context.v;
            payload.replay = migratedReplay;
          case 2:
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return _downgradeBootstrap.apply(this, arguments);
  }

  // NOTE: runReplayMigrations reads the source schema version from meta.replayVersion,
  // so a dummy wrapper MUST be stamped with the version the payload currently speaks.
  var createDummyReplay = function createDummyReplay(replayVersion) {
    return {
      actions: [],
      context: {
        layers: {},
        layout: {
          width: 0,
          height: 0
        },
        projectGroupId: ''
      },
      meta: {
        id: 'id',
        replayVersion: replayVersion
      },
      settings: {}
    };
  };

  var _excluded = ["withoutHistory"],
    _excluded2 = ["withoutHistory"];

  // UP (v17 -> v18): an action produced by a v17 SDK (schema 3.1.0) is upgraded to 3.3.0.
  // The 3.2.0 -> 3.3.0 step adds an empty effects stack to any add.layers nodes.
  var upgradeSyncContext = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var payload, dummyReplay, _payload$action, withoutHistory, originalAction, migratedReplay, migratedAction;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (isSyncContextAction(options.data)) {
              _context.n = 1;
              break;
            }
            return _context.a(2, options);
          case 1:
            payload = options.data.payload;
            if (!payload.action) {
              _context.n = 3;
              break;
            }
            dummyReplay = createDummyReplay('3.1.0');
            _payload$action = payload.action, withoutHistory = _payload$action.withoutHistory, originalAction = _objectWithoutProperties(_payload$action, _excluded);
            dummyReplay.actions.push(originalAction);
            _context.n = 2;
            return re(dummyReplay, '3.3.0');
          case 2:
            migratedReplay = _context.v;
            migratedAction = migratedReplay.actions.find(function (action) {
              return action.id === originalAction.id;
            });
            if (migratedAction) {
              options.data.payload.action = _objectSpread2(_objectSpread2({}, migratedAction), {}, {
                withoutHistory: withoutHistory
              });
            }
          case 3:
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function upgradeSyncContext(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  // DOWN (v18 -> v17): an action from a v18 peer (schema 3.3.0) is relabelled to 3.1.0.
  var downgradeSyncContext = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(options) {
      var payload, dummyReplay, _payload$action2, withoutHistory, originalAction, migratedReplay, migratedAction;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (isSyncContextAction(options.data)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2, options);
          case 1:
            payload = options.data.payload;
            if (!payload.action) {
              _context2.n = 3;
              break;
            }
            dummyReplay = createDummyReplay('3.3.0');
            _payload$action2 = payload.action, withoutHistory = _payload$action2.withoutHistory, originalAction = _objectWithoutProperties(_payload$action2, _excluded2);
            dummyReplay.actions.push(originalAction);
            _context2.n = 2;
            return re(dummyReplay, '3.1.0');
          case 2:
            migratedReplay = _context2.v;
            migratedAction = migratedReplay.actions.find(function (action) {
              return action.id === originalAction.id;
            });
            if (migratedAction) {
              options.data.payload.action = _objectSpread2(_objectSpread2({}, migratedAction), {}, {
                withoutHistory: withoutHistory
              });
            }
          case 3:
            return _context2.a(2, options);
        }
      }, _callee2);
    }));
    return function downgradeSyncContext(_x2) {
      return _ref2.apply(this, arguments);
    };
  }();

  // DOWN (v18 -> v17): layers carried on a downloadFile message from a v18 peer
  // (schema 3.3.0) are relabelled to 3.1.0 for an older consumer.
  var downgradeDownloadFile = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(options) {
      var layers, dummyReplay, migratedReplay;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (isDownloadFileAction(options.data)) {
              _context.n = 1;
              break;
            }
            return _context.a(2, options);
          case 1:
            layers = options.data.payload.layers;
            if (!(layers.length > 0)) {
              _context.n = 3;
              break;
            }
            dummyReplay = createDummyReplay('3.3.0');
            dummyReplay.context.layers = layers.reduce(function (acc, layer) {
              acc[layer.uuid] = layer;
              return acc;
            }, {});
            _context.n = 2;
            return re(dummyReplay, '3.1.0');
          case 2:
            migratedReplay = _context.v;
            options.data.payload.layers = Object.values(migratedReplay.context.layers);
          case 3:
            return _context.a(2, options);
        }
      }, _callee);
    }));
    return function downgradeDownloadFile(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  // NOTE: This is applied to messages going to the platform, from a version lower than the platform.
  // Introduces replay schema 3.3.0 (layer.effects). Outgoing syncContext actions authored by a v17
  // SDK are upgraded so their new layers gain the effects stack the v18 platform expects.
  var runV17ToV18Migrations = function runV17ToV18Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v17',
      migrateTo: 'v18'
    }, [upgradeSyncContext]);
  };

  // NOTE: This is applied to messages coming from the platform, from a version greater than the SDK.
  // Replay payloads at schema 3.3.0 are relabelled back to 3.1.0 for an older v17 consumer.
  var runV18ToV17Migrations = function runV18ToV17Migrations(options) {
    return migrate(options, {
      migrateFrom: 'v18',
      migrateTo: 'v17'
    }, [downgradeBootstrap, downgradeSyncContext, downgradeDownloadFile]);
  };

  // The versioning scheme is not really reliable. Ofc we can try to parse incoming strings
  // but I think it just easier to map it to incremental numbers.
  var allMigrations = new Map([['v4', 4], ['v5', 5], ['v6', 6], ['v7', 7], ['v8', 8], ['v9', 9], ['v10', 10], ['v11', 11], ['v12', 12], ['v13', 13], ['v14', 14], ['v15', 15], ['v16', 16], ['v17', 17], ['v18', 18]]);
  var ValidationError = /*#__PURE__*/function (ValidationError) {
    ValidationError[ValidationError["INVALID_SOURCE"] = 0] = "INVALID_SOURCE";
    ValidationError[ValidationError["INVALID_TARGET"] = 1] = "INVALID_TARGET";
    ValidationError[ValidationError["NOT_SUPPORTED"] = 2] = "NOT_SUPPORTED";
    return ValidationError;
  }({});
  function validateMigrationVersions(source, target, direction, onInvalid) {
    var sourceIndex = allMigrations.get(source);
    var targetIndex = allMigrations.get(target);
    if (!sourceIndex) {
      onInvalid(ValidationError.INVALID_SOURCE, source);
      return false;
    }
    if (!targetIndex) {
      onInvalid(ValidationError.INVALID_TARGET, target);
      return false;
    }

    // client sdk > platform. Run down from 6 to 7 or up from 7 to 6
    // current implementation does not support this and corrupt data
    // in prod client apps shouldn't get version from the portal
    // but locally developers may install sdk with client version higher than the platform
    if (direction === 'up' && sourceIndex > targetIndex || direction === 'down' && sourceIndex < targetIndex) {
      onInvalid(ValidationError.NOT_SUPPORTED);
      return false;
    }
    return true;
  }
  var runMigrationsUp = asyncPipeline(runV4ToV5Migrations, runV5ToV6Migrations, runV6ToV7Migrations, runV7ToV8Migrations, runV8ToV9Migrations, runV9ToV10Migrations, runV10ToV11Migrations, runV11ToV12Migrations, runV12ToV13Migrations, runV13ToV14Migrations, runV14ToV15Migrations, runV15ToV16Migrations, runV16ToV17Migrations, runV17ToV18Migrations);
  var runMigrationsDown = asyncPipeline(runV18ToV17Migrations, runV17ToV16Migrations, runV16ToV15Migrations, runV15ToV14Migrations, runV14ToV13Migrations, runV13ToV12Migrations, runV12ToV11Migrations, runV11ToV10Migrations, runV10ToV9Migrations, runV9ToV8Migrations, runV8ToV7Migrations, runV7ToV6Migrations, runV6ToV5Migrations, runV5ToV4Migrations);

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  /** Does nothing. Use it as a default callback. */
  var noop = function noop() {};

  // Deploy verification marker — grep the published bundle for this string to
  // confirm which pipeline build is live on the CDN. Safe to remove once the
  // new pipeline has been validated end-to-end.
  window.__miniappsMigrationsBuildMarker = 'feature-migrations-preview-2026-05-19';
  if (!window.runPrivateAPIMigrations) {
    var createRunPrivateAPIMigrations = function createRunPrivateAPIMigrations() {
      /**
       * Internal map to store payloads per miniapp.
       * This is used to ensure that we can retrieve the payloads for each miniapp
       * when they are in the same process.
       * IMPORTANT::: storing only bootstrap payloads can be done via the bootstrap payload "miniapp"
       * property, cause yet in the "contextOptions" the internalContext is not yet updated with the miniapp
       * information. Any other payloads should be storing data using the "packageId" and "version"
       * properties, which are available in the "contextOptions.internalContext" object.
       */
      var payloadMapPerMiniapp = new Map();
      var storePayloadPerMiniapp = function storePayloadPerMiniapp(_ref) {
        var packageId = _ref.packageId,
          version = _ref.version,
          key = _ref.key,
          payload = _ref.payload;
        payloadMapPerMiniapp.set("".concat(packageId, "-").concat(version, "-").concat(key), {
          packageId: packageId,
          version: version,
          payload: payload
        });
      };
      var getPayloadPerMiniapp = function getPayloadPerMiniapp(_ref2) {
        var _payloadMapPerMiniapp;
        var packageId = _ref2.packageId,
          version = _ref2.version,
          key = _ref2.key;
        return (_payloadMapPerMiniapp = payloadMapPerMiniapp.get("".concat(packageId, "-").concat(version, "-").concat(key))) === null || _payloadMapPerMiniapp === void 0 ? void 0 : _payloadMapPerMiniapp.payload;
      };
      var contextMap = new Map();
      var createFakeContextOptions = function createFakeContextOptions() {
        return {
          processMessage: function processMessage(data) {
            return window.messageJSONHandler(JSON.stringify(data));
          },
          internalContext: {},
          fakeContext: true
        };
      };
      var getDefaultContextPerMiniapp = function getDefaultContextPerMiniapp(options) {
        // for fresher SDKs only
        if (options.contextOptions && !options.contextOptions.fakeContext) {
          return options.contextOptions;
        }
        var contextKey = options.data.sid;
        if (!contextMap.has(contextKey)) {
          contextMap.set(contextKey, createFakeContextOptions());
        }
        return contextMap.get(contextKey);
      };

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      return /*#__PURE__*/function () {
        var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data, _ref3, contextOptions // always can be undefined
        ) {
          var send, platformVersion, sdkVersion, currentVersion, targetVersion, miniapp, suppressLogging, direction, getMiniappSuffix, logValidationError;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                send = _ref3.send, platformVersion = _ref3.platformVersion, sdkVersion = _ref3.sdkVersion;
                currentVersion = !send ? platformVersion : sdkVersion;
                targetVersion = !send ? sdkVersion : platformVersion; // NOTE:: we need to fake the 'contextOptions' object cause the migration script will run for the older
                // versions of the SDK and the 'contextOptions' object will not be provided.
                contextOptions = getDefaultContextPerMiniapp({
                  data: data,
                  contextOptions: contextOptions});
                miniapp = contextOptions.internalContext.miniapp; // NOTE::: suppress logging for fake miniapps and for default case, when miniapp yet is not set
                suppressLogging = !miniapp || miniapp.fakeMiniapp;
                direction = send ? 'up' : 'down';
                getMiniappSuffix = function getMiniappSuffix() {
                  if (!(miniapp !== null && miniapp !== void 0 && miniapp.packageId)) return '';
                  var version = miniapp.appVersion ? "@".concat(miniapp.appVersion) : '';
                  return " for the ".concat(miniapp.packageId).concat(version);
                };
                logValidationError = suppressLogging ? noop : function (errorCode, value) {
                  var suffix = getMiniappSuffix();
                  if (errorCode === ValidationError.INVALID_SOURCE || errorCode === ValidationError.INVALID_TARGET) {
                    console.error("Invalid migration version: ".concat(value, ". Migrations have been skipped").concat(suffix, "."));
                  } else {
                    console.error("Error: Executing the ".concat(direction, " migration from ").concat(currentVersion, " to ").concat(targetVersion, " is not supported. Please update the platform version. Migrations have been skipped").concat(suffix, "."));
                  }
                };
                if (validateMigrationVersions(currentVersion, targetVersion, direction, logValidationError)) {
                  _context.n = 1;
                  break;
                }
                return _context.a(2, data);
              case 1:
                if (send) {
                  _context.n = 3;
                  break;
                }
                _context.n = 2;
                return runMigrationsDown({
                  data: data,
                  currentVersion: currentVersion,
                  targetVersion: targetVersion,
                  contextOptions: contextOptions,
                  storePayloadPerMiniapp: storePayloadPerMiniapp,
                  getPayloadPerMiniapp: getPayloadPerMiniapp
                });
              case 2:
                return _context.a(2, _context.v.data);
              case 3:
                if (!send) {
                  _context.n = 5;
                  break;
                }
                _context.n = 4;
                return runMigrationsUp({
                  data: data,
                  currentVersion: currentVersion,
                  targetVersion: targetVersion,
                  contextOptions: contextOptions,
                  storePayloadPerMiniapp: storePayloadPerMiniapp,
                  getPayloadPerMiniapp: getPayloadPerMiniapp
                });
              case 4:
                return _context.a(2, _context.v.data);
              case 5:
                return _context.a(2, data);
            }
          }, _callee);
        }));
        return function (_x, _x2, _x3) {
          return _ref4.apply(this, arguments);
        };
      }();
    };
    window.runPrivateAPIMigrations = createRunPrivateAPIMigrations();
  }

})();
