(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/bootstrap/js/dist/dom/data.js
  var require_data = __commonJS({
    "node_modules/bootstrap/js/dist/dom/data.js"(exports, module) {
      /*!
        * Bootstrap data.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Data = factory());
      })(exports, (function() {
        "use strict";
        const elementMap = /* @__PURE__ */ new Map();
        const data = {
          set(element, key, instance) {
            if (!elementMap.has(element)) {
              elementMap.set(element, /* @__PURE__ */ new Map());
            }
            const instanceMap = elementMap.get(element);
            if (!instanceMap.has(key) && instanceMap.size !== 0) {
              console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(instanceMap.keys())[0]}.`);
              return;
            }
            instanceMap.set(key, instance);
          },
          get(element, key) {
            if (elementMap.has(element)) {
              return elementMap.get(element).get(key) || null;
            }
            return null;
          },
          remove(element, key) {
            if (!elementMap.has(element)) {
              return;
            }
            const instanceMap = elementMap.get(element);
            instanceMap.delete(key);
            if (instanceMap.size === 0) {
              elementMap.delete(element);
            }
          }
        };
        return data;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/index.js
  var require_util = __commonJS({
    "node_modules/bootstrap/js/dist/util/index.js"(exports, module) {
      /*!
        * Bootstrap index.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Index = {}));
      })(exports, (function(exports2) {
        "use strict";
        const MAX_UID = 1e6;
        const MILLISECONDS_MULTIPLIER = 1e3;
        const TRANSITION_END = "transitionend";
        const parseSelector = (selector) => {
          if (selector && window.CSS && window.CSS.escape) {
            selector = selector.replace(/#([^\s"#']+)/g, (match, id) => `#${CSS.escape(id)}`);
          }
          return selector;
        };
        const toType = (object) => {
          if (object === null || object === void 0) {
            return `${object}`;
          }
          return Object.prototype.toString.call(object).match(/\s([a-z]+)/i)[1].toLowerCase();
        };
        const getUID = (prefix) => {
          do {
            prefix += Math.floor(Math.random() * MAX_UID);
          } while (document.getElementById(prefix));
          return prefix;
        };
        const getTransitionDurationFromElement = (element) => {
          if (!element) {
            return 0;
          }
          let {
            transitionDuration,
            transitionDelay
          } = window.getComputedStyle(element);
          const floatTransitionDuration = Number.parseFloat(transitionDuration);
          const floatTransitionDelay = Number.parseFloat(transitionDelay);
          if (!floatTransitionDuration && !floatTransitionDelay) {
            return 0;
          }
          transitionDuration = transitionDuration.split(",")[0];
          transitionDelay = transitionDelay.split(",")[0];
          return (Number.parseFloat(transitionDuration) + Number.parseFloat(transitionDelay)) * MILLISECONDS_MULTIPLIER;
        };
        const triggerTransitionEnd = (element) => {
          element.dispatchEvent(new Event(TRANSITION_END));
        };
        const isElement = (object) => {
          if (!object || typeof object !== "object") {
            return false;
          }
          if (typeof object.jquery !== "undefined") {
            object = object[0];
          }
          return typeof object.nodeType !== "undefined";
        };
        const getElement = (object) => {
          if (isElement(object)) {
            return object.jquery ? object[0] : object;
          }
          if (typeof object === "string" && object.length > 0) {
            return document.querySelector(parseSelector(object));
          }
          return null;
        };
        const isVisible = (element) => {
          if (!isElement(element) || element.getClientRects().length === 0) {
            return false;
          }
          const elementIsVisible = getComputedStyle(element).getPropertyValue("visibility") === "visible";
          const closedDetails = element.closest("details:not([open])");
          if (!closedDetails) {
            return elementIsVisible;
          }
          if (closedDetails !== element) {
            const summary = element.closest("summary");
            if (summary && summary.parentNode !== closedDetails) {
              return false;
            }
            if (summary === null) {
              return false;
            }
          }
          return elementIsVisible;
        };
        const isDisabled = (element) => {
          if (!element || element.nodeType !== Node.ELEMENT_NODE) {
            return true;
          }
          if (element.classList.contains("disabled")) {
            return true;
          }
          if (typeof element.disabled !== "undefined") {
            return element.disabled;
          }
          return element.hasAttribute("disabled") && element.getAttribute("disabled") !== "false";
        };
        const findShadowRoot = (element) => {
          if (!document.documentElement.attachShadow) {
            return null;
          }
          if (typeof element.getRootNode === "function") {
            const root2 = element.getRootNode();
            return root2 instanceof ShadowRoot ? root2 : null;
          }
          if (element instanceof ShadowRoot) {
            return element;
          }
          if (!element.parentNode) {
            return null;
          }
          return findShadowRoot(element.parentNode);
        };
        const noop = () => {
        };
        const reflow = (element) => {
          element.offsetHeight;
        };
        const getjQuery = () => {
          if (window.jQuery && !document.body.hasAttribute("data-bs-no-jquery")) {
            return window.jQuery;
          }
          return null;
        };
        const DOMContentLoadedCallbacks = [];
        const onDOMContentLoaded = (callback) => {
          if (document.readyState === "loading") {
            if (!DOMContentLoadedCallbacks.length) {
              document.addEventListener("DOMContentLoaded", () => {
                for (const callback2 of DOMContentLoadedCallbacks) {
                  callback2();
                }
              });
            }
            DOMContentLoadedCallbacks.push(callback);
          } else {
            callback();
          }
        };
        const isRTL = () => document.documentElement.dir === "rtl";
        const defineJQueryPlugin = (plugin) => {
          onDOMContentLoaded(() => {
            const $2 = getjQuery();
            if ($2) {
              const name = plugin.NAME;
              const JQUERY_NO_CONFLICT = $2.fn[name];
              $2.fn[name] = plugin.jQueryInterface;
              $2.fn[name].Constructor = plugin;
              $2.fn[name].noConflict = () => {
                $2.fn[name] = JQUERY_NO_CONFLICT;
                return plugin.jQueryInterface;
              };
            }
          });
        };
        const execute = (possibleCallback, args = [], defaultValue = possibleCallback) => {
          return typeof possibleCallback === "function" ? possibleCallback.call(...args) : defaultValue;
        };
        const executeAfterTransition = (callback, transitionElement, waitForTransition = true) => {
          if (!waitForTransition) {
            execute(callback);
            return;
          }
          const durationPadding = 5;
          const emulatedDuration = getTransitionDurationFromElement(transitionElement) + durationPadding;
          let called = false;
          const handler = ({
            target
          }) => {
            if (target !== transitionElement) {
              return;
            }
            called = true;
            transitionElement.removeEventListener(TRANSITION_END, handler);
            execute(callback);
          };
          transitionElement.addEventListener(TRANSITION_END, handler);
          setTimeout(() => {
            if (!called) {
              triggerTransitionEnd(transitionElement);
            }
          }, emulatedDuration);
        };
        const getNextActiveElement = (list, activeElement, shouldGetNext, isCycleAllowed) => {
          const listLength = list.length;
          let index = list.indexOf(activeElement);
          if (index === -1) {
            return !shouldGetNext && isCycleAllowed ? list[listLength - 1] : list[0];
          }
          index += shouldGetNext ? 1 : -1;
          if (isCycleAllowed) {
            index = (index + listLength) % listLength;
          }
          return list[Math.max(0, Math.min(index, listLength - 1))];
        };
        exports2.defineJQueryPlugin = defineJQueryPlugin;
        exports2.execute = execute;
        exports2.executeAfterTransition = executeAfterTransition;
        exports2.findShadowRoot = findShadowRoot;
        exports2.getElement = getElement;
        exports2.getNextActiveElement = getNextActiveElement;
        exports2.getTransitionDurationFromElement = getTransitionDurationFromElement;
        exports2.getUID = getUID;
        exports2.getjQuery = getjQuery;
        exports2.isDisabled = isDisabled;
        exports2.isElement = isElement;
        exports2.isRTL = isRTL;
        exports2.isVisible = isVisible;
        exports2.noop = noop;
        exports2.onDOMContentLoaded = onDOMContentLoaded;
        exports2.parseSelector = parseSelector;
        exports2.reflow = reflow;
        exports2.toType = toType;
        exports2.triggerTransitionEnd = triggerTransitionEnd;
        Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
      }));
    }
  });

  // node_modules/bootstrap/js/dist/dom/event-handler.js
  var require_event_handler = __commonJS({
    "node_modules/bootstrap/js/dist/dom/event-handler.js"(exports, module) {
      /*!
        * Bootstrap event-handler.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_util()) : typeof define === "function" && define.amd ? define(["../util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.EventHandler = factory(global.Index));
      })(exports, (function(index_js) {
        "use strict";
        const namespaceRegex = /[^.]*(?=\..*)\.|.*/;
        const stripNameRegex = /\..*/;
        const stripUidRegex = /::\d+$/;
        const eventRegistry = {};
        let uidEvent = 1;
        const customEvents = {
          mouseenter: "mouseover",
          mouseleave: "mouseout"
        };
        const nativeEvents = /* @__PURE__ */ new Set(["click", "dblclick", "mouseup", "mousedown", "contextmenu", "mousewheel", "DOMMouseScroll", "mouseover", "mouseout", "mousemove", "selectstart", "selectend", "keydown", "keypress", "keyup", "orientationchange", "touchstart", "touchmove", "touchend", "touchcancel", "pointerdown", "pointermove", "pointerup", "pointerleave", "pointercancel", "gesturestart", "gesturechange", "gestureend", "focus", "blur", "change", "reset", "select", "submit", "focusin", "focusout", "load", "unload", "beforeunload", "resize", "move", "DOMContentLoaded", "readystatechange", "error", "abort", "scroll"]);
        function makeEventUid(element, uid2) {
          return uid2 && `${uid2}::${uidEvent++}` || element.uidEvent || uidEvent++;
        }
        function getElementEvents(element) {
          const uid2 = makeEventUid(element);
          element.uidEvent = uid2;
          eventRegistry[uid2] = eventRegistry[uid2] || {};
          return eventRegistry[uid2];
        }
        function bootstrapHandler(element, fn) {
          return function handler(event) {
            hydrateObj(event, {
              delegateTarget: element
            });
            if (handler.oneOff) {
              EventHandler2.off(element, event.type, fn);
            }
            return fn.apply(element, [event]);
          };
        }
        function bootstrapDelegationHandler(element, selector, fn) {
          return function handler(event) {
            const domElements = element.querySelectorAll(selector);
            for (let {
              target
            } = event; target && target !== this; target = target.parentNode) {
              for (const domElement of domElements) {
                if (domElement !== target) {
                  continue;
                }
                hydrateObj(event, {
                  delegateTarget: target
                });
                if (handler.oneOff) {
                  EventHandler2.off(element, event.type, selector, fn);
                }
                return fn.apply(target, [event]);
              }
            }
          };
        }
        function findHandler(events, callable, delegationSelector = null) {
          return Object.values(events).find((event) => event.callable === callable && event.delegationSelector === delegationSelector);
        }
        function normalizeParameters(originalTypeEvent, handler, delegationFunction) {
          const isDelegated = typeof handler === "string";
          const callable = isDelegated ? delegationFunction : handler || delegationFunction;
          let typeEvent = getTypeEvent(originalTypeEvent);
          if (!nativeEvents.has(typeEvent)) {
            typeEvent = originalTypeEvent;
          }
          return [isDelegated, callable, typeEvent];
        }
        function addHandler(element, originalTypeEvent, handler, delegationFunction, oneOff) {
          if (typeof originalTypeEvent !== "string" || !element) {
            return;
          }
          let [isDelegated, callable, typeEvent] = normalizeParameters(originalTypeEvent, handler, delegationFunction);
          if (originalTypeEvent in customEvents) {
            const wrapFunction = (fn2) => {
              return function(event) {
                if (!event.relatedTarget || event.relatedTarget !== event.delegateTarget && !event.delegateTarget.contains(event.relatedTarget)) {
                  return fn2.call(this, event);
                }
              };
            };
            callable = wrapFunction(callable);
          }
          const events = getElementEvents(element);
          const handlers = events[typeEvent] || (events[typeEvent] = {});
          const previousFunction = findHandler(handlers, callable, isDelegated ? handler : null);
          if (previousFunction) {
            previousFunction.oneOff = previousFunction.oneOff && oneOff;
            return;
          }
          const uid2 = makeEventUid(callable, originalTypeEvent.replace(namespaceRegex, ""));
          const fn = isDelegated ? bootstrapDelegationHandler(element, handler, callable) : bootstrapHandler(element, callable);
          fn.delegationSelector = isDelegated ? handler : null;
          fn.callable = callable;
          fn.oneOff = oneOff;
          fn.uidEvent = uid2;
          handlers[uid2] = fn;
          element.addEventListener(typeEvent, fn, isDelegated);
        }
        function removeHandler(element, events, typeEvent, handler, delegationSelector) {
          const fn = findHandler(events[typeEvent], handler, delegationSelector);
          if (!fn) {
            return;
          }
          element.removeEventListener(typeEvent, fn, Boolean(delegationSelector));
          delete events[typeEvent][fn.uidEvent];
        }
        function removeNamespacedHandlers(element, events, typeEvent, namespace) {
          const storeElementEvent = events[typeEvent] || {};
          for (const [handlerKey, event] of Object.entries(storeElementEvent)) {
            if (handlerKey.includes(namespace)) {
              removeHandler(element, events, typeEvent, event.callable, event.delegationSelector);
            }
          }
        }
        function getTypeEvent(event) {
          event = event.replace(stripNameRegex, "");
          return customEvents[event] || event;
        }
        const EventHandler2 = {
          on(element, event, handler, delegationFunction) {
            addHandler(element, event, handler, delegationFunction, false);
          },
          one(element, event, handler, delegationFunction) {
            addHandler(element, event, handler, delegationFunction, true);
          },
          off(element, originalTypeEvent, handler, delegationFunction) {
            if (typeof originalTypeEvent !== "string" || !element) {
              return;
            }
            const [isDelegated, callable, typeEvent] = normalizeParameters(originalTypeEvent, handler, delegationFunction);
            const inNamespace = typeEvent !== originalTypeEvent;
            const events = getElementEvents(element);
            const storeElementEvent = events[typeEvent] || {};
            const isNamespace = originalTypeEvent.startsWith(".");
            if (typeof callable !== "undefined") {
              if (!Object.keys(storeElementEvent).length) {
                return;
              }
              removeHandler(element, events, typeEvent, callable, isDelegated ? handler : null);
              return;
            }
            if (isNamespace) {
              for (const elementEvent of Object.keys(events)) {
                removeNamespacedHandlers(element, events, elementEvent, originalTypeEvent.slice(1));
              }
            }
            for (const [keyHandlers, event] of Object.entries(storeElementEvent)) {
              const handlerKey = keyHandlers.replace(stripUidRegex, "");
              if (!inNamespace || originalTypeEvent.includes(handlerKey)) {
                removeHandler(element, events, typeEvent, event.callable, event.delegationSelector);
              }
            }
          },
          trigger(element, event, args) {
            if (typeof event !== "string" || !element) {
              return null;
            }
            const $2 = index_js.getjQuery();
            const typeEvent = getTypeEvent(event);
            const inNamespace = event !== typeEvent;
            let jQueryEvent = null;
            let bubbles = true;
            let nativeDispatch = true;
            let defaultPrevented = false;
            if (inNamespace && $2) {
              jQueryEvent = $2.Event(event, args);
              $2(element).trigger(jQueryEvent);
              bubbles = !jQueryEvent.isPropagationStopped();
              nativeDispatch = !jQueryEvent.isImmediatePropagationStopped();
              defaultPrevented = jQueryEvent.isDefaultPrevented();
            }
            const evt = hydrateObj(new Event(event, {
              bubbles,
              cancelable: true
            }), args);
            if (defaultPrevented) {
              evt.preventDefault();
            }
            if (nativeDispatch) {
              element.dispatchEvent(evt);
            }
            if (evt.defaultPrevented && jQueryEvent) {
              jQueryEvent.preventDefault();
            }
            return evt;
          }
        };
        function hydrateObj(obj, meta = {}) {
          for (const [key, value] of Object.entries(meta)) {
            try {
              obj[key] = value;
            } catch (_unused) {
              Object.defineProperty(obj, key, {
                configurable: true,
                get() {
                  return value;
                }
              });
            }
          }
          return obj;
        }
        return EventHandler2;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/dom/manipulator.js
  var require_manipulator = __commonJS({
    "node_modules/bootstrap/js/dist/dom/manipulator.js"(exports, module) {
      /*!
        * Bootstrap manipulator.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Manipulator = factory());
      })(exports, (function() {
        "use strict";
        function normalizeData(value) {
          if (value === "true") {
            return true;
          }
          if (value === "false") {
            return false;
          }
          if (value === Number(value).toString()) {
            return Number(value);
          }
          if (value === "" || value === "null") {
            return null;
          }
          if (typeof value !== "string") {
            return value;
          }
          try {
            return JSON.parse(decodeURIComponent(value));
          } catch (_unused) {
            return value;
          }
        }
        function normalizeDataKey(key) {
          return key.replace(/[A-Z]/g, (chr) => `-${chr.toLowerCase()}`);
        }
        const Manipulator2 = {
          setDataAttribute(element, key, value) {
            element.setAttribute(`data-bs-${normalizeDataKey(key)}`, value);
          },
          removeDataAttribute(element, key) {
            element.removeAttribute(`data-bs-${normalizeDataKey(key)}`);
          },
          getDataAttributes(element) {
            if (!element) {
              return {};
            }
            const attributes = {};
            const bsKeys = Object.keys(element.dataset).filter((key) => key.startsWith("bs") && !key.startsWith("bsConfig"));
            for (const key of bsKeys) {
              let pureKey = key.replace(/^bs/, "");
              pureKey = pureKey.charAt(0).toLowerCase() + pureKey.slice(1);
              attributes[pureKey] = normalizeData(element.dataset[key]);
            }
            return attributes;
          },
          getDataAttribute(element, key) {
            return normalizeData(element.getAttribute(`data-bs-${normalizeDataKey(key)}`));
          }
        };
        return Manipulator2;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/config.js
  var require_config = __commonJS({
    "node_modules/bootstrap/js/dist/util/config.js"(exports, module) {
      /*!
        * Bootstrap config.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_manipulator(), require_util()) : typeof define === "function" && define.amd ? define(["../dom/manipulator", "./index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Config = factory(global.Manipulator, global.Index));
      })(exports, (function(Manipulator2, index_js) {
        "use strict";
        class Config2 {
          // Getters
          static get Default() {
            return {};
          }
          static get DefaultType() {
            return {};
          }
          static get NAME() {
            throw new Error('You have to implement the static method "NAME", for each component!');
          }
          _getConfig(config) {
            config = this._mergeConfigObj(config);
            config = this._configAfterMerge(config);
            this._typeCheckConfig(config);
            return config;
          }
          _configAfterMerge(config) {
            return config;
          }
          _mergeConfigObj(config, element) {
            const jsonConfig = index_js.isElement(element) ? Manipulator2.getDataAttribute(element, "config") : {};
            return {
              ...this.constructor.Default,
              ...typeof jsonConfig === "object" ? jsonConfig : {},
              ...index_js.isElement(element) ? Manipulator2.getDataAttributes(element) : {},
              ...typeof config === "object" ? config : {}
            };
          }
          _typeCheckConfig(config, configTypes = this.constructor.DefaultType) {
            for (const [property, expectedTypes] of Object.entries(configTypes)) {
              const value = config[property];
              const valueType = index_js.isElement(value) ? "element" : index_js.toType(value);
              if (!new RegExp(expectedTypes).test(valueType)) {
                throw new TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${property}" provided type "${valueType}" but expected type "${expectedTypes}".`);
              }
            }
          }
        }
        return Config2;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/base-component.js
  var require_base_component = __commonJS({
    "node_modules/bootstrap/js/dist/base-component.js"(exports, module) {
      /*!
        * Bootstrap base-component.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_data(), require_event_handler(), require_config(), require_util()) : typeof define === "function" && define.amd ? define(["./dom/data", "./dom/event-handler", "./util/config", "./util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.BaseComponent = factory(global.Data, global.EventHandler, global.Config, global.Index));
      })(exports, (function(Data2, EventHandler2, Config2, index_js) {
        "use strict";
        const VERSION = "5.3.9";
        class BaseComponent2 extends Config2 {
          constructor(element, config) {
            super();
            element = index_js.getElement(element);
            if (!element) {
              return;
            }
            this._element = element;
            this._config = this._getConfig(config);
            Data2.set(this._element, this.constructor.DATA_KEY, this);
          }
          // Public
          dispose() {
            Data2.remove(this._element, this.constructor.DATA_KEY);
            EventHandler2.off(this._element, this.constructor.EVENT_KEY);
            for (const propertyName of Object.getOwnPropertyNames(this)) {
              this[propertyName] = null;
            }
          }
          // Private
          _queueCallback(callback, element, isAnimated = true) {
            index_js.executeAfterTransition(callback, element, isAnimated);
          }
          _getConfig(config) {
            config = this._mergeConfigObj(config, this._element);
            config = this._configAfterMerge(config);
            this._typeCheckConfig(config);
            return config;
          }
          // Static
          static getInstance(element) {
            return Data2.get(index_js.getElement(element), this.DATA_KEY);
          }
          static getOrCreateInstance(element, config = {}) {
            return this.getInstance(element) || new this(element, typeof config === "object" ? config : null);
          }
          static get VERSION() {
            return VERSION;
          }
          static get DATA_KEY() {
            return `bs.${this.NAME}`;
          }
          static get EVENT_KEY() {
            return `.${this.DATA_KEY}`;
          }
          static eventName(name) {
            return `${name}${this.EVENT_KEY}`;
          }
        }
        return BaseComponent2;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/dom/selector-engine.js
  var require_selector_engine = __commonJS({
    "node_modules/bootstrap/js/dist/dom/selector-engine.js"(exports, module) {
      /*!
        * Bootstrap selector-engine.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_util()) : typeof define === "function" && define.amd ? define(["../util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.SelectorEngine = factory(global.Index));
      })(exports, (function(index_js) {
        "use strict";
        const getSelector = (element) => {
          let selector = element.getAttribute("data-bs-target");
          if (!selector || selector === "#") {
            let hrefAttribute = element.getAttribute("href");
            if (!hrefAttribute || !hrefAttribute.includes("#") && !hrefAttribute.startsWith(".")) {
              return null;
            }
            if (hrefAttribute.includes("#") && !hrefAttribute.startsWith("#")) {
              hrefAttribute = `#${hrefAttribute.split("#")[1]}`;
            }
            selector = hrefAttribute && hrefAttribute !== "#" ? hrefAttribute.trim() : null;
          }
          return selector ? selector.split(",").map((sel) => index_js.parseSelector(sel)).join(",") : null;
        };
        const SelectorEngine2 = {
          find(selector, element = document.documentElement) {
            return [].concat(...Element.prototype.querySelectorAll.call(element, selector));
          },
          findOne(selector, element = document.documentElement) {
            return Element.prototype.querySelector.call(element, selector);
          },
          children(element, selector) {
            return [].concat(...element.children).filter((child) => child.matches(selector));
          },
          parents(element, selector) {
            const parents = [];
            let ancestor = element.parentNode.closest(selector);
            while (ancestor) {
              parents.push(ancestor);
              ancestor = ancestor.parentNode.closest(selector);
            }
            return parents;
          },
          prev(element, selector) {
            let previous = element.previousElementSibling;
            while (previous) {
              if (previous.matches(selector)) {
                return [previous];
              }
              previous = previous.previousElementSibling;
            }
            return [];
          },
          // TODO: this is now unused; remove later along with prev()
          next(element, selector) {
            let next = element.nextElementSibling;
            while (next) {
              if (next.matches(selector)) {
                return [next];
              }
              next = next.nextElementSibling;
            }
            return [];
          },
          focusableChildren(element) {
            const focusables = ["a", "button", "input", "textarea", "select", "details", "[tabindex]", '[contenteditable="true"]'].map((selector) => `${selector}:not([tabindex^="-"])`).join(",");
            return this.find(focusables, element).filter((el) => !index_js.isDisabled(el) && index_js.isVisible(el));
          },
          getSelectorFromElement(element) {
            const selector = getSelector(element);
            if (selector) {
              return SelectorEngine2.findOne(selector) ? selector : null;
            }
            return null;
          },
          getElementFromSelector(element) {
            const selector = getSelector(element);
            return selector ? SelectorEngine2.findOne(selector) : null;
          },
          getMultipleElementsFromSelector(element) {
            const selector = getSelector(element);
            return selector ? SelectorEngine2.find(selector) : [];
          }
        };
        return SelectorEngine2;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/collapse.js
  var require_collapse = __commonJS({
    "node_modules/bootstrap/js/dist/collapse.js"(exports, module) {
      /*!
        * Bootstrap collapse.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_base_component(), require_event_handler(), require_selector_engine(), require_util()) : typeof define === "function" && define.amd ? define(["./base-component", "./dom/event-handler", "./dom/selector-engine", "./util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Collapse = factory(global.BaseComponent, global.EventHandler, global.SelectorEngine, global.Index));
      })(exports, (function(BaseComponent2, EventHandler2, SelectorEngine2, index_js) {
        "use strict";
        const NAME = "collapse";
        const DATA_KEY = "bs.collapse";
        const EVENT_KEY = `.${DATA_KEY}`;
        const DATA_API_KEY = ".data-api";
        const EVENT_SHOW = `show${EVENT_KEY}`;
        const EVENT_SHOWN = `shown${EVENT_KEY}`;
        const EVENT_HIDE = `hide${EVENT_KEY}`;
        const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
        const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
        const CLASS_NAME_SHOW = "show";
        const CLASS_NAME_COLLAPSE = "collapse";
        const CLASS_NAME_COLLAPSING = "collapsing";
        const CLASS_NAME_COLLAPSED = "collapsed";
        const CLASS_NAME_DEEPER_CHILDREN = `:scope .${CLASS_NAME_COLLAPSE} .${CLASS_NAME_COLLAPSE}`;
        const CLASS_NAME_HORIZONTAL = "collapse-horizontal";
        const WIDTH = "width";
        const HEIGHT = "height";
        const SELECTOR_ACTIVES = ".collapse.show, .collapse.collapsing";
        const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="collapse"]';
        const Default = {
          parent: null,
          toggle: true
        };
        const DefaultType = {
          parent: "(null|element)",
          toggle: "boolean"
        };
        class Collapse2 extends BaseComponent2 {
          constructor(element, config) {
            super(element, config);
            this._isTransitioning = false;
            this._triggerArray = [];
            const toggleList = SelectorEngine2.find(SELECTOR_DATA_TOGGLE);
            for (const elem of toggleList) {
              const selector = SelectorEngine2.getSelectorFromElement(elem);
              const filterElement = SelectorEngine2.find(selector).filter((foundElement) => foundElement === this._element);
              if (selector !== null && filterElement.length) {
                this._triggerArray.push(elem);
              }
            }
            this._initializeChildren();
            if (!this._config.parent) {
              this._addAriaAndCollapsedClass(this._triggerArray, this._isShown());
            }
            if (this._config.toggle) {
              this.toggle();
            }
          }
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Public
          toggle() {
            if (this._isShown()) {
              this.hide();
            } else {
              this.show();
            }
          }
          show() {
            if (this._isTransitioning || this._isShown()) {
              return;
            }
            let activeChildren = [];
            if (this._config.parent) {
              activeChildren = this._getFirstLevelChildren(SELECTOR_ACTIVES).filter((element) => element !== this._element).map((element) => Collapse2.getOrCreateInstance(element, {
                toggle: false
              }));
            }
            if (activeChildren.length && activeChildren[0]._isTransitioning) {
              return;
            }
            const startEvent = EventHandler2.trigger(this._element, EVENT_SHOW);
            if (startEvent.defaultPrevented) {
              return;
            }
            for (const activeInstance of activeChildren) {
              activeInstance.hide();
            }
            const dimension = this._getDimension();
            this._element.classList.remove(CLASS_NAME_COLLAPSE);
            this._element.classList.add(CLASS_NAME_COLLAPSING);
            this._element.style[dimension] = 0;
            this._addAriaAndCollapsedClass(this._triggerArray, true);
            this._isTransitioning = true;
            const complete = () => {
              this._isTransitioning = false;
              this._element.classList.remove(CLASS_NAME_COLLAPSING);
              this._element.classList.add(CLASS_NAME_COLLAPSE, CLASS_NAME_SHOW);
              this._element.style[dimension] = "";
              EventHandler2.trigger(this._element, EVENT_SHOWN);
            };
            const capitalizedDimension = dimension[0].toUpperCase() + dimension.slice(1);
            const scrollSize = `scroll${capitalizedDimension}`;
            this._queueCallback(complete, this._element, true);
            this._element.style[dimension] = `${this._element[scrollSize]}px`;
          }
          hide() {
            if (this._isTransitioning || !this._isShown()) {
              return;
            }
            const startEvent = EventHandler2.trigger(this._element, EVENT_HIDE);
            if (startEvent.defaultPrevented) {
              return;
            }
            const dimension = this._getDimension();
            this._element.style[dimension] = `${this._element.getBoundingClientRect()[dimension]}px`;
            index_js.reflow(this._element);
            this._element.classList.add(CLASS_NAME_COLLAPSING);
            this._element.classList.remove(CLASS_NAME_COLLAPSE, CLASS_NAME_SHOW);
            for (const trigger of this._triggerArray) {
              const element = SelectorEngine2.getElementFromSelector(trigger);
              if (element && !this._isShown(element)) {
                this._addAriaAndCollapsedClass([trigger], false);
              }
            }
            this._isTransitioning = true;
            const complete = () => {
              this._isTransitioning = false;
              this._element.classList.remove(CLASS_NAME_COLLAPSING);
              this._element.classList.add(CLASS_NAME_COLLAPSE);
              EventHandler2.trigger(this._element, EVENT_HIDDEN);
            };
            this._element.style[dimension] = "";
            this._queueCallback(complete, this._element, true);
          }
          // Private
          _isShown(element = this._element) {
            return element.classList.contains(CLASS_NAME_SHOW);
          }
          _configAfterMerge(config) {
            config.toggle = Boolean(config.toggle);
            config.parent = index_js.getElement(config.parent);
            return config;
          }
          _getDimension() {
            return this._element.classList.contains(CLASS_NAME_HORIZONTAL) ? WIDTH : HEIGHT;
          }
          _initializeChildren() {
            if (!this._config.parent) {
              return;
            }
            const children = this._getFirstLevelChildren(SELECTOR_DATA_TOGGLE);
            for (const element of children) {
              const selected = SelectorEngine2.getElementFromSelector(element);
              if (selected) {
                this._addAriaAndCollapsedClass([element], this._isShown(selected));
              }
            }
          }
          _getFirstLevelChildren(selector) {
            const children = SelectorEngine2.find(CLASS_NAME_DEEPER_CHILDREN, this._config.parent);
            return SelectorEngine2.find(selector, this._config.parent).filter((element) => !children.includes(element));
          }
          _addAriaAndCollapsedClass(triggerArray, isOpen) {
            if (!triggerArray.length) {
              return;
            }
            for (const element of triggerArray) {
              element.classList.toggle(CLASS_NAME_COLLAPSED, !isOpen);
              element.setAttribute("aria-expanded", isOpen);
            }
          }
          // Static
          static jQueryInterface(config) {
            const _config = {};
            if (typeof config === "string" && /show|hide/.test(config)) {
              _config.toggle = false;
            }
            return this.each(function() {
              const data = Collapse2.getOrCreateInstance(this, _config);
              if (typeof config === "string") {
                if (typeof data[config] === "undefined") {
                  throw new TypeError(`No method named "${config}"`);
                }
                data[config]();
              }
            });
          }
        }
        EventHandler2.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function(event) {
          if (event.target.tagName === "A" || event.delegateTarget && event.delegateTarget.tagName === "A") {
            event.preventDefault();
          }
          for (const element of SelectorEngine2.getMultipleElementsFromSelector(this)) {
            Collapse2.getOrCreateInstance(element, {
              toggle: false
            }).toggle();
          }
        });
        index_js.defineJQueryPlugin(Collapse2);
        return Collapse2;
      }));
    }
  });

  // node_modules/@popperjs/core/dist/cjs/popper.js
  var require_popper = __commonJS({
    "node_modules/@popperjs/core/dist/cjs/popper.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      function getWindow(node) {
        if (node == null) {
          return window;
        }
        if (node.toString() !== "[object Window]") {
          var ownerDocument = node.ownerDocument;
          return ownerDocument ? ownerDocument.defaultView || window : window;
        }
        return node;
      }
      function isElement(node) {
        var OwnElement = getWindow(node).Element;
        return node instanceof OwnElement || node instanceof Element;
      }
      function isHTMLElement(node) {
        var OwnElement = getWindow(node).HTMLElement;
        return node instanceof OwnElement || node instanceof HTMLElement;
      }
      function isShadowRoot(node) {
        if (typeof ShadowRoot === "undefined") {
          return false;
        }
        var OwnElement = getWindow(node).ShadowRoot;
        return node instanceof OwnElement || node instanceof ShadowRoot;
      }
      var max = Math.max;
      var min = Math.min;
      var round = Math.round;
      function getUAString() {
        var uaData = navigator.userAgentData;
        if (uaData != null && uaData.brands && Array.isArray(uaData.brands)) {
          return uaData.brands.map(function(item) {
            return item.brand + "/" + item.version;
          }).join(" ");
        }
        return navigator.userAgent;
      }
      function isLayoutViewport() {
        return !/^((?!chrome|android).)*safari/i.test(getUAString());
      }
      function getBoundingClientRect(element, includeScale, isFixedStrategy) {
        if (includeScale === void 0) {
          includeScale = false;
        }
        if (isFixedStrategy === void 0) {
          isFixedStrategy = false;
        }
        var clientRect = element.getBoundingClientRect();
        var scaleX = 1;
        var scaleY = 1;
        if (includeScale && isHTMLElement(element)) {
          scaleX = element.offsetWidth > 0 ? round(clientRect.width) / element.offsetWidth || 1 : 1;
          scaleY = element.offsetHeight > 0 ? round(clientRect.height) / element.offsetHeight || 1 : 1;
        }
        var _ref = isElement(element) ? getWindow(element) : window, visualViewport = _ref.visualViewport;
        var addVisualOffsets = !isLayoutViewport() && isFixedStrategy;
        var x = (clientRect.left + (addVisualOffsets && visualViewport ? visualViewport.offsetLeft : 0)) / scaleX;
        var y = (clientRect.top + (addVisualOffsets && visualViewport ? visualViewport.offsetTop : 0)) / scaleY;
        var width = clientRect.width / scaleX;
        var height = clientRect.height / scaleY;
        return {
          width,
          height,
          top: y,
          right: x + width,
          bottom: y + height,
          left: x,
          x,
          y
        };
      }
      function getWindowScroll(node) {
        var win = getWindow(node);
        var scrollLeft = win.pageXOffset;
        var scrollTop = win.pageYOffset;
        return {
          scrollLeft,
          scrollTop
        };
      }
      function getHTMLElementScroll(element) {
        return {
          scrollLeft: element.scrollLeft,
          scrollTop: element.scrollTop
        };
      }
      function getNodeScroll(node) {
        if (node === getWindow(node) || !isHTMLElement(node)) {
          return getWindowScroll(node);
        } else {
          return getHTMLElementScroll(node);
        }
      }
      function getNodeName(element) {
        return element ? (element.nodeName || "").toLowerCase() : null;
      }
      function getDocumentElement(element) {
        return ((isElement(element) ? element.ownerDocument : (
          // $FlowFixMe[prop-missing]
          element.document
        )) || window.document).documentElement;
      }
      function getWindowScrollBarX(element) {
        return getBoundingClientRect(getDocumentElement(element)).left + getWindowScroll(element).scrollLeft;
      }
      function getComputedStyle2(element) {
        return getWindow(element).getComputedStyle(element);
      }
      function isScrollParent(element) {
        var _getComputedStyle = getComputedStyle2(element), overflow = _getComputedStyle.overflow, overflowX = _getComputedStyle.overflowX, overflowY = _getComputedStyle.overflowY;
        return /auto|scroll|overlay|hidden/.test(overflow + overflowY + overflowX);
      }
      function isElementScaled(element) {
        var rect = element.getBoundingClientRect();
        var scaleX = round(rect.width) / element.offsetWidth || 1;
        var scaleY = round(rect.height) / element.offsetHeight || 1;
        return scaleX !== 1 || scaleY !== 1;
      }
      function getCompositeRect(elementOrVirtualElement, offsetParent, isFixed) {
        if (isFixed === void 0) {
          isFixed = false;
        }
        var isOffsetParentAnElement = isHTMLElement(offsetParent);
        var offsetParentIsScaled = isHTMLElement(offsetParent) && isElementScaled(offsetParent);
        var documentElement = getDocumentElement(offsetParent);
        var rect = getBoundingClientRect(elementOrVirtualElement, offsetParentIsScaled, isFixed);
        var scroll = {
          scrollLeft: 0,
          scrollTop: 0
        };
        var offsets = {
          x: 0,
          y: 0
        };
        if (isOffsetParentAnElement || !isOffsetParentAnElement && !isFixed) {
          if (getNodeName(offsetParent) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
          isScrollParent(documentElement)) {
            scroll = getNodeScroll(offsetParent);
          }
          if (isHTMLElement(offsetParent)) {
            offsets = getBoundingClientRect(offsetParent, true);
            offsets.x += offsetParent.clientLeft;
            offsets.y += offsetParent.clientTop;
          } else if (documentElement) {
            offsets.x = getWindowScrollBarX(documentElement);
          }
        }
        return {
          x: rect.left + scroll.scrollLeft - offsets.x,
          y: rect.top + scroll.scrollTop - offsets.y,
          width: rect.width,
          height: rect.height
        };
      }
      function getLayoutRect(element) {
        var clientRect = getBoundingClientRect(element);
        var width = element.offsetWidth;
        var height = element.offsetHeight;
        if (Math.abs(clientRect.width - width) <= 1) {
          width = clientRect.width;
        }
        if (Math.abs(clientRect.height - height) <= 1) {
          height = clientRect.height;
        }
        return {
          x: element.offsetLeft,
          y: element.offsetTop,
          width,
          height
        };
      }
      function getParentNode(element) {
        if (getNodeName(element) === "html") {
          return element;
        }
        return (
          // this is a quicker (but less type safe) way to save quite some bytes from the bundle
          // $FlowFixMe[incompatible-return]
          // $FlowFixMe[prop-missing]
          element.assignedSlot || // step into the shadow DOM of the parent of a slotted node
          element.parentNode || // DOM Element detected
          (isShadowRoot(element) ? element.host : null) || // ShadowRoot detected
          // $FlowFixMe[incompatible-call]: HTMLElement is a Node
          getDocumentElement(element)
        );
      }
      function getScrollParent(node) {
        if (["html", "body", "#document"].indexOf(getNodeName(node)) >= 0) {
          return node.ownerDocument.body;
        }
        if (isHTMLElement(node) && isScrollParent(node)) {
          return node;
        }
        return getScrollParent(getParentNode(node));
      }
      function listScrollParents(element, list) {
        var _element$ownerDocumen;
        if (list === void 0) {
          list = [];
        }
        var scrollParent = getScrollParent(element);
        var isBody = scrollParent === ((_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body);
        var win = getWindow(scrollParent);
        var target = isBody ? [win].concat(win.visualViewport || [], isScrollParent(scrollParent) ? scrollParent : []) : scrollParent;
        var updatedList = list.concat(target);
        return isBody ? updatedList : (
          // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
          updatedList.concat(listScrollParents(getParentNode(target)))
        );
      }
      function isTableElement(element) {
        return ["table", "td", "th"].indexOf(getNodeName(element)) >= 0;
      }
      function getTrueOffsetParent(element) {
        if (!isHTMLElement(element) || // https://github.com/popperjs/popper-core/issues/837
        getComputedStyle2(element).position === "fixed") {
          return null;
        }
        return element.offsetParent;
      }
      function getContainingBlock(element) {
        var isFirefox = /firefox/i.test(getUAString());
        var isIE = /Trident/i.test(getUAString());
        if (isIE && isHTMLElement(element)) {
          var elementCss = getComputedStyle2(element);
          if (elementCss.position === "fixed") {
            return null;
          }
        }
        var currentNode = getParentNode(element);
        if (isShadowRoot(currentNode)) {
          currentNode = currentNode.host;
        }
        while (isHTMLElement(currentNode) && ["html", "body"].indexOf(getNodeName(currentNode)) < 0) {
          var css = getComputedStyle2(currentNode);
          if (css.transform !== "none" || css.perspective !== "none" || css.contain === "paint" || ["transform", "perspective"].indexOf(css.willChange) !== -1 || isFirefox && css.willChange === "filter" || isFirefox && css.filter && css.filter !== "none") {
            return currentNode;
          } else {
            currentNode = currentNode.parentNode;
          }
        }
        return null;
      }
      function getOffsetParent(element) {
        var window2 = getWindow(element);
        var offsetParent = getTrueOffsetParent(element);
        while (offsetParent && isTableElement(offsetParent) && getComputedStyle2(offsetParent).position === "static") {
          offsetParent = getTrueOffsetParent(offsetParent);
        }
        if (offsetParent && (getNodeName(offsetParent) === "html" || getNodeName(offsetParent) === "body" && getComputedStyle2(offsetParent).position === "static")) {
          return window2;
        }
        return offsetParent || getContainingBlock(element) || window2;
      }
      var top = "top";
      var bottom = "bottom";
      var right = "right";
      var left = "left";
      var auto = "auto";
      var basePlacements = [top, bottom, right, left];
      var start = "start";
      var end2 = "end";
      var clippingParents = "clippingParents";
      var viewport = "viewport";
      var popper = "popper";
      var reference = "reference";
      var variationPlacements = /* @__PURE__ */ basePlacements.reduce(function(acc, placement) {
        return acc.concat([placement + "-" + start, placement + "-" + end2]);
      }, []);
      var placements = /* @__PURE__ */ [].concat(basePlacements, [auto]).reduce(function(acc, placement) {
        return acc.concat([placement, placement + "-" + start, placement + "-" + end2]);
      }, []);
      var beforeRead = "beforeRead";
      var read2 = "read";
      var afterRead = "afterRead";
      var beforeMain = "beforeMain";
      var main = "main";
      var afterMain = "afterMain";
      var beforeWrite = "beforeWrite";
      var write2 = "write";
      var afterWrite = "afterWrite";
      var modifierPhases = [beforeRead, read2, afterRead, beforeMain, main, afterMain, beforeWrite, write2, afterWrite];
      function order(modifiers) {
        var map = /* @__PURE__ */ new Map();
        var visited = /* @__PURE__ */ new Set();
        var result = [];
        modifiers.forEach(function(modifier) {
          map.set(modifier.name, modifier);
        });
        function sort(modifier) {
          visited.add(modifier.name);
          var requires = [].concat(modifier.requires || [], modifier.requiresIfExists || []);
          requires.forEach(function(dep) {
            if (!visited.has(dep)) {
              var depModifier = map.get(dep);
              if (depModifier) {
                sort(depModifier);
              }
            }
          });
          result.push(modifier);
        }
        modifiers.forEach(function(modifier) {
          if (!visited.has(modifier.name)) {
            sort(modifier);
          }
        });
        return result;
      }
      function orderModifiers(modifiers) {
        var orderedModifiers = order(modifiers);
        return modifierPhases.reduce(function(acc, phase) {
          return acc.concat(orderedModifiers.filter(function(modifier) {
            return modifier.phase === phase;
          }));
        }, []);
      }
      function debounce(fn) {
        var pending;
        return function() {
          if (!pending) {
            pending = new Promise(function(resolve) {
              Promise.resolve().then(function() {
                pending = void 0;
                resolve(fn());
              });
            });
          }
          return pending;
        };
      }
      function mergeByName(modifiers) {
        var merged = modifiers.reduce(function(merged2, current2) {
          var existing = merged2[current2.name];
          merged2[current2.name] = existing ? Object.assign({}, existing, current2, {
            options: Object.assign({}, existing.options, current2.options),
            data: Object.assign({}, existing.data, current2.data)
          }) : current2;
          return merged2;
        }, {});
        return Object.keys(merged).map(function(key) {
          return merged[key];
        });
      }
      function getViewportRect(element, strategy) {
        var win = getWindow(element);
        var html2 = getDocumentElement(element);
        var visualViewport = win.visualViewport;
        var width = html2.clientWidth;
        var height = html2.clientHeight;
        var x = 0;
        var y = 0;
        if (visualViewport) {
          width = visualViewport.width;
          height = visualViewport.height;
          var layoutViewport = isLayoutViewport();
          if (layoutViewport || !layoutViewport && strategy === "fixed") {
            x = visualViewport.offsetLeft;
            y = visualViewport.offsetTop;
          }
        }
        return {
          width,
          height,
          x: x + getWindowScrollBarX(element),
          y
        };
      }
      function getDocumentRect(element) {
        var _element$ownerDocumen;
        var html2 = getDocumentElement(element);
        var winScroll = getWindowScroll(element);
        var body = (_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body;
        var width = max(html2.scrollWidth, html2.clientWidth, body ? body.scrollWidth : 0, body ? body.clientWidth : 0);
        var height = max(html2.scrollHeight, html2.clientHeight, body ? body.scrollHeight : 0, body ? body.clientHeight : 0);
        var x = -winScroll.scrollLeft + getWindowScrollBarX(element);
        var y = -winScroll.scrollTop;
        if (getComputedStyle2(body || html2).direction === "rtl") {
          x += max(html2.clientWidth, body ? body.clientWidth : 0) - width;
        }
        return {
          width,
          height,
          x,
          y
        };
      }
      function contains(parent, child) {
        var rootNode = child.getRootNode && child.getRootNode();
        if (parent.contains(child)) {
          return true;
        } else if (rootNode && isShadowRoot(rootNode)) {
          var next = child;
          do {
            if (next && parent.isSameNode(next)) {
              return true;
            }
            next = next.parentNode || next.host;
          } while (next);
        }
        return false;
      }
      function rectToClientRect(rect) {
        return Object.assign({}, rect, {
          left: rect.x,
          top: rect.y,
          right: rect.x + rect.width,
          bottom: rect.y + rect.height
        });
      }
      function getInnerBoundingClientRect(element, strategy) {
        var rect = getBoundingClientRect(element, false, strategy === "fixed");
        rect.top = rect.top + element.clientTop;
        rect.left = rect.left + element.clientLeft;
        rect.bottom = rect.top + element.clientHeight;
        rect.right = rect.left + element.clientWidth;
        rect.width = element.clientWidth;
        rect.height = element.clientHeight;
        rect.x = rect.left;
        rect.y = rect.top;
        return rect;
      }
      function getClientRectFromMixedType(element, clippingParent, strategy) {
        return clippingParent === viewport ? rectToClientRect(getViewportRect(element, strategy)) : isElement(clippingParent) ? getInnerBoundingClientRect(clippingParent, strategy) : rectToClientRect(getDocumentRect(getDocumentElement(element)));
      }
      function getClippingParents(element) {
        var clippingParents2 = listScrollParents(getParentNode(element));
        var canEscapeClipping = ["absolute", "fixed"].indexOf(getComputedStyle2(element).position) >= 0;
        var clipperElement = canEscapeClipping && isHTMLElement(element) ? getOffsetParent(element) : element;
        if (!isElement(clipperElement)) {
          return [];
        }
        return clippingParents2.filter(function(clippingParent) {
          return isElement(clippingParent) && contains(clippingParent, clipperElement) && getNodeName(clippingParent) !== "body";
        });
      }
      function getClippingRect(element, boundary, rootBoundary, strategy) {
        var mainClippingParents = boundary === "clippingParents" ? getClippingParents(element) : [].concat(boundary);
        var clippingParents2 = [].concat(mainClippingParents, [rootBoundary]);
        var firstClippingParent = clippingParents2[0];
        var clippingRect = clippingParents2.reduce(function(accRect, clippingParent) {
          var rect = getClientRectFromMixedType(element, clippingParent, strategy);
          accRect.top = max(rect.top, accRect.top);
          accRect.right = min(rect.right, accRect.right);
          accRect.bottom = min(rect.bottom, accRect.bottom);
          accRect.left = max(rect.left, accRect.left);
          return accRect;
        }, getClientRectFromMixedType(element, firstClippingParent, strategy));
        clippingRect.width = clippingRect.right - clippingRect.left;
        clippingRect.height = clippingRect.bottom - clippingRect.top;
        clippingRect.x = clippingRect.left;
        clippingRect.y = clippingRect.top;
        return clippingRect;
      }
      function getBasePlacement(placement) {
        return placement.split("-")[0];
      }
      function getVariation(placement) {
        return placement.split("-")[1];
      }
      function getMainAxisFromPlacement(placement) {
        return ["top", "bottom"].indexOf(placement) >= 0 ? "x" : "y";
      }
      function computeOffsets(_ref) {
        var reference2 = _ref.reference, element = _ref.element, placement = _ref.placement;
        var basePlacement = placement ? getBasePlacement(placement) : null;
        var variation = placement ? getVariation(placement) : null;
        var commonX = reference2.x + reference2.width / 2 - element.width / 2;
        var commonY = reference2.y + reference2.height / 2 - element.height / 2;
        var offsets;
        switch (basePlacement) {
          case top:
            offsets = {
              x: commonX,
              y: reference2.y - element.height
            };
            break;
          case bottom:
            offsets = {
              x: commonX,
              y: reference2.y + reference2.height
            };
            break;
          case right:
            offsets = {
              x: reference2.x + reference2.width,
              y: commonY
            };
            break;
          case left:
            offsets = {
              x: reference2.x - element.width,
              y: commonY
            };
            break;
          default:
            offsets = {
              x: reference2.x,
              y: reference2.y
            };
        }
        var mainAxis = basePlacement ? getMainAxisFromPlacement(basePlacement) : null;
        if (mainAxis != null) {
          var len = mainAxis === "y" ? "height" : "width";
          switch (variation) {
            case start:
              offsets[mainAxis] = offsets[mainAxis] - (reference2[len] / 2 - element[len] / 2);
              break;
            case end2:
              offsets[mainAxis] = offsets[mainAxis] + (reference2[len] / 2 - element[len] / 2);
              break;
          }
        }
        return offsets;
      }
      function getFreshSideObject() {
        return {
          top: 0,
          right: 0,
          bottom: 0,
          left: 0
        };
      }
      function mergePaddingObject(paddingObject) {
        return Object.assign({}, getFreshSideObject(), paddingObject);
      }
      function expandToHashMap(value, keys2) {
        return keys2.reduce(function(hashMap, key) {
          hashMap[key] = value;
          return hashMap;
        }, {});
      }
      function detectOverflow(state2, options2) {
        if (options2 === void 0) {
          options2 = {};
        }
        var _options = options2, _options$placement = _options.placement, placement = _options$placement === void 0 ? state2.placement : _options$placement, _options$strategy = _options.strategy, strategy = _options$strategy === void 0 ? state2.strategy : _options$strategy, _options$boundary = _options.boundary, boundary = _options$boundary === void 0 ? clippingParents : _options$boundary, _options$rootBoundary = _options.rootBoundary, rootBoundary = _options$rootBoundary === void 0 ? viewport : _options$rootBoundary, _options$elementConte = _options.elementContext, elementContext = _options$elementConte === void 0 ? popper : _options$elementConte, _options$altBoundary = _options.altBoundary, altBoundary = _options$altBoundary === void 0 ? false : _options$altBoundary, _options$padding = _options.padding, padding = _options$padding === void 0 ? 0 : _options$padding;
        var paddingObject = mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
        var altContext = elementContext === popper ? reference : popper;
        var popperRect = state2.rects.popper;
        var element = state2.elements[altBoundary ? altContext : elementContext];
        var clippingClientRect = getClippingRect(isElement(element) ? element : element.contextElement || getDocumentElement(state2.elements.popper), boundary, rootBoundary, strategy);
        var referenceClientRect = getBoundingClientRect(state2.elements.reference);
        var popperOffsets2 = computeOffsets({
          reference: referenceClientRect,
          element: popperRect,
          strategy: "absolute",
          placement
        });
        var popperClientRect = rectToClientRect(Object.assign({}, popperRect, popperOffsets2));
        var elementClientRect = elementContext === popper ? popperClientRect : referenceClientRect;
        var overflowOffsets = {
          top: clippingClientRect.top - elementClientRect.top + paddingObject.top,
          bottom: elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom,
          left: clippingClientRect.left - elementClientRect.left + paddingObject.left,
          right: elementClientRect.right - clippingClientRect.right + paddingObject.right
        };
        var offsetData = state2.modifiersData.offset;
        if (elementContext === popper && offsetData) {
          var offset2 = offsetData[placement];
          Object.keys(overflowOffsets).forEach(function(key) {
            var multiply = [right, bottom].indexOf(key) >= 0 ? 1 : -1;
            var axis = [top, bottom].indexOf(key) >= 0 ? "y" : "x";
            overflowOffsets[key] += offset2[axis] * multiply;
          });
        }
        return overflowOffsets;
      }
      var DEFAULT_OPTIONS = {
        placement: "bottom",
        modifiers: [],
        strategy: "absolute"
      };
      function areValidElements() {
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        return !args.some(function(element) {
          return !(element && typeof element.getBoundingClientRect === "function");
        });
      }
      function popperGenerator(generatorOptions) {
        if (generatorOptions === void 0) {
          generatorOptions = {};
        }
        var _generatorOptions = generatorOptions, _generatorOptions$def = _generatorOptions.defaultModifiers, defaultModifiers2 = _generatorOptions$def === void 0 ? [] : _generatorOptions$def, _generatorOptions$def2 = _generatorOptions.defaultOptions, defaultOptions = _generatorOptions$def2 === void 0 ? DEFAULT_OPTIONS : _generatorOptions$def2;
        return function createPopper3(reference2, popper2, options2) {
          if (options2 === void 0) {
            options2 = defaultOptions;
          }
          var state2 = {
            placement: "bottom",
            orderedModifiers: [],
            options: Object.assign({}, DEFAULT_OPTIONS, defaultOptions),
            modifiersData: {},
            elements: {
              reference: reference2,
              popper: popper2
            },
            attributes: {},
            styles: {}
          };
          var effectCleanupFns = [];
          var isDestroyed = false;
          var instance = {
            state: state2,
            setOptions: function setOptions(setOptionsAction) {
              var options3 = typeof setOptionsAction === "function" ? setOptionsAction(state2.options) : setOptionsAction;
              cleanupModifierEffects();
              state2.options = Object.assign({}, defaultOptions, state2.options, options3);
              state2.scrollParents = {
                reference: isElement(reference2) ? listScrollParents(reference2) : reference2.contextElement ? listScrollParents(reference2.contextElement) : [],
                popper: listScrollParents(popper2)
              };
              var orderedModifiers = orderModifiers(mergeByName([].concat(defaultModifiers2, state2.options.modifiers)));
              state2.orderedModifiers = orderedModifiers.filter(function(m) {
                return m.enabled;
              });
              runModifierEffects();
              return instance.update();
            },
            // Sync update – it will always be executed, even if not necessary. This
            // is useful for low frequency updates where sync behavior simplifies the
            // logic.
            // For high frequency updates (e.g. `resize` and `scroll` events), always
            // prefer the async Popper#update method
            forceUpdate: function forceUpdate() {
              if (isDestroyed) {
                return;
              }
              var _state$elements = state2.elements, reference3 = _state$elements.reference, popper3 = _state$elements.popper;
              if (!areValidElements(reference3, popper3)) {
                return;
              }
              state2.rects = {
                reference: getCompositeRect(reference3, getOffsetParent(popper3), state2.options.strategy === "fixed"),
                popper: getLayoutRect(popper3)
              };
              state2.reset = false;
              state2.placement = state2.options.placement;
              state2.orderedModifiers.forEach(function(modifier) {
                return state2.modifiersData[modifier.name] = Object.assign({}, modifier.data);
              });
              for (var index = 0; index < state2.orderedModifiers.length; index++) {
                if (state2.reset === true) {
                  state2.reset = false;
                  index = -1;
                  continue;
                }
                var _state$orderedModifie = state2.orderedModifiers[index], fn = _state$orderedModifie.fn, _state$orderedModifie2 = _state$orderedModifie.options, _options = _state$orderedModifie2 === void 0 ? {} : _state$orderedModifie2, name = _state$orderedModifie.name;
                if (typeof fn === "function") {
                  state2 = fn({
                    state: state2,
                    options: _options,
                    name,
                    instance
                  }) || state2;
                }
              }
            },
            // Async and optimistically optimized update – it will not be executed if
            // not necessary (debounced to run at most once-per-tick)
            update: debounce(function() {
              return new Promise(function(resolve) {
                instance.forceUpdate();
                resolve(state2);
              });
            }),
            destroy: function destroy() {
              cleanupModifierEffects();
              isDestroyed = true;
            }
          };
          if (!areValidElements(reference2, popper2)) {
            return instance;
          }
          instance.setOptions(options2).then(function(state3) {
            if (!isDestroyed && options2.onFirstUpdate) {
              options2.onFirstUpdate(state3);
            }
          });
          function runModifierEffects() {
            state2.orderedModifiers.forEach(function(_ref) {
              var name = _ref.name, _ref$options = _ref.options, options3 = _ref$options === void 0 ? {} : _ref$options, effect2 = _ref.effect;
              if (typeof effect2 === "function") {
                var cleanupFn = effect2({
                  state: state2,
                  name,
                  instance,
                  options: options3
                });
                var noopFn = function noopFn2() {
                };
                effectCleanupFns.push(cleanupFn || noopFn);
              }
            });
          }
          function cleanupModifierEffects() {
            effectCleanupFns.forEach(function(fn) {
              return fn();
            });
            effectCleanupFns = [];
          }
          return instance;
        };
      }
      var passive = {
        passive: true
      };
      function effect$2(_ref) {
        var state2 = _ref.state, instance = _ref.instance, options2 = _ref.options;
        var _options$scroll = options2.scroll, scroll = _options$scroll === void 0 ? true : _options$scroll, _options$resize = options2.resize, resize = _options$resize === void 0 ? true : _options$resize;
        var window2 = getWindow(state2.elements.popper);
        var scrollParents = [].concat(state2.scrollParents.reference, state2.scrollParents.popper);
        if (scroll) {
          scrollParents.forEach(function(scrollParent) {
            scrollParent.addEventListener("scroll", instance.update, passive);
          });
        }
        if (resize) {
          window2.addEventListener("resize", instance.update, passive);
        }
        return function() {
          if (scroll) {
            scrollParents.forEach(function(scrollParent) {
              scrollParent.removeEventListener("scroll", instance.update, passive);
            });
          }
          if (resize) {
            window2.removeEventListener("resize", instance.update, passive);
          }
        };
      }
      var eventListeners = {
        name: "eventListeners",
        enabled: true,
        phase: "write",
        fn: function fn() {
        },
        effect: effect$2,
        data: {}
      };
      function popperOffsets(_ref) {
        var state2 = _ref.state, name = _ref.name;
        state2.modifiersData[name] = computeOffsets({
          reference: state2.rects.reference,
          element: state2.rects.popper,
          strategy: "absolute",
          placement: state2.placement
        });
      }
      var popperOffsets$1 = {
        name: "popperOffsets",
        enabled: true,
        phase: "read",
        fn: popperOffsets,
        data: {}
      };
      var unsetSides = {
        top: "auto",
        right: "auto",
        bottom: "auto",
        left: "auto"
      };
      function roundOffsetsByDPR(_ref, win) {
        var x = _ref.x, y = _ref.y;
        var dpr = win.devicePixelRatio || 1;
        return {
          x: round(x * dpr) / dpr || 0,
          y: round(y * dpr) / dpr || 0
        };
      }
      function mapToStyles(_ref2) {
        var _Object$assign2;
        var popper2 = _ref2.popper, popperRect = _ref2.popperRect, placement = _ref2.placement, variation = _ref2.variation, offsets = _ref2.offsets, position = _ref2.position, gpuAcceleration = _ref2.gpuAcceleration, adaptive = _ref2.adaptive, roundOffsets = _ref2.roundOffsets, isFixed = _ref2.isFixed;
        var _offsets$x = offsets.x, x = _offsets$x === void 0 ? 0 : _offsets$x, _offsets$y = offsets.y, y = _offsets$y === void 0 ? 0 : _offsets$y;
        var _ref3 = typeof roundOffsets === "function" ? roundOffsets({
          x,
          y
        }) : {
          x,
          y
        };
        x = _ref3.x;
        y = _ref3.y;
        var hasX = offsets.hasOwnProperty("x");
        var hasY = offsets.hasOwnProperty("y");
        var sideX = left;
        var sideY = top;
        var win = window;
        if (adaptive) {
          var offsetParent = getOffsetParent(popper2);
          var heightProp = "clientHeight";
          var widthProp = "clientWidth";
          if (offsetParent === getWindow(popper2)) {
            offsetParent = getDocumentElement(popper2);
            if (getComputedStyle2(offsetParent).position !== "static" && position === "absolute") {
              heightProp = "scrollHeight";
              widthProp = "scrollWidth";
            }
          }
          offsetParent = offsetParent;
          if (placement === top || (placement === left || placement === right) && variation === end2) {
            sideY = bottom;
            var offsetY = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.height : (
              // $FlowFixMe[prop-missing]
              offsetParent[heightProp]
            );
            y -= offsetY - popperRect.height;
            y *= gpuAcceleration ? 1 : -1;
          }
          if (placement === left || (placement === top || placement === bottom) && variation === end2) {
            sideX = right;
            var offsetX = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.width : (
              // $FlowFixMe[prop-missing]
              offsetParent[widthProp]
            );
            x -= offsetX - popperRect.width;
            x *= gpuAcceleration ? 1 : -1;
          }
        }
        var commonStyles = Object.assign({
          position
        }, adaptive && unsetSides);
        var _ref4 = roundOffsets === true ? roundOffsetsByDPR({
          x,
          y
        }, getWindow(popper2)) : {
          x,
          y
        };
        x = _ref4.x;
        y = _ref4.y;
        if (gpuAcceleration) {
          var _Object$assign;
          return Object.assign({}, commonStyles, (_Object$assign = {}, _Object$assign[sideY] = hasY ? "0" : "", _Object$assign[sideX] = hasX ? "0" : "", _Object$assign.transform = (win.devicePixelRatio || 1) <= 1 ? "translate(" + x + "px, " + y + "px)" : "translate3d(" + x + "px, " + y + "px, 0)", _Object$assign));
        }
        return Object.assign({}, commonStyles, (_Object$assign2 = {}, _Object$assign2[sideY] = hasY ? y + "px" : "", _Object$assign2[sideX] = hasX ? x + "px" : "", _Object$assign2.transform = "", _Object$assign2));
      }
      function computeStyles(_ref5) {
        var state2 = _ref5.state, options2 = _ref5.options;
        var _options$gpuAccelerat = options2.gpuAcceleration, gpuAcceleration = _options$gpuAccelerat === void 0 ? true : _options$gpuAccelerat, _options$adaptive = options2.adaptive, adaptive = _options$adaptive === void 0 ? true : _options$adaptive, _options$roundOffsets = options2.roundOffsets, roundOffsets = _options$roundOffsets === void 0 ? true : _options$roundOffsets;
        var commonStyles = {
          placement: getBasePlacement(state2.placement),
          variation: getVariation(state2.placement),
          popper: state2.elements.popper,
          popperRect: state2.rects.popper,
          gpuAcceleration,
          isFixed: state2.options.strategy === "fixed"
        };
        if (state2.modifiersData.popperOffsets != null) {
          state2.styles.popper = Object.assign({}, state2.styles.popper, mapToStyles(Object.assign({}, commonStyles, {
            offsets: state2.modifiersData.popperOffsets,
            position: state2.options.strategy,
            adaptive,
            roundOffsets
          })));
        }
        if (state2.modifiersData.arrow != null) {
          state2.styles.arrow = Object.assign({}, state2.styles.arrow, mapToStyles(Object.assign({}, commonStyles, {
            offsets: state2.modifiersData.arrow,
            position: "absolute",
            adaptive: false,
            roundOffsets
          })));
        }
        state2.attributes.popper = Object.assign({}, state2.attributes.popper, {
          "data-popper-placement": state2.placement
        });
      }
      var computeStyles$1 = {
        name: "computeStyles",
        enabled: true,
        phase: "beforeWrite",
        fn: computeStyles,
        data: {}
      };
      function applyStyles(_ref) {
        var state2 = _ref.state;
        Object.keys(state2.elements).forEach(function(name) {
          var style = state2.styles[name] || {};
          var attributes = state2.attributes[name] || {};
          var element = state2.elements[name];
          if (!isHTMLElement(element) || !getNodeName(element)) {
            return;
          }
          Object.assign(element.style, style);
          Object.keys(attributes).forEach(function(name2) {
            var value = attributes[name2];
            if (value === false) {
              element.removeAttribute(name2);
            } else {
              element.setAttribute(name2, value === true ? "" : value);
            }
          });
        });
      }
      function effect$1(_ref2) {
        var state2 = _ref2.state;
        var initialStyles = {
          popper: {
            position: state2.options.strategy,
            left: "0",
            top: "0",
            margin: "0"
          },
          arrow: {
            position: "absolute"
          },
          reference: {}
        };
        Object.assign(state2.elements.popper.style, initialStyles.popper);
        state2.styles = initialStyles;
        if (state2.elements.arrow) {
          Object.assign(state2.elements.arrow.style, initialStyles.arrow);
        }
        return function() {
          Object.keys(state2.elements).forEach(function(name) {
            var element = state2.elements[name];
            var attributes = state2.attributes[name] || {};
            var styleProperties = Object.keys(state2.styles.hasOwnProperty(name) ? state2.styles[name] : initialStyles[name]);
            var style = styleProperties.reduce(function(style2, property) {
              style2[property] = "";
              return style2;
            }, {});
            if (!isHTMLElement(element) || !getNodeName(element)) {
              return;
            }
            Object.assign(element.style, style);
            Object.keys(attributes).forEach(function(attribute) {
              element.removeAttribute(attribute);
            });
          });
        };
      }
      var applyStyles$1 = {
        name: "applyStyles",
        enabled: true,
        phase: "write",
        fn: applyStyles,
        effect: effect$1,
        requires: ["computeStyles"]
      };
      function distanceAndSkiddingToXY(placement, rects, offset2) {
        var basePlacement = getBasePlacement(placement);
        var invertDistance = [left, top].indexOf(basePlacement) >= 0 ? -1 : 1;
        var _ref = typeof offset2 === "function" ? offset2(Object.assign({}, rects, {
          placement
        })) : offset2, skidding = _ref[0], distance = _ref[1];
        skidding = skidding || 0;
        distance = (distance || 0) * invertDistance;
        return [left, right].indexOf(basePlacement) >= 0 ? {
          x: distance,
          y: skidding
        } : {
          x: skidding,
          y: distance
        };
      }
      function offset(_ref2) {
        var state2 = _ref2.state, options2 = _ref2.options, name = _ref2.name;
        var _options$offset = options2.offset, offset2 = _options$offset === void 0 ? [0, 0] : _options$offset;
        var data = placements.reduce(function(acc, placement) {
          acc[placement] = distanceAndSkiddingToXY(placement, state2.rects, offset2);
          return acc;
        }, {});
        var _data$state$placement = data[state2.placement], x = _data$state$placement.x, y = _data$state$placement.y;
        if (state2.modifiersData.popperOffsets != null) {
          state2.modifiersData.popperOffsets.x += x;
          state2.modifiersData.popperOffsets.y += y;
        }
        state2.modifiersData[name] = data;
      }
      var offset$1 = {
        name: "offset",
        enabled: true,
        phase: "main",
        requires: ["popperOffsets"],
        fn: offset
      };
      var hash$1 = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
      };
      function getOppositePlacement(placement) {
        return placement.replace(/left|right|bottom|top/g, function(matched) {
          return hash$1[matched];
        });
      }
      var hash2 = {
        start: "end",
        end: "start"
      };
      function getOppositeVariationPlacement(placement) {
        return placement.replace(/start|end/g, function(matched) {
          return hash2[matched];
        });
      }
      function computeAutoPlacement(state2, options2) {
        if (options2 === void 0) {
          options2 = {};
        }
        var _options = options2, placement = _options.placement, boundary = _options.boundary, rootBoundary = _options.rootBoundary, padding = _options.padding, flipVariations = _options.flipVariations, _options$allowedAutoP = _options.allowedAutoPlacements, allowedAutoPlacements = _options$allowedAutoP === void 0 ? placements : _options$allowedAutoP;
        var variation = getVariation(placement);
        var placements$1 = variation ? flipVariations ? variationPlacements : variationPlacements.filter(function(placement2) {
          return getVariation(placement2) === variation;
        }) : basePlacements;
        var allowedPlacements = placements$1.filter(function(placement2) {
          return allowedAutoPlacements.indexOf(placement2) >= 0;
        });
        if (allowedPlacements.length === 0) {
          allowedPlacements = placements$1;
        }
        var overflows = allowedPlacements.reduce(function(acc, placement2) {
          acc[placement2] = detectOverflow(state2, {
            placement: placement2,
            boundary,
            rootBoundary,
            padding
          })[getBasePlacement(placement2)];
          return acc;
        }, {});
        return Object.keys(overflows).sort(function(a, b) {
          return overflows[a] - overflows[b];
        });
      }
      function getExpandedFallbackPlacements(placement) {
        if (getBasePlacement(placement) === auto) {
          return [];
        }
        var oppositePlacement = getOppositePlacement(placement);
        return [getOppositeVariationPlacement(placement), oppositePlacement, getOppositeVariationPlacement(oppositePlacement)];
      }
      function flip(_ref) {
        var state2 = _ref.state, options2 = _ref.options, name = _ref.name;
        if (state2.modifiersData[name]._skip) {
          return;
        }
        var _options$mainAxis = options2.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options2.altAxis, checkAltAxis = _options$altAxis === void 0 ? true : _options$altAxis, specifiedFallbackPlacements = options2.fallbackPlacements, padding = options2.padding, boundary = options2.boundary, rootBoundary = options2.rootBoundary, altBoundary = options2.altBoundary, _options$flipVariatio = options2.flipVariations, flipVariations = _options$flipVariatio === void 0 ? true : _options$flipVariatio, allowedAutoPlacements = options2.allowedAutoPlacements;
        var preferredPlacement = state2.options.placement;
        var basePlacement = getBasePlacement(preferredPlacement);
        var isBasePlacement = basePlacement === preferredPlacement;
        var fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipVariations ? [getOppositePlacement(preferredPlacement)] : getExpandedFallbackPlacements(preferredPlacement));
        var placements2 = [preferredPlacement].concat(fallbackPlacements).reduce(function(acc, placement2) {
          return acc.concat(getBasePlacement(placement2) === auto ? computeAutoPlacement(state2, {
            placement: placement2,
            boundary,
            rootBoundary,
            padding,
            flipVariations,
            allowedAutoPlacements
          }) : placement2);
        }, []);
        var referenceRect = state2.rects.reference;
        var popperRect = state2.rects.popper;
        var checksMap = /* @__PURE__ */ new Map();
        var makeFallbackChecks = true;
        var firstFittingPlacement = placements2[0];
        for (var i = 0; i < placements2.length; i++) {
          var placement = placements2[i];
          var _basePlacement = getBasePlacement(placement);
          var isStartVariation = getVariation(placement) === start;
          var isVertical = [top, bottom].indexOf(_basePlacement) >= 0;
          var len = isVertical ? "width" : "height";
          var overflow = detectOverflow(state2, {
            placement,
            boundary,
            rootBoundary,
            altBoundary,
            padding
          });
          var mainVariationSide = isVertical ? isStartVariation ? right : left : isStartVariation ? bottom : top;
          if (referenceRect[len] > popperRect[len]) {
            mainVariationSide = getOppositePlacement(mainVariationSide);
          }
          var altVariationSide = getOppositePlacement(mainVariationSide);
          var checks = [];
          if (checkMainAxis) {
            checks.push(overflow[_basePlacement] <= 0);
          }
          if (checkAltAxis) {
            checks.push(overflow[mainVariationSide] <= 0, overflow[altVariationSide] <= 0);
          }
          if (checks.every(function(check) {
            return check;
          })) {
            firstFittingPlacement = placement;
            makeFallbackChecks = false;
            break;
          }
          checksMap.set(placement, checks);
        }
        if (makeFallbackChecks) {
          var numberOfChecks = flipVariations ? 3 : 1;
          var _loop = function _loop2(_i2) {
            var fittingPlacement = placements2.find(function(placement2) {
              var checks2 = checksMap.get(placement2);
              if (checks2) {
                return checks2.slice(0, _i2).every(function(check) {
                  return check;
                });
              }
            });
            if (fittingPlacement) {
              firstFittingPlacement = fittingPlacement;
              return "break";
            }
          };
          for (var _i = numberOfChecks; _i > 0; _i--) {
            var _ret = _loop(_i);
            if (_ret === "break") break;
          }
        }
        if (state2.placement !== firstFittingPlacement) {
          state2.modifiersData[name]._skip = true;
          state2.placement = firstFittingPlacement;
          state2.reset = true;
        }
      }
      var flip$1 = {
        name: "flip",
        enabled: true,
        phase: "main",
        fn: flip,
        requiresIfExists: ["offset"],
        data: {
          _skip: false
        }
      };
      function getAltAxis(axis) {
        return axis === "x" ? "y" : "x";
      }
      function within(min$1, value, max$1) {
        return max(min$1, min(value, max$1));
      }
      function withinMaxClamp(min2, value, max2) {
        var v = within(min2, value, max2);
        return v > max2 ? max2 : v;
      }
      function preventOverflow(_ref) {
        var state2 = _ref.state, options2 = _ref.options, name = _ref.name;
        var _options$mainAxis = options2.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options2.altAxis, checkAltAxis = _options$altAxis === void 0 ? false : _options$altAxis, boundary = options2.boundary, rootBoundary = options2.rootBoundary, altBoundary = options2.altBoundary, padding = options2.padding, _options$tether = options2.tether, tether = _options$tether === void 0 ? true : _options$tether, _options$tetherOffset = options2.tetherOffset, tetherOffset = _options$tetherOffset === void 0 ? 0 : _options$tetherOffset;
        var overflow = detectOverflow(state2, {
          boundary,
          rootBoundary,
          padding,
          altBoundary
        });
        var basePlacement = getBasePlacement(state2.placement);
        var variation = getVariation(state2.placement);
        var isBasePlacement = !variation;
        var mainAxis = getMainAxisFromPlacement(basePlacement);
        var altAxis = getAltAxis(mainAxis);
        var popperOffsets2 = state2.modifiersData.popperOffsets;
        var referenceRect = state2.rects.reference;
        var popperRect = state2.rects.popper;
        var tetherOffsetValue = typeof tetherOffset === "function" ? tetherOffset(Object.assign({}, state2.rects, {
          placement: state2.placement
        })) : tetherOffset;
        var normalizedTetherOffsetValue = typeof tetherOffsetValue === "number" ? {
          mainAxis: tetherOffsetValue,
          altAxis: tetherOffsetValue
        } : Object.assign({
          mainAxis: 0,
          altAxis: 0
        }, tetherOffsetValue);
        var offsetModifierState = state2.modifiersData.offset ? state2.modifiersData.offset[state2.placement] : null;
        var data = {
          x: 0,
          y: 0
        };
        if (!popperOffsets2) {
          return;
        }
        if (checkMainAxis) {
          var _offsetModifierState$;
          var mainSide = mainAxis === "y" ? top : left;
          var altSide = mainAxis === "y" ? bottom : right;
          var len = mainAxis === "y" ? "height" : "width";
          var offset2 = popperOffsets2[mainAxis];
          var min$1 = offset2 + overflow[mainSide];
          var max$1 = offset2 - overflow[altSide];
          var additive = tether ? -popperRect[len] / 2 : 0;
          var minLen = variation === start ? referenceRect[len] : popperRect[len];
          var maxLen = variation === start ? -popperRect[len] : -referenceRect[len];
          var arrowElement = state2.elements.arrow;
          var arrowRect = tether && arrowElement ? getLayoutRect(arrowElement) : {
            width: 0,
            height: 0
          };
          var arrowPaddingObject = state2.modifiersData["arrow#persistent"] ? state2.modifiersData["arrow#persistent"].padding : getFreshSideObject();
          var arrowPaddingMin = arrowPaddingObject[mainSide];
          var arrowPaddingMax = arrowPaddingObject[altSide];
          var arrowLen = within(0, referenceRect[len], arrowRect[len]);
          var minOffset = isBasePlacement ? referenceRect[len] / 2 - additive - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis : minLen - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis;
          var maxOffset = isBasePlacement ? -referenceRect[len] / 2 + additive + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis : maxLen + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis;
          var arrowOffsetParent = state2.elements.arrow && getOffsetParent(state2.elements.arrow);
          var clientOffset = arrowOffsetParent ? mainAxis === "y" ? arrowOffsetParent.clientTop || 0 : arrowOffsetParent.clientLeft || 0 : 0;
          var offsetModifierValue = (_offsetModifierState$ = offsetModifierState == null ? void 0 : offsetModifierState[mainAxis]) != null ? _offsetModifierState$ : 0;
          var tetherMin = offset2 + minOffset - offsetModifierValue - clientOffset;
          var tetherMax = offset2 + maxOffset - offsetModifierValue;
          var preventedOffset = within(tether ? min(min$1, tetherMin) : min$1, offset2, tether ? max(max$1, tetherMax) : max$1);
          popperOffsets2[mainAxis] = preventedOffset;
          data[mainAxis] = preventedOffset - offset2;
        }
        if (checkAltAxis) {
          var _offsetModifierState$2;
          var _mainSide = mainAxis === "x" ? top : left;
          var _altSide = mainAxis === "x" ? bottom : right;
          var _offset = popperOffsets2[altAxis];
          var _len = altAxis === "y" ? "height" : "width";
          var _min = _offset + overflow[_mainSide];
          var _max = _offset - overflow[_altSide];
          var isOriginSide = [top, left].indexOf(basePlacement) !== -1;
          var _offsetModifierValue = (_offsetModifierState$2 = offsetModifierState == null ? void 0 : offsetModifierState[altAxis]) != null ? _offsetModifierState$2 : 0;
          var _tetherMin = isOriginSide ? _min : _offset - referenceRect[_len] - popperRect[_len] - _offsetModifierValue + normalizedTetherOffsetValue.altAxis;
          var _tetherMax = isOriginSide ? _offset + referenceRect[_len] + popperRect[_len] - _offsetModifierValue - normalizedTetherOffsetValue.altAxis : _max;
          var _preventedOffset = tether && isOriginSide ? withinMaxClamp(_tetherMin, _offset, _tetherMax) : within(tether ? _tetherMin : _min, _offset, tether ? _tetherMax : _max);
          popperOffsets2[altAxis] = _preventedOffset;
          data[altAxis] = _preventedOffset - _offset;
        }
        state2.modifiersData[name] = data;
      }
      var preventOverflow$1 = {
        name: "preventOverflow",
        enabled: true,
        phase: "main",
        fn: preventOverflow,
        requiresIfExists: ["offset"]
      };
      var toPaddingObject = function toPaddingObject2(padding, state2) {
        padding = typeof padding === "function" ? padding(Object.assign({}, state2.rects, {
          placement: state2.placement
        })) : padding;
        return mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
      };
      function arrow(_ref) {
        var _state$modifiersData$;
        var state2 = _ref.state, name = _ref.name, options2 = _ref.options;
        var arrowElement = state2.elements.arrow;
        var popperOffsets2 = state2.modifiersData.popperOffsets;
        var basePlacement = getBasePlacement(state2.placement);
        var axis = getMainAxisFromPlacement(basePlacement);
        var isVertical = [left, right].indexOf(basePlacement) >= 0;
        var len = isVertical ? "height" : "width";
        if (!arrowElement || !popperOffsets2) {
          return;
        }
        var paddingObject = toPaddingObject(options2.padding, state2);
        var arrowRect = getLayoutRect(arrowElement);
        var minProp = axis === "y" ? top : left;
        var maxProp = axis === "y" ? bottom : right;
        var endDiff = state2.rects.reference[len] + state2.rects.reference[axis] - popperOffsets2[axis] - state2.rects.popper[len];
        var startDiff = popperOffsets2[axis] - state2.rects.reference[axis];
        var arrowOffsetParent = getOffsetParent(arrowElement);
        var clientSize = arrowOffsetParent ? axis === "y" ? arrowOffsetParent.clientHeight || 0 : arrowOffsetParent.clientWidth || 0 : 0;
        var centerToReference = endDiff / 2 - startDiff / 2;
        var min2 = paddingObject[minProp];
        var max2 = clientSize - arrowRect[len] - paddingObject[maxProp];
        var center = clientSize / 2 - arrowRect[len] / 2 + centerToReference;
        var offset2 = within(min2, center, max2);
        var axisProp = axis;
        state2.modifiersData[name] = (_state$modifiersData$ = {}, _state$modifiersData$[axisProp] = offset2, _state$modifiersData$.centerOffset = offset2 - center, _state$modifiersData$);
      }
      function effect(_ref2) {
        var state2 = _ref2.state, options2 = _ref2.options;
        var _options$element = options2.element, arrowElement = _options$element === void 0 ? "[data-popper-arrow]" : _options$element;
        if (arrowElement == null) {
          return;
        }
        if (typeof arrowElement === "string") {
          arrowElement = state2.elements.popper.querySelector(arrowElement);
          if (!arrowElement) {
            return;
          }
        }
        if (!contains(state2.elements.popper, arrowElement)) {
          return;
        }
        state2.elements.arrow = arrowElement;
      }
      var arrow$1 = {
        name: "arrow",
        enabled: true,
        phase: "main",
        fn: arrow,
        effect,
        requires: ["popperOffsets"],
        requiresIfExists: ["preventOverflow"]
      };
      function getSideOffsets(overflow, rect, preventedOffsets) {
        if (preventedOffsets === void 0) {
          preventedOffsets = {
            x: 0,
            y: 0
          };
        }
        return {
          top: overflow.top - rect.height - preventedOffsets.y,
          right: overflow.right - rect.width + preventedOffsets.x,
          bottom: overflow.bottom - rect.height + preventedOffsets.y,
          left: overflow.left - rect.width - preventedOffsets.x
        };
      }
      function isAnySideFullyClipped(overflow) {
        return [top, right, bottom, left].some(function(side) {
          return overflow[side] >= 0;
        });
      }
      function hide(_ref) {
        var state2 = _ref.state, name = _ref.name;
        var referenceRect = state2.rects.reference;
        var popperRect = state2.rects.popper;
        var preventedOffsets = state2.modifiersData.preventOverflow;
        var referenceOverflow = detectOverflow(state2, {
          elementContext: "reference"
        });
        var popperAltOverflow = detectOverflow(state2, {
          altBoundary: true
        });
        var referenceClippingOffsets = getSideOffsets(referenceOverflow, referenceRect);
        var popperEscapeOffsets = getSideOffsets(popperAltOverflow, popperRect, preventedOffsets);
        var isReferenceHidden = isAnySideFullyClipped(referenceClippingOffsets);
        var hasPopperEscaped = isAnySideFullyClipped(popperEscapeOffsets);
        state2.modifiersData[name] = {
          referenceClippingOffsets,
          popperEscapeOffsets,
          isReferenceHidden,
          hasPopperEscaped
        };
        state2.attributes.popper = Object.assign({}, state2.attributes.popper, {
          "data-popper-reference-hidden": isReferenceHidden,
          "data-popper-escaped": hasPopperEscaped
        });
      }
      var hide$1 = {
        name: "hide",
        enabled: true,
        phase: "main",
        requiresIfExists: ["preventOverflow"],
        fn: hide
      };
      var defaultModifiers$1 = [eventListeners, popperOffsets$1, computeStyles$1, applyStyles$1];
      var createPopper$1 = /* @__PURE__ */ popperGenerator({
        defaultModifiers: defaultModifiers$1
      });
      var defaultModifiers = [eventListeners, popperOffsets$1, computeStyles$1, applyStyles$1, offset$1, flip$1, preventOverflow$1, arrow$1, hide$1];
      var createPopper2 = /* @__PURE__ */ popperGenerator({
        defaultModifiers
      });
      exports.applyStyles = applyStyles$1;
      exports.arrow = arrow$1;
      exports.computeStyles = computeStyles$1;
      exports.createPopper = createPopper2;
      exports.createPopperLite = createPopper$1;
      exports.defaultModifiers = defaultModifiers;
      exports.detectOverflow = detectOverflow;
      exports.eventListeners = eventListeners;
      exports.flip = flip$1;
      exports.hide = hide$1;
      exports.offset = offset$1;
      exports.popperGenerator = popperGenerator;
      exports.popperOffsets = popperOffsets$1;
      exports.preventOverflow = preventOverflow$1;
    }
  });

  // node_modules/bootstrap/js/dist/dropdown.js
  var require_dropdown = __commonJS({
    "node_modules/bootstrap/js/dist/dropdown.js"(exports, module) {
      /*!
        * Bootstrap dropdown.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_popper(), require_base_component(), require_event_handler(), require_manipulator(), require_selector_engine(), require_util()) : typeof define === "function" && define.amd ? define(["@popperjs/core", "./base-component", "./dom/event-handler", "./dom/manipulator", "./dom/selector-engine", "./util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Dropdown = factory(global["@popperjs/core"], global.BaseComponent, global.EventHandler, global.Manipulator, global.SelectorEngine, global.Index));
      })(exports, (function(Popper, BaseComponent2, EventHandler2, Manipulator2, SelectorEngine2, index_js) {
        "use strict";
        function _interopNamespaceDefault(e) {
          const n = Object.create(null, { [Symbol.toStringTag]: { value: "Module" } });
          if (e) {
            for (const k in e) {
              if (k !== "default") {
                const d = Object.getOwnPropertyDescriptor(e, k);
                Object.defineProperty(n, k, d.get ? d : {
                  enumerable: true,
                  get: () => e[k]
                });
              }
            }
          }
          n.default = e;
          return Object.freeze(n);
        }
        const Popper__namespace = /* @__PURE__ */ _interopNamespaceDefault(Popper);
        const NAME = "dropdown";
        const DATA_KEY = "bs.dropdown";
        const EVENT_KEY = `.${DATA_KEY}`;
        const DATA_API_KEY = ".data-api";
        const ESCAPE_KEY = "Escape";
        const TAB_KEY = "Tab";
        const ARROW_UP_KEY = "ArrowUp";
        const ARROW_DOWN_KEY = "ArrowDown";
        const RIGHT_MOUSE_BUTTON = 2;
        const EVENT_HIDE = `hide${EVENT_KEY}`;
        const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
        const EVENT_SHOW = `show${EVENT_KEY}`;
        const EVENT_SHOWN = `shown${EVENT_KEY}`;
        const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
        const EVENT_KEYDOWN_DATA_API = `keydown${EVENT_KEY}${DATA_API_KEY}`;
        const EVENT_KEYUP_DATA_API = `keyup${EVENT_KEY}${DATA_API_KEY}`;
        const CLASS_NAME_SHOW = "show";
        const CLASS_NAME_DROPUP = "dropup";
        const CLASS_NAME_DROPEND = "dropend";
        const CLASS_NAME_DROPSTART = "dropstart";
        const CLASS_NAME_DROPUP_CENTER = "dropup-center";
        const CLASS_NAME_DROPDOWN_CENTER = "dropdown-center";
        const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="dropdown"]:not(.disabled):not(:disabled)';
        const SELECTOR_DATA_TOGGLE_SHOWN = `${SELECTOR_DATA_TOGGLE}.${CLASS_NAME_SHOW}`;
        const SELECTOR_MENU = ".dropdown-menu";
        const SELECTOR_NAVBAR = ".navbar";
        const SELECTOR_NAVBAR_NAV = ".navbar-nav";
        const SELECTOR_VISIBLE_ITEMS = ".dropdown-menu .dropdown-item:not(.disabled):not(:disabled)";
        const PLACEMENT_TOP = index_js.isRTL() ? "top-end" : "top-start";
        const PLACEMENT_TOPEND = index_js.isRTL() ? "top-start" : "top-end";
        const PLACEMENT_BOTTOM = index_js.isRTL() ? "bottom-end" : "bottom-start";
        const PLACEMENT_BOTTOMEND = index_js.isRTL() ? "bottom-start" : "bottom-end";
        const PLACEMENT_RIGHT = index_js.isRTL() ? "left-start" : "right-start";
        const PLACEMENT_LEFT = index_js.isRTL() ? "right-start" : "left-start";
        const PLACEMENT_TOPCENTER = "top";
        const PLACEMENT_BOTTOMCENTER = "bottom";
        const Default = {
          autoClose: true,
          boundary: "clippingParents",
          display: "dynamic",
          offset: [0, 2],
          popperConfig: null,
          reference: "toggle"
        };
        const DefaultType = {
          autoClose: "(boolean|string)",
          boundary: "(string|element)",
          display: "string",
          offset: "(array|string|function)",
          popperConfig: "(null|object|function)",
          reference: "(string|element|object)"
        };
        class Dropdown4 extends BaseComponent2 {
          constructor(element, config) {
            super(element, config);
            this._popper = null;
            this._parent = this._element.parentNode;
            this._menu = SelectorEngine2.next(this._element, SELECTOR_MENU)[0] || SelectorEngine2.prev(this._element, SELECTOR_MENU)[0] || SelectorEngine2.findOne(SELECTOR_MENU, this._parent);
            this._inNavbar = this._detectNavbar();
          }
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Public
          toggle() {
            return this._isShown() ? this.hide() : this.show();
          }
          show() {
            if (index_js.isDisabled(this._element) || this._isShown()) {
              return;
            }
            const relatedTarget = {
              relatedTarget: this._element
            };
            const showEvent = EventHandler2.trigger(this._element, EVENT_SHOW, relatedTarget);
            if (showEvent.defaultPrevented) {
              return;
            }
            this._createPopper();
            if ("ontouchstart" in document.documentElement && !this._parent.closest(SELECTOR_NAVBAR_NAV)) {
              for (const element of [].concat(...document.body.children)) {
                EventHandler2.on(element, "mouseover", index_js.noop);
              }
            }
            this._element.focus();
            this._element.setAttribute("aria-expanded", true);
            this._menu.classList.add(CLASS_NAME_SHOW);
            this._element.classList.add(CLASS_NAME_SHOW);
            EventHandler2.trigger(this._element, EVENT_SHOWN, relatedTarget);
          }
          hide() {
            if (index_js.isDisabled(this._element) || !this._isShown()) {
              return;
            }
            const relatedTarget = {
              relatedTarget: this._element
            };
            this._completeHide(relatedTarget);
          }
          dispose() {
            if (this._popper) {
              this._popper.destroy();
            }
            super.dispose();
          }
          update() {
            this._inNavbar = this._detectNavbar();
            if (this._popper) {
              this._popper.update();
            }
          }
          // Private
          _completeHide(relatedTarget) {
            const hideEvent = EventHandler2.trigger(this._element, EVENT_HIDE, relatedTarget);
            if (hideEvent.defaultPrevented) {
              return;
            }
            if ("ontouchstart" in document.documentElement) {
              for (const element of [].concat(...document.body.children)) {
                EventHandler2.off(element, "mouseover", index_js.noop);
              }
            }
            if (this._popper) {
              this._popper.destroy();
            }
            this._menu.classList.remove(CLASS_NAME_SHOW);
            this._element.classList.remove(CLASS_NAME_SHOW);
            this._element.setAttribute("aria-expanded", "false");
            Manipulator2.removeDataAttribute(this._menu, "popper");
            EventHandler2.trigger(this._element, EVENT_HIDDEN, relatedTarget);
          }
          _getConfig(config) {
            config = super._getConfig(config);
            if (typeof config.reference === "object" && !index_js.isElement(config.reference) && typeof config.reference.getBoundingClientRect !== "function") {
              throw new TypeError(`${NAME.toUpperCase()}: Option "reference" provided type "object" without a required "getBoundingClientRect" method.`);
            }
            return config;
          }
          _createPopper() {
            if (typeof Popper__namespace === "undefined") {
              throw new TypeError("Bootstrap's dropdowns require Popper (https://github.com/floating-ui/popper-docs/blob/main/docs/v2/index.md)");
            }
            let referenceElement = this._element;
            if (this._config.reference === "parent") {
              referenceElement = this._parent;
            } else if (index_js.isElement(this._config.reference)) {
              referenceElement = index_js.getElement(this._config.reference);
            } else if (typeof this._config.reference === "object") {
              referenceElement = this._config.reference;
            }
            const popperConfig = this._getPopperConfig();
            this._popper = Popper__namespace.createPopper(referenceElement, this._menu, popperConfig);
          }
          _isShown() {
            return this._menu.classList.contains(CLASS_NAME_SHOW);
          }
          _getPlacement() {
            const parentDropdown = this._parent;
            if (parentDropdown.classList.contains(CLASS_NAME_DROPEND)) {
              return PLACEMENT_RIGHT;
            }
            if (parentDropdown.classList.contains(CLASS_NAME_DROPSTART)) {
              return PLACEMENT_LEFT;
            }
            if (parentDropdown.classList.contains(CLASS_NAME_DROPUP_CENTER)) {
              return PLACEMENT_TOPCENTER;
            }
            if (parentDropdown.classList.contains(CLASS_NAME_DROPDOWN_CENTER)) {
              return PLACEMENT_BOTTOMCENTER;
            }
            const isEnd = getComputedStyle(this._menu).getPropertyValue("--bs-position").trim() === "end";
            if (parentDropdown.classList.contains(CLASS_NAME_DROPUP)) {
              return isEnd ? PLACEMENT_TOPEND : PLACEMENT_TOP;
            }
            return isEnd ? PLACEMENT_BOTTOMEND : PLACEMENT_BOTTOM;
          }
          _detectNavbar() {
            return this._element.closest(SELECTOR_NAVBAR) !== null;
          }
          _getOffset() {
            const {
              offset
            } = this._config;
            if (typeof offset === "string") {
              return offset.split(",").map((value) => Number.parseInt(value, 10));
            }
            if (typeof offset === "function") {
              return (popperData) => offset(popperData, this._element);
            }
            return offset;
          }
          _getPopperConfig() {
            const defaultBsPopperConfig = {
              placement: this._getPlacement(),
              modifiers: [{
                name: "preventOverflow",
                options: {
                  boundary: this._config.boundary
                }
              }, {
                name: "offset",
                options: {
                  offset: this._getOffset()
                }
              }]
            };
            if (this._inNavbar || this._config.display === "static") {
              Manipulator2.setDataAttribute(this._menu, "popper", "static");
              defaultBsPopperConfig.modifiers = [{
                name: "applyStyles",
                enabled: false
              }];
            }
            return {
              ...defaultBsPopperConfig,
              ...index_js.execute(this._config.popperConfig, [void 0, defaultBsPopperConfig])
            };
          }
          _selectMenuItem({
            key,
            target
          }) {
            const items = SelectorEngine2.find(SELECTOR_VISIBLE_ITEMS, this._menu).filter((element) => index_js.isVisible(element));
            if (!items.length) {
              return;
            }
            index_js.getNextActiveElement(items, target, key === ARROW_DOWN_KEY, !items.includes(target)).focus();
          }
          // Static
          static jQueryInterface(config) {
            return this.each(function() {
              const data = Dropdown4.getOrCreateInstance(this, config);
              if (typeof config !== "string") {
                return;
              }
              if (typeof data[config] === "undefined") {
                throw new TypeError(`No method named "${config}"`);
              }
              data[config]();
            });
          }
          static clearMenus(event) {
            if (event.button === RIGHT_MOUSE_BUTTON || event.type === "keyup" && event.key !== TAB_KEY) {
              return;
            }
            const openToggles = SelectorEngine2.find(SELECTOR_DATA_TOGGLE_SHOWN);
            for (const toggle of openToggles) {
              const context = Dropdown4.getInstance(toggle);
              if (!context || context._config.autoClose === false) {
                continue;
              }
              const composedPath = event.composedPath();
              const isMenuTarget = composedPath.includes(context._menu);
              if (composedPath.includes(context._element) || context._config.autoClose === "inside" && !isMenuTarget || context._config.autoClose === "outside" && isMenuTarget) {
                continue;
              }
              if (context._menu.contains(event.target) && (event.type === "keyup" && event.key === TAB_KEY || /input|select|option|textarea|form/i.test(event.target.tagName))) {
                continue;
              }
              const relatedTarget = {
                relatedTarget: context._element
              };
              if (event.type === "click") {
                relatedTarget.clickEvent = event;
              }
              context._completeHide(relatedTarget);
            }
          }
          static dataApiKeydownHandler(event) {
            const isInput = /input|textarea/i.test(event.target.tagName);
            const isEscapeEvent = event.key === ESCAPE_KEY;
            const isUpOrDownEvent = [ARROW_UP_KEY, ARROW_DOWN_KEY].includes(event.key);
            if (!isUpOrDownEvent && !isEscapeEvent) {
              return;
            }
            if (isInput && !isEscapeEvent) {
              return;
            }
            event.preventDefault();
            const getToggleButton = this.matches(SELECTOR_DATA_TOGGLE) ? this : SelectorEngine2.prev(this, SELECTOR_DATA_TOGGLE)[0] || SelectorEngine2.next(this, SELECTOR_DATA_TOGGLE)[0] || SelectorEngine2.findOne(SELECTOR_DATA_TOGGLE, event.delegateTarget.parentNode);
            const instance = Dropdown4.getOrCreateInstance(getToggleButton);
            if (isUpOrDownEvent) {
              event.stopPropagation();
              instance.show();
              instance._selectMenuItem(event);
              return;
            }
            if (instance._isShown()) {
              event.stopPropagation();
              instance.hide();
              getToggleButton.focus();
            }
          }
        }
        EventHandler2.on(document, EVENT_KEYDOWN_DATA_API, SELECTOR_DATA_TOGGLE, Dropdown4.dataApiKeydownHandler);
        EventHandler2.on(document, EVENT_KEYDOWN_DATA_API, SELECTOR_MENU, Dropdown4.dataApiKeydownHandler);
        EventHandler2.on(document, EVENT_CLICK_DATA_API, Dropdown4.clearMenus);
        EventHandler2.on(document, EVENT_KEYUP_DATA_API, Dropdown4.clearMenus);
        EventHandler2.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function(event) {
          event.preventDefault();
          Dropdown4.getOrCreateInstance(this).toggle();
        });
        index_js.defineJQueryPlugin(Dropdown4);
        return Dropdown4;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/sanitizer.js
  var require_sanitizer = __commonJS({
    "node_modules/bootstrap/js/dist/util/sanitizer.js"(exports, module) {
      /*!
        * Bootstrap sanitizer.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Sanitizer = {}));
      })(exports, (function(exports2) {
        "use strict";
        const ARIA_ATTRIBUTE_PATTERN = /^aria-[\w-]*$/i;
        const DefaultAllowlist = {
          // Global attributes allowed on any supplied element below.
          "*": ["class", "dir", "id", "lang", "role", ARIA_ATTRIBUTE_PATTERN],
          a: ["target", "href", "title", "rel"],
          area: [],
          b: [],
          br: [],
          col: [],
          code: [],
          dd: [],
          div: [],
          dl: [],
          dt: [],
          em: [],
          hr: [],
          h1: [],
          h2: [],
          h3: [],
          h4: [],
          h5: [],
          h6: [],
          i: [],
          img: ["src", "srcset", "alt", "title", "width", "height"],
          li: [],
          ol: [],
          p: [],
          pre: [],
          s: [],
          small: [],
          span: [],
          sub: [],
          sup: [],
          strong: [],
          u: [],
          ul: []
        };
        const uriAttributes = /* @__PURE__ */ new Set(["background", "cite", "href", "itemtype", "longdesc", "poster", "src", "xlink:href"]);
        const SAFE_URL_PATTERN = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:/?#]*(?:[/?#]|$))/i;
        const allowedAttribute = (attribute, allowedAttributeList) => {
          const attributeName = attribute.nodeName.toLowerCase();
          if (allowedAttributeList.includes(attributeName)) {
            if (uriAttributes.has(attributeName)) {
              return Boolean(SAFE_URL_PATTERN.test(attribute.nodeValue));
            }
            return true;
          }
          return allowedAttributeList.filter((attributeRegex) => attributeRegex instanceof RegExp).some((regex) => regex.test(attributeName));
        };
        function sanitizeHtml(unsafeHtml, allowList, sanitizeFunction) {
          if (!unsafeHtml.length) {
            return unsafeHtml;
          }
          if (sanitizeFunction && typeof sanitizeFunction === "function") {
            return sanitizeFunction(unsafeHtml);
          }
          const domParser = new window.DOMParser();
          const createdDocument = domParser.parseFromString(unsafeHtml, "text/html");
          const elements = [].concat(...createdDocument.body.querySelectorAll("*"));
          for (const element of elements) {
            const elementName = element.nodeName.toLowerCase();
            if (!Object.keys(allowList).includes(elementName)) {
              element.remove();
              continue;
            }
            const attributeList = [].concat(...element.attributes);
            const allowedAttributes = [].concat(allowList["*"] || [], allowList[elementName] || []);
            for (const attribute of attributeList) {
              if (!allowedAttribute(attribute, allowedAttributes)) {
                element.removeAttribute(attribute.nodeName);
              }
            }
          }
          return createdDocument.body.innerHTML;
        }
        exports2.DefaultAllowlist = DefaultAllowlist;
        exports2.sanitizeHtml = sanitizeHtml;
        Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/template-factory.js
  var require_template_factory = __commonJS({
    "node_modules/bootstrap/js/dist/util/template-factory.js"(exports, module) {
      /*!
        * Bootstrap template-factory.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_selector_engine(), require_config(), require_sanitizer(), require_util()) : typeof define === "function" && define.amd ? define(["../dom/selector-engine", "./config", "./sanitizer", "./index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.TemplateFactory = factory(global.SelectorEngine, global.Config, global.Sanitizer, global.Index));
      })(exports, (function(SelectorEngine2, Config2, sanitizer_js, index_js) {
        "use strict";
        const NAME = "TemplateFactory";
        const Default = {
          allowList: sanitizer_js.DefaultAllowlist,
          content: {},
          // { selector : text ,  selector2 : text2 , }
          extraClass: "",
          html: false,
          sanitize: true,
          sanitizeFn: null,
          template: "<div></div>"
        };
        const DefaultType = {
          allowList: "object",
          content: "object",
          extraClass: "(string|function)",
          html: "boolean",
          sanitize: "boolean",
          sanitizeFn: "(null|function)",
          template: "string"
        };
        const DefaultContentType = {
          entry: "(string|element|function|null)",
          selector: "(string|element)"
        };
        class TemplateFactory extends Config2 {
          constructor(config) {
            super();
            this._config = this._getConfig(config);
          }
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Public
          getContent() {
            return Object.values(this._config.content).map((config) => this._resolvePossibleFunction(config)).filter(Boolean);
          }
          hasContent() {
            return this.getContent().length > 0;
          }
          changeContent(content) {
            this._checkContent(content);
            this._config.content = {
              ...this._config.content,
              ...content
            };
            return this;
          }
          toHtml() {
            const templateWrapper = document.createElement("div");
            templateWrapper.innerHTML = this._maybeSanitize(this._config.template);
            for (const [selector, text] of Object.entries(this._config.content)) {
              this._setContent(templateWrapper, text, selector);
            }
            const template = templateWrapper.children[0];
            const extraClass = this._resolvePossibleFunction(this._config.extraClass);
            if (extraClass) {
              template.classList.add(...extraClass.split(" "));
            }
            return template;
          }
          // Private
          _typeCheckConfig(config) {
            super._typeCheckConfig(config);
            this._checkContent(config.content);
          }
          _checkContent(arg) {
            for (const [selector, content] of Object.entries(arg)) {
              super._typeCheckConfig({
                selector,
                entry: content
              }, DefaultContentType);
            }
          }
          _setContent(template, content, selector) {
            const templateElement = SelectorEngine2.findOne(selector, template);
            if (!templateElement) {
              return;
            }
            content = this._resolvePossibleFunction(content);
            if (!content) {
              templateElement.remove();
              return;
            }
            if (index_js.isElement(content)) {
              this._putElementInTemplate(index_js.getElement(content), templateElement);
              return;
            }
            if (this._config.html) {
              templateElement.innerHTML = this._maybeSanitize(content);
              return;
            }
            templateElement.textContent = content;
          }
          _maybeSanitize(arg) {
            return this._config.sanitize ? sanitizer_js.sanitizeHtml(arg, this._config.allowList, this._config.sanitizeFn) : arg;
          }
          _resolvePossibleFunction(arg) {
            return index_js.execute(arg, [void 0, this]);
          }
          _putElementInTemplate(element, templateElement) {
            if (this._config.html) {
              templateElement.innerHTML = "";
              templateElement.append(element);
              return;
            }
            templateElement.textContent = element.textContent;
          }
        }
        return TemplateFactory;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/tooltip.js
  var require_tooltip = __commonJS({
    "node_modules/bootstrap/js/dist/tooltip.js"(exports, module) {
      /*!
        * Bootstrap tooltip.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_popper(), require_base_component(), require_event_handler(), require_manipulator(), require_util(), require_sanitizer(), require_template_factory()) : typeof define === "function" && define.amd ? define(["@popperjs/core", "./base-component", "./dom/event-handler", "./dom/manipulator", "./util/index", "./util/sanitizer", "./util/template-factory"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Tooltip = factory(global["@popperjs/core"], global.BaseComponent, global.EventHandler, global.Manipulator, global.Index, global.Sanitizer, global.TemplateFactory));
      })(exports, (function(Popper, BaseComponent2, EventHandler2, Manipulator2, index_js, sanitizer_js, TemplateFactory) {
        "use strict";
        function _interopNamespaceDefault(e) {
          const n = Object.create(null, { [Symbol.toStringTag]: { value: "Module" } });
          if (e) {
            for (const k in e) {
              if (k !== "default") {
                const d = Object.getOwnPropertyDescriptor(e, k);
                Object.defineProperty(n, k, d.get ? d : {
                  enumerable: true,
                  get: () => e[k]
                });
              }
            }
          }
          n.default = e;
          return Object.freeze(n);
        }
        const Popper__namespace = /* @__PURE__ */ _interopNamespaceDefault(Popper);
        const NAME = "tooltip";
        const DISALLOWED_ATTRIBUTES = /* @__PURE__ */ new Set(["sanitize", "allowList", "sanitizeFn"]);
        const CLASS_NAME_FADE = "fade";
        const CLASS_NAME_MODAL = "modal";
        const CLASS_NAME_SHOW = "show";
        const SELECTOR_TOOLTIP_INNER = ".tooltip-inner";
        const SELECTOR_MODAL = `.${CLASS_NAME_MODAL}`;
        const EVENT_MODAL_HIDE = "hide.bs.modal";
        const TRIGGER_HOVER = "hover";
        const TRIGGER_FOCUS = "focus";
        const TRIGGER_CLICK = "click";
        const TRIGGER_MANUAL = "manual";
        const EVENT_HIDE = "hide";
        const EVENT_HIDDEN = "hidden";
        const EVENT_SHOW = "show";
        const EVENT_SHOWN = "shown";
        const EVENT_INSERTED = "inserted";
        const EVENT_CLICK = "click";
        const EVENT_FOCUSIN = "focusin";
        const EVENT_FOCUSOUT = "focusout";
        const EVENT_MOUSEENTER = "mouseenter";
        const EVENT_MOUSELEAVE = "mouseleave";
        const AttachmentMap = {
          AUTO: "auto",
          TOP: "top",
          RIGHT: index_js.isRTL() ? "left" : "right",
          BOTTOM: "bottom",
          LEFT: index_js.isRTL() ? "right" : "left"
        };
        const Default = {
          allowList: sanitizer_js.DefaultAllowlist,
          animation: true,
          boundary: "clippingParents",
          container: false,
          customClass: "",
          delay: 0,
          fallbackPlacements: ["top", "right", "bottom", "left"],
          html: false,
          offset: [0, 6],
          placement: "top",
          popperConfig: null,
          sanitize: true,
          sanitizeFn: null,
          selector: false,
          template: '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
          title: "",
          trigger: "hover focus"
        };
        const DefaultType = {
          allowList: "object",
          animation: "boolean",
          boundary: "(string|element)",
          container: "(string|element|boolean)",
          customClass: "(string|function)",
          delay: "(number|object)",
          fallbackPlacements: "array",
          html: "boolean",
          offset: "(array|string|function)",
          placement: "(string|function)",
          popperConfig: "(null|object|function)",
          sanitize: "boolean",
          sanitizeFn: "(null|function)",
          selector: "(string|boolean)",
          template: "string",
          title: "(string|element|function)",
          trigger: "string"
        };
        class Tooltip2 extends BaseComponent2 {
          constructor(element, config) {
            if (typeof Popper__namespace === "undefined") {
              throw new TypeError("Bootstrap's tooltips require Popper (https://github.com/floating-ui/popper-docs/blob/main/docs/v2/index.md)");
            }
            super(element, config);
            this._isEnabled = true;
            this._timeout = 0;
            this._isHovered = null;
            this._activeTrigger = {};
            this._popper = null;
            this._templateFactory = null;
            this._newContent = null;
            this.tip = null;
            this._setListeners();
            if (!this._config.selector) {
              this._fixTitle();
            }
          }
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Public
          enable() {
            this._isEnabled = true;
          }
          disable() {
            this._isEnabled = false;
          }
          toggleEnabled() {
            this._isEnabled = !this._isEnabled;
          }
          toggle() {
            if (!this._isEnabled) {
              return;
            }
            if (this._isShown()) {
              this._leave();
              return;
            }
            this._enter();
          }
          dispose() {
            clearTimeout(this._timeout);
            EventHandler2.off(this._element.closest(SELECTOR_MODAL), EVENT_MODAL_HIDE, this._hideModalHandler);
            if (this._element.getAttribute("data-bs-original-title")) {
              this._element.setAttribute("title", this._element.getAttribute("data-bs-original-title"));
            }
            this._disposePopper();
            super.dispose();
          }
          show() {
            if (this._element.style.display === "none") {
              throw new Error("Please use show on visible elements");
            }
            if (!(this._isWithContent() && this._isEnabled)) {
              return;
            }
            const showEvent = EventHandler2.trigger(this._element, this.constructor.eventName(EVENT_SHOW));
            const shadowRoot = index_js.findShadowRoot(this._element);
            const isInTheDom = (shadowRoot || this._element.ownerDocument.documentElement).contains(this._element);
            if (showEvent.defaultPrevented || !isInTheDom) {
              return;
            }
            this._disposePopper();
            const tip = this._getTipElement();
            this._element.setAttribute("aria-describedby", tip.getAttribute("id"));
            const {
              container
            } = this._config;
            if (!this._element.ownerDocument.documentElement.contains(this.tip)) {
              container.append(tip);
              EventHandler2.trigger(this._element, this.constructor.eventName(EVENT_INSERTED));
            }
            this._popper = this._createPopper(tip);
            tip.classList.add(CLASS_NAME_SHOW);
            if ("ontouchstart" in document.documentElement) {
              for (const element of [].concat(...document.body.children)) {
                EventHandler2.on(element, "mouseover", index_js.noop);
              }
            }
            const complete = () => {
              EventHandler2.trigger(this._element, this.constructor.eventName(EVENT_SHOWN));
              if (this._isHovered === false) {
                this._leave();
              }
              this._isHovered = false;
            };
            this._queueCallback(complete, this.tip, this._isAnimated());
          }
          hide() {
            if (!this._isShown()) {
              return;
            }
            const hideEvent = EventHandler2.trigger(this._element, this.constructor.eventName(EVENT_HIDE));
            if (hideEvent.defaultPrevented) {
              return;
            }
            const tip = this._getTipElement();
            tip.classList.remove(CLASS_NAME_SHOW);
            if ("ontouchstart" in document.documentElement) {
              for (const element of [].concat(...document.body.children)) {
                EventHandler2.off(element, "mouseover", index_js.noop);
              }
            }
            this._activeTrigger[TRIGGER_CLICK] = false;
            this._activeTrigger[TRIGGER_FOCUS] = false;
            this._activeTrigger[TRIGGER_HOVER] = false;
            this._isHovered = null;
            const complete = () => {
              if (this._isWithActiveTrigger()) {
                return;
              }
              if (!this._isHovered) {
                this._disposePopper();
              }
              this._element.removeAttribute("aria-describedby");
              EventHandler2.trigger(this._element, this.constructor.eventName(EVENT_HIDDEN));
            };
            this._queueCallback(complete, this.tip, this._isAnimated());
          }
          update() {
            if (this._popper) {
              this._popper.update();
            }
          }
          // Protected
          _isWithContent() {
            return Boolean(this._getTitle());
          }
          _getTipElement() {
            if (!this.tip) {
              this.tip = this._createTipElement(this._newContent || this._getContentForTemplate());
            }
            return this.tip;
          }
          _createTipElement(content) {
            const tip = this._getTemplateFactory(content).toHtml();
            if (!tip) {
              return null;
            }
            tip.classList.remove(CLASS_NAME_FADE, CLASS_NAME_SHOW);
            tip.classList.add(`bs-${this.constructor.NAME}-auto`);
            const tipId = index_js.getUID(this.constructor.NAME).toString();
            tip.setAttribute("id", tipId);
            if (this._isAnimated()) {
              tip.classList.add(CLASS_NAME_FADE);
            }
            return tip;
          }
          setContent(content) {
            this._newContent = content;
            if (this._isShown()) {
              this._disposePopper();
              this.show();
            }
          }
          _getTemplateFactory(content) {
            if (this._templateFactory) {
              this._templateFactory.changeContent(content);
            } else {
              this._templateFactory = new TemplateFactory({
                ...this._config,
                // the `content` var has to be after `this._config`
                // to override config.content in case of popover
                content,
                extraClass: this._resolvePossibleFunction(this._config.customClass)
              });
            }
            return this._templateFactory;
          }
          _getContentForTemplate() {
            return {
              [SELECTOR_TOOLTIP_INNER]: this._getTitle()
            };
          }
          _getTitle() {
            return this._resolvePossibleFunction(this._config.title) || this._element.getAttribute("data-bs-original-title");
          }
          // Private
          _initializeOnDelegatedTarget(event) {
            return this.constructor.getOrCreateInstance(event.delegateTarget, this._getDelegateConfig());
          }
          _isAnimated() {
            return this._config.animation || this.tip && this.tip.classList.contains(CLASS_NAME_FADE);
          }
          _isShown() {
            return this.tip && this.tip.classList.contains(CLASS_NAME_SHOW);
          }
          _createPopper(tip) {
            const placement = index_js.execute(this._config.placement, [this, tip, this._element]);
            const attachment = AttachmentMap[placement.toUpperCase()];
            return Popper__namespace.createPopper(this._element, tip, this._getPopperConfig(attachment));
          }
          _getOffset() {
            const {
              offset
            } = this._config;
            if (typeof offset === "string") {
              return offset.split(",").map((value) => Number.parseInt(value, 10));
            }
            if (typeof offset === "function") {
              return (popperData) => offset(popperData, this._element);
            }
            return offset;
          }
          _resolvePossibleFunction(arg) {
            return index_js.execute(arg, [this._element, this._element]);
          }
          _getPopperConfig(attachment) {
            const defaultBsPopperConfig = {
              placement: attachment,
              modifiers: [{
                name: "flip",
                options: {
                  fallbackPlacements: this._config.fallbackPlacements
                }
              }, {
                name: "offset",
                options: {
                  offset: this._getOffset()
                }
              }, {
                name: "preventOverflow",
                options: {
                  boundary: this._config.boundary
                }
              }, {
                name: "arrow",
                options: {
                  element: `.${this.constructor.NAME}-arrow`
                }
              }, {
                name: "preSetPlacement",
                enabled: true,
                phase: "beforeMain",
                fn: (data) => {
                  this._getTipElement().setAttribute("data-popper-placement", data.state.placement);
                }
              }]
            };
            return {
              ...defaultBsPopperConfig,
              ...index_js.execute(this._config.popperConfig, [void 0, defaultBsPopperConfig])
            };
          }
          _setListeners() {
            const triggers = this._config.trigger.split(" ");
            for (const trigger of triggers) {
              if (trigger === "click") {
                EventHandler2.on(this._element, this.constructor.eventName(EVENT_CLICK), this._config.selector, (event) => {
                  const context = this._initializeOnDelegatedTarget(event);
                  context._activeTrigger[TRIGGER_CLICK] = !(context._isShown() && context._activeTrigger[TRIGGER_CLICK]);
                  context.toggle();
                });
              } else if (trigger !== TRIGGER_MANUAL) {
                const eventIn = trigger === TRIGGER_HOVER ? this.constructor.eventName(EVENT_MOUSEENTER) : this.constructor.eventName(EVENT_FOCUSIN);
                const eventOut = trigger === TRIGGER_HOVER ? this.constructor.eventName(EVENT_MOUSELEAVE) : this.constructor.eventName(EVENT_FOCUSOUT);
                EventHandler2.on(this._element, eventIn, this._config.selector, (event) => {
                  const context = this._initializeOnDelegatedTarget(event);
                  context._activeTrigger[event.type === "focusin" ? TRIGGER_FOCUS : TRIGGER_HOVER] = true;
                  context._enter();
                });
                EventHandler2.on(this._element, eventOut, this._config.selector, (event) => {
                  const context = this._initializeOnDelegatedTarget(event);
                  context._activeTrigger[event.type === "focusout" ? TRIGGER_FOCUS : TRIGGER_HOVER] = context._element.contains(event.relatedTarget);
                  context._leave();
                });
              }
            }
            this._hideModalHandler = () => {
              if (this._element) {
                this.hide();
              }
            };
            EventHandler2.on(this._element.closest(SELECTOR_MODAL), EVENT_MODAL_HIDE, this._hideModalHandler);
          }
          _fixTitle() {
            const title = this._element.getAttribute("title");
            if (!title) {
              return;
            }
            if (!this._element.getAttribute("aria-label") && !this._element.textContent.trim()) {
              this._element.setAttribute("aria-label", title);
            }
            this._element.setAttribute("data-bs-original-title", title);
            this._element.removeAttribute("title");
          }
          _enter() {
            if (this._isShown() || this._isHovered) {
              this._isHovered = true;
              return;
            }
            this._isHovered = true;
            this._setTimeout(() => {
              if (this._isHovered) {
                this.show();
              }
            }, this._config.delay.show);
          }
          _leave() {
            if (this._isWithActiveTrigger()) {
              return;
            }
            this._isHovered = false;
            this._setTimeout(() => {
              if (!this._isHovered) {
                this.hide();
              }
            }, this._config.delay.hide);
          }
          _setTimeout(handler, timeout) {
            clearTimeout(this._timeout);
            this._timeout = setTimeout(handler, timeout);
          }
          _isWithActiveTrigger() {
            return Object.values(this._activeTrigger).includes(true);
          }
          _getConfig(config) {
            const dataAttributes = Manipulator2.getDataAttributes(this._element);
            const title = this._element.getAttribute("data-bs-title");
            const content = this._element.getAttribute("data-bs-content");
            if (title !== null) {
              dataAttributes.title = title;
            }
            if (content !== null) {
              dataAttributes.content = content;
            }
            for (const dataAttribute of Object.keys(dataAttributes)) {
              if (DISALLOWED_ATTRIBUTES.has(dataAttribute)) {
                delete dataAttributes[dataAttribute];
              }
            }
            config = {
              ...dataAttributes,
              ...typeof config === "object" && config ? config : {}
            };
            config = this._mergeConfigObj(config);
            config = this._configAfterMerge(config);
            this._typeCheckConfig(config);
            return config;
          }
          _configAfterMerge(config) {
            config.container = config.container === false ? document.body : index_js.getElement(config.container);
            if (typeof config.delay === "number") {
              config.delay = {
                show: config.delay,
                hide: config.delay
              };
            }
            if (typeof config.title === "number") {
              config.title = config.title.toString();
            }
            if (typeof config.content === "number") {
              config.content = config.content.toString();
            }
            return config;
          }
          _getDelegateConfig() {
            const config = {};
            for (const [key, value] of Object.entries(this._config)) {
              if (this.constructor.Default[key] !== value) {
                config[key] = value;
              }
            }
            config.selector = false;
            config.trigger = "manual";
            return config;
          }
          _disposePopper() {
            if (this._popper) {
              this._popper.destroy();
              this._popper = null;
            }
            if (this.tip) {
              this.tip.remove();
              this.tip = null;
            }
          }
          // Static
          static jQueryInterface(config) {
            return this.each(function() {
              const data = Tooltip2.getOrCreateInstance(this, config);
              if (typeof config !== "string") {
                return;
              }
              if (typeof data[config] === "undefined") {
                throw new TypeError(`No method named "${config}"`);
              }
              data[config]();
            });
          }
        }
        index_js.defineJQueryPlugin(Tooltip2);
        return Tooltip2;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/popover.js
  var require_popover = __commonJS({
    "node_modules/bootstrap/js/dist/popover.js"(exports, module) {
      /*!
        * Bootstrap popover.js v5.3.9 (https://getbootstrap.com/)
        * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
        * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
        */
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_tooltip(), require_util()) : typeof define === "function" && define.amd ? define(["./tooltip", "./util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Popover = factory(global.Tooltip, global.Index));
      })(exports, (function(Tooltip2, index_js) {
        "use strict";
        const NAME = "popover";
        const SELECTOR_TITLE = ".popover-header";
        const SELECTOR_CONTENT = ".popover-body";
        const Default = {
          ...Tooltip2.Default,
          content: "",
          offset: [0, 8],
          placement: "right",
          template: '<div class="popover" role="tooltip"><div class="popover-arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>',
          trigger: "click"
        };
        const DefaultType = {
          ...Tooltip2.DefaultType,
          content: "(null|string|element|function)"
        };
        class Popover2 extends Tooltip2 {
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Overrides
          _isWithContent() {
            return this._getTitle() || this._getContent();
          }
          // Private
          _getContentForTemplate() {
            return {
              [SELECTOR_TITLE]: this._getTitle(),
              [SELECTOR_CONTENT]: this._getContent()
            };
          }
          _getContent() {
            return this._resolvePossibleFunction(this._config.content);
          }
          // Static
          static jQueryInterface(config) {
            return this.each(function() {
              const data = Popover2.getOrCreateInstance(this, config);
              if (typeof config !== "string") {
                return;
              }
              if (typeof data[config] === "undefined") {
                throw new TypeError(`No method named "${config}"`);
              }
              data[config]();
            });
          }
        }
        index_js.defineJQueryPlugin(Popover2);
        return Popover2;
      }));
    }
  });

  // src/js/components/bootstrap.js
  var import_collapse = __toESM(require_collapse(), 1);
  var import_dropdown = __toESM(require_dropdown(), 1);
  var import_popover = __toESM(require_popover(), 1);
  var import_tooltip = __toESM(require_tooltip(), 1);
  var import_base_component = __toESM(require_base_component(), 1);
  var import_data = __toESM(require_data(), 1);
  var import_event_handler = __toESM(require_event_handler(), 1);
  var import_manipulator = __toESM(require_manipulator(), 1);
  var import_selector_engine = __toESM(require_selector_engine(), 1);
  var import_config = __toESM(require_config(), 1);
  var util = __toESM(require_util(), 1);

  // src/js/core/dom.js
  var dom_exports = {};
  __export(dom_exports, {
    $: () => $,
    $$: () => $$,
    applyVars: () => applyVars,
    esc: () => esc,
    fmt: () => fmt,
    html: () => html,
    icon: () => icon,
    initials: () => initials,
    layoutMoving: () => layoutMoving,
    onResize: () => onResize,
    raw: () => raw,
    reducedMotion: () => reducedMotion,
    render: () => render,
    spinner: () => spinner,
    svg: () => svg,
    tone: () => tone
  });
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var RAW = /* @__PURE__ */ Symbol("ombri.raw");
  var $ = (selector, root2 = document) => root2.querySelector(selector);
  var $$ = (selector, root2 = document) => [...root2.querySelectorAll(selector)];
  var esc = (text) => String(text).replace(/[&<>"']/g, (c) => ESC[c]);
  var raw = (markup) => ({ [RAW]: String(markup) });
  function applyVars(root2) {
    const els = root2.querySelectorAll ? [...root2.querySelectorAll("*")] : [];
    if (root2.attributes) els.unshift(root2);
    els.forEach((el) => {
      [...el.attributes].forEach((a) => {
        if (!a.name.startsWith("data-var-")) return;
        el.style.setProperty(`--${a.name.slice(9)}`, a.value);
        el.removeAttribute(a.name);
      });
    });
  }
  function build(strings, values, inSvg) {
    const nodes = [];
    const part = (v) => {
      if (v === null || v === void 0 || v === false) return "";
      if (Array.isArray(v)) return v.map(part).join("");
      if (v instanceof Node) {
        nodes.push(v);
        return `<!--ombri:${nodes.length - 1}-->`;
      }
      if (typeof v === "object" && RAW in v) return v[RAW];
      return esc(v);
    };
    let markup = strings[0];
    values.forEach((v, i) => {
      markup += part(v) + strings[i + 1];
    });
    const tpl = document.createElement("template");
    tpl.innerHTML = inSvg ? `<svg>${markup}</svg>` : markup;
    let frag = tpl.content;
    if (inSvg) {
      const host3 = frag.firstChild;
      frag = document.createDocumentFragment();
      frag.append(...host3.childNodes);
    }
    if (nodes.length) {
      const walker = document.createTreeWalker(frag, NodeFilter.SHOW_COMMENT);
      const marks = [];
      while (walker.nextNode()) if (walker.currentNode.data.startsWith("ombri:")) marks.push(walker.currentNode);
      marks.forEach((m) => m.replaceWith(nodes[Number(m.data.slice(6))]));
    }
    applyVars(frag);
    return frag;
  }
  var html = (strings, ...values) => build(strings, values, false);
  var svg = (strings, ...values) => build(strings, values, true);
  var render = (el, ...content) => el.replaceChildren(...content);
  var spinner = () => html`<span class="spinner-border spinner-border-sm" aria-hidden="true"></span>`;
  var icon = (name, size = "sm") => html`<svg class="${size ? `ico-${size}` : "ico"}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  var fmt = (n, decimals = 0) => Number(n).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  var initials = (name, max = 2) => name.split(" ").map((p) => p[0]).join("").slice(0, max);
  var tone = (i) => `tone-${i % 5 + 1}`;
  var reducedMotion = () => document.documentElement.dataset.motion === "reduced";
  var layoutMoving = () => document.documentElement.classList.contains("is-moving");
  var redraws = /* @__PURE__ */ new Set();
  var redrawRaf = 0;
  function redraw() {
    redrawRaf = 0;
    if (layoutMoving()) return;
    const until = performance.now() + 8;
    for (const fn of redraws) {
      redraws.delete(fn);
      fn();
      if (performance.now() > until) break;
    }
    if (redraws.size) redrawRaf = requestAnimationFrame(redraw);
  }
  function onResize(el, fn) {
    const ask = () => {
      redraws.add(fn);
      redrawRaf || (redrawRaf = requestAnimationFrame(redraw));
    };
    new ResizeObserver(ask).observe(el);
    document.addEventListener("ombri:relayout", ask);
    return ask;
  }

  // src/js/components/bootstrap.js
  var bootstrap = { Collapse: import_collapse.default, Dropdown: import_dropdown.default, Popover: import_popover.default, Tooltip: import_tooltip.default };
  var SIDE_FALLBACKS = {
    right: ["left-start", "bottom-start", "top-start"],
    left: ["right-start", "bottom-end", "top-end"]
  };
  var menuPopper = (cfg) => ({
    ...cfg,
    modifiers: [
      ...cfg.modifiers || [],
      { name: "preventOverflow", options: { padding: 12 } },
      ...SIDE_FALLBACKS[cfg.placement?.split("-")[0]] ? [{ name: "flip", options: { fallbackPlacements: SIDE_FALLBACKS[cfg.placement.split("-")[0]], padding: 12 } }] : []
    ]
  });
  import_dropdown.default.Default.popperConfig = menuPopper;
  var scrolls = (el) => {
    for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) {
      const cs = getComputedStyle(x);
      if (/auto|scroll|hidden/.test(cs.overflowX + cs.overflowY)) return true;
    }
    return false;
  };
  var fixedMenus = (e) => {
    const t2 = e.target.closest?.('[data-bs-toggle="dropdown"]');
    if (!t2 || t2.dataset.menuFixed || !scrolls(t2)) return;
    const made = import_dropdown.default.getInstance(t2);
    if (t2.getAttribute("aria-expanded") === "true") return;
    made?.dispose();
    new import_dropdown.default(t2, { popperConfig: (cfg) => ({ ...menuPopper(cfg), strategy: "fixed" }) });
    t2.dataset.menuFixed = "true";
  };
  window.addEventListener("click", fixedMenus, true);
  window.addEventListener("keydown", fixedMenus, true);
  var SHARED_PARTS = {
    "base-component.js": import_base_component.default,
    "dom/data.js": import_data.default,
    "dom/event-handler.js": import_event_handler.default,
    "dom/manipulator.js": import_manipulator.default,
    "dom/selector-engine.js": import_selector_engine.default,
    "util/config.js": import_config.default,
    "util/index.js": util
  };
  var TITLED = '[title]:not(input, textarea, select, iframe, svg *, [data-bs-toggle="popover"], .ib)';
  function titleTips() {
    if (titleTips.done) return;
    titleTips.done = true;
    const upgrade = (e) => {
      const el = e.target.closest?.(TITLED);
      if (!el || !el.title.trim()) return;
      const text = el.title;
      el.removeAttribute("title");
      el.dataset.bsOriginalTitle = text;
      if (!el.hasAttribute("aria-label") && !el.textContent.trim()) el.setAttribute("aria-label", text);
      let tip = import_tooltip.default.getInstance(el);
      if (tip) {
        tip.setContent({ ".tooltip-inner": text });
        return;
      }
      tip = new import_tooltip.default(el, { title: () => el.dataset.bsOriginalTitle });
      if (!touched() && (e.type === "mouseover" || el.matches(":focus-visible"))) tip.show();
    };
    document.addEventListener("mouseover", upgrade);
    document.addEventListener("focusin", upgrade);
    const quiet = (e) => import_tooltip.default.getInstance(e.target)?.hide();
    document.addEventListener("show.bs.dropdown", quiet);
    document.addEventListener("show.bs.popover", quiet);
    document.addEventListener("show.bs.tooltip", (e) => {
      if (e.target.getAttribute("aria-expanded") === "true" || touched()) e.preventDefault();
    });
  }
  var touchAt = -Infinity;
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "mouse") touchAt = e.timeStamp;
      else touchAt = -Infinity;
    },
    true
  );
  var touched = () => performance.now() - touchAt < 1500;
  function initTips(scope = document) {
    titleTips();
    $$('[data-bs-toggle="tooltip"]', scope).forEach((el) => import_tooltip.default.getOrCreateInstance(el));
    $$('[data-bs-toggle="popover"]', scope).forEach((el) => import_popover.default.getOrCreateInstance(el));
    $$("[data-tip]:not(.ib)", scope).forEach((el) => import_tooltip.default.getOrCreateInstance(el, { title: el.dataset.tip }));
  }

  // src/js/core/charts.js
  var charts_exports = {};
  __export(charts_exports, {
    area: () => area,
    bars: () => bars,
    countUp: () => countUp,
    figure: () => figure,
    ring: () => ring,
    smooth: () => smooth,
    tabs: () => tabs,
    wave: () => wave
  });
  var uid = 0;
  var tokenVar = (token) => `var(${token})`;
  function smooth(pts) {
    const n = pts.length;
    const dx = [];
    const m = [];
    const t2 = [];
    for (let i = 0; i < n - 1; i++) {
      dx[i] = pts[i + 1][0] - pts[i][0];
      m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
    }
    t2[0] = m[0];
    t2[n - 1] = m[n - 2];
    for (let i = 1; i < n - 1; i++) t2[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (!m[i]) {
        t2[i] = 0;
        t2[i + 1] = 0;
        continue;
      }
      const a = t2[i] / m[i];
      const b = t2[i + 1] / m[i];
      const s = a * a + b * b;
      if (s > 9) {
        const k = 3 / Math.sqrt(s);
        t2[i] = k * a * m[i];
        t2[i + 1] = k * b * m[i];
      }
    }
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < n - 1; i++) {
      const h3 = dx[i] / 3;
      d += ` C${pts[i][0] + h3},${pts[i][1] + t2[i] * h3} ${pts[i + 1][0] - h3},${pts[i + 1][1] - t2[i + 1] * h3} ${pts[i + 1][0]},${pts[i + 1][1]}`;
    }
    return d;
  }
  function niceMax(v) {
    const rawStep = v * 1.08 / 4;
    const mag = 10 ** Math.floor(Math.log10(rawStep));
    const f = rawStep / mag;
    return 4 * mag * (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10);
  }
  var short = (v, o) => (o.money ? "$" : "") + (v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${+(v / 1e3).toFixed(1)}k` : fmt(v)) + (o.unit || "");
  var full = (v, o) => (o.money ? "$" : "") + fmt(Math.round(v)) + (o.unit || "");
  var GUTTER = 44;
  var PAD_T = 12;
  var PAD_B = 28;
  function grid(W, ch, max, opts) {
    const ys = [1, 2, 3].map((k) => PAD_T + ch / 4 * k);
    return {
      lines: ys.map((y) => svg`<line class="ch-grid" x1="0" x2="${W}" y1="${y}" y2="${y}"></line>`),
      labels: ys.map((y, k) => svg`<text class="ch-axis" x="0" y="${y - 6}">${short(max * (1 - (k + 1) / 4), opts)}</text>`)
    };
  }
  function area(el, opts) {
    const W = el.clientWidth;
    const H = el.clientHeight;
    if (!W || !H) return;
    const id = el.dataset.chartId || (el.dataset.chartId = String(++uid));
    const [main, comp] = opts.series;
    const cur = main.values;
    const all = opts.series.flatMap((s2) => s2.values);
    const ch = H - PAD_B - PAD_T;
    const max = niceMax(Math.max(...all));
    const x = (i) => GUTTER + i / (cur.length - 1) * (W - GUTTER - 6);
    const y = (v) => PAD_T + ch - v / max * ch;
    const P = cur.map((v, i) => [x(i), y(v)]);
    const Q = comp ? comp.values.map((v, i) => [x(i), y(v)]) : null;
    const every = cur.length > 12 ? Math.ceil(cur.length / 7) : (W - GUTTER) / cur.length < 44 ? 2 : 1;
    const g = grid(W, ch, max, opts);
    const xLabels = opts.labels.map(
      (l, i) => i % every === 0 ? svg`<text class="ch-x${i === 0 ? " ch-x-start" : ""}" x="${x(i)}" y="${H - 6}">${l}</text>` : ""
    );
    const line = smooth(P);
    const root2 = html`<svg
    viewBox="0 0 ${W} ${H}"
    role="img"
    aria-label="${opts.label || "Chart"}"
    data-var-c="${tokenVar(main.color)}"
  ></svg>`;
    const s = root2.firstElementChild;
    s.append(svg`<defs>
      <linearGradient class="ch-grad" id="ag${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-opacity=".35"></stop><stop offset="1" stop-opacity="0"></stop></linearGradient>
      <filter id="gl${id}" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="9"></feGaussianBlur></filter></defs>
    ${g.lines}${xLabels}
    ${Q ? svg`<path class="ch-comp" d="${smooth(Q)}" data-var-c="${tokenVar(comp.color)}"></path>` : ""}
    <path class="ch-area" d="${line} L${x(cur.length - 1)},${PAD_T + ch} L${x(0)},${PAD_T + ch} Z" fill="url(#ag${id})"></path>
    <path class="ch-glow" d="${line}" filter="url(#gl${id})" transform="translate(0 6)"></path>
    <path class="ch-line" d="${line}" pathLength="1"></path>
    ${g.labels}
    <line class="ch-guide" y1="${PAD_T}" y2="${PAD_T + ch}"></line>
    <circle class="ch-dot" r="9"></circle>
    <rect class="ch-hit" width="${W}" height="${H}"></rect>`);
    const tip = $(".tip", el) || el.appendChild(Object.assign(document.createElement("div"), { className: "tip" }));
    $("svg", el)?.remove();
    el.prepend(root2);
    const guide = $(".ch-guide", s);
    const dot = $(".ch-dot", s);
    const ln = $(".ch-line", s);
    if (!reducedMotion() && opts.animate !== false) {
      ln.classList.add("draw");
      requestAnimationFrame(() => requestAnimationFrame(() => ln.classList.add("drawn")));
    }
    $(".ch-hit", s).addEventListener("pointermove", (e) => {
      const box = s.getBoundingClientRect();
      const i = Math.max(0, Math.min(cur.length - 1, Math.round((e.clientX - box.left - GUTTER) / (W - GUTTER - 6) * (cur.length - 1))));
      const [px, py] = P[i];
      guide.setAttribute("x1", px);
      guide.setAttribute("x2", px);
      dot.setAttribute("cx", px);
      dot.setAttribute("cy", py);
      s.classList.add("hover");
      render(
        tip,
        html`${opts.labels[i]}<b>${full(cur[i], opts)}</b>${comp ? html`<span>${comp.name}: ${full(comp.values[i], opts)}</span>` : ""}`
      );
      tip.style.left = `${Math.min(Math.max(px, 70), W - 70)}px`;
      tip.style.top = `${py}px`;
      tip.classList.add("show");
    });
    $(".ch-hit", s).addEventListener("pointerleave", () => {
      s.classList.remove("hover");
      tip.classList.remove("show");
    });
  }
  function bars(el, opts) {
    const W = el.clientWidth;
    const H = el.clientHeight;
    if (!W || !H) return null;
    const ch = H - PAD_B - PAD_T;
    const n = opts.labels.length;
    const k = opts.series.length;
    const max = niceMax(Math.max(...opts.series.flatMap((s) => s.values)));
    const slot = (W - GUTTER) / n;
    const bw = Math.min(18, (slot - 10) / k);
    const gap = 3;
    const g = grid(W, ch, max, opts);
    const groups = opts.labels.map((l, i) => {
      const cx = GUTTER + slot * i + slot / 2;
      const x0 = cx - (k * bw + (k - 1) * gap) / 2;
      const rects = opts.series.map((se, j) => {
        const v = se.values[i];
        const h = v / max * ch;
        const x = x0 + j * (bw + gap);
        const top = PAD_T + ch - h;
        const r = Math.min(bw / 2, 6);
        return svg`<path class="bar-r" data-var-c="${tokenVar(se.color)}" data-var-d="${i * 30}ms" d="M${x},${PAD_T + ch} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${PAD_T + ch} Z"><title>${l} ${se.name}: ${full(v, opts)}</title></path>`;
      });
      return svg`${rects}<text class="ch-x" x="${cx}" y="${H - 6}">${l}</text>`;
    });
    $("svg", el)?.remove();
    const root2 = html`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.label || "Bar chart"}"></svg>`;
    root2.firstElementChild.append(svg`${g.lines}${groups}${g.labels}`);
    el.prepend(root2);
    return { left: GUTTER, slot, plotBottom: PAD_T + ch };
  }
  function ring(svgEl, list, items) {
    const total = items.reduce((a, b) => a + b[1], 0);
    const r = 78;
    const C = 2 * Math.PI * r;
    const sw = 26;
    const gap = 10;
    let off = 0;
    const arcs = items.map(([, v, c], i) => {
      const arc = v / total * C;
      const dash = Math.max(arc - gap - sw, 0.1);
      const offset = -(off + (gap + sw) / 2);
      off += arc;
      return svg`<circle class="ring-seg" cx="100" cy="100" r="${r}" stroke-dasharray="${reducedMotion() ? dash : 0} ${C}" stroke-dashoffset="${offset}" data-dash="${dash}" data-var-c="${tokenVar(c)}" data-var-d="${150 + i * 110}ms"></circle>`;
    });
    render(svgEl, svg`${arcs}`);
    requestAnimationFrame(
      () => requestAnimationFrame(() => $$("[data-dash]", svgEl).forEach((c) => c.setAttribute("stroke-dasharray", `${c.dataset.dash} ${C}`)))
    );
    const top = Math.max(...items.map((x) => x[1]));
    if (list) {
      render(
        list,
        html`${items.map(
          ([n, v, c]) => html`<li data-var-c="${tokenVar(c)}">
            <i></i><span>${n}</span><span class="bar"><span data-var-w="${v / top * 100}%"></span></span
            ><b class="tn">${Math.round(v / total * 100)}%</b>
          </li>`
        )}`
      );
    }
  }
  function wave(svgEl, pct) {
    const W = svgEl.clientWidth;
    const H = svgEl.clientHeight || 24;
    const L = 24;
    const A = 4.5;
    const mid = H / 2;
    if (!W) return;
    const id = svgEl.dataset.chartId || (svgEl.dataset.chartId = String(++uid));
    const end2 = W * pct;
    let d = `M${-L},${mid}`;
    for (let x = -L; x <= end2 + L; x += 2) d += ` L${x},${(mid + A * Math.sin(x / L * Math.PI * 2)).toFixed(2)}`;
    svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
    render(
      svgEl,
      svg`<defs><clipPath id="wc${id}"><rect x="0" y="0" width="${end2}" height="${H}"></rect></clipPath></defs>
      <line class="wv-track" x1="${end2 + 10}" x2="${W}" y1="${mid}" y2="${mid}"></line>
      <circle class="wv-end" cx="${W - 3}" cy="${mid}" r="3.5"></circle>
      <g clip-path="url(#wc${id})"><path class="wv-line${reducedMotion() ? "" : " wave-run"}" d="${d}"></path></g>`
    );
  }
  function figure(text) {
    return html`${String(text).split(/([,.])/).map((p) => p === "," || p === "." ? html`<i class="sep">${p}</i>` : p)}`;
  }
  function countUp(node, to, opts = {}) {
    const d = opts.decimals || 0;
    const put = (n) => render(node, html`${opts.prefix || ""}${figure(fmt(n, d))}`);
    if (reducedMotion()) {
      put(to);
      return;
    }
    const t0 = performance.now();
    const step3 = (t2) => {
      const p = Math.min(1, (t2 - t0) / 1100);
      const e = 1 - (1 - p) ** 4;
      put(d ? to * e : Math.round(to * e));
      if (p < 1) requestAnimationFrame(step3);
    };
    requestAnimationFrame(step3);
  }
  function tabs(el, onPick) {
    const ind = $(".ind", el);
    const buttons = $$("button", el);
    const move2 = () => {
      const on = $("button.on", el);
      if (on && ind) {
        ind.style.left = `${on.offsetLeft}px`;
        ind.style.width = `${on.offsetWidth}px`;
      }
    };
    buttons.forEach(
      (b) => b.addEventListener("click", () => {
        buttons.forEach((x) => {
          x.classList.toggle("on", x === b);
          x.setAttribute("aria-pressed", String(x === b));
        });
        move2();
        onPick(b.dataset.r);
      })
    );
    buttons.forEach((x) => x.setAttribute("aria-pressed", String(x.classList.contains("on"))));
    return move2;
  }

  // src/js/core/data.js
  var data_exports = {};
  __export(data_exports, {
    days: () => days,
    label: () => label,
    pick: () => pick,
    rng: () => rng,
    series: () => series
  });
  function rng(seed = 1) {
    let a = seed >>> 0 || 1;
    return () => {
      a = a + 1831565813 >>> 0;
      let t2 = a;
      t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1);
      t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61);
      return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
    };
  }
  function series(n, o = {}) {
    const r = rng(o.seed || 7);
    const base = o.base ?? 100;
    const out = [];
    for (let i = 0; i < n; i++) {
      const season = o.season ? Math.sin(i / (o.period || 7) * Math.PI * 2) * o.season : 0;
      const v = base + (o.trend || 0) * i + season + (r() - 0.5) * 2 * (o.noise ?? base * 0.08);
      const clamped = Math.max(o.min ?? 0, v);
      out.push(o.round === false ? +clamped.toFixed(2) : Math.round(clamped));
    }
    return out;
  }
  var pick = (list, r) => list[Math.floor(r() * list.length) % list.length];
  function days(n, end2 = new Date(2026, 11, 20)) {
    return Array.from({ length: n }, (_, i) => new Date(end2.getFullYear(), end2.getMonth(), end2.getDate() - (n - 1 - i)));
  }
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var D = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function label(d, style = "day") {
    if (style === "month") return M[d.getMonth()];
    if (style === "weekday") return D[d.getDay()];
    return `${M[d.getMonth()]} ${d.getDate()}`;
  }

  // src/js/components/states.js
  var states_exports = {};
  __export(states_exports, {
    empty: () => empty,
    loading: () => loading
  });

  // src/js/core/scenes.js
  var SHADOW = '<ellipse class="sh" cx="60" cy="101" rx="36" ry="5"/>';
  var SCENES = {
    // a folded map with a dotted route and a pin: the page isn't where the link said
    map: '<path class="w" d="M22 34l25-8 26 8 25-8v62l-25 8-26-8-25 8z"/><path class="l" d="M47 26l26 8v62l-26-8z"/><path class="so" stroke-dasharray="1 8" d="M31 80c8-16 16-8 24-18s15-12 21-9"/><path class="d" d="M85 23c-8 0-13 6-13 12.5 0 9 13 21 13 21s13-12 13-21C98 29 93 23 85 23z"/><path class="o" d="M85 21c-8 0-13 6-13 12.5 0 9 13 21 13 21s13-12 13-21C98 27 93 21 85 21z"/><circle class="w" cx="85" cy="33.5" r="4.5"/>',
    // a padlock: the page is there, but not for this account
    lock: '<path class="mtd" d="M42 58V43a18 18 0 0 1 36 0v15h-8V43a10 10 0 0 0-20 0v15z"/><rect class="d" x="32" y="56" width="56" height="42" rx="9"/><rect class="o" x="32" y="54" width="56" height="38" rx="9"/><rect class="l" x="39" y="61" width="5" height="18" rx="2.5"/><circle class="k" cx="60" cy="69" r="5"/><path class="k" d="M57.4 71h5.2l1.8 10h-8.8z"/>',
    // a plug pulled from its socket, with a spark: something broke on the server
    plug: '<path class="sk" d="M6 86c12 0 18-14 30-14"/><rect class="d" x="34" y="62" width="24" height="24" rx="6"/><rect class="o" x="34" y="60" width="24" height="22" rx="6"/><rect class="mt" x="58" y="64" width="11" height="4" rx="2"/><rect class="mt" x="58" y="74" width="11" height="4" rx="2"/><rect class="mtd" x="82" y="50" width="26" height="46" rx="8"/><rect class="w" x="84" y="48" width="24" height="44" rx="8"/><circle class="k" cx="96" cy="64" r="2.5"/><circle class="k" cx="96" cy="76" r="2.5"/><path class="fl" d="M76 44l-6 10h6l-5 11 11-13h-6l4-8z"/>',
    // a toolbox with a screwdriver: work in progress
    toolbox: '<path class="sk" d="M47 50v-9h26v9"/><rect class="rd" x="76" y="22" width="8" height="18" rx="3.5" transform="rotate(18 80 31)"/><path class="mt" d="M80.5 40l-4 14 3 1 4-14z"/><rect class="d" x="22" y="52" width="76" height="46" rx="7"/><rect class="o" x="22" y="50" width="76" height="42" rx="7"/><rect class="d" x="22" y="62" width="76" height="5"/><rect class="mt" x="53" y="58" width="14" height="12" rx="2.5"/><rect class="l" x="28" y="74" width="5" height="12" rx="2.5"/>',
    // a sprout in a pot under a small sun: on its way
    sprout: '<circle class="fl" cx="92" cy="28" r="8"/><rect class="lf" x="58.5" y="40" width="3" height="26" rx="1.5"/><path class="lf" d="M60 52c-12 0-19-8-19-17 11 0 19 7 19 17z"/><path class="lf2" d="M60 45c0-10 7-17 18-17 0 10-7 17-18 17z"/><path class="o" d="M40 70h40l-6 28H46z"/><path class="d" d="M42.6 82h34.8l-3.4 16H46z"/><rect class="d" x="35" y="64" width="50" height="11" rx="3.5"/>',
    // an open, empty carton: nothing here yet
    box: '<path class="md" d="M28 56l9-11h46l9 11z"/><path class="m" d="M28 56L15 43l20-6 10 10z"/><path class="m" d="M92 56l13-13-20-6-10 10z"/><rect class="md" x="28" y="56" width="64" height="42" rx="3"/><rect class="m" x="28" y="56" width="64" height="38" rx="3"/><rect class="w" x="48" y="69" width="24" height="13" rx="2"/><path class="sk" d="M53 74h14M53 78h9"/>',
    // a magnifier over an empty card: nothing matched
    search: '<rect class="w" x="22" y="30" width="58" height="68" rx="6"/><path class="sl" d="M32 46h30M32 56h22M32 66h26"/><rect class="d" x="78" y="76" width="9" height="28" rx="4.5" transform="rotate(-45 82.5 90)"/><circle class="g" cx="68" cy="64" r="19"/><circle class="so" cx="68" cy="64" r="19"/><path class="sl" d="M58 58a12 12 0 0 1 8-6"/>'
  };
  var scene = (name) => `<svg class="pic scene" viewBox="0 0 120 120" aria-hidden="true" focusable="false">${SHADOW}${SCENES[name] || SCENES.box}</svg>`;
  var draw = (el) => {
    if (el.dataset.drawn === el.dataset.scene) return;
    el.dataset.drawn = el.dataset.scene;
    render(el, html`${raw(scene(el.dataset.scene))}`);
  };
  function initScenes(scope = document) {
    const run = (root2) => {
      if (root2.matches?.("[data-scene]")) draw(root2);
      if (root2.querySelectorAll) $$("[data-scene]", root2).forEach(draw);
    };
    run(scope);
    if (scope !== document) return;
    new MutationObserver((list) => {
      for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) run(n);
    }).observe(document.body, { childList: true, subtree: true });
  }

  // src/js/core/shapes.js
  var SHAPES = {
    cookie: (t2) => 1 + 0.075 * Math.cos(9 * t2),
    flower: (t2) => 1 + 0.15 * Math.cos(5 * t2),
    clover: (t2) => 1 + 0.17 * Math.cos(4 * t2),
    soft: (t2) => 1 + 0.045 * Math.cos(4 * t2 + Math.PI / 4)
  };
  function shapeData(kind, w, h) {
    const f = SHAPES[kind] || SHAPES.soft;
    const N = 120;
    const cx = w / 2;
    const cy = h / 2;
    let max = 0;
    for (let i = 0; i < N; i++) max = Math.max(max, f(i / N * Math.PI * 2));
    const R = Math.min(w, h) / 2 / max;
    let d = "";
    for (let i = 0; i < N; i++) {
      const t2 = i / N * Math.PI * 2;
      const r = f(t2) * R;
      d += `${i ? "L" : "M"}${(cx + r * Math.cos(t2)).toFixed(2)},${(cy + r * Math.sin(t2)).toFixed(2)}`;
    }
    return `${d}Z`;
  }
  var shapePath = (kind, w, h) => `path('${shapeData(kind, w, h)}')`;
  function applyShapes(scope = document) {
    $$("[data-shape]", scope).forEach((el) => {
      const { width: w, height: h } = el.getBoundingClientRect();
      if (!w) return;
      el.style.clipPath = shapePath(el.dataset.shape, w, h);
      if (el.dataset.hover && !el.dataset.bound) {
        const host3 = el.closest(".kpi, .brand, li") || el;
        host3.addEventListener("pointerenter", () => {
          el.style.clipPath = shapePath(el.dataset.hover, w, h);
        });
        host3.addEventListener("pointerleave", () => {
          el.style.clipPath = shapePath(el.dataset.shape, w, h);
        });
        el.dataset.bound = "1";
      }
    });
  }

  // src/js/components/states.js
  function loading(el, ms = 700) {
    if (reducedMotion()) return Promise.resolve();
    el.classList.add("is-loading");
    el.setAttribute("aria-busy", "true");
    return new Promise(
      (done2) => setTimeout(() => {
        el.classList.remove("is-loading");
        el.removeAttribute("aria-busy");
        done2();
      }, ms)
    );
  }
  function empty(el, o) {
    render(
      el,
      html`<div class="empty">
      ${o.icon ? html`<span class="empty-i" data-shape="cookie">${icon(o.icon, "")}</span>` : html`<span class="empty-pic">${raw(scene(o.scene || "box"))}</span>`}<b>${o.title}</b>
      ${o.text ? html`<p>${o.text}</p>` : ""}
      ${o.action ? html`<button type="button" class="btn btn-neutral btn-sm">${o.action.label}</button>` : ""}
    </div>`
    );
    applyShapes(el);
    if (o.action) $(".empty .btn", el).addEventListener("click", o.action.run);
  }

  // src/js/components/daterange.js
  var import_dropdown2 = __toESM(require_dropdown(), 1);
  var M2 = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WD = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  var WDL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  var day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  var add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  var same = (a, b) => a && b && a.getTime() === b.getTime();
  var fmt2 = (d) => `${M2[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
  var span = (a, b) => Math.round((b - a) / 864e5) + 1;
  var rangeLabel = (a, b) => same(a, b) ? `${fmt2(a)}, ${a.getFullYear()}` : `${fmt2(a)} \u2013 ${fmt2(b)}${a.getFullYear() !== b.getFullYear() ? `, ${b.getFullYear()}` : ""}`;
  var pickers = 0;
  function dateRange(host3, opts) {
    const n = ++pickers;
    const today2 = day(opts.today || /* @__PURE__ */ new Date());
    const presets = [
      ["Today", today2, today2],
      ["Yesterday", add(today2, -1), add(today2, -1)],
      ["Last 7 days", add(today2, -6), today2],
      ["Last 30 days", add(today2, -29), today2],
      ["This month", new Date(today2.getFullYear(), today2.getMonth(), 1), today2],
      ["Last month", new Date(today2.getFullYear(), today2.getMonth() - 1, 1), new Date(today2.getFullYear(), today2.getMonth(), 0)],
      ["Last 90 days", add(today2, -89), today2],
      ["This year", new Date(today2.getFullYear(), 0, 1), today2]
    ];
    let cur = { from: day(opts.from || add(today2, -29)), to: day(opts.to || today2) };
    let draft = { ...cur };
    let hover = null;
    let view = new Date(cur.to.getFullYear(), cur.to.getMonth() - 1, 1);
    render(
      host3,
      html`<div class="dropdown dr">
      <button type="button" class="range" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" id="drBtn${n}">
        ${icon("calendar")}<span class="dr-l"></span>${icon("chevron-down")}
      </button>
      <section class="dropdown-menu dropdown-menu-end pop dr-pop" aria-labelledby="drTitle${n}">
        <h2 class="visually-hidden" id="drTitle${n}">Choose a date range</h2>
        <div class="dr-in">
          <div class="dr-pre" role="group" aria-label="Quick ranges">
            ${presets.map((p, i) => html`<button type="button" data-p="${i}" aria-pressed="false">${p[0]}</button>`)}
          </div>
          <div class="dr-cal">
            <div class="dr-nav">
              <button type="button" class="ib dr-prev" aria-label="Previous month">${icon("chevron-left")}</button>
              <b class="dr-m1"></b><b class="dr-m2"></b>
              <button type="button" class="ib dr-next" aria-label="Next month">${icon("chevron-right")}</button>
            </div>
            <div class="dr-months">
              <div class="dr-grid" data-m="0"></div>
              <div class="dr-grid" data-m="1"></div>
            </div>
          </div>
        </div>
        <div class="dr-foot">
          <span class="dr-sum tn" aria-live="polite"></span><button type="button" class="btn btn-neutral btn-sm dr-cancel">Cancel</button
          ><button type="button" class="btn btn-accent btn-sm dr-apply">Apply</button>
        </div>
      </section>
    </div>`
    );
    const btn = $(".range", host3);
    const pop = $(".dr-pop", host3);
    function month(m) {
      const first = new Date(view.getFullYear(), view.getMonth() + m, 1);
      const lead = (first.getDay() + 6) % 7;
      const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      const a = draft.from;
      const b = draft.to || hover;
      const [lo, hi] = b && b < a ? [b, a] : [a, b];
      const cells = [];
      for (let i = 0; i < lead; i++) cells.push(html`<span class="dr-x" aria-hidden="true"></span>`);
      for (let d = 1; d <= count; d++) {
        const dt = new Date(first.getFullYear(), first.getMonth(), d);
        const cls = [
          hi && dt > lo && dt < hi ? "in" : "",
          same(dt, lo) ? "start" : "",
          same(dt, hi || lo) ? "end" : "",
          same(dt, today2) ? "today" : ""
        ].filter(Boolean).join(" ");
        const picked = same(dt, lo) || same(dt, hi);
        cells.push(
          html`<button
          type="button"
          class="dr-d ${cls}"
          data-t="${dt.getTime()}"
          aria-label="${WDL[(dt.getDay() + 6) % 7]}, ${M2[dt.getMonth()]} ${d}, ${dt.getFullYear()}"
          aria-pressed="${String(picked)}"
          ${raw(dt > today2 ? "disabled" : "")}
        >
          ${d}
        </button>`
        );
      }
      return { title: `${M2[first.getMonth()]} ${first.getFullYear()}`, cells };
    }
    function draw4() {
      [0, 1].forEach((m) => {
        const { title, cells } = month(m);
        render($(`.dr-m${m + 1}`, host3), title);
        render($(`.dr-grid[data-m="${m}"]`, host3), html`${WD.map((w) => html`<span class="dr-w" aria-hidden="true">${w}</span>`)}${cells}`);
      });
      $(".dr-next", host3).disabled = new Date(view.getFullYear(), view.getMonth() + 2, 1) > today2;
      const done2 = draft.to;
      render($(".dr-sum", host3), done2 ? `${rangeLabel(draft.from, draft.to)} \xB7 ${span(draft.from, draft.to)} days` : "Pick an end date");
      $(".dr-apply", host3).disabled = !done2;
      $$(".dr-pre button", host3).forEach((b) => {
        const p = presets[b.dataset.p];
        b.setAttribute("aria-pressed", String(done2 && same(p[1], draft.from) && same(p[2], draft.to)));
      });
    }
    function show4() {
      render($(".dr-l", host3), rangeLabel(cur.from, cur.to));
      btn.setAttribute("aria-label", `Date range: ${rangeLabel(cur.from, cur.to)}`);
    }
    pop.addEventListener("click", (e) => {
      const d = e.target.closest(".dr-d");
      if (d) {
        const t2 = /* @__PURE__ */ new Date(+d.dataset.t);
        if (!draft.from || draft.to) draft = { from: t2, to: null };
        else if (t2 < draft.from) draft = { from: t2, to: draft.from };
        else draft = { from: draft.from, to: t2 };
        hover = null;
        draw4();
        $(`.dr-d[data-t="${t2.getTime()}"]`, host3)?.focus();
        return;
      }
      const p = e.target.closest(".dr-pre button");
      if (p) {
        const [, a, b] = presets[p.dataset.p];
        draft = { from: a, to: b };
        view = new Date(b.getFullYear(), b.getMonth() - 1, 1);
        draw4();
        return;
      }
      if (e.target.closest(".dr-prev") || e.target.closest(".dr-next")) {
        view = new Date(view.getFullYear(), view.getMonth() + (e.target.closest(".dr-prev") ? -1 : 1), 1);
        draw4();
        return;
      }
      if (e.target.closest(".dr-cancel")) {
        import_dropdown2.default.getOrCreateInstance(btn).hide();
        return;
      }
      if (e.target.closest(".dr-apply") && draft.to) {
        cur = { from: draft.from, to: draft.to };
        show4();
        import_dropdown2.default.getOrCreateInstance(btn).hide();
        opts.onChange?.({ ...cur, days: span(cur.from, cur.to), label: rangeLabel(cur.from, cur.to) });
      }
    });
    pop.addEventListener("pointerover", (e) => {
      const d = e.target.closest(".dr-d");
      if (!d || !draft.from || draft.to) return;
      const t2 = /* @__PURE__ */ new Date(+d.dataset.t);
      if (same(t2, hover)) return;
      hover = t2;
      draw4();
    });
    btn.addEventListener("show.bs.dropdown", () => {
      draft = { ...cur };
      view = new Date(cur.to.getFullYear(), cur.to.getMonth() - 1, 1);
      draw4();
    });
    show4();
    draw4();
    return {
      set(from, to) {
        cur = { from: day(from), to: day(to) };
        show4();
      }
    };
  }

  // src/js/core/popup.js
  var import_core = __toESM(require_popper(), 1);
  function fieldPopper(ref, panel) {
    const rtl2 = getComputedStyle(ref).direction === "rtl";
    return (0, import_core.createPopper)(ref, panel, {
      placement: rtl2 ? "bottom-end" : "bottom-start",
      strategy: "fixed",
      modifiers: [
        { name: "offset", options: { offset: [0, 6] } },
        { name: "preventOverflow", options: { padding: 12 } },
        { name: "flip", options: { padding: 12, fallbackPlacements: [rtl2 ? "top-end" : "top-start"] } }
      ]
    });
  }
  var panelHost = (field) => field.closest(".modal, .offcanvas, dialog") || document.body;
  function scrollWithin(box, item, where = "nearest") {
    if (!box || !item) return;
    const b = box.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    const top = r.top - b.top - box.clientTop + box.scrollTop;
    if (where === "center") box.scrollTop = top - (box.clientHeight - r.height) / 2;
    else if (top < box.scrollTop) box.scrollTop = top;
    else if (top + r.height > box.scrollTop + box.clientHeight) box.scrollTop = top + r.height - box.clientHeight;
  }

  // src/i18n/en.json
  var en_default = {
    "shell.skip": "Skip to content",
    "shell.sideLabel": "Main navigation",
    "nav.label": "Main",
    "nav.soon": "{name} is coming in a later release.",
    "nav.group.dashboards": "Dashboards",
    "nav.dash-ecommerce": "E-commerce",
    "nav.dash-analytics": "Analytics",
    "nav.dash-crm": "CRM",
    "nav.dash-projects": "Projects",
    "nav.dash-finance": "Finance",
    "nav.group.apps": "Apps",
    "nav.app-shop": "E-commerce",
    "nav.app-products": "Products",
    "nav.app-orders": "Orders",
    "nav.app-customers": "Customers",
    "nav.app-categories": "Categories",
    "nav.app-cart": "Shopping cart",
    "nav.app-invoices": "Invoices",
    "nav.app-subscriptions": "Subscriptions",
    "nav.app-projects": "Projects",
    "nav.app-project-list": "Projects",
    "nav.app-tasks": "Tasks",
    "nav.app-crm": "CRM",
    "nav.app-contacts": "Contacts",
    "nav.app-companies": "Companies",
    "nav.app-deals": "Deals",
    "nav.app-leads": "Leads",
    "nav.app-support": "Support",
    "nav.app-tickets": "Tickets",
    "nav.app-email": "Email",
    "nav.app-chat": "Chat",
    "nav.app-calendar": "Calendar",
    "nav.app-kanban": "Kanban",
    "nav.app-files": "File manager",
    "nav.app-users": "Users",
    "nav.app-user-list": "User list",
    "nav.app-user": "User details",
    "nav.app-roles": "Roles and permissions",
    "nav.group.pages": "Pages",
    "nav.pg-auth": "Auth",
    "nav.pg-signin": "Sign in",
    "nav.pg-register": "Register",
    "nav.pg-verify": "Verify email",
    "nav.pg-signup-steps": "Sign up in steps",
    "nav.pg-onboarding": "Welcome steps",
    "nav.pg-forgot": "Forgot password",
    "nav.pg-reset": "Reset password",
    "nav.pg-2fa": "Two-step check",
    "nav.pg-lock": "Lock screen",
    "nav.pg-signed-out": "Signed out",
    "nav.v-cover": "Cover",
    "nav.v-centred": "Centred",
    "nav.pg-errors": "Errors",
    "nav.pg-400": "400 Bad request",
    "nav.pg-401": "401 Sign in needed",
    "nav.pg-404": "404 Not found",
    "nav.pg-403": "403 No access",
    "nav.pg-500": "500 Server error",
    "nav.pg-maint": "Maintenance",
    "nav.pg-soon": "Coming soon",
    "nav.pg-layouts": "Layouts",
    "nav.pg-front": "Front pages",
    "nav.pg-landing": "Landing page",
    "nav.pg-checkout": "Checkout",
    "nav.pg-help": "Help centre",
    "nav.pg-layout-sidebar": "Sidebar",
    "nav.pg-layout-top": "Top menu",
    "nav.pg-layout-detached": "Detached",
    "nav.pg-layout-rail": "Icon rail",
    "nav.pg-layout-hover": "Opens on hover",
    "nav.pg-layout-boxed": "Boxed",
    "nav.pg-layout-sticky": "Sticky top bar",
    "nav.pg-layout-rtl": "Right to left",
    "nav.pg-profile": "Profile",
    "nav.pg-settings": "Settings",
    "nav.pg-search": "Search results",
    "nav.pg-notifications": "Notifications",
    "nav.pg-timeline": "Timeline",
    "nav.pg-activity": "Activity feed",
    "nav.pg-gallery": "Gallery",
    "nav.pg-pricing": "Pricing",
    "nav.pg-faq": "FAQ",
    "nav.pg-legal": "Terms and privacy",
    "nav.pg-starter": "Starter page",
    "nav.group.ui": "UI",
    "nav.ui-foundations": "Foundations",
    "nav.ui-typography": "Typography",
    "nav.ui-colours": "Colours",
    "nav.ui-kit": "Components",
    "nav.ui-components": "Overview",
    "nav.ui-buttons": "Buttons",
    "nav.ui-badges": "Badges and avatars",
    "nav.ui-alerts": "Alerts and toasts",
    "nav.ui-cards": "Cards",
    "nav.ui-carousel": "Carousel",
    "nav.ui-navs": "Tabs and navigation",
    "nav.ui-overlays": "Modals and menus",
    "nav.ui-lists": "Lists and accordions",
    "nav.ui-progress": "Progress and loading",
    "nav.ui-media": "Images and video",
    "nav.ui-widgets": "Widgets",
    "nav.ui-forms": "Forms",
    "nav.ui-form-elements": "Form elements",
    "nav.ui-form-advanced": "Advanced inputs",
    "nav.ui-form-layouts": "Form layouts",
    "nav.ui-form-validation": "Validation",
    "nav.ui-form-wizard": "Wizard",
    "nav.ui-tables": "Tables",
    "nav.ui-table-basic": "Basic tables",
    "nav.ui-table-data": "Advance Table",
    "nav.ui-charts": "Charts",
    "nav.ui-maps": "Maps",
    "nav.ui-icons": "Icons",
    "nav.tag.new": "New",
    "top.menu": "Toggle sidebar",
    "top.menuTip": "Menu",
    "top.home": "Ombri home",
    "top.search": "Search or jump to\u2026",
    "top.language": "Language",
    "top.langSettings": "Language and region",
    "top.inUse": "In use",
    "top.messages": "Messages",
    "top.messagesUnread": "Messages, {n} unread",
    "top.unreadCount": "{n} unread",
    "top.newMessage": "New message",
    "top.openChat": "Open chat",
    "top.noMessages": "No messages yet",
    "top.noMessagesText": "Messages from customers show up here.",
    "top.notifications": "Notifications",
    "top.notificationsUnread": "Notifications, {n} unread",
    "top.newCount": "{n} new",
    "top.markAllRead": "Mark all read",
    "top.show": "Show",
    "top.all": "All",
    "top.unread": "Unread",
    "top.notificationSettings": "Notification settings",
    "top.viewAll": "View all",
    "top.caughtUp": "You\u2019re all caught up",
    "top.caughtUpText": "New notifications show up here.",
    "top.accountMenu": "Account menu:",
    "top.owner": "Owner",
    "top.profile": "Profile",
    "top.accountSettings": "Account settings",
    "top.customize": "Customize",
    "top.help": "Help and docs",
    "top.profileText": "Your details and activity",
    "top.accountSettingsText": "Password, sign-in and alerts",
    "top.customizeText": "Colours, layout and type",
    "top.themeText": "Switch between light and dark",
    "top.helpText": "Guides, answers and contact",
    "top.signOut": "Sign out",
    "top.darkMode": "Dark mode",
    "top.lightMode": "Light mode",
    "top.toDark": "Switch to dark mode",
    "top.toLight": "Switch to light mode",
    "foot.text": "\xA9 2026 Big Integer. Free and open source under the MIT licence. All figures are sample data.",
    "foot.label": "Footer",
    "foot.docs": "Docs",
    "foot.help": "Help",
    "foot.terms": "Terms",
    "foot.privacy": "Privacy",
    "foot.github": "GitHub",
    "cz.tab": "Customize",
    "cz.tabLabel": "Customize theme",
    "toast.undo": "Undo",
    "dt.search": "Search",
    "dt.searchIn": "Search {label}",
    "dt.retry": "Try again",
    "dt.rowHeight": "Row height",
    "dt.dens.compact": "Compact",
    "dt.dens.default": "Default",
    "dt.dens.roomy": "Roomy",
    "dt.dens.compactRows": "Compact rows",
    "dt.dens.defaultRows": "Default rows",
    "dt.dens.roomyRows": "Roomy rows",
    "dt.columns": "Columns",
    "dt.export": "Export",
    "dt.loadMore": "Load {n} more",
    "dt.rowsPerPage": "Rows per page",
    "dt.pages": "{label} pages",
    "dt.gripHelp": "Press the up or down arrow to move the row, or drag it.",
    "dt.resizeHelp": "Press the left or right arrow to change the width.",
    "dt.reorderHelp": "Press Alt with the left or right arrow to move the column.",
    "dt.move": "Move",
    "dt.details": "Details",
    "dt.selectPage": "Select every row on this page",
    "dt.colWidth": "{label} column width",
    "dt.actions": "Actions",
    "dt.filterCol": "Filter {label}",
    "dt.all": "All",
    "dt.editCell": ", edit {label} for {name}",
    "dt.treeShow": "Show the {n} rows under {name}",
    "dt.treeShow.one": "Show the row under {name}",
    "dt.treeHide": "Hide the {n} rows under {name}",
    "dt.treeHide.one": "Hide the row under {name}",
    "dt.rows": "{n} rows",
    "dt.rows.one": "{n} row",
    "dt.moveRow": "Move {name}",
    "dt.detailsFor": "Details for {name}",
    "dt.selectRow": "Select {name}",
    "dt.actionsFor": "Actions for {name}",
    "dt.loadFailed": "The rows didn't load",
    "dt.loadingRows": "Loading rows\u2026",
    "dt.emptyTitle": "Nothing found",
    "dt.emptyText": "Try another search or filter.",
    "dt.clearAll": "Clear search and filter",
    "dt.total": "Total, {n} rows",
    "dt.total.one": "Total, {n} row",
    "dt.ofShown": "{a} of {b} shown",
    "dt.noResults": "0 results",
    "dt.loading": "Loading\u2026",
    "dt.loadingMore": "Loading {n} more\u2026",
    "dt.fromRow": "{n} rows, from row {top}",
    "dt.range": "{a}\u2013{b} of {total}",
    "dt.prev": "Previous page",
    "dt.next": "Next page",
    "dt.page": "Page {n}",
    "dt.selected": "{n} selected",
    "dt.clear": "Clear",
    "dt.sayLoadingMore": "Loading more rows",
    "dt.sayShown": "{n} rows shown",
    "dt.sayAllShown": "{n} rows shown, all loaded",
    "dt.sayWidth": "{label} column is {n} pixels wide",
    "dt.sayFit": "{label} column fits its content",
    "dt.sayColMoved": "{label} moved to column {pos} of {n}",
    "dt.sayPixels": "{n} pixels",
    "dt.sayRowMoved": "{name} moved to row {pos} of {n}",
    "dt.enterNumber": "Enter a number",
    "dt.saySorted": "Sorted by {list}",
    "dt.asc": "{label} ascending",
    "dt.desc": "{label} descending",
    "dt.thenSep": ", then ",
    "dt.copied": "Copied {n} cells",
    "dt.copied.one": "Copied {n} cell",
    "dt.cellsHelp": "Move between cells with the arrow keys; Shift with the arrows picks cells; Control C copies; Enter uses a cell.",
    "dt.serverError": "The rows could not be loaded.",
    "dtv.default": "Default",
    "dtv.views": "Views",
    "dtv.save": "Save",
    "dtv.edited": "Edited",
    "dtv.btn": "View: {name}",
    "dtv.btnEdited": "View: {name}, edited",
    "dtv.preset": "Preset",
    "dtv.saveTo": "Save changes to {name}",
    "dtv.saveNew": "Save as a new view",
    "dtv.rename": "Rename {name}",
    "dtv.delete": "Delete {name}",
    "dtv.undo": "Undo the changes",
    "dtv.sayView": "{name} view",
    "dtv.nameNew": "Name the new view",
    "dtv.newName": "New name for {name}",
    "dtv.saySaved": "Saved the changes to {name}",
    "dtv.sayBack": "Back to {name} as saved",
    "dtv.sayDeleted": "Deleted the {name} view; the table keeps its settings",
    "dtv.needName": "Give the view a name.",
    "dtv.clash": "There is already a view called {name}.",
    "dtv.sayNew": "Saved the {name} view",
    "cmd.recent": "Recent",
    "cmd.pages": "Pages",
    "cmd.actions": "Actions",
    "cmd.theme": "Theme",
    "cmd.toLight": "Switch to light",
    "cmd.toDark": "Switch to dark",
    "cmd.collapse": "Collapse sidebar to icons",
    "cmd.expand": "Expand sidebar",
    "cmd.seed": "Seed colour: {name}",
    "cmd.density": "Density: {name}",
    "cmd.customize": "Open the customizer",
    "cmd.label": "Search and commands",
    "cmd.placeholder": "Search pages, orders and actions",
    "cmd.results": "Results",
    "cmd.toMove": "to move",
    "cmd.toOpen": "to open",
    "cmd.anywhere": "anywhere",
    "cmd.noResultsFor": "No results for \u201C{q}\u201D",
    "cmd.noResultsTip": "Try a page name, an order number like 3928, or a word like dark.",
    "cmd.noResults": "No results",
    "cmd.count": "{n} results",
    "cmd.count.one": "{n} result",
    "seed.jade": "Jade",
    "seed.ocean": "Ocean",
    "seed.iris": "Iris",
    "seed.rose": "Rose",
    "seed.coral": "Coral",
    "seed.saffron": "Saffron",
    "density.compact": "Compact",
    "density.default": "Default",
    "density.comfortable": "Roomy",
    "cz.tab.colour": "Colour",
    "cz.scheme": "Colour scheme",
    "cz.scheme.slate": "Slate",
    "cz.scheme.white": "White",
    "cz.scheme.warm": "Warm",
    "cz.scheme.crimson": "Crimson",
    "cz.scheme.dark": "Dark",
    "cz.scheme.system": "Auto",
    "cz.scheme.hint": "Auto follows your device\u2019s light or dark setting.",
    "cz.light": "Light scheme",
    "cz.light.slate": "Slate",
    "cz.light.white": "White",
    "cz.light.warm": "Warm",
    "cz.light.crimson": "Crimson",
    "cz.light.hint": "Used by Auto in daylight and by the moon button in the top bar.",
    "cz.shade": "Slate sidebar shade",
    "cz.shade.ink": "Ink",
    "cz.shade.navy": "Navy",
    "cz.shade.deep": "Deep slate",
    "cz.shade.charcoal": "Charcoal",
    "cz.shade.graphite": "Warm graphite",
    "cz.shade.black": "Black",
    "cz.shade.tinted": "Seed-tinted",
    "cz.shade.hint": "Applies to the Slate scheme. White, Warm, Crimson and Dark keep their own sidebars.",
    "cz.seed": "Seed colour",
    "cz.seed.hint": "Every accent, chart and badge takes its tones from this one colour. Crimson keeps its own accent and charts.",
    "cz.layout": "Layout",
    "cz.layout.vertical": "Sidebar",
    "cz.layout.horizontal": "Top menu",
    "cz.layout.detached": "Detached",
    "cz.layout.hint": "Top menu moves the menu into a bar under the top bar. On phones every layout uses the drawer.",
    "cz.sidebar": "Sidebar",
    "cz.sidebar.full": "Full",
    "cz.sidebar.rail": "Icon rail",
    "cz.sidebar.hover": "Opens on hover",
    "cz.sidebar.hint": "On phones the sidebar is always a drawer. The top menu layout has no sidebar on large screens.",
    "cz.nav": "Navigation surface",
    "cz.nav.solid": "Solid",
    "cz.nav.glass": "Liquid glass",
    "cz.nav.hint": "Liquid glass bends what is behind it in Chrome and Edge, and shows frosted glass in Safari and Firefox.",
    "cz.width": "Content width",
    "cz.width.fluid": "Full width",
    "cz.width.boxed": "Boxed",
    "cz.header": "Top bar",
    "cz.header.static": "Scrolls away",
    "cz.header.sticky": "Stays on top",
    "cz.dir": "Direction",
    "cz.dir.ltr": "Left to right",
    "cz.dir.rtl": "Right to left",
    "cz.dir.hint": "Right to left mirrors the layout for Arabic, Hebrew, Persian and Urdu.",
    "cz.density": "Density",
    "cz.density.compact": "Compact",
    "cz.density.default": "Default",
    "cz.density.comfortable": "Roomy",
    "cz.text": "Text size",
    "cz.text.small": "Small",
    "cz.text.default": "Default",
    "cz.text.large": "Large",
    "cz.radius": "Corners",
    "cz.radius.sharp": "Sharp",
    "cz.radius.default": "Default",
    "cz.radius.round": "Round",
    "cz.cards": "Cards",
    "cz.cards.flat": "Flat",
    "cz.cards.outlined": "Outlined",
    "cz.cards.raised": "Raised",
    "cz.figures": "Numbers",
    "cz.figures.mono": "Mono",
    "cz.figures.sans": "Text face",
    "cz.motion": "Motion",
    "cz.motion.system": "Follow device",
    "cz.motion.full": "Full",
    "cz.motion.reduced": "Reduced",
    "cz.motion.hint": "Reduced turns off moving lines, counters and springy transitions.",
    "cz.tab.layout": "Layout",
    "cz.tab.shape": "Type & shape",
    "cz.tab.more": "More",
    "cz.fixedNote": "This page always shows {name}. Your choice applies to the other pages.",
    "cz.hue": "Seed hue in degrees",
    "cz.pick": "Pick any colour",
    "cz.yours": "Your settings",
    "cz.export": "Export file",
    "cz.import": "Import file",
    "cz.copy": "Copy as JSON",
    "cz.resetAll": "Reset all",
    "cz.paste": "Paste settings",
    "cz.json": "Settings JSON",
    "cz.applyPaste": "Apply pasted settings",
    "cz.dev": "For developers",
    "cz.devText": "The same settings are available from JavaScript, and every change fires this event:",
    "cz.custom": "Custom",
    "cz.title": "Customize",
    "cz.resetLabel": "Reset all settings",
    "cz.close": "Close",
    "cz.sections": "Customizer sections",
    "cz.store": "Saved in this browser\u2019s local storage and shared with other open tabs. Export a file to move them to another browser.",
    "cz.noStore": "This browser blocks local storage, so settings last until the tab closes.",
    "cz.idle": "Changes save as you go",
    "cz.idleTab": "Changes last for this tab",
    "cz.saved": "Saved: {what}",
    "cz.applied": "Applied: {what}",
    "cz.andMore": " and {n} more",
    "cz.appliedN": "Applied {n} settings.",
    "cz.appliedN.one": "Applied {n} setting.",
    "cz.appliedSkipped": "Applied {n} settings; skipped {skipped} that Ombri doesn\u2019t know or can\u2019t use.",
    "cz.appliedSkipped.one": "Applied {n} setting; skipped {skipped} that Ombri doesn\u2019t know or can\u2019t use.",
    "cz.badJson": "That isn\u2019t valid JSON, so nothing changed.",
    "cz.nothingChanged": "Nothing changed.",
    "cz.restored": "Settings restored.",
    "cz.atDefaults": "Everything is already at the defaults.",
    "cz.resetDone": "All settings are back to the defaults.",
    "cz.exported": "Saved ombri-settings.json to your downloads.",
    "cz.copied": "Settings copied as JSON.",
    "cz.copyBlocked": "Copying is blocked here, so the JSON is in the box below.",
    "cz.grey": "Grey has no hue, so the nearest seed hue is used.",
    "cz.tooLarge": "That file is too large to be a settings file.",
    "cz.otherTab": "Updated from another tab.",
    "cz.lang": "Language",
    "dt.exportAs": "Export the rows in view",
    "dt.fmt.csv": "CSV file",
    "dt.fmt.xlsx": "Excel file",
    "dt.fmt.pdf": "PDF file",
    "dt.fmt.print": "Print",
    "dt.sayExported": "Saved {file}",
    "dt.printedOn": "Printed {date}",
    "dt.pageOf": "Page {n} of {total}",
    "cmd.search": "Search",
    "cmd.searchAll": "Search everything for \u201C{q}\u201D",
    "arrange.arrange": "Arrange",
    "arrange.done": "Done",
    "arrange.reset": "Reset layout",
    "arrange.grid": "the dashboard",
    "arrange.move": "Move {name}",
    "arrange.help": "Up and down arrows move the card one place. Escape finishes.",
    "arrange.hint": "Drag a card by its grip, or use the arrow keys on the grip",
    "arrange.restored": "Cards back in their first order",
    "picker.chooseDate": "Choose a date",
    "picker.chooseTime": "Choose a time",
    "picker.chooseMonth": "Choose a month",
    "picker.chooseWeek": "Choose a week",
    "picker.chooseYear": "Choose a year",
    "picker.prevMonth": "Previous month",
    "picker.nextMonth": "Next month",
    "picker.prevYear": "Previous year",
    "picker.nextYear": "Next year",
    "picker.prevYears": "Earlier years",
    "picker.nextYears": "Later years",
    "picker.today": "Today",
    "picker.now": "Now",
    "picker.thisMonth": "This month",
    "picker.thisWeek": "This week",
    "picker.clear": "Clear",
    "picker.done": "Done",
    "picker.time": "Times",
    "picker.wk": "Wk",
    "picker.weekOf": "Week {n}",
    "colour.choose": "Choose a colour",
    "colour.shade": "Shade",
    "colour.hue": "Hue",
    "colour.saturation": "Saturation",
    "colour.brightness": "Brightness",
    "colour.hex": "Hex",
    "colour.swatches": "Ombri colours",
    "colour.fromScreen": "Pick a colour from the screen",
    "player.play": "Play",
    "player.pause": "Pause",
    "player.seek": "Position in the video",
    "player.mute": "Mute",
    "player.unmute": "Unmute",
    "player.volume": "Volume",
    "player.speed": "Speed, {n}",
    "player.captions": "Captions",
    "player.pip": "Picture in picture",
    "player.full": "Full screen",
    "player.exitFull": "Leave full screen",
    "slider.role": "carousel",
    "slider.item": "slide",
    "slider.itemOf": "{n} of {total}",
    "slider.pages": "Pages",
    "slider.page": "Page {n} of {total}",
    "slider.prev": "Previous",
    "slider.next": "Next",
    "slider.pause": "Stop moving",
    "slider.play": "Start moving"
  };

  // src/js/core/i18n.js
  var LANGUAGES = [
    { code: "en", name: "English", dir: "ltr" },
    { code: "es", name: "Espa\xF1ol", dir: "ltr" },
    { code: "fr", name: "Fran\xE7ais", dir: "ltr" },
    { code: "de", name: "Deutsch", dir: "ltr" },
    { code: "ar", name: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", dir: "rtl" },
    { code: "bn", name: "\u09AC\u09BE\u0982\u09B2\u09BE", dir: "ltr" }
  ];
  var dicts = { en: { ...en_default } };
  var loading2 = {};
  var BASE = document.currentScript && document.currentScript.src || "";
  var root = document.documentElement;
  var current = "en";
  var lang = () => current;
  var languages = () => LANGUAGES.map((l) => ({ ...l }));
  function t(key, vars) {
    const one = vars && "n" in vars && Number(vars.n) === 1 ? `${key}.one` : null;
    const words = dicts[current] || {};
    let s = (one && words[one]) ?? words[key] ?? (one && en_default[one]) ?? en_default[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => k in vars ? String(vars[k]) : m);
    return s;
  }
  var num = (n, opts) => Number(n).toLocaleString(`${current}-u-nu-latn`, opts);
  function add2(code, words) {
    dicts[code] = { ...dicts[code] || {}, ...words };
  }
  function apply(scope = document) {
    const els = [];
    if (scope.nodeType === 1 && (scope.hasAttribute("data-i18n") || scope.hasAttribute("data-i18n-attr"))) els.push(scope);
    els.push(...scope.querySelectorAll("[data-i18n], [data-i18n-attr]"));
    for (const el of els) {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
      const attrs = el.getAttribute("data-i18n-attr");
      if (attrs)
        for (const pair of attrs.split(";")) {
          const [name, k] = pair.split(":").map((x) => x.trim());
          if (name && k) el.setAttribute(name, t(k));
        }
    }
  }
  var early = (code) => window.OmbriWords && window.OmbriWords[code];
  function load(code) {
    if (dicts[code] || code === "en") return Promise.resolve();
    if (early(code)) {
      add2(code, early(code));
      return Promise.resolve();
    }
    if (!loading2[code])
      loading2[code] = new Promise((resolve, reject) => {
        const asked = document.querySelector(`script[data-ombri-lang="${code}"]:not([data-failed])`);
        const s = asked || document.createElement("script");
        s.addEventListener("load", () => {
          if (early(code)) add2(code, early(code));
          resolve();
        });
        s.addEventListener("error", () => {
          delete loading2[code];
          reject(new Error(`Ombri: no words for "${code}"`));
        });
        if (!asked) {
          s.src = new URL(`i18n/${code}.min.js`, BASE || location.href).href;
          s.setAttribute("data-ombri-lang", code);
          document.head.append(s);
        }
      });
    return loading2[code];
  }
  async function show(code) {
    const known = LANGUAGES.find((l) => l.code === code) ? code : "en";
    try {
      await load(known);
    } catch (err) {
      console.warn(err.message);
      return;
    }
    current = known;
    apply(document);
    document.dispatchEvent(new CustomEvent("ombri:lang", { detail: { lang: current, dir: root.dir === "rtl" ? "rtl" : "ltr" } }));
  }
  function use(code, settings2 = window.Ombri && window.Ombri.settings) {
    const l = LANGUAGES.find((x) => x.code === code);
    if (!l) return Promise.reject(new Error(`Ombri: no language "${code}"`));
    if (settings2) settings2.set({ lang: l.code, dir: l.dir });
    return show(l.code);
  }
  function initI18n({ settings: settings2 }) {
    if (!settings2 || root.hasAttribute("data-lang-fixed")) return;
    const start = settings2.get("lang");
    if (start && start !== "en") show(start);
    settings2.subscribe((s, changed) => {
      if (changed.includes("lang") && s.lang !== current) show(s.lang);
    });
  }

  // src/js/components/datepicker.js
  var TYPES = ["date", "time", "datetime-local", "month", "week"];
  var SEL = TYPES.map((k) => `input[type="${k}"]:not([data-picker="native"])`).join(",");
  var pad = (n, w = 2) => String(n).padStart(w, "0");
  var iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  var hm = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  var mins = (s) => /^(\d\d):(\d\d)/.test(s || "") ? +s.slice(0, 2) * 60 + +s.slice(3, 5) : null;
  var day2 = (s) => {
    const m = /^(\d{4,})-(\d\d)-(\d\d)/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };
  var addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  var addMonths = (d, n) => {
    const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
    return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
  };
  function isoWeek(d) {
    const th = addDays(d, 3 - (d.getDay() + 6) % 7);
    const y = th.getFullYear();
    const doy = Math.round((th - new Date(y, 0, 1)) / 864e5);
    return { y, w: 1 + Math.floor(doy / 7) };
  }
  var weekStr = (d) => {
    const { y, w } = isoWeek(d);
    return `${y}-W${pad(w)}`;
  };
  function weekMonday(s) {
    const m = /^(\d{4,})-W(\d\d)/.exec(s || "");
    if (!m) return null;
    const jan4 = new Date(+m[1], 0, 4);
    return addDays(jan4, (+m[2] - 1) * 7 - (jan4.getDay() + 6) % 7);
  }
  var loc = () => `${lang()}-u-nu-latn`;
  var fmt3 = (o) => new Intl.DateTimeFormat(loc(), o);
  function firstDay() {
    try {
      const l = new Intl.Locale(lang());
      const info = l.getWeekInfo && l.getWeekInfo() || l.weekInfo;
      if (info) return info.firstDay % 7;
    } catch {
    }
    return lang() === "en" ? 0 : 1;
  }
  var host = panelHost;
  var anchor = (input) => input.getBoundingClientRect().width < 8 && input.closest("label") || input;
  var open = null;
  function parse(input) {
    const v = input.value;
    switch (input.type) {
      case "time":
        return { time: mins(v) };
      case "datetime-local":
        return { date: day2(v), time: mins(v.slice(11)) };
      case "month":
        return { date: /^\d{4,}-\d\d$/.test(v) ? day2(`${v}-01`) : null };
      case "week":
        return { date: weekMonday(v) };
      default:
        return { date: day2(v) };
    }
  }
  function allowed(input, value) {
    const lo = input.min;
    const hi = input.max;
    return !(lo && value < lo.slice(0, value.length)) && !(hi && value > hi.slice(0, value.length));
  }
  function setValue(input, v) {
    if (input.value === v) return;
    input.value = v;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function today() {
    const n = /* @__PURE__ */ new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function daysView(st2) {
    const { input, cursor } = st2;
    const sel = st2.value.date;
    const week = input.type === "week";
    const fd = week ? 1 : firstDay();
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const lead = (first.getDay() - fd + 7) % 7;
    const start = addDays(first, -lead);
    const longDay = fmt3({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const short2 = fmt3({ weekday: "narrow" });
    const now = today();
    const heads = [];
    if (week) heads.push(html`<span class="dp-w dp-wk" aria-hidden="true">${t("picker.wk")}</span>`);
    for (let i = 0; i < 7; i++) heads.push(html`<span class="dp-w" aria-hidden="true">${short2.format(addDays(start, i))}</span>`);
    const rows2 = [];
    for (let r = 0; r < 6; r++) {
      const rowStart = addDays(start, r * 7);
      if (r > 0 && rowStart.getMonth() !== cursor.getMonth()) break;
      const cells = [];
      const wk = isoWeek(rowStart);
      const rowWeek = `${wk.y}-W${pad(wk.w)}`;
      const rowPicked = week && input.value === rowWeek;
      if (week) cells.push(html`<span class="dp-wk${rowPicked ? " is-sel" : ""}" aria-hidden="true">${wk.w}</span>`);
      for (let i = 0; i < 7; i++) {
        const d = addDays(rowStart, i);
        const v = week ? rowWeek : iso(d);
        const out = d.getMonth() !== cursor.getMonth();
        const picked = week ? rowPicked : sel && iso(sel) === iso(d);
        const cls = ["dp-d", out ? "is-out" : "", iso(d) === iso(now) ? "is-today" : "", picked ? "is-sel" : ""].filter(Boolean).join(" ");
        const label2 = week ? `${t("picker.weekOf", { n: wk.w })}, ${longDay.format(d)}` : longDay.format(d);
        cells.push(
          html`<button
          type="button"
          class="${cls}"
          data-day="${iso(d)}"
          tabindex="${iso(d) === iso(cursor) ? "0" : "-1"}"
          aria-label="${label2}"
          aria-pressed="${String(Boolean(picked))}"
          ${raw(allowed(input, v) ? "" : "disabled")}
        >
          ${d.getDate()}
        </button>`
        );
      }
      rows2.push(html`<div class="dp-row${rowPicked ? " is-sel" : ""}" role="group">${cells}</div>`);
    }
    return {
      title: fmt3({ month: "long", year: "numeric" }).format(cursor),
      titleLabel: t("picker.chooseMonth"),
      prev: t("picker.prevMonth"),
      next: t("picker.nextMonth"),
      body: html`<div class="dp-days${week ? " has-wk" : ""}">
      <div class="dp-row dp-head">${heads}</div>
      ${rows2}
    </div>`
    };
  }
  function monthsView(st2) {
    const { input, cursor } = st2;
    const y = cursor.getFullYear();
    const name = fmt3({ month: "short" });
    const long = fmt3({ month: "long", year: "numeric" });
    const sel = st2.value.date;
    const cells = [];
    for (let m = 0; m < 12; m++) {
      const d = new Date(y, m, 1);
      const v = `${y}-${pad(m + 1)}`;
      const picked = sel && sel.getFullYear() === y && sel.getMonth() === m;
      const ok = input.type === "month" ? allowed(input, v) : true;
      cells.push(
        html`<button
        type="button"
        class="dp-m${picked ? " is-sel" : ""}${today().getFullYear() === y && today().getMonth() === m ? " is-today" : ""}"
        data-month="${v}"
        tabindex="${m === cursor.getMonth() ? "0" : "-1"}"
        aria-label="${long.format(d)}"
        aria-pressed="${String(Boolean(picked))}"
        ${raw(ok ? "" : "disabled")}
      >
        ${name.format(d)}
      </button>`
      );
    }
    return {
      title: String(y),
      titleLabel: t("picker.chooseYear"),
      prev: t("picker.prevYear"),
      next: t("picker.nextYear"),
      body: html`<div class="dp-grid12">${cells}</div>`
    };
  }
  function yearsView(st2) {
    const y0 = st2.cursor.getFullYear() - st2.cursor.getFullYear() % 12;
    const sel = st2.value.date;
    const cells = [];
    for (let y = y0; y < y0 + 12; y++) {
      const picked = sel && sel.getFullYear() === y;
      cells.push(
        html`<button
        type="button"
        class="dp-m${picked ? " is-sel" : ""}${today().getFullYear() === y ? " is-today" : ""}"
        data-year="${y}"
        tabindex="${y === st2.cursor.getFullYear() ? "0" : "-1"}"
        aria-pressed="${String(Boolean(picked))}"
      >
        ${y}
      </button>`
      );
    }
    return {
      title: `${y0} \u2013 ${y0 + 11}`,
      titleLabel: "",
      prev: t("picker.prevYears"),
      next: t("picker.nextYears"),
      body: html`<div class="dp-grid12">${cells}</div>`
    };
  }
  function timeList(st2) {
    const { input } = st2;
    let step3 = Math.round((+input.step || 60) / 60);
    if (!(step3 >= 5)) step3 = 15;
    const lo = input.type === "time" ? mins(input.min) || 0 : 0;
    const hi = input.type === "time" && mins(input.max) !== null ? mins(input.max) : 24 * 60 - 1;
    const clock4 = fmt3({ hour: "numeric", minute: "2-digit" });
    const cur = st2.value.time;
    const items = [];
    for (let m = lo; m <= hi; m += step3) {
      const d = new Date(2e3, 0, 1, Math.floor(m / 60), m % 60);
      items.push(
        html`<button
        type="button"
        class="dp-t${cur === m ? " is-sel" : ""}"
        role="option"
        data-time="${hm(m)}"
        aria-selected="${String(cur === m)}"
        tabindex="-1"
      >
        ${clock4.format(d)}
      </button>`
      );
    }
    return html`<div class="dp-times" role="listbox" aria-label="${t("picker.time")}">${items}</div>`;
  }
  function draw2() {
    const st2 = open;
    if (!st2) return;
    const type = st2.input.type;
    const parts = [];
    if (type !== "time") {
      const v = st2.view === "years" ? yearsView(st2) : st2.view === "months" ? monthsView(st2) : daysView(st2);
      parts.push(
        html`<div class="dp-cal">
        <div class="dp-nav">
          <button type="button" class="ib dp-prev" aria-label="${v.prev}">${icon("chevron-left")}</button>
          ${v.titleLabel ? html`<button type="button" class="dp-title" aria-label="${v.title}, ${v.titleLabel}">${v.title}</button>` : html`<b class="dp-title">${v.title}</b>`}
          <button type="button" class="ib dp-next" aria-label="${v.next}">${icon("chevron-right")}</button>
        </div>
        ${v.body}
      </div>`
      );
    }
    if (type === "time" || type === "datetime-local") parts.push(timeList(st2));
    const foot = [];
    if (!st2.input.required) foot.push(html`<button type="button" class="btn btn-neutral btn-sm dp-clear">${t("picker.clear")}</button>`);
    const nowKey = { time: "picker.now", "datetime-local": "picker.now", month: "picker.thisMonth", week: "picker.thisWeek" }[type] || "picker.today";
    foot.push(html`<button type="button" class="btn btn-neutral btn-sm dp-now">${t(nowKey)}</button>`);
    if (type === "datetime-local") foot.push(html`<button type="button" class="btn btn-accent btn-sm dp-done">${t("picker.done")}</button>`);
    render(
      st2.pop,
      html`<div class="dp-body">${parts}</div>
      <div class="dp-foot">${foot}</div>`
    );
    const list = st2.pop.querySelector(".dp-times");
    if (list) {
      const pick4 = list.querySelector(".is-sel") || nearest(list, st2);
      if (pick4) {
        pick4.tabIndex = 0;
        scrollWithin(list, pick4, "center");
      }
    }
  }
  function nearest(list, st2) {
    if (st2.value.time !== null && st2.value.time !== void 0) return null;
    const n = /* @__PURE__ */ new Date();
    const now = n.getHours() * 60 + n.getMinutes();
    return [...list.children].find((b) => mins(b.dataset.time) >= now) || list.lastElementChild;
  }
  var phone = () => matchMedia("(max-width: 575.98px)").matches;
  function openPicker(input, { focus = false } = {}) {
    if (!input || input.disabled || input.readOnly || !TYPES.includes(input.type)) return;
    if (open && open.input === input) return;
    closePicker();
    const value = parse(input);
    const type = input.type;
    const base = value.date || (type === "time" ? null : today());
    const pop = document.createElement("div");
    pop.className = `dp-pop dp-${type}${phone() ? " is-sheet" : ""}`;
    pop.setAttribute("role", "dialog");
    const label2 = { time: "picker.chooseTime", month: "picker.chooseMonth", week: "picker.chooseWeek" }[type] || "picker.chooseDate";
    pop.setAttribute("aria-label", t(label2));
    host(input).append(pop);
    open = {
      input,
      pop,
      type,
      value,
      cursor: base,
      view: type === "month" ? "months" : "days",
      popper: null
    };
    input.setAttribute("aria-expanded", "true");
    draw2();
    if (!pop.classList.contains("is-sheet")) {
      open.popper = fieldPopper(anchor(input), pop);
    }
    requestAnimationFrame(() => pop.classList.add("show"));
    if (focus) focusCursor();
  }
  function closePicker({ refocus = false } = {}) {
    if (!open) return;
    const { input, pop, popper } = open;
    open = null;
    popper?.destroy();
    pop.remove();
    input.setAttribute("aria-expanded", "false");
    if (refocus) input.focus();
  }
  function focusCursor() {
    if (!open) return;
    const p = open.pop;
    const el = p.querySelector('.dp-cal [tabindex="0"]:not(:disabled)') || p.querySelector(".dp-cal .is-sel:not(:disabled)") || p.querySelector(".dp-cal button:not(:disabled):not(.dp-prev):not(.dp-next):not(.dp-title)") || p.querySelector('.dp-times [tabindex="0"]') || p.querySelector(".dp-times button");
    el?.focus({ preventScroll: true });
  }
  function pickDay(d) {
    const st2 = open;
    const { input } = st2;
    if (input.type === "week") {
      setValue(input, weekStr(d));
      closePicker({ refocus: true });
    } else if (input.type === "datetime-local") {
      const tm = st2.value.time ?? mins(input.min?.slice(11)) ?? 9 * 60;
      st2.value = { date: d, time: tm };
      st2.cursor = d;
      setValue(input, `${iso(d)}T${hm(tm)}`);
      draw2();
      st2.pop.querySelector(`[data-day="${iso(d)}"]`)?.focus();
    } else {
      setValue(input, iso(d));
      closePicker({ refocus: true });
    }
  }
  function pickTime(s) {
    const st2 = open;
    const { input } = st2;
    if (input.type === "time") {
      setValue(input, s);
      closePicker({ refocus: true });
      return;
    }
    const d = st2.value.date || st2.cursor;
    st2.value = { date: d, time: mins(s) };
    setValue(input, `${iso(d)}T${s}`);
    draw2();
    st2.pop.querySelector(`[data-time="${s}"]`)?.focus();
  }
  function onPopClick(e) {
    const st2 = open;
    if (!st2 || !st2.pop.contains(e.target)) return;
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const { input } = st2;
    if (b.dataset.day) {
      pickDay(day2(b.dataset.day));
    } else if (b.dataset.time) {
      pickTime(b.dataset.time);
    } else if (b.dataset.month) {
      const d = day2(`${b.dataset.month}-01`);
      if (input.type === "month") {
        setValue(input, b.dataset.month);
        closePicker({ refocus: true });
        return;
      }
      st2.cursor = new Date(d.getFullYear(), d.getMonth(), Math.min(st2.cursor.getDate(), 28));
      st2.view = "days";
      draw2();
      focusCursor();
    } else if (b.dataset.year) {
      st2.cursor = new Date(+b.dataset.year, st2.cursor.getMonth(), 1);
      st2.view = "months";
      draw2();
      focusCursor();
    } else if (b.classList.contains("dp-title")) {
      st2.view = st2.view === "days" ? "months" : "years";
      draw2();
      st2.pop.querySelector(".dp-title")?.focus();
    } else if (b.classList.contains("dp-prev") || b.classList.contains("dp-next")) {
      const dir = b.classList.contains("dp-prev") ? -1 : 1;
      const c = st2.cursor;
      st2.cursor = st2.view === "years" ? new Date(c.getFullYear() + dir * 12, c.getMonth(), 1) : st2.view === "months" ? new Date(c.getFullYear() + dir, c.getMonth(), 1) : addMonths(c, dir);
      draw2();
      st2.pop.querySelector(b.classList.contains("dp-prev") ? ".dp-prev" : ".dp-next")?.focus();
    } else if (b.classList.contains("dp-clear")) {
      setValue(input, "");
      closePicker({ refocus: true });
    } else if (b.classList.contains("dp-now")) {
      const n = /* @__PURE__ */ new Date();
      const v = {
        date: iso(n),
        time: hm(n.getHours() * 60 + n.getMinutes()),
        "datetime-local": `${iso(n)}T${hm(n.getHours() * 60 + n.getMinutes())}`,
        month: iso(n).slice(0, 7),
        week: weekStr(n)
      }[input.type];
      if (allowed(input, v)) setValue(input, v);
      closePicker({ refocus: true });
    } else if (b.classList.contains("dp-done")) {
      closePicker({ refocus: true });
    }
  }
  function onPopKey(e) {
    const st2 = open;
    if (!st2) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closePicker({ refocus: true });
      return;
    }
    const b = e.target.closest("button");
    if (!b) return;
    const rtl2 = getComputedStyle(st2.pop).direction === "rtl";
    const side = (k2) => rtl2 ? { ArrowLeft: "ArrowRight", ArrowRight: "ArrowLeft" }[k2] || k2 : k2;
    const k = side(e.key);
    if (b.dataset.time) {
      const list = [...st2.pop.querySelectorAll(".dp-t")];
      const i = list.indexOf(b);
      const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1, PageDown: i + 8, PageUp: i - 8 }[k];
      if (to === void 0) return;
      e.preventDefault();
      e.stopPropagation();
      const nb = list[Math.max(0, Math.min(list.length - 1, to))];
      b.tabIndex = -1;
      nb.tabIndex = 0;
      nb.focus({ preventScroll: true });
      scrollWithin(nb.closest(".dp-times"), nb);
      return;
    }
    if (b.dataset.day) {
      const d = day2(b.dataset.day);
      const wd = (d.getDay() - (st2.input.type === "week" ? 1 : firstDay()) + 7) % 7;
      const moves = {
        ArrowLeft: () => addDays(d, -1),
        ArrowRight: () => addDays(d, 1),
        ArrowUp: () => addDays(d, -7),
        ArrowDown: () => addDays(d, 7),
        Home: () => addDays(d, -wd),
        End: () => addDays(d, 6 - wd),
        PageUp: () => addMonths(d, e.shiftKey ? -12 : -1),
        PageDown: () => addMonths(d, e.shiftKey ? 12 : 1)
      };
      if (!moves[k]) return;
      e.preventDefault();
      e.stopPropagation();
      st2.cursor = moves[k]();
      draw2();
      focusCursor();
      return;
    }
    if (b.dataset.month || b.dataset.year) {
      const step3 = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[k];
      if (step3 === void 0) return;
      e.preventDefault();
      e.stopPropagation();
      const c = st2.cursor;
      st2.cursor = b.dataset.year ? new Date(c.getFullYear() + step3, c.getMonth(), 1) : addMonths(new Date(c.getFullYear(), c.getMonth(), 1), step3);
      draw2();
      focusCursor();
    }
  }
  function initPickers() {
    document.addEventListener("focusin", (e) => {
      const input = e.target.closest?.(SEL);
      if (input && !input.hasAttribute("aria-haspopup")) {
        input.setAttribute("aria-haspopup", "dialog");
        input.setAttribute("aria-expanded", "false");
      }
      if (open && e.target !== open.input && !open.pop.contains(e.target)) closePicker();
    });
    document.addEventListener("click", (e) => {
      const input = e.target.closest?.(SEL);
      if (input) {
        e.preventDefault();
        if (open && open.input === input) return;
        openPicker(input);
        return;
      }
      if (open && open.pop.contains(e.target)) {
        onPopClick(e);
        return;
      }
      if (open) closePicker();
    });
    document.addEventListener(
      "touchend",
      (e) => {
        const input = e.target.closest?.(SEL);
        if (!input || input.disabled || input.readOnly) return;
        e.preventDefault();
        openPicker(input, { focus: true });
      },
      { passive: false }
    );
    document.addEventListener(
      "keydown",
      (e) => {
        if (open && open.pop.contains(e.target)) {
          onPopKey(e);
          return;
        }
        const input = e.target.closest?.(SEL);
        if (!input) return;
        if (e.altKey && e.key === "ArrowDown" || e.key === "F4") {
          e.preventDefault();
          openPicker(input, { focus: true });
        } else if (e.key === "Escape" && open?.input === input) {
          e.preventDefault();
          e.stopPropagation();
          closePicker();
        } else if (e.key === "Tab" && open?.input === input && !e.shiftKey) {
          e.preventDefault();
          focusCursor();
        }
      },
      true
    );
    document.addEventListener("input", (e) => {
      if (!open || e.target !== open.input) return;
      open.value = parse(open.input);
      if (open.value.date) open.cursor = open.value.date;
      draw2();
    });
    document.addEventListener("ombri:lang", () => draw2());
    window.addEventListener("resize", () => {
      if (open && open.pop.classList.contains("is-sheet") !== phone()) closePicker();
    });
  }
  var picker = { open: (input) => openPicker(input, { focus: true }), close: () => closePicker() };

  // src/js/components/colorpicker.js
  var SEL2 = 'input[type="color"]:not([data-picker="native"])';
  var SWATCHES = [
    "#1e7a5f",
    "#0f766e",
    "#0369a1",
    "#2563eb",
    "#4f46e5",
    "#7c3aed",
    "#c026d3",
    "#db2777",
    "#dc2626",
    "#ea580c",
    "#ca8a04",
    "#65a30d",
    "#0f172a",
    "#475569",
    "#94a3b8",
    "#e2e8f0"
  ];
  var clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  var hex2 = (n) => Math.round(n).toString(16).padStart(2, "0");
  function toRgb(hex) {
    const m = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(String(hex).trim());
    if (!m) return null;
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  function toHsv([r, g, b]) {
    const [R, G, B] = [r / 255, g / 255, b / 255];
    const max = Math.max(R, G, B);
    const d = max - Math.min(R, G, B);
    let h = 0;
    if (d) h = max === R ? (G - B) / d % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
    return { h: (h * 60 + 360) % 360, s: max ? d / max : 0, v: max };
  }
  function toHex({ h, s, v }) {
    const f = (n) => {
      const k = (n + h / 60) % 6;
      return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
    };
    return `#${hex2(f(5) * 255)}${hex2(f(3) * 255)}${hex2(f(1) * 255)}`;
  }
  var host2 = panelHost;
  var anchor2 = (input) => input.getBoundingClientRect().width < 8 && input.closest("label") || input;
  var open2 = null;
  function emit(type) {
    open2.input.dispatchEvent(new Event(type, { bubbles: true }));
  }
  function set(hsv, { fire = "input", redraw: redraw2 = true } = {}) {
    open2.hsv = hsv;
    const hex = toHex(hsv);
    if (open2.input.value !== hex) {
      open2.input.value = hex;
      emit(fire);
    }
    if (redraw2) paint();
  }
  function paint() {
    const { pop, hsv } = open2;
    const hex = toHex(hsv);
    pop.style.setProperty("--cpk-hue", `hsl(${hsv.h} 100% 50%)`);
    pop.style.setProperty("--cpk-x", `${hsv.s * 100}%`);
    pop.style.setProperty("--cpk-y", `${(1 - hsv.v) * 100}%`);
    pop.style.setProperty("--cpk-h", `${hsv.h / 360 * 100}%`);
    pop.style.setProperty("--cpk-now", hex);
    const area2 = pop.querySelector(".cpk-area");
    area2.setAttribute(
      "aria-valuetext",
      `${t("colour.saturation")} ${Math.round(hsv.s * 100)}%, ${t("colour.brightness")} ${Math.round(hsv.v * 100)}%`
    );
    const hue = pop.querySelector(".cpk-hue");
    hue.setAttribute("aria-valuenow", String(Math.round(hsv.h)));
    const field = pop.querySelector(".cpk-hex");
    if (document.activeElement !== field) field.value = hex;
    pop.querySelectorAll(".cpk-sw").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c === hex)));
  }
  function draw3() {
    const drop = "EyeDropper" in window;
    render(
      open2.pop,
      html`<div
        class="cpk-area"
        role="slider"
        tabindex="0"
        aria-label="${t("colour.shade")}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
      >
        <span class="cpk-knob"></span>
      </div>
      <div class="cpk-row">
        <span class="cpk-now" aria-hidden="true"></span>
        <div class="cpk-hue" role="slider" tabindex="0" aria-label="${t("colour.hue")}" aria-valuemin="0" aria-valuemax="360">
          <span class="cpk-knob"></span>
        </div>
        ${drop ? html`<button type="button" class="ib cpk-drop" aria-label="${t("colour.fromScreen")}">${icon("pipette")}</button>` : ""}
      </div>
      <label class="cpk-hexrow"
        ><span>${t("colour.hex")}</span
        ><input type="text" class="form-control form-control-sm cpk-hex" spellcheck="false" autocomplete="off" maxlength="7"
      /></label>
      <div class="cpk-sws" role="group" aria-label="${t("colour.swatches")}">
        ${SWATCHES.map((c) => html`<button type="button" class="cpk-sw" data-c="${c}" aria-label="${c}" aria-pressed="false"></button>`)}
      </div>`
    );
    open2.pop.querySelectorAll(".cpk-sw").forEach((b) => b.style.setProperty("--sw", b.dataset.c));
    paint();
  }
  function drag(el, e, fn) {
    const r = el.getBoundingClientRect();
    const move2 = (ev) => fn(clamp((ev.clientX - r.left) / r.width, 0, 1), clamp((ev.clientY - r.top) / r.height, 0, 1));
    move2(e);
    el.setPointerCapture(e.pointerId);
    const up = () => {
      el.removeEventListener("pointermove", move2);
      el.removeEventListener("pointerup", up);
      emit("change");
    };
    el.addEventListener("pointermove", move2);
    el.addEventListener("pointerup", up);
  }
  var rtl = () => getComputedStyle(open2.pop).direction === "rtl";
  function openPicker2(input, { focus = false } = {}) {
    if (!input || input.disabled || open2 && open2.input === input) return;
    closePicker2();
    const pop = document.createElement("div");
    pop.className = "cpk-pop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", t("colour.choose"));
    host2(input).append(pop);
    open2 = { input, pop, hsv: toHsv(toRgb(input.value) || [0, 0, 0]), start: input.value, popper: null };
    input.setAttribute("aria-expanded", "true");
    draw3();
    open2.popper = fieldPopper(anchor2(input), pop);
    requestAnimationFrame(() => pop.classList.add("show"));
    pop.addEventListener("pointerdown", (e) => {
      const area2 = e.target.closest(".cpk-area");
      const hue = e.target.closest(".cpk-hue");
      if (area2) {
        e.preventDefault();
        area2.focus();
        drag(area2, e, (x, y) => set({ ...open2.hsv, s: x, v: 1 - y }));
      } else if (hue) {
        e.preventDefault();
        hue.focus();
        drag(hue, e, (x) => set({ ...open2.hsv, h: (rtl() ? 1 - x : x) * 359.9 }));
      }
    });
    pop.addEventListener("click", async (e) => {
      const sw = e.target.closest(".cpk-sw");
      if (sw) {
        set(toHsv(toRgb(sw.dataset.c)));
        emit("change");
        return;
      }
      if (e.target.closest(".cpk-drop")) {
        try {
          const { sRGBHex } = await new window.EyeDropper().open();
          if (open2) {
            set(toHsv(toRgb(sRGBHex)));
            emit("change");
          }
        } catch {
        }
      }
    });
    pop.addEventListener("input", (e) => {
      if (!e.target.classList.contains("cpk-hex")) return;
      e.stopPropagation();
      const rgb = toRgb(e.target.value);
      if (rgb) set(toHsv(rgb));
    });
    pop.addEventListener("change", (e) => {
      if (!e.target.classList.contains("cpk-hex")) return;
      e.stopPropagation();
      e.target.value = toHex(open2.hsv);
      emit("change");
    });
    pop.addEventListener("keydown", (e) => {
      const area2 = e.target.closest(".cpk-area");
      const hue = e.target.closest(".cpk-hue");
      if (!area2 && !hue) return;
      const big = e.shiftKey ? 10 : 1;
      let k = e.key;
      if (rtl() && (k === "ArrowLeft" || k === "ArrowRight")) k = k === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
      const h = { ...open2.hsv };
      if (area2) {
        if (k === "ArrowLeft") h.s = clamp(h.s - 0.01 * big, 0, 1);
        else if (k === "ArrowRight") h.s = clamp(h.s + 0.01 * big, 0, 1);
        else if (k === "ArrowUp") h.v = clamp(h.v + 0.01 * big, 0, 1);
        else if (k === "ArrowDown") h.v = clamp(h.v - 0.01 * big, 0, 1);
        else return;
      } else if (k === "ArrowLeft" || k === "ArrowDown") h.h = (h.h - big + 360) % 360;
      else if (k === "ArrowRight" || k === "ArrowUp") h.h = (h.h + big) % 360;
      else return;
      e.preventDefault();
      set(h, { fire: "input" });
    });
    pop.addEventListener("keyup", (e) => {
      if (e.key.startsWith("Arrow")) emit("change");
    });
    if (focus) pop.querySelector(".cpk-area").focus();
  }
  function closePicker2({ refocus = false } = {}) {
    if (!open2) return;
    const { input, pop, popper } = open2;
    open2 = null;
    popper?.destroy();
    pop.remove();
    input.setAttribute("aria-expanded", "false");
    if (refocus) input.focus();
  }
  function initColorPickers() {
    document.addEventListener("focusin", (e) => {
      const input = e.target.closest?.(SEL2);
      if (input && !input.hasAttribute("aria-haspopup")) {
        input.setAttribute("aria-haspopup", "dialog");
        input.setAttribute("aria-expanded", "false");
      }
      if (open2 && e.target !== open2.input && !open2.pop.contains(e.target)) closePicker2();
    });
    document.addEventListener("click", (e) => {
      const input = e.target.closest?.(SEL2);
      if (input) {
        e.preventDefault();
        if (open2 && open2.input === input) closePicker2();
        else openPicker2(input, { focus: e.detail === 0 });
        return;
      }
      if (open2 && !open2.pop.contains(e.target)) closePicker2();
    });
    document.addEventListener(
      "keydown",
      (e) => {
        if (!open2) {
          const input = e.target.closest?.(SEL2);
          if (input && e.altKey && e.key === "ArrowDown") {
            e.preventDefault();
            openPicker2(input, { focus: true });
          }
          return;
        }
        if (e.key === "Tab" && !e.shiftKey && e.target === open2.input) {
          e.preventDefault();
          open2.pop.querySelector(".cpk-area").focus();
          return;
        }
        if (e.key === "Escape" && (e.target === open2.input || open2.pop.contains(e.target))) {
          e.preventDefault();
          e.stopPropagation();
          closePicker2({ refocus: true });
        }
      },
      true
    );
    document.addEventListener("input", (e) => {
      if (open2 && e.target === open2.input && toHex(open2.hsv) !== e.target.value) {
        const rgb = toRgb(e.target.value);
        if (rgb) {
          open2.hsv = toHsv(rgb);
          paint();
        }
      }
    });
    document.addEventListener("ombri:lang", () => open2 && draw3());
  }
  var colorPicker = { open: (input) => openPicker2(input, { focus: true }), close: () => closePicker2() };

  // src/js/components/suggest.js
  var SEL3 = 'input[list]:not([data-picker="native"]), input[data-suggest-list]';
  var lists = 0;
  var open3 = null;
  function adopt(input) {
    if (input.dataset.suggestList) return;
    const id = input.getAttribute("list");
    input.dataset.suggestList = id;
    input.removeAttribute("list");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("autocomplete", "off");
  }
  function options(input, all) {
    const dl = document.getElementById(input.dataset.suggestList);
    if (!dl) return [];
    const q = all ? "" : input.value.trim().toLowerCase();
    const seen2 = /* @__PURE__ */ new Set();
    const out = [];
    [...dl.options].forEach((o) => {
      const v = o.value;
      if (!v || seen2.has(v) || o.disabled) return;
      seen2.add(v);
      const at = v.toLowerCase().indexOf(q);
      if (q && at < 0) return;
      if (q && v.toLowerCase() === q) return;
      out.push({ value: v, label: o.label && o.label !== v ? o.label : "", rank: at === 0 ? 0 : 1, at, len: q.length });
    });
    return out.sort((a, b) => a.rank - b.rank);
  }
  function close() {
    if (!open3) return;
    open3.popper?.destroy();
    open3.box.remove();
    open3.input.setAttribute("aria-expanded", "false");
    open3.input.removeAttribute("aria-activedescendant");
    open3 = null;
  }
  function mark(o) {
    const li = document.createElement("li");
    li.setAttribute("role", "option");
    li.className = "sg-o";
    li.dataset.value = o.value;
    const main = document.createElement("span");
    if (o.len) {
      const b = document.createElement("b");
      b.textContent = o.value.slice(o.at, o.at + o.len);
      main.append(o.value.slice(0, o.at), b, o.value.slice(o.at + o.len));
    } else {
      main.textContent = o.value;
    }
    li.append(main);
    if (o.label) {
      const small = document.createElement("small");
      small.textContent = o.label;
      li.append(small);
    }
    return li;
  }
  function show2(input, all = false) {
    const items = options(input, all);
    if (!items.length) {
      close();
      return;
    }
    if (!open3 || open3.input !== input) {
      close();
      const box = document.createElement("ul");
      box.className = "sg-pop";
      box.setAttribute("role", "listbox");
      box.id = `sg${++lists}`;
      const lab = input.labels?.[0];
      if (lab) box.setAttribute("aria-label", lab.textContent.trim());
      panelHost(input).append(box);
      input.setAttribute("aria-controls", box.id);
      input.setAttribute("aria-expanded", "true");
      open3 = { input, box, active: -1, items: [] };
      const ref = input.closest("[data-tags]") || input;
      open3.popper = fieldPopper(ref, box);
      box.style.setProperty("--sg-w", `${ref.offsetWidth}px`);
      box.addEventListener("pointerdown", (e) => e.preventDefault());
      box.addEventListener("click", (e) => {
        const li = e.target.closest(".sg-o");
        if (li) pick2(li.dataset.value);
      });
    }
    open3.items = items;
    open3.active = -1;
    open3.box.replaceChildren(
      ...items.map((o, i) => {
        const li = mark(o);
        li.id = `${open3.box.id}-${i}`;
        li.setAttribute("aria-selected", "false");
        return li;
      })
    );
    input.removeAttribute("aria-activedescendant");
    open3.popper.update();
  }
  function move(by) {
    const lis = [...open3.box.children];
    if (!lis.length) return;
    open3.active = open3.active < 0 ? by > 0 ? 0 : lis.length - 1 : (open3.active + by + lis.length) % lis.length;
    lis.forEach((li2, i) => li2.setAttribute("aria-selected", String(i === open3.active)));
    const li = lis[open3.active];
    open3.input.setAttribute("aria-activedescendant", li.id);
    scrollWithin(open3.box, li);
  }
  var picking = false;
  function pick2(value) {
    const { input } = open3;
    close();
    picking = true;
    input.value = value;
    input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertReplacementText", data: value }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    picking = false;
  }
  function initSuggest() {
    document.addEventListener("focusin", (e) => {
      const input = e.target.closest?.(SEL3);
      if (input) adopt(input);
      if (open3 && e.target !== open3.input) close();
    });
    document.addEventListener(
      "pointerdown",
      (e) => {
        const input = e.target.closest?.(SEL3);
        if (input) adopt(input);
      },
      true
    );
    document.addEventListener("click", (e) => {
      const input = e.target.closest?.(SEL3);
      if (input && document.activeElement === input && !open3) show2(input, !input.value);
      else if (open3 && !open3.box.contains(e.target) && e.target !== open3.input) close();
    });
    document.addEventListener("input", (e) => {
      if (picking) return;
      const input = e.target.closest?.(SEL3);
      if (!input) return;
      adopt(input);
      if (input.value.trim()) show2(input);
      else close();
    });
    document.addEventListener("focusout", (e) => {
      if (open3 && e.target === open3.input) close();
    });
    document.addEventListener(
      "keydown",
      (e) => {
        const input = e.target.closest?.(SEL3);
        if (!input) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          if (!open3 || open3.input !== input) {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              show2(input, true);
              if (open3) move(1);
            }
            return;
          }
          e.preventDefault();
          move(e.key === "ArrowDown" ? 1 : -1);
        } else if (e.key === "Enter" && open3?.input === input && open3.active >= 0) {
          e.preventDefault();
          e.stopPropagation();
          pick2(open3.items[open3.active].value);
        } else if (e.key === "Escape" && open3?.input === input) {
          e.preventDefault();
          e.stopPropagation();
          close();
        } else if (e.key === "Tab") {
          close();
        }
      },
      true
    );
  }

  // src/js/components/selectlist.js
  var SEL4 = ':is(select.form-select, .dt-filter select):not([multiple], [data-picker="native"])';
  var apple = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  var lists2 = 0;
  var open4 = null;
  var typed = "";
  var typedAt = 0;
  var needed = (select) => select?.matches?.(SEL4) && select.size <= 1 && !select.disabled && !CSS.supports("appearance", "base-select");
  function close2(refocus = false) {
    if (!open4) return;
    const { select, box, popper } = open4;
    open4 = null;
    popper.destroy();
    box.remove();
    select.setAttribute("aria-expanded", "false");
    if (refocus) select.focus({ preventScroll: true });
  }
  function rows(select, box) {
    const out = [];
    const row = (o) => {
      const li = document.createElement("li");
      li.className = "sg-o";
      li.setAttribute("role", "option");
      li.id = `${box.id}-${o.index}`;
      li.dataset.i = o.index;
      li.textContent = o.label || o.text;
      li.setAttribute("aria-selected", String(o.selected));
      if (o.disabled || o.parentElement.disabled) li.setAttribute("aria-disabled", "true");
      out.push(li);
      return li;
    };
    const items = [];
    [...select.children].forEach((el) => {
      if (el.tagName === "OPTION") items.push(row(el));
      else if (el.tagName === "HR") {
        const hr = document.createElement("li");
        hr.className = "sg-hr";
        hr.setAttribute("role", "separator");
        items.push(hr);
      } else if (el.tagName === "OPTGROUP") {
        const g = document.createElement("li");
        g.setAttribute("role", "group");
        const name = document.createElement("span");
        name.className = "sg-g";
        name.id = `${box.id}-g${items.length}`;
        name.textContent = el.label;
        g.setAttribute("aria-labelledby", name.id);
        const ul = document.createElement("ul");
        ul.setAttribute("role", "none");
        ul.append(...[...el.querySelectorAll("option")].map(row));
        g.append(name, ul);
        items.push(g);
      }
    });
    box.replaceChildren(...items);
    return out;
  }
  function activate(i, where = "nearest") {
    const r = open4.rows[i];
    if (!r) return;
    open4.rows[open4.active]?.classList.remove("is-active");
    open4.active = i;
    r.classList.add("is-active");
    open4.box.setAttribute("aria-activedescendant", r.id);
    scrollWithin(open4.box, r, where);
  }
  function step(i, by) {
    const n = open4.rows.length;
    let j = Math.max(0, Math.min(n - 1, i + by));
    const dir = by < 0 ? -1 : 1;
    while (j >= 0 && j < n && open4.rows[j].hasAttribute("aria-disabled")) j += dir;
    return j >= 0 && j < n ? j : open4.active;
  }
  function pick3(i) {
    const { select } = open4;
    const r = open4.rows[i];
    if (!r || r.hasAttribute("aria-disabled")) return;
    const changed = select.selectedIndex !== Number(r.dataset.i);
    select.selectedIndex = Number(r.dataset.i);
    close2(true);
    if (changed) {
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }
  function keys(e) {
    const k = e.key;
    const moves = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8 };
    if (k in moves) activate(step(open4.active, moves[k]));
    else if (k === "Home") activate(step(-1, 1));
    else if (k === "End") activate(step(open4.rows.length, -1));
    else if (k === "Enter" || k === " ") pick3(open4.active);
    else if (k === "Escape") {
      e.stopPropagation();
      close2(true);
    } else if (k === "Tab") {
      close2(true);
      return;
    } else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      typed = performance.now() - typedAt > 500 ? k.toLowerCase() : typed + k.toLowerCase();
      typedAt = performance.now();
      const n = open4.rows.length;
      const from = typed.length === 1 ? open4.active + 1 : open4.active;
      for (let s = 0; s < n; s++) {
        const r = open4.rows[(from + s) % n];
        if (!r.hasAttribute("aria-disabled") && r.textContent.trim().toLowerCase().startsWith(typed)) {
          activate((from + s) % n);
          break;
        }
      }
    } else return;
    e.preventDefault();
  }
  function show3(select) {
    close2();
    const box = document.createElement("ul");
    box.className = "sg-pop sel-pop";
    box.id = `sel${++lists2}`;
    box.tabIndex = -1;
    box.setAttribute("role", "listbox");
    const lab = select.labels?.[0]?.textContent.trim() || select.getAttribute("aria-label");
    if (lab) box.setAttribute("aria-label", lab);
    panelHost(select).append(box);
    box.style.setProperty("--sg-w", `${select.offsetWidth}px`);
    open4 = { select, box, popper: fieldPopper(select, box), rows: rows(select, box), active: -1 };
    select.setAttribute("aria-controls", box.id);
    select.setAttribute("aria-expanded", "true");
    const chosen = open4.rows.findIndex((r) => r.getAttribute("aria-selected") === "true");
    activate(chosen >= 0 ? chosen : step(-1, 1), "center");
    box.focus({ preventScroll: true });
    box.addEventListener("keydown", keys);
    box.addEventListener("pointerdown", (e) => e.preventDefault());
    box.addEventListener("click", (e) => {
      const r = e.target.closest(".sg-o");
      if (r) pick3(open4.rows.indexOf(r));
    });
    box.addEventListener("pointermove", (e) => {
      const r = e.target.closest(".sg-o");
      if (r && !r.hasAttribute("aria-disabled") && open4.rows.indexOf(r) !== open4.active) activate(open4.rows.indexOf(r));
    });
    box.addEventListener("focusout", (e) => {
      if (open4?.box === box && !box.contains(e.relatedTarget)) close2();
    });
  }
  function initSelectLists() {
    if (CSS.supports("appearance", "base-select")) return;
    document.addEventListener(
      "mousedown",
      (e) => {
        const select = e.target.closest?.("select");
        if (e.button !== 0 || !needed(select)) return;
        e.preventDefault();
        if (open4?.select === select) close2(true);
        else {
          select.focus({ preventScroll: true });
          show3(select);
        }
      },
      true
    );
    let tap = null;
    document.addEventListener(
      "touchstart",
      (e) => {
        const select = e.target.closest?.("select");
        tap = needed(select) && e.touches.length === 1 ? { select, x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
      },
      { capture: true, passive: true }
    );
    document.addEventListener(
      "touchend",
      (e) => {
        const t2 = tap;
        tap = null;
        const end2 = e.changedTouches[0];
        if (!t2 || e.target.closest?.("select") !== t2.select || Math.hypot(end2.clientX - t2.x, end2.clientY - t2.y) > 10) return;
        e.preventDefault();
        if (open4?.select === t2.select) close2(true);
        else {
          t2.select.focus({ preventScroll: true });
          show3(t2.select);
        }
      },
      { capture: true, passive: false }
    );
    document.addEventListener(
      "keydown",
      (e) => {
        const select = e.target.closest?.("select");
        if (!needed(select) || open4) return;
        const arrows = e.key === "ArrowDown" || e.key === "ArrowUp";
        if (e.key === " " || e.key === "F4" || arrows && (e.altKey || apple)) {
          e.preventDefault();
          show3(select);
        }
      },
      true
    );
  }

  // src/js/core/faces.js
  var SKIN = [
    ["oklch(0.88 0.04 70)", "oklch(0.8 0.05 62)"],
    ["oklch(0.8 0.06 60)", "oklch(0.72 0.07 54)"],
    ["oklch(0.7 0.08 55)", "oklch(0.62 0.08 50)"],
    ["oklch(0.58 0.08 50)", "oklch(0.5 0.07 46)"],
    ["oklch(0.45 0.06 45)", "oklch(0.38 0.05 42)"]
  ];
  var HAIR = [
    ["oklch(0.3 0.03 50)", "oklch(0.22 0.025 50)"],
    ["oklch(0.22 0.01 260)", "oklch(0.16 0.01 260)"],
    ["oklch(0.52 0.12 45)", "oklch(0.43 0.1 42)"],
    ["oklch(0.8 0.1 85)", "oklch(0.7 0.1 78)"],
    ["oklch(0.74 0.01 250)", "oklch(0.64 0.01 250)"],
    ["oklch(0.4 0.06 40)", "oklch(0.32 0.05 38)"]
  ];
  var FRONT = [
    "M20.5 27c-.6-9 5-15 11.5-15s12.4 6 11.5 15c-2.4-4.6-6.5-6.8-11.5-6.8S23 22.4 20.5 27z",
    "M20.5 29c-1-10 5-17 12-17 8 0 12.5 6 11.5 14-4-1-9-4-12-8-2 5-6 9-11.5 11z",
    "M20.5 27c-.6-9 5-15 11.5-15s12.4 6 11.5 15c-2.4-4.6-6.5-6.8-11.5-6.8S23 22.4 20.5 27z",
    "",
    "M21 26c2-7 6-10 11-10s9 3 11 10c-4-3-8-4-11-4s-7 1-11 4z",
    "M21.2 25c1-7 5.5-11 10.8-11s9.8 4 10.8 11c-3-3-7-4.3-10.8-4.3S24.2 22 21.2 25z"
  ];
  var FRONT_SHADE = [
    "M20.5 27c2.5-4.6 6.5-6.8 11.5-6.8s9.1 2.2 11.5 6.8c-.1-1.4-.4-2.7-.8-3.9-2.6-2.8-6.3-4.4-10.7-4.4s-8.1 1.6-10.7 4.4c-.4 1.2-.7 2.5-.8 3.9z",
    "M20.5 29c5.5-2 9.5-6 11.5-11 3 4 8 7 12 8v-2.6c-3.7-1.2-8.2-4-11-7.6-2.4 4.5-6.6 8.6-12.6 10.7z",
    "M20.5 27c2.5-4.6 6.5-6.8 11.5-6.8s9.1 2.2 11.5 6.8c-.1-1.4-.4-2.7-.8-3.9-2.6-2.8-6.3-4.4-10.7-4.4s-8.1 1.6-10.7 4.4c-.4 1.2-.7 2.5-.8 3.9z",
    "",
    "M21 26c4-3 8-4 11-4s7 1 11 4l-.8-2.3c-3.6-2.3-7.1-3.2-10.2-3.2s-6.6.9-10.2 3.2z",
    "M21.2 25c3-3 7-4.3 10.8-4.3s7.8 1.3 10.8 4.3l-.5-2.2c-3-2.6-6.6-3.7-10.3-3.7s-7.3 1.1-10.3 3.7z"
  ];
  var CURLS = [
    [22, 22, 5],
    [27, 16.5, 5.5],
    [34, 15.5, 5.5],
    [40, 19, 5],
    [43, 25, 4],
    [21, 28, 3.5]
  ];
  var hash = (s) => {
    let h = 2166136261;
    for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619);
    return h >>> 0;
  };
  function face(seed) {
    const h = hash(seed);
    const [skin, skinD] = SKIN[h % SKIN.length];
    const [hair, hairD] = HAIR[(h >>> 3) % HAIR.length];
    const style = (h >>> 6) % FRONT.length;
    const beard = style !== 4 && (h >>> 9) % 4 === 0;
    const parts = [];
    if (style === 4) {
      parts.push(
        `<path fill="${hairD}" d="M19 30c-1-11 5-18 13-18s14 7 13 18v16c-3 2-23 2-26 0z"/>`,
        `<path fill="${hair}" d="M19 30c-1-11 5-18 13-18s14 7 13 18v9c-3 2-23 2-26 0z"/>`
      );
    }
    parts.push(
      // clothes in the avatar's tone, with a shade at the collar and a light fold, as on the drawings
      '<path class="o" d="M8 64c1-12 11-19 24-19s23 7 24 19z"/>',
      '<path class="d" d="M24 46.6c2.4-.9 5.1-1.4 8-1.4s5.6.5 8 1.4L32 56z"/>',
      '<path class="l" opacity=".5" d="M14 64c1-6 3.5-10 7-12.6l1.5 1.4C19.8 55.4 18 59 17.3 64z"/>',
      `<rect fill="${skin}" x="27" y="35" width="10" height="13" rx="4"/>`,
      `<path fill="${skinD}" d="M27 38h10v4.5c-1.5 1.2-3.2 1.8-5 1.8s-3.5-.6-5-1.8z"/>`,
      `<circle fill="${skinD}" cx="20.6" cy="30.5" r="2.6"/><circle fill="${skinD}" cx="43.4" cy="30.5" r="2.6"/>`,
      `<ellipse fill="${skin}" cx="32" cy="29" rx="11.5" ry="12.5"/>`
    );
    if (beard) {
      parts.push(
        `<path fill="${hairD}" d="M21.5 31c.5 8 5 12.5 10.5 12.5S42 39 42.5 31c-2.5 3.5-6 4.5-10.5 4.5S24 34.5 21.5 31z"/>`,
        `<path fill="${skin}" d="M28.5 36.6q3.5 1.6 7 0q-1 2.2-3.5 2.2t-3.5-2.2z"/>`
      );
    }
    if (style === 3) parts.push(...CURLS.map(([x, y, r]) => `<circle fill="${hair}" cx="${x}" cy="${y}" r="${r}"/>`));
    else parts.push(`<path fill="${hair}" d="${FRONT[style]}"/>`, `<path fill="${hairD}" d="${FRONT_SHADE[style]}"/>`);
    if (style === 2) parts.push(`<circle fill="${hairD}" cx="32" cy="12" r="5.5"/><circle fill="${hair}" cx="32" cy="11" r="5"/>`);
    parts.push(
      '<circle class="k" cx="27.8" cy="30.5" r="1.5"/><circle class="k" cx="36.2" cy="30.5" r="1.5"/>',
      beard ? "" : '<path class="k" d="M28.6 35.2q3.4 2 6.8 0q-.6 2.6-3.4 2.6t-3.4-2.6z"/>'
    );
    return `<svg class="face pic" viewBox="9 8 46 46" aria-hidden="true" focusable="false">${parts.join("")}</svg>`;
  }
  var LETTERS = /^[A-Z]{1,3}$/;
  function convert(el) {
    if (el.dataset.face === "done" || el.classList.contains("av-initials")) return;
    const text = el.textContent.trim();
    if (!LETTERS.test(text) || el.children.length) return;
    el.dataset.face = "done";
    el.dataset.initials = text;
    render(el, html`${raw(face(el.dataset.seed || text))}<span class="visually-hidden">${text}</span>`);
  }
  function initFaces(scope = document) {
    const run = (root2) => {
      if (root2.matches?.(".av")) convert(root2);
      root2.querySelectorAll?.(".av").forEach(convert);
    };
    run(scope);
    if (scope !== document) return;
    new MutationObserver((list) => {
      for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) run(n);
    }).observe(document.body, { childList: true, subtree: true });
  }

  // src/js/core/toast.js
  function createToast(host3, className) {
    const el = document.createElement("div");
    el.className = className;
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    host3.appendChild(el);
    let timer = 0;
    let undoFn = null;
    function hide() {
      clearTimeout(timer);
      el.classList.remove("on");
      undoFn = null;
    }
    function show4(message, { undo = null, ms = undo ? 7e3 : 3400 } = {}) {
      clearTimeout(timer);
      undoFn = undo;
      render(el, html`<span>${message}</span>${undo ? html`<button type="button" data-toast-undo>${t("toast.undo")}</button>` : ""}`);
      el.classList.add("on");
      timer = setTimeout(hide, ms);
    }
    el.addEventListener("click", (e) => {
      if (!e.target.closest("[data-toast-undo]") || !undoFn) return;
      const fn = undoFn;
      hide();
      fn();
    });
    return Object.assign(show4, { hide, element: el });
  }

  // src/js/core/bidi.js
  var STRONG = /[A-Za-z\u00C0-\u024F\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
  var RIGHT_TO_LEFT = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
  var SKIP = "script, style, svg, code, pre, kbd, samp, input, textarea, select, option, [contenteditable], .top, .foot, [dir]:not(html)";
  var PHONE = /^\+\d[\d\s().-]{5,}$/;
  var ICON = ":scope > :is(svg, img, .ico, .av)";
  function english(roots) {
    const seen2 = /* @__PURE__ */ new Set();
    const found = [];
    roots.forEach((root2) => {
      const walker = document.createTreeWalker(root2, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement;
        if (!el || seen2.has(el) || !node.textContent.trim()) continue;
        seen2.add(el);
        if (el.classList.contains("bidi-ltr") || el.closest(SKIP) || el.querySelector(ICON)) continue;
        const text = el.textContent.trim();
        const first = text.match(STRONG);
        if (first ? !RIGHT_TO_LEFT.test(first[0]) : PHONE.test(text)) found.push(el);
      }
    });
    return found;
  }
  var ATOMIC = /^inline-(block|flex|grid)$/;
  function atomicRun(el) {
    if (!/^(block|inline|list-item)$/.test(getComputedStyle(el).display)) return false;
    return [...el.children].some((c) => ATOMIC.test(getComputedStyle(c).display));
  }
  function mark2(roots) {
    const found = english(roots);
    const start = found.map((el) => getComputedStyle(el).textAlign === "start");
    const run = found.map(atomicRun);
    found.forEach((el, i) => {
      el.classList.add("bidi-ltr");
      if (!STRONG.test(el.textContent)) el.classList.add("bidi-num");
      if (start[i]) el.classList.add("bidi-start");
      if (run[i]) el.classList.add("bidi-run");
    });
  }
  function initBidi({ settings: S }) {
    const root2 = document.documentElement;
    const scopes = () => $$('[data-content-lang="en"]');
    const rtl2 = () => root2.getAttribute("dir") === "rtl";
    let queued = [];
    let raf = 0;
    const observer = new MutationObserver((records) => {
      records.forEach((r) => {
        if (r.type === "characterData") queued.push(r.target.parentElement);
        r.addedNodes.forEach((n) => queued.push(n.nodeType === 1 ? n : n.parentElement));
      });
      if (!queued.length || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const added = [...new Set(queued)].filter((n) => n?.isConnected);
        queued = [];
        mark2(added.filter((n) => !added.some((o) => o !== n && o.contains(n))));
      });
    });
    const run = () => {
      observer.disconnect();
      if (!rtl2()) return;
      const all = scopes();
      mark2(all);
      all.forEach((scope) => observer.observe(scope, { childList: true, characterData: true, subtree: true }));
    };
    run();
    S.subscribe((s, changed) => {
      if (changed.includes("dir") || changed.includes("lang")) run();
    });
  }

  // src/js/core/scrollhint.js
  var HINTED = ".table-responsive, .dt-scroll, .app-chips, .app-tabs, [data-scroll-hint]";
  var seen = /* @__PURE__ */ new WeakSet();
  var sizes = null;
  function pinned(box) {
    const row = box.querySelector("tr");
    if (!row) return 0;
    const rtl2 = getComputedStyle(box).direction === "rtl";
    const edge = box.getBoundingClientRect();
    let w = 0;
    for (const cell of row.children) {
      const cs = getComputedStyle(cell);
      if (cs.position !== "sticky" || cs.insetInlineStart === "auto") continue;
      const r = cell.getBoundingClientRect();
      w = Math.max(w, rtl2 ? edge.right - r.left : r.right - edge.left);
    }
    return Math.round(w);
  }
  function markScroll(box) {
    const room = box.scrollWidth - box.clientWidth;
    if (room <= 1) {
      if (box.hasAttribute("data-more")) box.removeAttribute("data-more");
      return;
    }
    const at = Math.abs(box.scrollLeft);
    const more = [at > 1 && "start", at < room - 1 && "end"].filter(Boolean).join(" ");
    if (box.getAttribute("data-more") !== more) box.setAttribute("data-more", more);
  }
  function watch(box) {
    if (seen.has(box)) return;
    seen.add(box);
    sizes.observe(box);
    if (box.firstElementChild) sizes.observe(box.firstElementChild);
    measure(box);
  }
  function measure(box) {
    if (box.querySelector(".t-sticky, .dt-pin")) {
      const w = pinned(box);
      if (w) box.style.setProperty("--sh-pin", `${w}px`);
      else box.style.removeProperty("--sh-pin");
    }
    markScroll(box);
  }
  function fit(box) {
    const ok = box.matches(".app-chips") || box.children.length === 1;
    if (ok !== box.hasAttribute("data-sh")) box.toggleAttribute("data-sh", ok);
  }
  function scan(root2 = document) {
    const boxes = [...root2.matches?.(HINTED) ? [root2] : [], ...root2.querySelectorAll?.(HINTED) || []];
    boxes.forEach((box) => {
      fit(box);
      watch(box);
    });
  }
  function reveal(row) {
    const on = row.querySelector('[aria-pressed="true"], [aria-selected="true"], .active, .is-on');
    if (!on || row.scrollWidth <= row.clientWidth + 1) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = on.getBoundingClientRect();
    const b = row.getBoundingClientRect();
    const room = parseFloat(getComputedStyle(row).getPropertyValue("--sh-w")) || 32;
    let by = 0;
    if (r.left < b.left + room) by = r.left - b.left - room;
    else if (r.right > b.right - room) by = r.right - b.right + room;
    if (by) row.scrollBy({ left: by, behavior: calm ? "auto" : "smooth" });
  }
  function initScrollHints() {
    if (sizes) return;
    document.addEventListener("click", (e) => {
      const row = e.target.closest?.(".app-chips, .app-tabs");
      if (row) requestAnimationFrame(() => row.isConnected && reveal(row));
    });
    sizes = new ResizeObserver((entries) => {
      for (const { target } of entries) measure(target.matches(HINTED) ? target : target.parentElement);
    });
    document.addEventListener(
      "scroll",
      (e) => {
        if (e.target.matches?.(HINTED)) markScroll(e.target);
      },
      { capture: true, passive: true }
    );
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    }).observe(document.body, { childList: true, subtree: true });
    scan();
  }

  // src/js/components/customizer.js
  var SEEDS = [
    ["Jade", 165, "cookie"],
    ["Ocean", 240, "flower"],
    ["Iris", 290, "clover"],
    ["Rose", 355, "soft"],
    ["Coral", 35, "cookie"],
    ["Saffron", 80, "flower"]
  ];
  var pv = (scheme, mode = "full") => html`<span class="pv pv-${mode} pv-c-${scheme}" aria-hidden="true"
    ><i class="pv-s"><b></b><b></b><b></b></i><i class="pv-m"><b></b><b></b><b></b></i
  ></span>`;
  var pvScheme = (k) => k === "system" ? html`<span class="pv pv-split" aria-hidden="true">${pv("slate")}${pv("dark")}</span>` : pv(k);
  var TABS = [
    {
      id: "colour",
      groups: [
        {
          key: "scheme",
          kind: "cards",
          opts: [["slate"], ["white"], ["warm"], ["crimson"], ["dark"], ["system"]],
          hint: true,
          pv: pvScheme
        },
        {
          key: "light",
          kind: "seg",
          opts: [["slate"], ["white"], ["warm"], ["crimson"]],
          hint: true
        },
        {
          key: "shade",
          kind: "cards",
          cls: "cz-shades",
          opts: [["ink"], ["navy"], ["deep"], ["charcoal"], ["graphite"], ["black"], ["tinted"]],
          hint: true,
          pv: (k) => html`<span class="pvs pvs-${k}" aria-hidden="true"><i class="pvs-f"></i><i class="pvs-a"></i><i></i><i></i></span>`
        },
        { key: "seed", kind: "seed", hint: true }
      ]
    },
    {
      id: "layout",
      groups: [
        {
          key: "layout",
          kind: "cards",
          opts: [["vertical"], ["horizontal"], ["detached"]],
          hint: true,
          pv: (k) => pv("slate", { vertical: "full", horizontal: "hnav", detached: "detached" }[k])
        },
        {
          key: "sidebar",
          kind: "cards",
          opts: [["full"], ["rail"], ["hover"]],
          hint: true,
          pv: (k) => pv("slate", k)
        },
        {
          key: "nav",
          kind: "seg",
          opts: [
            ["solid", "layers"],
            ["glass", "sparkles"]
          ],
          hint: true
        },
        {
          key: "width",
          kind: "seg",
          opts: [["fluid"], ["boxed"]]
        },
        {
          key: "header",
          kind: "seg",
          opts: [["static"], ["sticky"]]
        },
        {
          key: "dir",
          kind: "seg",
          opts: [["ltr"], ["rtl"]],
          hint: true
        }
      ]
    },
    {
      id: "shape",
      groups: [
        {
          key: "density",
          kind: "seg",
          opts: [["compact"], ["default"], ["comfortable"]]
        },
        {
          key: "text",
          kind: "seg",
          opts: [
            ["small", "", raw('<span class="gl gl-s">Aa</span>')],
            ["default", "", raw('<span class="gl">Aa</span>')],
            ["large", "", raw('<span class="gl gl-l">Aa</span>')]
          ]
        },
        {
          key: "radius",
          kind: "seg",
          opts: [
            ["sharp", "", raw('<span class="cn cn-s"></span>')],
            ["default", "", raw('<span class="cn"></span>')],
            ["round", "", raw('<span class="cn cn-l"></span>')]
          ]
        },
        {
          key: "cards",
          kind: "seg",
          opts: [["flat"], ["outlined"], ["raised"]]
        },
        {
          key: "figures",
          kind: "seg",
          opts: [
            ["mono", "", raw('<span class="fg fg-m">1,284</span>')],
            ["sans", "", raw('<span class="fg">1,284</span>')]
          ]
        }
      ]
    },
    {
      id: "more",
      groups: [
        {
          key: "motion",
          kind: "seg",
          opts: [["system"], ["full"], ["reduced"]],
          hint: true
        },
        { kind: "data" },
        { kind: "api" }
      ]
    }
  ];
  var say = (key) => html`<span data-i18n="${key}">${t(key)}</span>`;
  var radio = (g, v, body) => html`<button type="button" role="radio" data-k="${g.key}" data-v="${v}" aria-checked="false" tabindex="-1">${body}</button>`;
  var FIXED = window.Ombri.settings.fixed || {};
  var fixedNote = (g) => {
    const v = g.key ? FIXED[g.key] : void 0;
    if (v === void 0) return "";
    const name = g.opts?.some((o) => o[0] === v) ? t(`cz.${g.key}.${v}`) : v;
    return html`<p class="cz-hint cz-fixed">${icon("pin")}${t("cz.fixedNote", { name })}</p>`;
  };
  var hint = (g) => html`${fixedNote(g)}${g.hint ? html`<p class="cz-hint" data-i18n="cz.${g.key}.hint">${t(`cz.${g.key}.hint`)}</p>` : ""}`;
  function group(g) {
    const id = `cz-l-${g.key || g.kind}`;
    if (g.kind === "seg") {
      return html`<div class="cz-g">
      <div class="cz-l" id="${id}">${say(`cz.${g.key}`)}</div>
      <div class="cz-seg cz-n-${g.opts.length}" role="radiogroup" aria-labelledby="${id}">
        ${g.opts.map(([v, ico, glyph]) => radio(g, v, html`${ico ? icon(ico) : ""}${glyph || ""}${say(`cz.${g.key}.${v}`)}`))}
      </div>
      ${hint(g)}
    </div>`;
    }
    if (g.kind === "cards") {
      return html`<div class="cz-g">
      <div class="cz-l" id="${id}">${say(`cz.${g.key}`)}</div>
      <div class="cz-cards cz-n-${g.opts.length}${g.cls ? ` ${g.cls}` : ""}" role="radiogroup" aria-labelledby="${id}">
        ${g.opts.map(([v]) => radio(g, v, html`${g.pv(v)}${say(`cz.${g.key}.${v}`)}`))}
      </div>
      ${hint(g)}
    </div>`;
    }
    if (g.kind === "seed") {
      return html`<div class="cz-g">
      <div class="cz-l"><span id="${id}" data-i18n="cz.seed">${t("cz.seed")}</span><small id="czSeedName"></small></div>
      <div class="cz-seeds" role="radiogroup" aria-labelledby="${id}">
        ${SEEDS.map(
        ([n, h, sh]) => html`<button
              type="button"
              role="radio"
              class="cz-sw"
              data-k="seed"
              data-v="${h}"
              aria-checked="false"
              tabindex="-1"
              aria-label="${t(`seed.${n.toLowerCase()}`)}"
              title="${t(`seed.${n.toLowerCase()}`)}"
              data-i18n-attr="aria-label:seed.${n.toLowerCase()};title:seed.${n.toLowerCase()}"
            >
              <span data-shape="${sh}" data-var-sw="${h}"></span>
            </button>`
      )}
      </div>
      <div class="cz-custom">
        <label class="cz-hue"
          ><span class="visually-hidden" data-i18n="cz.hue">${t("cz.hue")}</span><input type="range" id="czHue" min="0" max="359" step="1"
        /></label>
        <label class="cz-pick" title="${t("cz.pick")}" data-i18n-attr="title:cz.pick"
          >${icon("pipette")}<span class="visually-hidden" data-i18n="cz.pick">${t("cz.pick")}</span><input type="color" id="czPick"
        /></label>
      </div>
      ${hint(g)}
    </div>`;
    }
    if (g.kind === "data") {
      return html`<div class="cz-g">
      <div class="cz-l">${say("cz.yours")}</div>
      <p class="cz-hint cz-hint-top" id="czStore"></p>
      <div class="cz-acts">
        <button type="button" class="cz-btn" data-act="export">${icon("download")}${say("cz.export")}</button>
        <button type="button" class="cz-btn" data-act="import">${icon("upload")}${say("cz.import")}</button>
        <button type="button" class="cz-btn" data-act="copy">${icon("copy")}${say("cz.copy")}</button>
        <button type="button" class="cz-btn cz-danger" data-act="reset">${icon("rotate-ccw")}${say("cz.resetAll")}</button>
      </div>
      <input type="file" id="czFile" accept="application/json,.json" hidden />
      <details class="cz-paste">
        <summary>${icon("file-json")}${say("cz.paste")}</summary>
        <label class="visually-hidden" for="czJson" data-i18n="cz.json">${t("cz.json")}</label>
        <textarea id="czJson" rows="5" spellcheck="false" placeholder='{ "settings": { "density": "compact" } }'></textarea>
        <button type="button" class="cz-btn" data-act="paste" data-i18n="cz.applyPaste">${t("cz.applyPaste")}</button>
      </details>
    </div>`;
    }
    return html`<div class="cz-g">
    <div class="cz-l">${icon("code")}${say("cz.dev")}</div>
    <p class="cz-hint cz-hint-top">${say("cz.devText")} <code>ombri:settings</code></p>
    <pre class="cz-code" tabindex="0"><code>Ombri.settings.set('density', 'compact');
Ombri.settings.set({ scheme: 'dark', seed: 240 });
Ombri.settings.subscribe((s, changed) =&gt; { … });</code></pre>
  </div>`;
  }
  var toLin = (v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  var toGam = (v) => {
    const x = v <= 31308e-7 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, x)) * 255);
  };
  function hexToHue(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = toLin(n >> 16 & 255);
    const g = toLin(n >> 8 & 255);
    const b = toLin(n & 255);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return { hue: Math.round((Math.atan2(B, A) * 180 / Math.PI + 360) % 360), grey: Math.hypot(A, B) < 0.02 };
  }
  function hueToHex(h, L = 0.62, C = 0.15) {
    const a = C * Math.cos(h * Math.PI / 180);
    const b = C * Math.sin(h * Math.PI / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
    ];
    return `#${rgb.map((v) => toGam(v).toString(16).padStart(2, "0")).join("")}`;
  }
  var seedName = (h) => {
    const s = SEEDS.find((x) => x[1] === h);
    return `${s ? t(`seed.${s[0].toLowerCase()}`) : t("cz.custom")} \xB7 ${h}\xB0`;
  };
  function initCustomizer({ settings: S }) {
    const root2 = document.documentElement;
    const dlg2 = document.createElement("dialog");
    dlg2.className = "cz";
    dlg2.id = "cust";
    dlg2.setAttribute("aria-labelledby", "czTitle");
    render(
      dlg2,
      html`<div class="cz-in">
      <span class="cz-grab" aria-hidden="true"></span>
      <header class="cz-h">
        <span class="cz-mark" data-shape="flower" aria-hidden="true">${icon("sliders-horizontal")}</span>
        <div class="cz-t">
          <h2 id="czTitle" data-i18n="cz.title">${t("cz.title")}</h2>
          <p class="cz-save" id="czSave"></p>
        </div>
        <button
          type="button"
          class="cz-ib"
          data-act="reset"
          aria-label="${t("cz.resetLabel")}"
          title="${t("cz.resetLabel")}"
          data-i18n-attr="aria-label:cz.resetLabel;title:cz.resetLabel"
        >
          ${icon("rotate-ccw")}
        </button>
        <button type="button" class="cz-ib" data-act="close" aria-label="${t("cz.close")}" data-i18n-attr="aria-label:cz.close">
          ${icon("x")}
        </button>
      </header>
      <div class="cz-tabs" role="tablist" aria-label="${t("cz.sections")}" data-i18n-attr="aria-label:cz.sections">
        <span class="cz-ind" aria-hidden="true"></span>${TABS.map(
        (tab, i) => html`<button
              type="button"
              role="tab"
              id="cz-tab-${tab.id}"
              aria-controls="cz-p-${tab.id}"
              aria-selected="${String(i === 0)}"
              tabindex="${i === 0 ? 0 : -1}"
              data-i18n="cz.tab.${tab.id}"
            >
              ${t(`cz.tab.${tab.id}`)}
            </button>`
      )}
      </div>
      <div class="cz-body">
        ${TABS.map(
        (tab, i) => html`<div
              class="cz-p"
              role="tabpanel"
              id="cz-p-${tab.id}"
              aria-labelledby="cz-tab-${tab.id}"
              tabindex="0"
              ${raw(i ? "hidden" : "")}
            >
              ${tab.groups.map(group)}
            </div>`
      )}
      </div>
    </div>`
    );
    document.body.appendChild(dlg2);
    const hue = $("#czHue", dlg2);
    const pick4 = $("#czPick", dlg2);
    const saveEl = $("#czSave", dlg2);
    const tabs2 = $$('[role="tab"]', dlg2);
    const ind = $(".cz-ind", dlg2);
    const toast2 = createToast($(".cz-in", dlg2), "cz-toast");
    function sync() {
      const s = S.get();
      $$('[role="radiogroup"]', dlg2).forEach((grp) => {
        const btns = $$('[role="radio"]', grp);
        let on = null;
        btns.forEach((b) => {
          const yes = String(s[b.dataset.k]) === b.dataset.v;
          b.setAttribute("aria-checked", String(yes));
          if (yes) on = b;
        });
        btns.forEach((b) => {
          b.tabIndex = (on ? b === on : b === btns[0]) ? 0 : -1;
        });
      });
      if (document.activeElement !== hue) hue.value = s.seed;
      hue.setAttribute("aria-valuetext", seedName(s.seed));
      if (document.activeElement !== pick4) pick4.value = hueToHex(s.seed);
      $("#czSeedName", dlg2).textContent = seedName(s.seed);
      $("#czStore", dlg2).textContent = t(S.persistent ? "cz.store" : "cz.noStore");
    }
    const idle = () => {
      render(saveEl, html`<span>${t(S.persistent ? "cz.idle" : "cz.idleTab")}</span>`);
    };
    let savedT = 0;
    function saved(changed) {
      if (!changed || !changed.length || changed[0] === "system") return;
      clearTimeout(savedT);
      const what = t(`cz.${changed[0]}`);
      const vars = { what: what === `cz.${changed[0]}` ? changed[0] : what, n: changed.length - 1 };
      const line = t(S.persistent ? "cz.saved" : "cz.applied", vars) + (vars.n ? t("cz.andMore", vars) : "");
      render(saveEl, html`${icon("check")}<span>${line}</span>`);
      saveEl.classList.add("on");
      savedT = setTimeout(() => {
        saveEl.classList.remove("on");
        idle();
      }, 2400);
    }
    const moveInd = () => {
      const t2 = tabs2.find((x) => x.getAttribute("aria-selected") === "true");
      if (t2 && t2.offsetWidth) {
        ind.style.left = `${t2.offsetLeft}px`;
        ind.style.width = `${t2.offsetWidth}px`;
      }
    };
    function selectTab(t2, focus) {
      tabs2.forEach((x) => {
        const on = x === t2;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        $(`#${x.getAttribute("aria-controls")}`, dlg2).hidden = !on;
      });
      moveInd();
      t2.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reducedMotion() ? "auto" : "smooth" });
      if (focus) t2.focus({ focusVisible: focus !== "pointer" });
      $(".cz-body", dlg2).scrollTop = 0;
      try {
        sessionStorage.setItem("ombri.cz.tab", t2.id);
      } catch {
      }
      applyShapes(dlg2);
    }
    const rtl2 = () => root2.dir === "rtl";
    const step3 = (e) => {
      const back = rtl2() ? "ArrowRight" : "ArrowLeft";
      const fwd = rtl2() ? "ArrowLeft" : "ArrowRight";
      if (e.key === back || e.key === "ArrowUp") return -1;
      if (e.key === fwd || e.key === "ArrowDown") return 1;
      if (e.key === "Home") return -Infinity;
      if (e.key === "End") return Infinity;
      return 0;
    };
    const pickIndex = (d, i, n) => d === -Infinity ? 0 : d === Infinity ? n - 1 : (i + d + n) % n;
    $(".cz-tabs", dlg2).addEventListener("click", (e) => {
      const t2 = e.target.closest('[role="tab"]');
      if (t2) selectTab(t2);
    });
    $(".cz-tabs", dlg2).addEventListener("keydown", (e) => {
      const d = step3(e);
      if (!d) return;
      e.preventDefault();
      selectTab(tabs2[pickIndex(d, tabs2.indexOf(document.activeElement), tabs2.length)], true);
    });
    const typed2 = (k, v) => S.schema[k] && !S.schema[k].values ? Number(v) : v;
    let opener = null;
    function load2(text) {
      const prev = S.get();
      try {
        const { applied, ignored } = S.import(text);
        toast2(ignored.length ? t("cz.appliedSkipped", { n: applied, skipped: ignored.length }) : t("cz.appliedN", { n: applied }), {
          undo: () => restore(prev)
        });
      } catch (e) {
        toast2(e instanceof SyntaxError ? t("cz.badJson") : `${e.message} ${t("cz.nothingChanged")}`);
      }
    }
    function restore(prev) {
      S.set(prev);
      toast2(t("cz.restored"));
    }
    function close4() {
      if (!dlg2.open || dlg2.classList.contains("closing")) return;
      const done2 = () => {
        dlg2.classList.remove("closing");
        dlg2.close();
      };
      if (root2.dataset.motion === "reduced") done2();
      else {
        dlg2.classList.add("closing");
        setTimeout(done2, 170);
      }
    }
    async function act(name) {
      if (name === "close") return close4();
      if (name === "reset") {
        const prev = S.get();
        if (!S.reset().length) return toast2(t("cz.atDefaults"));
        return toast2(t("cz.resetDone"), { undo: () => restore(prev) });
      }
      if (name === "export") {
        const url = URL.createObjectURL(new Blob([S.export()], { type: "application/json" }));
        const a = Object.assign(document.createElement("a"), { href: url, download: "ombri-settings.json" });
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
        return toast2(t("cz.exported"));
      }
      if (name === "copy") {
        try {
          await navigator.clipboard.writeText(S.export());
          toast2(t("cz.copied"));
        } catch {
          const box = $("#czJson", dlg2);
          box.value = S.export();
          $(".cz-paste", dlg2).open = true;
          box.select();
          toast2(t("cz.copyBlocked"));
        }
        return void 0;
      }
      if (name === "import") return $("#czFile", dlg2).click();
      if (name === "paste") return load2($("#czJson", dlg2).value);
      return void 0;
    }
    dlg2.addEventListener("click", (e) => {
      const r = e.target.closest('[role="radio"]');
      if (r) {
        S.set(r.dataset.k, typed2(r.dataset.k, r.dataset.v));
        return;
      }
      const a = e.target.closest("[data-act]");
      if (a) act(a.dataset.act);
    });
    dlg2.addEventListener("keydown", (e) => {
      const r = e.target.closest('[role="radio"]');
      if (!r) return;
      const d = step3(e);
      if (!d) return;
      e.preventDefault();
      const all = $$('[role="radio"]', r.closest('[role="radiogroup"]'));
      const next = all[pickIndex(d, all.indexOf(r), all.length)];
      S.set(next.dataset.k, typed2(next.dataset.k, next.dataset.v));
      next.focus();
    });
    hue.addEventListener("input", () => S.set("seed", Number(hue.value)));
    pick4.addEventListener("input", () => {
      const { hue: h, grey } = hexToHue(pick4.value);
      S.set("seed", h);
      if (grey) toast2(t("cz.grey"));
    });
    $("#czFile", dlg2).addEventListener("change", (e) => {
      const f = e.target.files[0];
      e.target.value = "";
      if (!f) return;
      if (f.size > 64 * 1024) {
        toast2(t("cz.tooLarge"));
        return;
      }
      f.text().then(load2);
    });
    function open5(from, pointer) {
      if (dlg2.open) return;
      opener = from || document.activeElement;
      sync();
      idle();
      dlg2.classList.remove("closing");
      dlg2.showModal();
      let t2 = tabs2[0];
      try {
        t2 = tabs2.find((x) => x.id === sessionStorage.getItem("ombri.cz.tab")) || t2;
      } catch {
      }
      selectTab(t2, pointer ? "pointer" : true);
      $$("[data-customizer-open]").forEach((b) => b.setAttribute("aria-expanded", "true"));
    }
    dlg2.addEventListener("close", () => {
      $$("[data-customizer-open]").forEach((b) => b.setAttribute("aria-expanded", "false"));
      if (opener && opener.isConnected) opener.focus();
    });
    dlg2.addEventListener("cancel", (e) => {
      e.preventDefault();
      close4();
    });
    dlg2.addEventListener("mousedown", (e) => {
      if (e.target === dlg2) close4();
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-customizer-open]");
      if (b) open5(b, e.detail > 0);
    });
    S.subscribe((s, changed, source) => {
      sync();
      if (source === "storage") toast2(t("cz.otherTab"));
      else saved(changed);
      if (changed.includes("dir") || changed.includes("text") || changed.includes("density")) requestAnimationFrame(moveInd);
    });
    addEventListener("resize", () => {
      if (dlg2.open) moveInd();
    });
    document.addEventListener("ombri:lang", () => {
      sync();
      if (!saveEl.classList.contains("on")) idle();
      if (dlg2.open) requestAnimationFrame(moveInd);
    });
    return { open: open5, close: close4, element: dlg2 };
  }

  // src/js/components/command.js
  var ORDER = ["Recent", "Pages", "Actions", "Theme", "Orders", "Top pages", "Deals", "People", "Search"];
  var GROUP_WORDS = { Recent: "cmd.recent", Pages: "cmd.pages", Actions: "cmd.actions", Theme: "cmd.theme", Search: "cmd.search" };
  var groupName = (g) => GROUP_WORDS[g] ? t(GROUP_WORDS[g]) : g;
  var RECENT_KEY = "ombri.command.recent";
  var SEEDS2 = [
    ["Jade", 165],
    ["Ocean", 240],
    ["Iris", 290],
    ["Rose", 355],
    ["Coral", 35],
    ["Saffron", 80]
  ];
  var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var val = (v) => typeof v === "function" ? v() : v;
  function initCommand({ settings: S, customizer: customizer2 }) {
    const root2 = document.documentElement;
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    const items = [];
    function pages() {
      return $$(".side .nav-scroll .ni > a:not([data-soon])").map((a) => {
        const trail = [];
        let li = a.closest(".ni");
        while (li) {
          const own = li.querySelector(":scope > a .lbl, :scope > button .lbl");
          if (own) trail.unshift(own.textContent.trim());
          li = li.parentElement.closest(".ni");
        }
        const ico = a.closest(".nl > .ni")?.querySelector(":scope > a use, :scope > button use")?.getAttribute("href")?.slice(3) || "file-text";
        const deep = trail.length > 2;
        return {
          id: `page:${trail.join("/")}`,
          group: "Pages",
          label: deep ? trail.slice(-2).join(" \xB7 ") : trail[trail.length - 1],
          hint: trail.slice(0, deep ? -2 : -1).join(" \u203A "),
          icon: ico,
          keywords: trail.join(" "),
          run: () => a.click()
        };
      });
    }
    function builtins() {
      const list2 = [];
      const dark = () => S.resolved().scheme === "dark";
      list2.push({
        id: "act:theme",
        group: "Actions",
        label: () => dark() ? t("cmd.toLight") : t("cmd.toDark"),
        icon: () => dark() ? "sun" : "moon",
        keywords: "theme dark light mode scheme",
        run: () => S.toggleScheme()
      });
      list2.push({
        id: "act:sidebar",
        group: "Actions",
        label: () => S.get("sidebar") === "full" ? t("cmd.collapse") : t("cmd.expand"),
        icon: "panel-left",
        keywords: "sidebar rail collapse expand menu",
        run: () => S.set("sidebar", S.get("sidebar") === "full" ? "rail" : "full")
      });
      SEEDS2.forEach(
        ([n, h]) => list2.push({
          id: `seed:${h}`,
          group: "Theme",
          label: () => t("cmd.seed", { name: t(`seed.${n.toLowerCase()}`) }),
          icon: "palette",
          swatch: h,
          keywords: `colour color seed accent theme ${n}`,
          run: () => S.set("seed", h)
        })
      );
      ["compact", "default", "comfortable"].forEach(
        (v) => list2.push({
          id: `density:${v}`,
          group: "Theme",
          label: () => t("cmd.density", { name: t(`density.${v}`) }),
          icon: "layout-dashboard",
          keywords: "density spacing compact roomy",
          run: () => S.set("density", v)
        })
      );
      if (customizer2)
        list2.push({
          id: "act:customize",
          group: "Actions",
          label: () => t("cmd.customize"),
          icon: "sliders-horizontal",
          keywords: "settings customize theme layout",
          run: () => customizer2.open()
        });
      return list2;
    }
    const everywhere = $('.side .nav-scroll a[href$="search.html"]')?.getAttribute("href");
    function score(it, q) {
      if (!q) return 1;
      const label2 = val(it.label).toLowerCase();
      const hay = `${label2} ${(it.hint || "").toLowerCase()} ${(it.keywords || "").toLowerCase()}`;
      let s = 0;
      for (const w of q.toLowerCase().split(/\s+/).filter(Boolean)) {
        const start = new RegExp(`\\b${escapeRe(w)}`);
        if (label2.startsWith(w)) s += 30;
        else if (start.test(label2)) s += 20;
        else if (w.length > 2 && label2.includes(w)) s += 12;
        else if (start.test(hay) || w.length > 2 && hay.includes(w)) s += 5;
        else return 0;
      }
      return s;
    }
    function mark3(text, q) {
      const w = q && q.trim().split(/\s+/)[0];
      if (!w) return text;
      const lo = text.toLowerCase();
      const wl = w.toLowerCase();
      const ws = lo.search(new RegExp(`\\b${escapeRe(wl)}`));
      const i = ws >= 0 ? ws : wl.length > 2 ? lo.indexOf(wl) : -1;
      return i < 0 ? text : html`${text.slice(0, i)}<mark>${text.slice(i, i + w.length)}</mark>${text.slice(i + w.length)}`;
    }
    const recent = () => {
      try {
        return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
      } catch {
        return [];
      }
    };
    const remember = (id) => {
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify([id, ...recent().filter((x) => x !== id)].slice(0, 4)));
      } catch {
      }
    };
    const dlg2 = document.createElement("dialog");
    dlg2.className = "cmd";
    dlg2.setAttribute("aria-label", t("cmd.label"));
    dlg2.setAttribute("data-i18n-attr", "aria-label:cmd.label");
    render(
      dlg2,
      html`<div class="cmd-in">
      <div class="cmd-q">
        ${icon("search")}
        <input
          id="cmdInput"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdList"
          aria-autocomplete="list"
          autocomplete="off"
          spellcheck="false"
          placeholder="${t("cmd.placeholder")}"
          data-i18n-attr="placeholder:cmd.placeholder"
        />
        <kbd>esc</kbd>
      </div>
      <div class="cmd-list" id="cmdList" role="listbox" aria-label="${t("cmd.results")}" data-i18n-attr="aria-label:cmd.results"></div>
      <div class="cmd-f" aria-hidden="true">
        <span><kbd>${icon("arrow-up")}</kbd><kbd>${icon("arrow-down")}</kbd> <span data-i18n="cmd.toMove">${t("cmd.toMove")}</span></span
        ><span><kbd>${icon("corner-down-left")}</kbd> <span data-i18n="cmd.toOpen">${t("cmd.toOpen")}</span></span
        ><span><kbd>${mac ? "\u2318" : "Ctrl"}</kbd><kbd>K</kbd> <span data-i18n="cmd.anywhere">${t("cmd.anywhere")}</span></span>
      </div>
      <p class="visually-hidden" id="cmdLive" role="status" aria-live="polite"></p>
    </div>`
    );
    document.body.appendChild(dlg2);
    const input = $("#cmdInput", dlg2);
    const list = $("#cmdList", dlg2);
    const live2 = $("#cmdLive", dlg2);
    let shown = [];
    let active = 0;
    function setActive(i) {
      const opts = $$('[role="option"]', list);
      if (!opts.length) return;
      active = (i + opts.length) % opts.length;
      opts.forEach((o, k) => o.setAttribute("aria-selected", String(k === active)));
      input.setAttribute("aria-activedescendant", opts[active].id);
      opts[active].scrollIntoView({ block: "nearest" });
    }
    const option = (it, i, q) => html`<div class="cmd-o" role="option" id="cmd-o-${i}" data-i="${i}" aria-selected="false">
      ${it.swatch !== void 0 ? html`<span class="cmd-sw" data-var-sw="${it.swatch}"></span>` : html`<span class="cmd-i">${icon(val(it.icon) || "file-text")}</span>`}<span class="cmd-t">${mark3(val(it.label), q)}</span>${it.hint ? html`<span class="cmd-h">${it.hint}</span>` : ""}<span
        class="cmd-go"
        aria-hidden="true"
        >${icon("corner-down-left")}</span
      >
    </div>`;
    function draw4() {
      const q = input.value.trim();
      const all = [...builtins(), ...pages(), ...items];
      let rows2;
      if (!q) {
        const rec = recent().map((id) => all.find((x) => x.id === id)).filter(Boolean).map((x) => ({ ...x, group: "Recent" }));
        const ids = new Set(rec.map((x) => x.id));
        rows2 = [...rec, ...all.filter((x) => !ids.has(x.id) && (x.group === "Pages" || x.group === "Actions"))];
      } else {
        rows2 = all.map((x) => ({ x, s: score(x, q) })).filter((r) => r.s).sort((a, b) => b.s - a.s).map((r) => r.x);
      }
      const best = {};
      rows2.forEach((x) => {
        best[x.group] = Math.max(best[x.group] || 0, q ? score(x, q) : 0);
      });
      rows2.sort((a, b) => best[b.group] - best[a.group] || ORDER.indexOf(a.group) - ORDER.indexOf(b.group));
      shown = rows2.slice(0, 40);
      if (q && everywhere)
        shown.push({
          id: "act:search",
          group: "Search",
          label: t("cmd.searchAll", { q }),
          icon: "search",
          run: () => window.location.assign(`${everywhere}?q=${encodeURIComponent(q)}`)
        });
      if (!shown.length) {
        render(
          list,
          html`<div class="cmd-empty">
          <span class="cmd-empty-i" data-shape="flower">${icon("search-x")}</span><b>${t("cmd.noResultsFor", { q })}</b
          ><span>${t("cmd.noResultsTip")}</span>
        </div>`
        );
        input.removeAttribute("aria-activedescendant");
        live2.textContent = t("cmd.noResults");
        applyShapes(list);
        return;
      }
      const groups = [];
      shown.forEach((it, i) => {
        if (!groups.length || groups[groups.length - 1].name !== it.group) groups.push({ name: it.group, first: i, rows: [] });
        groups[groups.length - 1].rows.push(option(it, i, q));
      });
      render(
        list,
        html`${groups.map(
          (g) => html`<div role="group" aria-labelledby="cmd-g-${g.first}">
            <div class="cmd-g" id="cmd-g-${g.first}">${groupName(g.name)}</div>
            ${g.rows}
          </div>`
        )}`
      );
      live2.textContent = t("cmd.count", { n: shown.length });
      setActive(0);
    }
    let opener = null;
    let pending = null;
    function open5(q = "", from) {
      if (dlg2.open) {
        input.focus();
        return;
      }
      opener = from || document.activeElement;
      dlg2.classList.remove("closing");
      dlg2.showModal();
      input.value = q;
      draw4();
      input.focus();
      $$("[data-command-open]").forEach((b) => b.setAttribute("aria-expanded", "true"));
    }
    function close4(keepFocus) {
      if (!dlg2.open) return;
      if (keepFocus) opener = null;
      const done2 = () => {
        dlg2.classList.remove("closing");
        dlg2.close();
      };
      if (root2.dataset.motion === "reduced") done2();
      else {
        dlg2.classList.add("closing");
        setTimeout(done2, 140);
      }
    }
    function run(i) {
      const it = shown[i];
      if (!it) return;
      remember(it.id);
      pending = it;
      close4(true);
    }
    input.addEventListener("input", draw4);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(active + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(active - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        run(active);
      }
    });
    list.addEventListener("mousemove", (e) => {
      const o = e.target.closest('[role="option"]');
      if (o && Number(o.dataset.i) !== active) setActive(Number(o.dataset.i));
    });
    list.addEventListener("click", (e) => {
      const o = e.target.closest('[role="option"]');
      if (o) run(Number(o.dataset.i));
    });
    dlg2.addEventListener("close", () => {
      $$("[data-command-open]").forEach((b) => b.setAttribute("aria-expanded", "false"));
      if (pending) {
        const it = pending;
        pending = null;
        it.run();
      } else if (opener && opener.isConnected) opener.focus();
    });
    dlg2.addEventListener("cancel", (e) => {
      e.preventDefault();
      close4();
    });
    dlg2.addEventListener("mousedown", (e) => {
      if (e.target === dlg2) close4();
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-command-open]");
      if (b) open5("", b);
    });
    document.addEventListener("keydown", (e) => {
      const t2 = e.target;
      const typing = t2 && (/^(INPUT|TEXTAREA|SELECT)$/.test(t2.tagName) || t2.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dlg2.open) close4();
        else open5();
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey && !document.querySelector("dialog[open]")) {
        e.preventDefault();
        open5();
      }
    });
    $$("[data-command-open] .kbd-mod").forEach((k) => {
      k.textContent = mac ? "\u2318" : "Ctrl";
    });
    return {
      open: open5,
      close: close4,
      register: (arr) => {
        items.push(...arr);
        if (dlg2.open) draw4();
      }
    };
  }

  // src/js/components/forms.js
  var WAIT = 700;
  function clock(sec) {
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  }
  function passwordToggles(scope) {
    $$("[data-pw-toggle]", scope).forEach((btn) => {
      const input = document.getElementById(btn.dataset.pwToggle);
      if (!input) return;
      btn.addEventListener("click", () => {
        const show4 = input.type === "password";
        input.type = show4 ? "text" : "password";
        btn.setAttribute("aria-pressed", String(show4));
        btn.querySelector("use").setAttribute("href", show4 ? "#i-eye-off" : "#i-eye");
      });
    });
  }
  var SAY = [
    "Use 8 or more characters with letters, numbers and a symbol.",
    "Too short: use 8 or more characters.",
    "Weak: add numbers, capitals or a symbol.",
    "Fair: a little longer makes it stronger.",
    "Strong password."
  ];
  function passwordLevel(value) {
    if (!value) return 0;
    if (value.length < 8) return 1;
    const score = (value.length >= 12) + (/[a-z]/.test(value) && /[A-Z]/.test(value)) + /\d/.test(value) + /[^\w\s]/.test(value);
    return Math.min(4, Math.max(2, score + 1));
  }
  function passwordMeters(scope) {
    $$("[data-pw-meter]", scope).forEach((meter) => {
      const input = document.getElementById(meter.dataset.pwMeter);
      const say2 = $(".pw-say", meter);
      if (!input) return;
      const draw4 = () => {
        const level = passwordLevel(input.value);
        if (String(level) === meter.dataset.level) return;
        meter.dataset.level = String(level);
        say2.textContent = SAY[level];
      };
      input.addEventListener("input", draw4);
      draw4();
    });
  }
  function matches(scope) {
    $$("input[data-match]", scope).forEach((input) => {
      const other = document.getElementById(input.dataset.match);
      if (!other) return;
      const check = () => input.setCustomValidity(input.value && input.value !== other.value ? "mismatch" : "");
      input.addEventListener("input", check);
      other.addEventListener("input", check);
      check();
    });
  }
  function otps(scope) {
    $$("[data-otp]", scope).forEach((set2) => {
      const boxes = $$(".otp-i", set2);
      const form = set2.closest("form");
      const full2 = () => boxes.every((b) => /^\d$/.test(b.value));
      const fill = (from, digits2) => {
        let i = from;
        for (const d of digits2) {
          if (i >= boxes.length) break;
          boxes[i].value = d;
          i += 1;
        }
        boxes[Math.min(i, boxes.length - 1)].focus();
        if (full2() && form) form.requestSubmit();
      };
      boxes.forEach((box, i) => {
        box.addEventListener("focus", () => box.select());
        box.addEventListener("input", () => {
          const digits2 = box.value.replace(/\D/g, "");
          box.value = "";
          if (digits2) fill(i, digits2);
        });
        box.addEventListener("keydown", (e) => {
          if (e.key === "Backspace" && !box.value && i > 0) {
            e.preventDefault();
            boxes[i - 1].value = "";
            boxes[i - 1].focus();
          } else if (e.key === "ArrowLeft" && i > 0) {
            e.preventDefault();
            boxes[i - 1].focus();
          } else if (e.key === "ArrowRight" && i < boxes.length - 1) {
            e.preventDefault();
            boxes[i + 1].focus();
          }
        });
        box.addEventListener("paste", (e) => {
          const digits2 = (e.clipboardData?.getData("text") || "").replace(/\D/g, "");
          if (!digits2) return;
          e.preventDefault();
          fill(i, digits2);
        });
      });
    });
  }
  function resends(scope, toast2) {
    $$("[data-resend]", scope).forEach((btn) => {
      const label2 = btn.textContent;
      let left = 0;
      let timer = 0;
      btn.addEventListener("click", () => {
        if (left) return;
        toast2(btn.dataset.resendSay || "Sent again");
        left = Number(btn.dataset.resend) || 30;
        btn.setAttribute("aria-disabled", "true");
        const tick = () => {
          if (!left) {
            clearInterval(timer);
            btn.textContent = label2;
            btn.removeAttribute("aria-disabled");
            return;
          }
          btn.textContent = `Send again in ${clock(left)}`;
          left -= 1;
        };
        tick();
        timer = setInterval(tick, 1e3);
      });
    });
  }
  function labelOf(field) {
    const id = field.id || field.closest("fieldset")?.id;
    const lab = field.labels && field.labels[0] || id && document.querySelector(`label[for="${id}"]`);
    const legend = field.closest("fieldset")?.querySelector("legend");
    return (lab || legend)?.textContent.replace(/\s*\(optional\)/i, "").trim() || field.name;
  }
  function messageOf(field) {
    const ids = (field.getAttribute("aria-describedby") || "").split(" ");
    const fb = ids.map((id) => document.getElementById(id)).find((el) => el && el.classList.contains("invalid-feedback"));
    return fb ? fb.textContent.trim() : field.validationMessage;
  }
  function summarize(form, box) {
    const bad = [...form.elements].filter((f) => f.willValidate && !f.checkValidity());
    const seen2 = /* @__PURE__ */ new Set();
    const rows2 = bad.filter((f) => {
      const k = f.type === "radio" ? f.name : f.id || f.name;
      if (seen2.has(k)) return false;
      seen2.add(k);
      return true;
    });
    box.hidden = false;
    const title = box.querySelector(".form-sum-t-text") || box.querySelector(".form-sum-t");
    const list = box.querySelector("ul");
    title.textContent = rows2.length === 1 ? "1 thing needs fixing" : `${rows2.length} things need fixing`;
    list.replaceChildren(
      ...rows2.map((f) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#${f.id}`;
        a.textContent = `${labelOf(f)}: ${messageOf(f)}`;
        a.addEventListener("click", (e) => {
          e.preventDefault();
          f.focus();
        });
        li.append(a);
        return li;
      })
    );
    box.focus();
  }
  function live(form) {
    const mark3 = (f) => {
      if (!f.willValidate || f.type === "checkbox" || f.type === "radio") return;
      const ok = f.checkValidity();
      f.classList.toggle("is-invalid", !ok);
      f.classList.toggle("is-valid", ok && f.value !== "");
    };
    form.addEventListener("focusout", (e) => {
      if (e.target.matches("input, select, textarea") && (e.target.value || e.target.dataset.touched)) {
        e.target.dataset.touched = "1";
        mark3(e.target);
      }
    });
    form.addEventListener("input", (e) => {
      if (e.target.dataset.touched) mark3(e.target);
    });
    form.addEventListener("reset", () => {
      [...form.elements].forEach((f) => {
        f.classList.remove("is-valid", "is-invalid");
        delete f.dataset.touched;
      });
    });
  }
  var bubbled = false;
  var fbs = 0;
  function quietBubbles() {
    if (quietBubbles.done) return;
    quietBubbles.done = true;
    document.addEventListener(
      "invalid",
      (e) => {
        const f = e.target;
        if (f.form?.noValidate) return;
        e.preventDefault();
        let fb = (f.getAttribute("aria-describedby") || "").split(" ").map((id) => id && document.getElementById(id)).find((el) => el && el.classList.contains("invalid-feedback"));
        if (!fb) {
          fb = document.createElement("div");
          fb.className = "invalid-feedback";
          fb.id = f.id ? `${f.id}Msg` : `ombriMsg${++fbs}`;
          (f.closest(".input-group") || f).after(fb);
          f.setAttribute("aria-describedby", `${f.getAttribute("aria-describedby") || ""} ${fb.id}`.trim());
        }
        if (!fb.dataset.own) fb.textContent = f.validity.patternMismatch && f.title || f.validationMessage;
        f.classList.add("is-invalid");
        f.setAttribute("aria-invalid", "true");
        if (!bubbled) {
          bubbled = true;
          queueMicrotask(() => {
            bubbled = false;
          });
          f.focus();
        }
      },
      true
    );
    document.addEventListener("input", (e) => {
      const f = e.target;
      if (f.classList?.contains("is-invalid") && f.getAttribute("aria-invalid") === "true" && f.checkValidity?.()) {
        f.classList.remove("is-invalid");
        f.removeAttribute("aria-invalid");
      }
    });
  }
  function busy(btn, text) {
    const was = [...btn.childNodes];
    const spin = document.createElement("span");
    spin.className = "spinner-border spinner-border-sm";
    spin.setAttribute("aria-hidden", "true");
    const say2 = document.createElement("span");
    say2.textContent = text;
    btn.replaceChildren(spin, say2);
    btn.setAttribute("aria-busy", "true");
    return () => {
      btn.replaceChildren(...was);
      btn.removeAttribute("aria-busy");
    };
  }
  function validation(scope, toast2) {
    $$("form[data-validate]", scope).forEach((form) => {
      const summary = form.dataset.summary ? document.getElementById(form.dataset.summary) : null;
      if (form.hasAttribute("data-live")) live(form);
      form.addEventListener("reset", () => {
        form.classList.remove("was-validated");
        if (summary) summary.hidden = true;
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (form.querySelector('[aria-busy="true"]')) return;
        if (!form.checkValidity()) {
          form.classList.add("was-validated");
          if (summary) summarize(form, summary);
          else form.querySelector(":invalid:not(fieldset)")?.focus();
          return;
        }
        if (summary) summary.hidden = true;
        const btn = form.querySelector('[type="submit"]');
        const restore = form.dataset.busy && btn ? busy(btn, form.dataset.busy) : () => {
        };
        setTimeout(() => {
          const { next, done: done2, doneToast } = form.dataset;
          form.dispatchEvent(new CustomEvent("ombri:sent", { bubbles: true }));
          if (next) {
            location.href = next;
            return;
          }
          restore();
          if (form.hasAttribute("data-done-event")) {
            form.dispatchEvent(new CustomEvent("ombri:valid", { bubbles: true, detail: { submitter: e.submitter || null } }));
            return;
          }
          if (done2) {
            $$("[data-echo]").forEach((el) => {
              const field = form.elements.namedItem(el.dataset.echo);
              if (field?.value) el.textContent = field.value;
            });
            const panel = document.getElementById(done2);
            const box = form.closest(".auth-box");
            if (box) box.hidden = true;
            panel.hidden = false;
            $("h1, h2", panel)?.focus();
            return;
          }
          if (doneToast) toast2(doneToast);
          form.reset();
          form.classList.remove("was-validated");
          const dialog = form.closest(".modal");
          if (dialog) window.bootstrap.Modal.getOrCreateInstance(dialog).hide();
        }, WAIT);
      });
    });
  }
  function initForms({ toast: toast2, scope = document }) {
    passwordToggles(scope);
    passwordMeters(scope);
    matches(scope);
    otps(scope);
    resends(scope, toast2);
    validation(scope, toast2);
    quietBubbles();
  }

  // src/js/components/actions.js
  function initActions({ toast: toast2 }) {
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-history-back], [data-reload], [data-copy], [data-copy-text]");
      if (!el) return;
      if (el.hasAttribute("data-history-back")) {
        if (history.length > 1 && document.referrer) history.back();
        else location.href = "index.html";
      } else if (el.hasAttribute("data-reload")) {
        location.reload();
      } else {
        const text = el.hasAttribute("data-copy-text") ? el.dataset.copyText : document.getElementById(el.dataset.copy)?.textContent.trim() || "";
        const done2 = () => toast2(el.dataset.copySay || `Copied ${text}`);
        if (navigator.clipboard?.writeText)
          navigator.clipboard.writeText(text).then(done2, () => toast2("Copy didn\u2019t work here: select the text instead"));
        else toast2("Copy didn\u2019t work here: select the text instead");
      }
    });
  }

  // src/js/components/sortable.js
  var ITEM = ":scope > :not(template, [hidden])";
  function initSortable() {
    let say2 = $("#ombri-sort-say");
    if (!say2) {
      say2 = document.createElement("p");
      say2.id = "ombri-sort-say";
      say2.className = "visually-hidden";
      say2.setAttribute("aria-live", "polite");
      document.body.append(say2);
    }
    const listOf = (el) => el.closest("[data-sortable]");
    const items = (list) => $$(ITEM, list);
    const nameOf = (item) => item.dataset.sortName || item.textContent.trim().replace(/\s+/g, " ").slice(0, 60);
    const listName = (list) => list.dataset.sortLabel || list.getAttribute("aria-label") || "the list";
    const group3 = (list) => list.dataset.sortable ? $$(`[data-sortable="${CSS.escape(list.dataset.sortable)}"]`) : [list];
    const rtl2 = (el) => getComputedStyle(el).direction === "rtl";
    const done2 = (item, from, to) => {
      const index = items(to).indexOf(item);
      to.dispatchEvent(new CustomEvent("ombri:sort", { bubbles: true, detail: { item, from, to, index } }));
      say2.textContent = from === to ? `${nameOf(item)}: place ${index + 1} of ${items(to).length}` : `${nameOf(item)} moved to ${listName(to)}, place ${index + 1} of ${items(to).length}`;
    };
    const across = (list) => {
      const [a, b] = items(list);
      if (!a || !b) return false;
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      return Math.abs(ra.top - rb.top) < Math.min(ra.height, rb.height) / 2;
    };
    const refocus = (item) => ($("[data-sort-grip]", item) || item).focus();
    document.addEventListener("keydown", (e) => {
      const grip = e.target.closest?.("[data-sort-grip]");
      const item = grip && grip.parentElement && grip.closest("[data-sortable] > *");
      if (!item) return;
      const list = listOf(item);
      const all = items(list);
      const at = all.indexOf(item);
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        const to = at + (e.key === "ArrowUp" ? -1 : 1);
        if (to < 0 || to >= all.length) return;
        e.preventDefault();
        if (e.key === "ArrowUp") all[to].before(item);
        else all[to].after(item);
        refocus(item);
        done2(item, list, list);
      } else if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        const lists3 = group3(list);
        const next = lists3[lists3.indexOf(list) + (e.key === "ArrowRight" !== rtl2(list) ? 1 : -1)];
        if (!next) return;
        e.preventDefault();
        const there = items(next);
        const ref = there[Math.min(at, there.length)];
        if (ref) ref.before(item);
        else next.append(item);
        refocus(item);
        done2(item, list, next);
      }
    });
    document.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const grip = e.target.closest?.("[data-sort-grip]");
      let item = grip ? grip.closest("[data-sortable] > *") : null;
      if (!item) {
        const whole = e.target.closest("[data-sortable] > *");
        if (!whole || $("[data-sort-grip]", whole) || e.target.closest("button, a, input, select, textarea, label")) return;
        item = whole;
      }
      const from = listOf(item);
      const lists3 = group3(from);
      const start = { x: e.clientX, y: e.clientY };
      let lifted = false;
      const target = e.target;
      const lift = () => {
        lifted = true;
        item.classList.add("sort-held");
        document.documentElement.classList.add("sorting");
        lists3.forEach((l) => l.classList.add("sort-on"));
      };
      const move2 = (ev) => {
        if (!lifted) {
          if (Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 5) return;
          lift();
        }
        ev.preventDefault();
        const under = document.elementFromPoint(ev.clientX, ev.clientY);
        const list = under && lists3.find((l) => l.contains(under));
        if (list) {
          const others = items(list).filter((x) => x !== item);
          let best = null;
          let dist = Infinity;
          others.forEach((x) => {
            const r = x.getBoundingClientRect();
            const d = Math.hypot(ev.clientX - (r.left + r.width / 2), ev.clientY - (r.top + r.height / 2));
            if (d < dist) {
              dist = d;
              best = x;
            }
          });
          if (!best) list.append(item);
          else {
            const r = best.getBoundingClientRect();
            const inRow = across(list) && ev.clientY >= r.top && ev.clientY <= r.bottom;
            const after = inRow ? ev.clientX > r.left + r.width / 2 !== rtl2(list) : ev.clientY > r.top + r.height / 2;
            if (after) best.after(item);
            else best.before(item);
          }
        }
        if (ev.clientY < 40) window.scrollBy(0, -12);
        else if (ev.clientY > window.innerHeight - 40) window.scrollBy(0, 12);
      };
      const end2 = () => {
        document.removeEventListener("pointermove", move2);
        document.removeEventListener("pointerup", end2);
        document.removeEventListener("pointercancel", end2);
        if (!lifted) return;
        item.classList.remove("sort-held");
        document.documentElement.classList.remove("sorting");
        lists3.forEach((l) => l.classList.remove("sort-on"));
        const stop = (c) => {
          if (c.target === target || target.contains(c.target)) {
            c.preventDefault();
            c.stopPropagation();
          }
        };
        window.addEventListener("click", stop, true);
        setTimeout(() => window.removeEventListener("click", stop, true), 60);
        refocus(item);
        done2(item, from, listOf(item));
      };
      document.addEventListener("pointermove", move2, { passive: false });
      document.addEventListener("pointerup", end2);
      document.addEventListener("pointercancel", end2);
    });
  }

  // src/js/components/arrange.js
  var keyOf = (grid2) => `ombri.arrange.${grid2.dataset.arrange || grid2.id || "page"}`;
  var read = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  };
  var write = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  };
  function setUp(grid2, { toast: toast2 }) {
    const key = keyOf(grid2);
    const first = [...grid2.children];
    first.forEach((c, i) => {
      c.dataset.arrangeId = c.dataset.arrangeId || c.id || `w${i}`;
      if (!c.dataset.sortName)
        c.dataset.sortName = $("h2, h3", c)?.textContent.trim() || $("[aria-label]", c)?.getAttribute("aria-label") || `Card ${i + 1}`;
    });
    grid2.dataset.sortLabel = grid2.dataset.sortLabel || t("arrange.grid");
    const saved = read(key);
    if (Array.isArray(saved)) {
      const byId = new Map(first.map((c) => [c.dataset.arrangeId, c]));
      const placed = saved.map((id) => byId.get(id)).filter(Boolean);
      if (placed.length) [...placed, ...first.filter((c) => !placed.includes(c))].forEach((c) => grid2.append(c));
    }
    const help = document.createElement("p");
    help.className = "visually-hidden";
    help.id = `${grid2.id || "arr"}-help`;
    help.textContent = t("arrange.help");
    grid2.before(help);
    const sel = grid2.id ? `#${CSS.escape(grid2.id)}` : null;
    const toggles = sel ? $$(`[data-arrange-toggle="${sel}"]`) : [];
    const resets = sel ? $$(`[data-arrange-reset="${sel}"]`) : [];
    const on = () => grid2.classList.contains("is-arranging");
    const arrange = (yes) => {
      grid2.classList.toggle("is-arranging", yes);
      toggles.forEach((b) => {
        b.setAttribute("aria-pressed", String(yes));
        const label2 = $("[data-arrange-label]", b);
        if (label2) label2.textContent = t(yes ? "arrange.done" : "arrange.arrange");
      });
      resets.forEach((b) => {
        b.hidden = !yes;
      });
      if (yes) {
        grid2.dataset.sortable = "";
        [...grid2.children].forEach(
          (c) => c.prepend(
            html`<button
            type="button"
            class="arr-grip"
            data-sort-grip
            aria-label="${t("arrange.move", { name: c.dataset.sortName })}"
            aria-describedby="${help.id}"
          >
            ${icon("grip-horizontal")}
          </button>`
          )
        );
        $(".arr-grip", grid2)?.focus();
        toast2?.(t("arrange.hint"));
      } else {
        delete grid2.dataset.sortable;
        $$(":scope > * > .arr-grip", grid2).forEach((g) => g.remove());
      }
    };
    toggles.forEach((b) => b.addEventListener("click", () => arrange(!on())));
    resets.forEach(
      (b) => b.addEventListener("click", () => {
        first.forEach((c) => grid2.append(c));
        write(key, null);
        toast2?.(t("arrange.restored"));
      })
    );
    grid2.addEventListener("ombri:sort", (e) => {
      if (e.target !== grid2) return;
      write(
        key,
        [...grid2.children].map((c) => c.dataset.arrangeId)
      );
    });
    grid2.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && on() && e.target.closest(".arr-grip")) {
        arrange(false);
        toggles[0]?.focus();
      }
    });
  }
  function initArrange({ toast: toast2 } = {}) {
    $$("[data-arrange]").forEach((grid2) => setUp(grid2, { toast: toast2 }));
  }

  // src/js/components/tree.js
  function initTrees(scope = document) {
    $$("[data-tree]", scope).forEach((tree) => {
      if (tree.dataset.treeOn) return;
      tree.dataset.treeOn = "1";
      const check = tree.dataset.tree === "check";
      const rowOf = (li) => $(":scope > .tree-row", li);
      const kids = (li) => $$(':scope > [role="group"] > [role="treeitem"]', li);
      const visible = () => $$('[role="treeitem"]', tree).filter((li) => !li.parentElement.closest('[role="treeitem"][aria-expanded="false"]'));
      $$('[role="treeitem"]', tree).forEach((li) => {
        const row = rowOf(li);
        const folder = li.hasAttribute("aria-expanded");
        const arrow = document.createElement("span");
        arrow.className = folder ? "tree-arrow" : "tree-arrow tree-leaf";
        arrow.setAttribute("aria-hidden", "true");
        row.prepend(arrow);
        if (check) {
          if (!li.hasAttribute("aria-checked")) li.setAttribute("aria-checked", "false");
          const box = document.createElement("span");
          box.className = "tree-box";
          box.setAttribute("aria-hidden", "true");
          arrow.after(box);
        }
        li.tabIndex = -1;
      });
      const first = $('[role="treeitem"]', tree);
      if (first) first.tabIndex = 0;
      const focus = (li) => {
        $$('[role="treeitem"][tabindex="0"]', tree).forEach((x) => {
          x.tabIndex = -1;
        });
        li.tabIndex = 0;
        li.focus();
      };
      const toggle = (li, open5 = li.getAttribute("aria-expanded") !== "true") => {
        if (!li.hasAttribute("aria-expanded")) return;
        li.setAttribute("aria-expanded", String(open5));
        tree.dispatchEvent(new CustomEvent("ombri:tree", { bubbles: true, detail: { item: li, expanded: open5 } }));
      };
      const tick = (li, on) => {
        [li, ...$$('[role="treeitem"]', li)].forEach((x) => x.setAttribute("aria-checked", String(on)));
        let up = li.parentElement.closest('[role="treeitem"]');
        while (up) {
          const states = kids(up).map((k) => k.getAttribute("aria-checked"));
          up.setAttribute(
            "aria-checked",
            states.every((s) => s === "true") ? "true" : states.every((s) => s === "false") ? "false" : "mixed"
          );
          up = up.parentElement.closest('[role="treeitem"]');
        }
        tree.dispatchEvent(new CustomEvent("ombri:tree", { bubbles: true, detail: { item: li, checked: on } }));
      };
      tree.addEventListener("click", (e) => {
        const li = e.target.closest('[role="treeitem"]');
        if (!li || !tree.contains(li)) return;
        const row = rowOf(li);
        if (!row.contains(e.target)) return;
        focus(li);
        if (check && e.target.closest(".tree-box")) tick(li, li.getAttribute("aria-checked") !== "true");
        else if (li.hasAttribute("aria-expanded")) toggle(li);
        else if (check) tick(li, li.getAttribute("aria-checked") !== "true");
      });
      tree.addEventListener("keydown", (e) => {
        const li = e.target.closest('[role="treeitem"]');
        if (!li) return;
        const rows2 = visible();
        const at = rows2.indexOf(li);
        const ltr = getComputedStyle(tree).direction !== "rtl";
        const inward = ltr ? "ArrowRight" : "ArrowLeft";
        const outward = ltr ? "ArrowLeft" : "ArrowRight";
        const open5 = li.getAttribute("aria-expanded");
        let next = null;
        if (e.key === "ArrowDown") next = rows2[at + 1];
        else if (e.key === "ArrowUp") next = rows2[at - 1];
        else if (e.key === "Home") next = rows2[0];
        else if (e.key === "End") next = rows2[rows2.length - 1];
        else if (e.key === inward) {
          if (open5 === "false") toggle(li, true);
          else if (open5 === "true") next = kids(li)[0];
        } else if (e.key === outward) {
          if (open5 === "true") toggle(li, false);
          else next = li.parentElement.closest('[role="treeitem"]');
        } else if (e.key === "Enter") toggle(li);
        else if (e.key === " " && check) tick(li, li.getAttribute("aria-checked") !== "true");
        else return;
        e.preventDefault();
        if (next) focus(next);
      });
    });
  }

  // src/js/components/cards.js
  function initCards({ toast: toast2 }) {
    const titleOf = (card) => {
      const by = card.getAttribute("aria-labelledby");
      return (by && document.getElementById(by) || $("h2, h3", card))?.textContent.trim() || "Card";
    };
    const fire = (card, action) => card.dispatchEvent(new CustomEvent("ombri:card", { bubbles: true, detail: { action } }));
    const bodyOf = (card) => $(".card-fold", card) || null;
    let full2 = null;
    const setFull = (card, on, btn) => {
      card.classList.toggle("card-full", on);
      document.documentElement.classList.toggle("has-full-card", on);
      btn?.setAttribute("aria-pressed", String(on));
      if (btn) {
        btn.setAttribute("aria-label", on ? "Close full screen" : "Full screen");
        render(btn, icon(on ? "minimize-2" : "maximize-2"));
      }
      full2 = on ? card : null;
      (btn || card).focus?.();
    };
    document.addEventListener("click", async (e) => {
      const btn = e.target.closest(".card [data-card]");
      if (!btn) return;
      const card = btn.closest(".card");
      const name = titleOf(card);
      const act = btn.dataset.card;
      if (act === "collapse") {
        const open5 = btn.getAttribute("aria-expanded") !== "false";
        btn.setAttribute("aria-expanded", String(!open5));
        card.classList.toggle("card-folded", open5);
        const body = bodyOf(card);
        if (body) body.hidden = open5;
        fire(card, open5 ? "collapse" : "expand");
      } else if (act === "refresh") {
        if (btn.getAttribute("aria-busy") === "true") return;
        btn.setAttribute("aria-busy", "true");
        await loading(card, 900);
        btn.removeAttribute("aria-busy");
        toast2(`${name} is up to date`);
        fire(card, "refresh");
      } else if (act === "full") {
        setFull(card, !card.classList.contains("card-full"), btn);
        fire(card, card.classList.contains("card-full") ? "full" : "restore");
      } else if (act === "remove") {
        const slot = card.parentElement.matches('[class*="col"]') ? card.parentElement : card;
        const next = slot.nextElementSibling || slot.previousElementSibling;
        slot.hidden = true;
        fire(card, "remove");
        ($('button, a, [tabindex="0"]', next || document.body) || document.body).focus?.();
        toast2(`${name} removed`, {
          undo: () => {
            slot.hidden = false;
            $('[data-card="remove"]', card)?.focus();
          }
        });
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && full2) setFull(full2, false, $('[data-card="full"]', full2));
    });
    $$('.card [data-card="collapse"]').forEach((b) => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") || "true"));
  }

  // src/js/components/context.js
  function initContextMenus() {
    let open5 = null;
    const close4 = (refocus = true) => {
      if (!open5) return;
      open5.menu.classList.remove("show");
      open5.menu.hidden = true;
      if (refocus) open5.back?.focus();
      open5 = null;
    };
    const items = (menu) => $$('[role="menuitem"]:not(:disabled)', menu);
    const show4 = (area2, item, x, y, back) => {
      close4(false);
      const menu = document.getElementById(area2.dataset.contextMenu);
      if (!menu) return;
      if (menu.parentElement !== document.body) document.body.append(menu);
      const head = $(".ctx-for", menu);
      if (head) head.textContent = item ? item.dataset.contextName || item.textContent.trim().replace(/\s+/g, " ") : "";
      menu.hidden = false;
      menu.classList.add("show");
      const w = menu.offsetWidth;
      const h = menu.offsetHeight;
      menu.style.setProperty("--mx", `${Math.max(8, Math.min(x, innerWidth - w - 8))}px`);
      menu.style.setProperty("--my", `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`);
      open5 = { menu, area: area2, item, back };
      items(menu)[0]?.focus();
    };
    document.addEventListener("contextmenu", (e) => {
      const area2 = e.target.closest("[data-context-menu]");
      if (!area2) return;
      e.preventDefault();
      const item = e.target.closest("[data-context-item]");
      show4(area2, item, e.clientX, e.clientY, item || area2);
    });
    window.addEventListener(
      "keydown",
      (e) => {
        if (!open5) return;
        const list = items(open5.menu);
        const at = list.indexOf(document.activeElement);
        let handled = true;
        if (e.key === "Escape" || e.key === "Tab") close4();
        else if (e.key === "ArrowDown" || e.key === "ArrowUp")
          list[(at + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length]?.focus();
        else if (e.key === "Home" || e.key === "End") list[e.key === "Home" ? 0 : list.length - 1]?.focus();
        else handled = false;
        if (handled) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );
    document.addEventListener("keydown", (e) => {
      if (open5) return;
      if (!(e.key === "ContextMenu" || e.shiftKey && e.key === "F10")) return;
      const area2 = e.target.closest?.("[data-context-menu]");
      if (!area2) return;
      e.preventDefault();
      const item = e.target.closest("[data-context-item]");
      const r = (item || e.target).getBoundingClientRect();
      show4(area2, item, r.left + 12, r.bottom - 4, e.target);
    });
    document.addEventListener("click", (e) => {
      if (!open5) return;
      const pick4 = e.target.closest('[role="menuitem"]');
      if (pick4 && open5.menu.contains(pick4)) {
        const { area: area2, item } = open5;
        close4();
        area2.dispatchEvent(new CustomEvent("ombri:context", { bubbles: true, detail: { action: pick4.dataset.ctx, item } }));
      } else if (!open5.menu.contains(e.target)) close4(false);
    });
    addEventListener("scroll", () => close4(false), { passive: true });
    addEventListener("resize", () => close4(false));
  }

  // src/js/components/repeater.js
  function initRepeaters({ toast: toast2 }) {
    $$("[data-repeater]").forEach((rep) => {
      const list = $(".rep-list", rep);
      const tpl = $("template", rep);
      const add3 = $("[data-repeater-add]", rep);
      const min = Number(rep.dataset.repeaterMin || 0);
      const max = Number(rep.dataset.repeaterMax || 50);
      const noun = rep.dataset.repeaterName || "Group";
      const groups = () => $$(":scope > li", list);
      const renumber = () => {
        groups().forEach((li, k) => {
          const n = String(k + 1);
          li.dataset.n = n;
          $$("[data-rep-id], [data-rep-for], [data-rep-name], [data-rep-text]", li).forEach((el) => {
            if (el.dataset.repId) el.id = el.dataset.repId.replace(/__n__/g, n);
            if (el.dataset.repFor) el.htmlFor = el.dataset.repFor.replace(/__n__/g, n);
            if (el.dataset.repName) el.name = el.dataset.repName.replace(/__n__/g, n);
            if (el.dataset.repText) el.textContent = el.dataset.repText.replace(/__n__/g, n);
          });
          $$("[data-rep-label]", li).forEach((el) => el.setAttribute("aria-label", el.dataset.repLabel.replace(/__n__/g, n)));
        });
        const count = groups().length;
        add3.disabled = count >= max;
        $$("[data-repeater-remove]", list).forEach((b) => {
          b.disabled = count <= min;
        });
        $$("[data-repeater-up]", list).forEach((b, k) => {
          b.disabled = k === 0;
        });
        $$("[data-repeater-down]", list).forEach((b, k) => {
          b.disabled = k === count - 1;
        });
        rep.dispatchEvent(new CustomEvent("ombri:repeater", { bubbles: true, detail: { count } }));
      };
      const fresh = () => {
        const li = document.createElement("li");
        li.className = "rep-item";
        li.append(tpl.content.cloneNode(true));
        $$("[id], [for], [name], [aria-label], .rep-n", li).forEach((el) => {
          if (el.id?.includes("__n__")) el.dataset.repId = el.id;
          if (el.htmlFor?.includes("__n__")) el.dataset.repFor = el.htmlFor;
          if (el.getAttribute("name")?.includes("__n__")) el.dataset.repName = el.getAttribute("name");
          if (el.getAttribute("aria-label")?.includes("__n__")) el.dataset.repLabel = el.getAttribute("aria-label");
          if (el.classList.contains("rep-n")) el.dataset.repText = el.textContent;
        });
        return li;
      };
      const addGroup = (focus) => {
        if (groups().length >= max) return;
        const li = fresh();
        list.append(li);
        renumber();
        window.Ombri?.enhance?.(li);
        if (focus) $("input, select, textarea", li)?.focus();
      };
      const keep = (li, pressed, other) => {
        const b = $(pressed, li);
        (b.disabled ? $(other, li) : b)?.focus();
      };
      for (let k = 0; k < Math.max(min, 1); k++) addGroup(false);
      add3.addEventListener("click", () => {
        addGroup(true);
        if (groups().length >= max) toast2(`That's the most: ${max} ${noun.toLowerCase()}s`);
      });
      list.addEventListener("click", (e) => {
        const li = e.target.closest(".rep-item");
        if (!li) return;
        if (e.target.closest("[data-repeater-remove]")) {
          const next = li.nextElementSibling || li.previousElementSibling;
          li.remove();
          renumber();
          $("input, select, textarea", next || rep)?.focus();
          toast2(`${noun} removed`);
        } else if (e.target.closest("[data-repeater-up]") && li.previousElementSibling) {
          li.previousElementSibling.before(li);
          renumber();
          keep(li, "[data-repeater-up]", "[data-repeater-down]");
        } else if (e.target.closest("[data-repeater-down]") && li.nextElementSibling) {
          li.nextElementSibling.after(li);
          renumber();
          keep(li, "[data-repeater-down]", "[data-repeater-up]");
        }
      });
    });
  }

  // src/js/components/signature.js
  function initSignatures() {
    $$("[data-signature]").forEach((box) => {
      const pad2 = $(".sig-pad", box);
      const out = $('input[type="hidden"]', box);
      const typed2 = $(".sig-typed", box);
      const typeField = $(".sig-type input", box);
      const ctx = pad2.getContext("2d");
      const strokes = [];
      let current2 = null;
      const ink = () => getComputedStyle(box).getPropertyValue("--sig-ink").trim() || getComputedStyle(box).color;
      const fit2 = () => {
        const r = pad2.getBoundingClientRect();
        const dpr = devicePixelRatio || 1;
        pad2.width = Math.round(r.width * dpr);
        pad2.height = Math.round(r.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paint2();
      };
      function paint2() {
        const r = pad2.getBoundingClientRect();
        ctx.clearRect(0, 0, r.width, r.height);
        ctx.strokeStyle = ink();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        strokes.forEach((s) => {
          for (let k = 1; k < s.length; k++) {
            const a = s[k - 1];
            const b = s[k];
            ctx.lineWidth = 1.2 + 2.6 * b.p;
            ctx.beginPath();
            ctx.moveTo(a.x * r.width, a.y * r.height);
            ctx.lineTo(b.x * r.width, b.y * r.height);
            ctx.stroke();
          }
        });
      }
      const changed = () => {
        const empty3 = !strokes.length && !(typeField && typeField.value.trim() && box.classList.contains("is-typing"));
        box.classList.toggle("is-empty", empty3);
        if (box.classList.contains("is-typing")) out.value = typeField.value.trim() ? `typed:${typeField.value.trim()}` : "";
        else out.value = strokes.length ? pad2.toDataURL("image/png") : "";
        box.dispatchEvent(
          new CustomEvent("ombri:signature", { bubbles: true, detail: { empty: empty3, typed: box.classList.contains("is-typing") } })
        );
      };
      const at = (e) => {
        const r = pad2.getBoundingClientRect();
        return {
          x: (e.clientX - r.left) / r.width,
          y: (e.clientY - r.top) / r.height,
          p: e.pressure && e.pointerType === "pen" ? e.pressure : 0.5
        };
      };
      pad2.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        pad2.setPointerCapture(e.pointerId);
        current2 = [at(e)];
        strokes.push(current2);
      });
      pad2.addEventListener("pointermove", (e) => {
        if (!current2) return;
        const points = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        points.forEach((pt) => current2.push(at(pt)));
        paint2();
      });
      const end2 = () => {
        if (!current2) return;
        if (current2.length === 1) current2.push({ ...current2[0], x: current2[0].x + 2e-3 });
        current2 = null;
        paint2();
        changed();
      };
      pad2.addEventListener("pointerup", end2);
      pad2.addEventListener("pointercancel", end2);
      box.addEventListener("click", (e) => {
        const b = e.target.closest("[data-sig]");
        if (!b) return;
        if (b.dataset.sig === "undo") strokes.pop();
        else if (b.dataset.sig === "clear") {
          strokes.length = 0;
          if (typeField) typeField.value = "";
          if (typed2) typed2.textContent = "";
        } else if (b.dataset.sig === "type") {
          const on = !box.classList.contains("is-typing");
          box.classList.toggle("is-typing", on);
          b.setAttribute("aria-pressed", String(on));
          if (on) typeField?.focus();
          else pad2.focus();
        }
        paint2();
        changed();
      });
      typeField?.addEventListener("input", () => {
        typed2.textContent = typeField.value;
        changed();
      });
      if ("ResizeObserver" in window) new ResizeObserver(fit2).observe(pad2);
      else fit2();
      new MutationObserver(paint2).observe(document.documentElement, { attributes: true, attributeFilter: ["data-scheme", "data-bs-theme"] });
      changed();
    });
  }

  // src/js/components/lightbox.js
  var dlg = null;
  var state = { set: [], at: 0, zoom: 1, x: 0, y: 0, back: null };
  function build2() {
    dlg = html`<dialog class="lbx" aria-labelledby="lbxCap">
    <div class="lbx-top">
      <span class="lbx-n" id="lbxN"></span>
      <p class="lbx-cap" id="lbxCap"></p>
      <button type="button" class="lbx-b" data-lbx="zoom" aria-pressed="false" aria-label="Zoom in">${icon("zoom-in", "")}</button>
      <a class="lbx-b" data-lbx="save" download aria-label="Download" hidden>${icon("download", "")}</a>
      <button type="button" class="lbx-b" data-lbx="close" aria-label="Close">${icon("x", "")}</button>
    </div>
    <div class="lbx-stage" id="lbxStage">
      <button type="button" class="lbx-b lbx-go lbx-prev" data-lbx="prev" aria-label="Previous picture">${icon("chevron-left", "")}</button>
      <div class="lbx-view"><div class="lbx-media" id="lbxMedia"></div></div>
      <button type="button" class="lbx-b lbx-go lbx-next" data-lbx="next" aria-label="Next picture">${icon("chevron-right", "")}</button>
    </div>
    <div class="lbx-thumbs" id="lbxThumbs" role="group" aria-label="All pictures"></div>
    <p class="visually-hidden" aria-live="polite" id="lbxSay"></p>
  </dialog>`.firstElementChild;
    document.body.append(dlg);
    dlg.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lbx]");
      if (b) {
        const k = b.dataset.lbx;
        if (k === "close") close3();
        else if (k === "prev") go(state.at - 1);
        else if (k === "next") go(state.at + 1);
        else if (k === "zoom") zoom(state.zoom > 1 ? 1 : 2);
        return;
      }
      const t2 = e.target.closest("[data-lbx-i]");
      if (t2) {
        go(+t2.dataset.lbxI);
        return;
      }
      if (e.target === dlg || e.target.classList.contains("lbx-view") || e.target.id === "lbxStage") close3();
    });
    dlg.addEventListener("close", () => {
      document.documentElement.classList.remove("lbx-open");
      state.back?.focus();
    });
    dlg.addEventListener("keydown", (e) => {
      const rtl2 = document.dir === "rtl";
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowLeft") {
        if (state.zoom > 1) {
          pan((k === "ArrowRight" ? -1 : 1) * 60, 0);
        } else go(state.at + (k === "ArrowRight" !== rtl2 ? 1 : -1));
      } else if ((k === "ArrowUp" || k === "ArrowDown") && state.zoom > 1) pan(0, (k === "ArrowDown" ? -1 : 1) * 60);
      else if (k === "Home") go(0);
      else if (k === "End") go(state.set.length - 1);
      else if (k === "+" || k === "=") zoom(Math.min(4, state.zoom + 1));
      else if (k === "-") zoom(Math.max(1, state.zoom - 1));
      else if (k === "0") zoom(1);
      else return;
      e.preventDefault();
    });
    const stage = $("#lbxStage", dlg);
    let drag2 = null;
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || e.button !== 0) return;
      drag2 = { x: e.clientX, y: e.clientY, ox: state.x, oy: state.y, id: e.pointerId };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!drag2 || state.zoom === 1) return;
      state.x = drag2.ox + (e.clientX - drag2.x);
      state.y = drag2.oy + (e.clientY - drag2.y);
      place();
    });
    stage.addEventListener("pointerup", (e) => {
      if (!drag2) return;
      const dx = e.clientX - drag2.x;
      const dy = e.clientY - drag2.y;
      if (state.zoom === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        const rtl2 = document.dir === "rtl";
        go(state.at + (dx < 0 !== rtl2 ? 1 : -1));
      }
      drag2 = null;
    });
    stage.addEventListener("pointercancel", () => {
      drag2 = null;
    });
    stage.addEventListener("dblclick", (e) => {
      if (!e.target.closest("button")) zoom(state.zoom > 1 ? 1 : 2);
    });
  }
  var close3 = () => dlg.close();
  function place() {
    const m = $("#lbxMedia", dlg);
    const box = m.parentElement.getBoundingClientRect();
    const lim = (v, size) => Math.max(-size * (state.zoom - 1) / 2, Math.min(size * (state.zoom - 1) / 2, v));
    state.x = lim(state.x, box.width);
    state.y = lim(state.y, box.height);
    m.style.setProperty("--z", state.zoom);
    m.style.setProperty("--x", `${state.x}px`);
    m.style.setProperty("--y", `${state.y}px`);
    dlg.classList.toggle("is-zoomed", state.zoom > 1);
  }
  function pan(dx, dy) {
    state.x += dx;
    state.y += dy;
    place();
  }
  function zoom(z) {
    state.zoom = z;
    if (z === 1) {
      state.x = 0;
      state.y = 0;
    }
    const b = $('[data-lbx="zoom"]', dlg);
    b.setAttribute("aria-pressed", String(z > 1));
    b.setAttribute("aria-label", z > 1 ? "Zoom out" : "Zoom in");
    render(b, icon(z > 1 ? "zoom-out" : "zoom-in", ""));
    place();
  }
  var captionOf = (el) => el.dataset.caption || $("img", el)?.alt || el.getAttribute("aria-label") || el.textContent.trim();
  function mediaOf(el) {
    const href = el.tagName === "A" ? el.getAttribute("href") : "";
    if (href) return html`<img src="${href}" alt="${captionOf(el)}" decoding="async" />`;
    const copy = document.createElement("div");
    copy.className = "lbx-copy";
    copy.append(...[...el.childNodes].map((n) => n.cloneNode(true)));
    $$("[id]", copy).forEach((x) => x.removeAttribute("id"));
    copy.setAttribute("role", "img");
    copy.setAttribute("aria-label", captionOf(el));
    return copy;
  }
  function go(i) {
    const n = state.set.length;
    if (!n) return;
    state.at = (i + n) % n;
    const el = state.set[state.at];
    zoom(1);
    const m = $("#lbxMedia", dlg);
    render(m, mediaOf(el));
    if (!reducedMotion()) {
      m.classList.remove("is-in");
      void m.offsetWidth;
      m.classList.add("is-in");
    }
    $("#lbxCap", dlg).textContent = captionOf(el);
    $("#lbxN", dlg).textContent = n > 1 ? `${state.at + 1} / ${n}` : "";
    $("#lbxSay", dlg).textContent = `${captionOf(el)}, picture ${state.at + 1} of ${n}`;
    const save = $('[data-lbx="save"]', dlg);
    const href = el.tagName === "A" ? el.getAttribute("href") : "";
    save.hidden = !href;
    if (href) save.setAttribute("href", href);
    $$(".lbx-go", dlg).forEach((b) => {
      b.hidden = n < 2;
    });
    $("#lbxThumbs", dlg).hidden = n < 2;
    $$("[data-lbx-i]", dlg).forEach((t2) => {
      const on = +t2.dataset.lbxI === state.at;
      t2.toggleAttribute("aria-current", on);
      if (on) t2.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    el.dispatchEvent(new CustomEvent("ombri:lightbox", { bubbles: true, detail: { index: state.at, total: n } }));
  }
  function openLightbox(el) {
    if (!dlg) build2();
    const group3 = el.dataset.lightbox;
    state.set = group3 ? $$(`[data-lightbox="${CSS.escape(group3)}"]`) : [el];
    state.back = el;
    render(
      $("#lbxThumbs", dlg),
      html`${state.set.map(
        (x, i) => html`<button type="button" class="lbx-t" data-lbx-i="${i}" aria-label="${`Picture ${i + 1}: ${captionOf(x)}`}">
          ${x.tagName === "A" && $("img", x) ? html`<img src="${$("img", x).getAttribute("src")}" alt="" />` : mediaOf(x)}
        </button>`
      )}`
    );
    $$('.lbx-t [role="img"]', dlg).forEach((x) => {
      x.removeAttribute("role");
      x.removeAttribute("aria-label");
      x.setAttribute("aria-hidden", "true");
    });
    document.documentElement.classList.add("lbx-open");
    dlg.showModal();
    go(state.set.indexOf(el));
    $('[data-lbx="close"]', dlg).focus();
  }
  function initLightbox() {
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-lightbox]");
      if (!el || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      openLightbox(el);
    });
  }

  // src/js/components/player.js
  var SPEEDS = [0.5, 1, 1.25, 1.5, 2];
  function clock2(s) {
    if (!Number.isFinite(s)) s = 0;
    const h = Math.floor(s / 3600);
    const m = Math.floor(s % 3600 / 60);
    const sec = String(Math.floor(s % 60)).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
  }
  function build3(box) {
    const v = $("video", box);
    if (!v || box.dataset.playerOn) return;
    box.dataset.playerOn = "1";
    v.controls = false;
    v.removeAttribute("controls");
    if (!v.hasAttribute("tabindex")) v.tabIndex = -1;
    const track = v.textTracks && v.textTracks.length ? v.textTracks[0] : null;
    const pip = "pictureInPictureEnabled" in document && document.pictureInPictureEnabled && !v.disablePictureInPicture;
    const full2 = !!(box.requestFullscreen || box.webkitRequestFullscreen);
    const ui2 = html`<button type="button" class="pl-big" data-pl="play" aria-label="${t("player.play")}">${icon("play", "")}</button>
    <div class="pl-bar">
      <button type="button" class="pl-b" data-pl="play" aria-label="${t("player.play")}">${icon("play")}</button>
      <span class="pl-time tn" aria-hidden="true"><span data-pl-now>0:00</span> / <span data-pl-len>0:00</span></span>
      <input type="range" class="pl-seek" min="0" max="1000" step="1" value="0" aria-label="${t("player.seek")}" />
      <span class="pl-vol">
        <button type="button" class="pl-b" data-pl="mute" aria-pressed="false" aria-label="${t("player.mute")}">${icon("volume-2")}</button>
        <input type="range" class="pl-volume" min="0" max="100" step="5" value="100" aria-label="${t("player.volume")}" />
      </span>
      <button type="button" class="pl-b pl-speed tn" data-pl="speed" aria-label="${t("player.speed", { n: "1\xD7" })}">1×</button>
      ${track ? html`<button type="button" class="pl-b" data-pl="cc" aria-pressed="false" aria-label="${t("player.captions")}">${icon("captions")}</button>` : ""}
      ${pip ? html`<button type="button" class="pl-b pl-pip" data-pl="pip" aria-label="${t("player.pip")}">${icon("picture-in-picture-2")}</button>` : ""}
      ${full2 ? html`<button type="button" class="pl-b" data-pl="full" aria-label="${t("player.full")}">${icon("maximize")}</button>` : ""}
    </div>`;
    box.append(ui2);
    const seek = $(".pl-seek", box);
    const vol = $(".pl-volume", box);
    const now = $("[data-pl-now]", box);
    const len = $("[data-pl-len]", box);
    const playBtns = box.querySelectorAll('[data-pl="play"]');
    const muteBtn = $('[data-pl="mute"]', box);
    const speedBtn = $('[data-pl="speed"]', box);
    const ccBtn = $('[data-pl="cc"]', box);
    const fullBtn = $('[data-pl="full"]', box);
    if (track) track.mode = "hidden";
    const fire = () => box.dispatchEvent(new CustomEvent("ombri:player", { bubbles: true, detail: { playing: !v.paused, time: v.currentTime } }));
    function setPlayState() {
      const playing = !v.paused && !v.ended;
      box.classList.toggle("is-playing", playing);
      playBtns.forEach((b) => {
        b.setAttribute("aria-label", t(playing ? "player.pause" : "player.play"));
        $("use", b).setAttribute("href", playing ? "#i-pause" : "#i-play");
      });
      wake();
    }
    function setTime() {
      now.textContent = clock2(v.currentTime);
      len.textContent = clock2(v.duration);
      if (!seeking) seek.value = v.duration ? Math.round(v.currentTime / v.duration * 1e3) : 0;
      seek.style.setProperty("--fill", `${seek.value / 10}%`);
      seek.setAttribute("aria-valuetext", `${clock2(v.currentTime)} / ${clock2(v.duration)}`);
    }
    function setSound() {
      const off = v.muted || v.volume === 0;
      muteBtn.setAttribute("aria-pressed", String(off));
      muteBtn.setAttribute("aria-label", t(off ? "player.unmute" : "player.mute"));
      $("use", muteBtn).setAttribute("href", off ? "#i-volume-x" : "#i-volume-2");
      vol.value = off ? 0 : Math.round(v.volume * 100);
      vol.style.setProperty("--fill", `${vol.value}%`);
    }
    const toggle = () => v.paused || v.ended ? v.play() : v.pause();
    const step3 = (s) => {
      v.currentTime = Math.min(Math.max(0, v.currentTime + s), v.duration || 0);
    };
    function toggleFull() {
      const el = document.fullscreenElement || document.webkitFullscreenElement;
      if (el) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else (box.requestFullscreen || box.webkitRequestFullscreen).call(box);
    }
    let idle = 0;
    function wake() {
      box.classList.remove("is-idle");
      clearTimeout(idle);
      if (!v.paused && !box.querySelector(".pl-bar :focus-visible")) idle = setTimeout(() => box.classList.add("is-idle"), 2500);
    }
    let seeking = false;
    seek.addEventListener("input", () => {
      seeking = true;
      if (v.duration) v.currentTime = seek.value / 1e3 * v.duration;
      setTime();
    });
    seek.addEventListener("change", () => seeking = false);
    vol.addEventListener("input", () => {
      v.volume = vol.value / 100;
      v.muted = v.volume === 0;
    });
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pl]");
      if (!b) {
        if (e.target === v) toggle();
        return;
      }
      const a = b.dataset.pl;
      if (a === "play") toggle();
      else if (a === "mute") {
        if (v.muted || v.volume === 0) {
          v.muted = false;
          if (v.volume === 0) v.volume = 1;
        } else v.muted = true;
      } else if (a === "speed") {
        const next = SPEEDS[(SPEEDS.indexOf(v.playbackRate) + 1) % SPEEDS.length];
        v.playbackRate = next;
        speedBtn.textContent = `${next}\xD7`;
        speedBtn.setAttribute("aria-label", t("player.speed", { n: `${next}\xD7` }));
      } else if (a === "cc" && track) {
        track.mode = track.mode === "showing" ? "hidden" : "showing";
        ccBtn.setAttribute("aria-pressed", String(track.mode === "showing"));
      } else if (a === "pip") {
        (document.pictureInPictureElement ? document.exitPictureInPicture() : v.requestPictureInPicture()).catch(() => {
        });
      } else if (a === "full") toggleFull();
    });
    box.addEventListener("dblclick", (e) => {
      if (e.target === v && full2) toggleFull();
    });
    box.addEventListener("keydown", (e) => {
      if (e.target.matches('input[type="range"]') && /Arrow|Home|End|Page/.test(e.key)) return;
      const rtl2 = getComputedStyle(box).direction === "rtl";
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const map = {
        " ": toggle,
        k: toggle,
        ArrowLeft: () => step3(rtl2 ? 5 : -5),
        ArrowRight: () => step3(rtl2 ? -5 : 5),
        Home: () => v.currentTime = 0,
        End: () => v.currentTime = v.duration || 0,
        m: () => muteBtn.click(),
        f: () => full2 && toggleFull(),
        c: () => ccBtn && ccBtn.click()
      };
      if (!map[k] || k === " " && e.target.closest("button")) return wake();
      e.preventDefault();
      map[k]();
      wake();
    });
    box.addEventListener("pointermove", wake);
    box.addEventListener("focusin", wake);
    box.addEventListener("pointerleave", () => !v.paused && box.classList.add("is-idle"));
    ["play", "pause", "ended"].forEach((n) => v.addEventListener(n, () => (setPlayState(), fire())));
    ["timeupdate", "durationchange", "loadedmetadata", "seeked"].forEach((n) => v.addEventListener(n, setTime));
    v.addEventListener("volumechange", setSound);
    const onFull = () => {
      const on = (document.fullscreenElement || document.webkitFullscreenElement) === box;
      box.classList.toggle("is-full", on);
      if (fullBtn) {
        fullBtn.setAttribute("aria-label", t(on ? "player.exitFull" : "player.full"));
        $("use", fullBtn).setAttribute("href", on ? "#i-minimize" : "#i-maximize");
      }
    };
    document.addEventListener("fullscreenchange", onFull);
    document.addEventListener("webkitfullscreenchange", onFull);
    setPlayState();
    setTime();
    setSound();
  }
  function initPlayers(scope = document) {
    scope.querySelectorAll("[data-player]").forEach(build3);
  }

  // src/js/components/slider.js
  function build4(box) {
    const track = $(".slider-track", box);
    if (!track || box.dataset.sliderOn) return;
    box.dataset.sliderOn = "1";
    box.setAttribute("aria-roledescription", t("slider.role"));
    if (!track.hasAttribute("tabindex")) track.tabIndex = 0;
    const items = $$(".slider-item", track);
    items.forEach((it, i) => {
      it.setAttribute("aria-roledescription", t("slider.item"));
      if (!it.hasAttribute("aria-label")) it.setAttribute("aria-label", t("slider.itemOf", { n: i + 1, total: items.length }));
    });
    const auto = Number(box.dataset.sliderAuto) || 0;
    const bar = html`<div class="slider-bar">
    <div class="slider-dots" role="group" aria-label="${t("slider.pages")}"></div>
    ${auto ? html`<button type="button" class="slider-b" data-sl="pause" aria-pressed="false" aria-label="${t("slider.pause")}">${icon("pause")}</button>` : ""}
    <button type="button" class="slider-b" data-sl="prev" aria-label="${t("slider.prev")}">${icon("chevron-left", "sm flip-rtl")}</button>
    <button type="button" class="slider-b" data-sl="next" aria-label="${t("slider.next")}">${icon("chevron-right", "sm flip-rtl")}</button>
  </div>`.firstElementChild;
    box.append(bar);
    const dots = $(".slider-dots", bar);
    const prev = $('[data-sl="prev"]', bar);
    const next = $('[data-sl="next"]', bar);
    const pos = () => Math.abs(track.scrollLeft);
    const span2 = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const rtl2 = () => getComputedStyle(track).direction === "rtl";
    const pages = () => span2() > 1 ? Math.ceil(span2() / track.clientWidth - 0.02) + 1 : 1;
    const page = () => span2() ? Math.round(pos() / span2() * (pages() - 1)) : 0;
    const smooth2 = () => reducedMotion() ? "auto" : "smooth";
    function go2(n) {
      const total = pages();
      const p = Math.min(Math.max(0, n), total - 1);
      const left = total > 1 ? span2() * p / (total - 1) : 0;
      track.scrollTo({ left: rtl2() ? -left : left, behavior: smooth2() });
    }
    function drawDots() {
      const total = pages();
      if (dots.childElementCount !== total) {
        dots.replaceChildren(
          ...Array.from({ length: total }, (_, i) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "slider-dot";
            b.dataset.sl = String(i);
            b.setAttribute("aria-label", t("slider.page", { n: i + 1, total }));
            return b;
          })
        );
      }
      box.classList.toggle("is-static", total < 2);
      mark3();
    }
    let last = -1;
    function mark3() {
      const p = page();
      $$(".slider-dot", dots).forEach((d, i) => d.setAttribute("aria-current", String(i === p)));
      prev.disabled = pos() < 2;
      next.disabled = pos() > span2() - 2;
      if (p !== last) {
        last = p;
        box.dispatchEvent(new CustomEvent("ombri:slide", { bubbles: true, detail: { page: p, pages: pages() } }));
      }
    }
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-sl]");
      if (!b) return;
      const a = b.dataset.sl;
      if (a === "prev") go2(page() - 1);
      else if (a === "next") go2(page() + 1);
      else if (a === "pause") {
        stopped = !stopped;
        b.setAttribute("aria-pressed", String(stopped));
        b.setAttribute("aria-label", t(stopped ? "slider.play" : "slider.pause"));
        $("use", b).setAttribute("href", stopped ? "#i-play" : "#i-pause");
        tick();
      } else go2(Number(a));
    });
    track.addEventListener("keydown", (e) => {
      const back = rtl2() ? "ArrowRight" : "ArrowLeft";
      const fwd = rtl2() ? "ArrowLeft" : "ArrowRight";
      const map = { [back]: () => go2(page() - 1), [fwd]: () => go2(page() + 1), Home: () => go2(0), End: () => go2(pages() - 1) };
      if (e.target !== track || !map[e.key]) return;
      e.preventDefault();
      map[e.key]();
    });
    let frame = 0;
    track.addEventListener(
      "scroll",
      () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(mark3);
      },
      { passive: true }
    );
    new ResizeObserver(drawDots).observe(track);
    let stopped = false;
    let held = false;
    let timer = 0;
    function tick() {
      clearInterval(timer);
      if (!auto || stopped || held || reducedMotion()) return;
      timer = setInterval(() => go2(page() + 1 >= pages() ? 0 : page() + 1), auto);
    }
    if (auto) {
      box.addEventListener("pointerenter", () => (held = true, tick()));
      box.addEventListener("pointerleave", () => (held = box.contains(document.activeElement), tick()));
      box.addEventListener("focusin", () => (held = true, tick()));
      box.addEventListener("focusout", (e) => {
        if (!box.contains(e.relatedTarget)) held = box.matches(":hover"), tick();
      });
      tick();
    }
    drawDots();
  }
  function initSliders(scope = document) {
    scope.querySelectorAll("[data-slider]").forEach(build4);
  }

  // src/js/components/imgload.js
  function done(img) {
    const box = img.parentElement;
    if (box && box.classList.contains("img-load")) box.classList.add("is-loaded");
  }
  function initImgLoad() {
    document.querySelectorAll(".img-load > img").forEach((img) => img.complete && img.naturalWidth && done(img));
    ["load", "error"].forEach((type) => document.addEventListener(type, (e) => e.target instanceof HTMLImageElement && done(e.target), true));
  }

  // src/js/components/tabs.js
  function initClosableTabs({ toast: toast2 }) {
    const tabsOf = (box) => $$('[role="tab"]', box);
    const show4 = (tab) => {
      const T = window.bootstrap?.Tab;
      if (T) T.getOrCreateInstance(tab).show();
    };
    const refresh = (box) => {
      const many = tabsOf(box).length > 1;
      $$(".tab-x", box).forEach((b) => {
        b.hidden = !many;
      });
    };
    function close4(tab) {
      const box = tab.closest("[data-tabs-closable]");
      const tabs2 = tabsOf(box);
      if (tabs2.length < 2) return;
      const li = tab.closest("li");
      const pane = document.querySelector(tab.dataset.bsTarget);
      const at = tabs2.indexOf(tab);
      const wasOn = tab.classList.contains("active");
      const next = tabs2[at + 1] || tabs2[at - 1];
      const name = tab.textContent.trim();
      const spot = {
        list: li.parentElement,
        before: li.nextElementSibling,
        paneParent: pane?.parentElement,
        paneBefore: pane?.nextElementSibling
      };
      li.remove();
      pane?.remove();
      if (wasOn) show4(next);
      next.focus();
      refresh(box);
      box.dispatchEvent(new CustomEvent("ombri:tab-close", { bubbles: true, detail: { name } }));
      toast2(`${name} closed`, {
        undo: () => {
          spot.list.insertBefore(li, spot.before && spot.before.isConnected ? spot.before : null);
          if (pane) spot.paneParent.insertBefore(pane, spot.paneBefore && spot.paneBefore.isConnected ? spot.paneBefore : null);
          refresh(box);
          show4(tab);
          tab.focus();
        }
      });
    }
    function add3(box) {
      const tpl = $("template[data-tab-template]", box);
      const list = $('[role="tablist"]', box);
      box.tabCount = (box.tabCount || tabsOf(box).length) + 1;
      const n = box.tabCount;
      const id = `${box.id || "tabs"}-new-${n}`;
      const name = (box.dataset.tabName || "New tab {n}").replace("{n}", n);
      const li = html`<li class="nav-item" role="presentation">
      <button
        class="nav-link"
        type="button"
        role="tab"
        data-bs-toggle="tab"
        data-bs-target="#${id}"
        aria-controls="${id}"
        aria-selected="false"
        aria-keyshortcuts="Delete"
        tabindex="-1"
      >
        ${name}
      </button>
      <button type="button" class="tab-x" tabindex="-1" aria-hidden="true" aria-label="${`Close ${name}`}">${icon("x")}</button>
    </li>`.firstElementChild;
      list.append(li);
      const pane = document.createElement("div");
      pane.className = "tab-pane fade";
      pane.id = id;
      pane.setAttribute("role", "tabpanel");
      pane.setAttribute("tabindex", "0");
      pane.setAttribute("aria-labelledby", `${id}-tab`);
      $('[role="tab"]', li).id = `${id}-tab`;
      if (tpl) {
        const frag = tpl.content.cloneNode(true);
        const walk = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) walk.currentNode.textContent = walk.currentNode.textContent.replaceAll("{n}", n);
        $$("*", frag).forEach(
          (el) => [...el.attributes].forEach((a) => a.value.includes("{n}") && el.setAttribute(a.name, a.value.replaceAll("{n}", n)))
        );
        pane.append(frag);
      }
      $(".tab-content", box).append(pane);
      refresh(box);
      const tab = $('[role="tab"]', li);
      show4(tab);
      tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      window.Ombri?.enhance?.(pane);
      box.dispatchEvent(new CustomEvent("ombri:tab-add", { bubbles: true, detail: { tab, pane } }));
    }
    document.addEventListener("click", (e) => {
      const x = e.target.closest("[data-tabs-closable] .tab-x");
      if (x) {
        close4($('[role="tab"]', x.closest("li")));
        return;
      }
      const a = e.target.closest("[data-tabs-closable] [data-tab-add]");
      if (a) add3(a.closest("[data-tabs-closable]"));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Delete") return;
      const tab = e.target.closest('[data-tabs-closable] [role="tab"]');
      if (tab) {
        e.preventDefault();
        close4(tab);
      }
    });
    $$("[data-tabs-closable]").forEach(refresh);
  }

  // src/js/components/tour.js
  var ui = null;
  var st = { name: "", steps: [], at: 0, back: null };
  function build5() {
    ui = html`<div class="tour" hidden>
    <div class="tour-hole" aria-hidden="true"></div>
    <div class="tour-pop" role="dialog" aria-modal="false" aria-labelledby="tourH" aria-describedby="tourT">
      <span class="tour-n" id="tourN"></span>
      <h2 class="tour-h" id="tourH"></h2>
      <p class="tour-t" id="tourT"></p>
      <div class="tour-dots" id="tourDots" aria-hidden="true"></div>
      <div class="tour-acts">
        <button type="button" class="btn btn-link btn-sm" data-tour-do="end">End tour</button>
        <span class="grow"></span>
        <button type="button" class="btn btn-neutral btn-sm" data-tour-do="back">Back</button>
        <button type="button" class="btn btn-accent btn-sm" data-tour-do="next">Next</button>
      </div>
    </div>
  </div>`.firstElementChild;
    document.body.append(ui);
    ui.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tour-do]");
      if (!b) return;
      const k = b.dataset.tourDo;
      if (k === "end") end(false);
      else if (k === "back") step2(st.at - 1);
      else if (st.at === st.steps.length - 1) end(true);
      else step2(st.at + 1);
    });
    ui.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        end(false);
      } else if (e.key === "ArrowRight" && st.at < st.steps.length - 1 && !e.target.closest("input, textarea")) step2(st.at + 1);
      else if (e.key === "ArrowLeft" && st.at > 0 && !e.target.closest("input, textarea")) step2(st.at - 1);
    });
    let frame = 0;
    const follow = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place2);
    };
    window.addEventListener("scroll", follow, { passive: true, capture: true });
    window.addEventListener("resize", follow);
  }
  function place2() {
    if (!ui || ui.hidden) return;
    const el = st.steps[st.at];
    const r = el.getBoundingClientRect();
    const pad2 = 6;
    const hole = $(".tour-hole", ui);
    hole.style.setProperty("--x", `${r.left - pad2}px`);
    hole.style.setProperty("--y", `${r.top - pad2}px`);
    hole.style.setProperty("--w", `${r.width + pad2 * 2}px`);
    hole.style.setProperty("--hh", `${r.height + pad2 * 2}px`);
    const pop = $(".tour-pop", ui);
    const pw = pop.offsetWidth;
    const ph = pop.offsetHeight;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const gap = 14;
    let top = r.bottom + gap;
    if (top + ph > vh - 8) top = r.top - gap - ph >= 8 ? r.top - gap - ph : Math.max(8, Math.min(vh - ph - 8, r.top + 8));
    const left = Math.max(8, Math.min(vw - pw - 8, r.left + r.width / 2 - pw / 2));
    pop.style.setProperty("--px", `${left}px`);
    pop.style.setProperty("--py", `${top}px`);
  }
  function step2(i) {
    st.at = Math.max(0, Math.min(st.steps.length - 1, i));
    const el = st.steps[st.at];
    const n = st.steps.length;
    $("#tourN", ui).textContent = `Step ${st.at + 1} of ${n}`;
    $("#tourH", ui).textContent = el.dataset.tourTitle || "";
    $("#tourT", ui).textContent = el.dataset.tourText || "";
    render($("#tourDots", ui), html`${st.steps.map((_, k) => html`<i class="${k === st.at ? "on" : ""}"></i>`)}`);
    $('[data-tour-do="back"]', ui).hidden = st.at === 0;
    $('[data-tour-do="next"]', ui).textContent = st.at === n - 1 ? "Done" : "Next";
    el.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
    place2();
    setTimeout(place2, 350);
    $('[data-tour-do="next"]', ui).focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent("ombri:tour", { detail: { name: st.name, step: st.at + 1, done: false } }));
  }
  function end(done2) {
    if (!ui || ui.hidden) return;
    ui.hidden = true;
    document.documentElement.classList.remove("tour-on");
    document.dispatchEvent(new CustomEvent("ombri:tour", { detail: { name: st.name, step: st.at + 1, done: done2 } }));
    st.back?.focus();
    if (done2) window.Ombri?.toast?.("That\u2019s the tour. Start it again any time.");
  }
  function startTour(name, back = document.activeElement) {
    const steps = $$(`[data-tour="${CSS.escape(name)}"]`).filter((el) => el.getClientRects().length).sort((a, b) => (+a.dataset.tourStep || 0) - (+b.dataset.tourStep || 0));
    if (!steps.length) return;
    if (!ui) build5();
    Object.assign(st, { name, steps, back });
    ui.hidden = false;
    document.documentElement.classList.add("tour-on");
    step2(0);
  }
  function initTour() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tour-start]");
      if (b) startTour(b.dataset.tourStart, b);
    });
  }

  // src/js/components/cropper.js
  var MIN = 24;
  function cropper(root2) {
    if (root2.cropApi) return root2.cropApi;
    const stage = $(".crop-stage", root2);
    const img = $("img", stage);
    const out = root2.dataset.cropOut ? document.querySelector(root2.dataset.cropOut) : null;
    let ratio = parseRatio(root2.dataset.cropRatio);
    const f = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
    const box = html`<div
      class="crop-box"
      tabindex="0"
      role="slider"
      aria-label="Crop frame"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-describedby="${`${root2.id || "crop"}-help`}"
    >
      ${["nw", "ne", "sw", "se"].map((c) => html`<span class="crop-h crop-${c}" data-h="${c}" aria-hidden="true"></span>`)}
      <span class="crop-grid" aria-hidden="true"></span>
    </div>
    <p class="visually-hidden" id="${`${root2.id || "crop"}-help`}">
      Arrow keys move the frame, Shift with an arrow moves it further, Alt with an arrow changes its size.
    </p>`;
    stage.append(box);
    const frame = $(".crop-box", stage);
    function parseRatio(v) {
      if (!v || v === "free") return 0;
      if (v.includes(":")) {
        const [a, b] = v.split(":").map(Number);
        return a / b;
      }
      return Number(v) || 0;
    }
    const size = () => ({ W: img.clientWidth, H: img.clientHeight });
    function fit2() {
      const { W, H } = size();
      if (!W || !H) return;
      const minW = MIN / W;
      const minH = MIN / H;
      f.w = Math.min(1, Math.max(minW, f.w));
      f.h = Math.min(1, Math.max(minH, f.h));
      if (ratio) {
        f.h = f.w * W / ratio / H;
        if (f.h > 1) {
          f.h = 1;
          f.w = ratio * H / W;
        }
      }
      f.x = Math.min(1 - f.w, Math.max(0, f.x));
      f.y = Math.min(1 - f.h, Math.max(0, f.y));
    }
    function area2() {
      const sx = img.naturalWidth || img.clientWidth;
      const sy = img.naturalHeight || img.clientHeight;
      return { x: Math.round(f.x * sx), y: Math.round(f.y * sy), w: Math.round(f.w * sx), h: Math.round(f.h * sy) };
    }
    function paint2(announce = true) {
      fit2();
      const { W, H } = size();
      const ox = img.offsetLeft;
      const oy = img.offsetTop;
      frame.style.setProperty("--x", `${ox + f.x * W}px`);
      frame.style.setProperty("--y", `${oy + f.y * H}px`);
      frame.style.setProperty("--w", `${f.w * W}px`);
      frame.style.setProperty("--hh", `${f.h * H}px`);
      const a = area2();
      frame.setAttribute("aria-valuenow", String(Math.round(f.w * 100)));
      frame.setAttribute("aria-valuetext", `${a.w} by ${a.h} pixels, ${a.x} from the left, ${a.y} from the top`);
      if (out && img.complete && img.naturalWidth) {
        const long = +out.dataset.cropSize;
        if (long && a.w && a.h) {
          const ow = a.w >= a.h ? long : Math.round(long * a.w / a.h);
          const oh = a.h > a.w ? long : Math.round(long * a.h / a.w);
          if (out.width !== ow) out.width = ow;
          if (out.height !== oh) out.height = oh;
        }
        const c = out.getContext("2d");
        c.clearRect(0, 0, out.width, out.height);
        try {
          c.drawImage(img, a.x, a.y, a.w, a.h, 0, 0, out.width, out.height);
        } catch {
        }
      }
      if (announce) root2.dispatchEvent(new CustomEvent("ombri:crop", { bubbles: true, detail: a }));
    }
    function reset() {
      const { W, H } = size();
      if (ratio && W && H) {
        let w = 0.86;
        let h = w * W / ratio / H;
        if (h > 0.86) {
          h = 0.86;
          w = h * H * ratio / W;
        }
        Object.assign(f, { w, h, x: (1 - w) / 2, y: (1 - h) / 2 });
      } else Object.assign(f, { x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
      paint2();
    }
    let drag2 = null;
    frame.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      frame.focus();
      drag2 = { h: e.target.dataset.h || "", x: e.clientX, y: e.clientY, f: { ...f } };
      frame.setPointerCapture(e.pointerId);
      root2.classList.add("is-cropping");
    });
    frame.addEventListener("pointermove", (e) => {
      if (!drag2) return;
      const { W, H } = size();
      const dx = (e.clientX - drag2.x) / W;
      const dy = (e.clientY - drag2.y) / H;
      const o = drag2.f;
      if (!drag2.h) {
        f.x = o.x + dx;
        f.y = o.y + dy;
      } else {
        const west = drag2.h.includes("w");
        const north = drag2.h.includes("n");
        let w = o.w + (west ? -dx : dx);
        let h = o.h + (north ? -dy : dy);
        if (ratio) h = w * W / ratio / H;
        w = Math.max(MIN / W, Math.min(west ? o.x + o.w : 1 - o.x, w));
        h = Math.max(MIN / H, Math.min(north ? o.y + o.h : 1 - o.y, h));
        if (ratio) w = Math.min(w, h * H * ratio / W);
        if (ratio) h = w * W / ratio / H;
        f.w = w;
        f.h = h;
        f.x = west ? o.x + o.w - w : o.x;
        f.y = north ? o.y + o.h - h : o.y;
      }
      paint2(false);
    });
    const stop = () => {
      if (!drag2) return;
      drag2 = null;
      root2.classList.remove("is-cropping");
      paint2();
    };
    frame.addEventListener("pointerup", stop);
    frame.addEventListener("pointercancel", stop);
    frame.addEventListener("keydown", (e) => {
      const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (!(e.key in moves)) return;
      e.preventDefault();
      const [mx, my] = moves[e.key];
      const { W, H } = size();
      const step3 = e.shiftKey ? 20 : 4;
      if (e.altKey) {
        f.w += mx * step3 / W;
        f.h += ratio ? 0 : my * step3 / H;
        if (ratio && my) f.w += -my * step3 / W;
      } else {
        f.x += mx * step3 / W;
        f.y += my * step3 / H;
      }
      paint2();
    });
    root2.addEventListener("change", (e) => {
      if (e.target.matches("[data-crop-ratios]")) {
        ratio = parseRatio(e.target.value);
        reset();
      }
    });
    root2.addEventListener("click", (e) => {
      const r = e.target.closest("[data-crop-ratio]:not([data-cropper])");
      if (r) {
        ratio = parseRatio(r.dataset.cropRatio);
        $$("[data-crop-ratio]:not([data-cropper])", root2).forEach((b) => b.setAttribute("aria-pressed", String(b === r)));
        reset();
      }
      if (e.target.closest("[data-crop-reset]")) reset();
    });
    const ready = () => requestAnimationFrame(reset);
    if (img.complete && img.naturalWidth) ready();
    img.addEventListener("load", ready);
    new ResizeObserver(() => paint2(false)).observe(stage);
    root2.cropApi = {
      area: area2,
      setImage(src) {
        img.src = src;
      },
      toBlob(type = "image/png") {
        const a = area2();
        const c = document.createElement("canvas");
        c.width = a.w;
        c.height = a.h;
        c.getContext("2d").drawImage(img, a.x, a.y, a.w, a.h, 0, 0, a.w, a.h);
        return new Promise((done2) => c.toBlob(done2, type));
      }
    };
    return root2.cropApi;
  }
  var crop = (el) => cropper(el);
  function initCroppers(scope = document) {
    $$("[data-cropper]", scope).forEach(cropper);
  }

  // src/js/components/editor.js
  var TOGGLES = ["bold", "italic", "underline", "strikeThrough", "insertUnorderedList", "insertOrderedList"];
  var BLOCKS = { h3: "H3", blockquote: "BLOCKQUOTE", p: "P" };
  var SAFE_URL = /^(https?:|mailto:|\/|#)/i;
  var KEEP = /* @__PURE__ */ new Set(["P", "DIV", "BR", "B", "STRONG", "I", "EM", "U", "S", "STRIKE", "H3", "BLOCKQUOTE", "UL", "OL", "LI", "A"]);
  function setEditorContent(box, markup) {
    const area2 = $(".ed-area", box);
    if (!area2) return;
    const src = new DOMParser().parseFromString(`<body>${String(markup)}</body>`, "text/html").body;
    const copy = (from, to) => from.childNodes.forEach((n) => {
      if (n.nodeType === 3) to.append(n.textContent);
      else if (n.nodeType === 1 && KEEP.has(n.nodeName)) {
        const el = document.createElement(n.nodeName.toLowerCase());
        const href = n.getAttribute("href");
        if (n.nodeName === "A" && href && SAFE_URL.test(href)) el.setAttribute("href", href);
        copy(n, el);
        to.append(el);
      } else if (n.nodeType === 1) copy(n, to);
    });
    const out = document.createDocumentFragment();
    copy(src, out);
    area2.replaceChildren(out);
    area2.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function initEditors({ toast: toast2, scope = document } = {}) {
    $$("[data-editor]", scope).forEach((box) => {
      const bar = $(".ed-bar", box);
      const area2 = $(".ed-area", box);
      const count = $(".ed-count", box);
      const hidden = $('input[type="hidden"]', box);
      const linkRow = $(".ed-link", box);
      const linkIn = linkRow && $("input", linkRow);
      if (!bar || !area2) return;
      const buttons = $$("[data-cmd]", bar);
      let saved = null;
      const inside = () => {
        const sel = getSelection();
        return sel.rangeCount && area2.contains(sel.anchorNode);
      };
      const block = () => {
        let n = getSelection().anchorNode;
        while (n && n !== area2) {
          if (n.nodeType === 1 && Object.values(BLOCKS).includes(n.nodeName)) return n.nodeName;
          n = n.parentNode;
        }
        return "P";
      };
      const refresh = () => {
        if (inside()) {
          const b = block();
          buttons.forEach((btn) => {
            const c = btn.dataset.cmd;
            if (TOGGLES.includes(c)) btn.setAttribute("aria-pressed", String(document.queryCommandState(c)));
            else if (BLOCKS[c] && c !== "p") btn.setAttribute("aria-pressed", String(b === BLOCKS[c]));
          });
        }
        const words = area2.textContent.trim().split(/\s+/).filter(Boolean).length;
        if (count) count.textContent = `${words} ${words === 1 ? "word" : "words"}`;
        if (hidden) hidden.value = area2.innerHTML;
        area2.classList.toggle("is-empty", !area2.textContent.trim());
      };
      const run = (c) => {
        area2.focus();
        if (saved) {
          const sel = getSelection();
          sel.removeAllRanges();
          sel.addRange(saved);
          saved = null;
        }
        if (BLOCKS[c]) document.execCommand("formatBlock", false, block() === BLOCKS[c] && c !== "p" ? "P" : BLOCKS[c]);
        else document.execCommand(c, false);
        refresh();
      };
      document.execCommand("defaultParagraphSeparator", false, "p");
      buttons.forEach((btn, i) => {
        btn.tabIndex = i === 0 ? 0 : -1;
        btn.addEventListener("mousedown", (e) => e.preventDefault());
        btn.addEventListener("click", () => {
          const c = btn.dataset.cmd;
          if (c === "link") {
            if (!linkRow) return;
            const sel = getSelection();
            saved = inside() && sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
            linkRow.hidden = false;
            linkIn.value = "https://";
            linkIn.focus();
            linkIn.select();
            return;
          }
          run(c);
        });
      });
      bar.addEventListener("keydown", (e) => {
        const i = buttons.indexOf(document.activeElement);
        if (i < 0) return;
        const next = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: buttons.length - 1 - i }[e.key];
        if (next === void 0) return;
        e.preventDefault();
        const dir = getComputedStyle(bar).direction === "rtl" && /Arrow/.test(e.key) ? -next : next;
        const j = (i + dir + buttons.length) % buttons.length;
        buttons[i].tabIndex = -1;
        buttons[j].tabIndex = 0;
        buttons[j].focus();
      });
      const applyLink = () => {
        const url = linkIn.value.trim();
        linkRow.hidden = true;
        area2.focus();
        if (saved) {
          const sel = getSelection();
          sel.removeAllRanges();
          sel.addRange(saved);
        }
        if (!SAFE_URL.test(url)) {
          toast2?.("Links need to start with https://, http://, mailto: or /");
          saved = null;
          return;
        }
        if (getSelection().isCollapsed) document.execCommand("insertText", false, url);
        document.execCommand("createLink", false, url);
        saved = null;
        refresh();
      };
      $(".ed-link-ok", box)?.addEventListener("click", applyLink);
      $(".ed-link-cancel", box)?.addEventListener("click", () => {
        linkRow.hidden = true;
        saved = null;
        area2.focus();
      });
      linkRow?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          applyLink();
        } else if (e.key === "Escape") {
          e.preventDefault();
          linkRow.hidden = true;
          area2.focus();
        }
      });
      area2.addEventListener("input", refresh);
      area2.addEventListener("keyup", refresh);
      area2.addEventListener("mouseup", refresh);
      area2.addEventListener("paste", (e) => {
        e.preventDefault();
        document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
      });
      area2.addEventListener("keydown", (e) => {
        if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
        const c = { b: "bold", i: "italic", u: "underline" }[e.key.toLowerCase()];
        if (!c) return;
        e.preventDefault();
        run(c);
      });
      document.addEventListener("selectionchange", () => {
        if (inside()) refresh();
      });
      refresh();
    });
  }

  // src/js/components/autosave.js
  var SKIP_TYPES = /^(password|file|submit|button|reset|image)$/;
  var WAIT2 = 700;
  var forms = /* @__PURE__ */ new WeakMap();
  var clock3 = (t2) => new Date(t2).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  var when = (t2) => {
    const d = new Date(t2);
    const today2 = /* @__PURE__ */ new Date();
    return d.toDateString() === today2.toDateString() ? `today at ${clock3(t2)}` : `${d.toLocaleDateString([], { month: "short", day: "numeric" })} at ${clock3(t2)}`;
  };
  function autosave(form, o = {}) {
    if (forms.has(form)) return forms.get(form);
    const key = `ombri.draft.${o.key || form.dataset.autosave || form.id}`;
    const days2 = Number(o.days ?? form.dataset.autosaveDays ?? 7);
    const statusEl = o.status || $("[data-autosave-status]", form);
    let noteEl = o.note || $("[data-autosave-note]", form);
    let timer = 0;
    let writing = false;
    const fields = () => [...form.elements].filter(
      (el) => el.name && !SKIP_TYPES.test(el.type) && !(el.autocomplete || "").startsWith("cc-") && !el.closest("[data-autosave-skip]") && !el.disabled
    );
    function read2() {
      const out = {};
      fields().forEach((el) => {
        var _a, _b;
        const group3 = form.elements.namedItem(el.name);
        const many = group3 instanceof RadioNodeList && el.type === "checkbox";
        if (el.type === "radio") {
          if (el.checked) out[el.name] = el.value;
          else out[_a = el.name] ?? (out[_a] = "");
        } else if (el.type === "checkbox") {
          if (many) {
            out[_b = el.name] ?? (out[_b] = []);
            if (el.checked) out[el.name].push(el.value);
          } else out[el.name] = el.checked;
        } else if (el.multiple) out[el.name] = [...el.selectedOptions].map((x) => x.value);
        else out[el.name] = el.value;
      });
      return out;
    }
    function write2(values) {
      const changed = /* @__PURE__ */ new Set();
      fields().forEach((el) => {
        if (!(el.name in values)) return;
        const v = values[el.name];
        let was;
        if (el.type === "radio" || el.type === "checkbox") {
          was = el.checked;
          el.checked = Array.isArray(v) ? v.includes(el.value) : el.type === "radio" ? el.value === v : Boolean(v);
          if (was !== el.checked) changed.add(el);
        } else if (el.multiple) {
          was = [...el.selectedOptions].map((x) => x.value).join();
          [...el.options].forEach((x) => x.selected = v.includes(x.value));
          if (was !== v.join()) changed.add(el);
        } else if (el.value !== String(v)) {
          el.value = String(v);
          changed.add(el);
        }
      });
      writing = true;
      changed.forEach((el) => {
        const editor = el.type === "hidden" ? el.closest("[data-editor]") : null;
        if (editor) setEditorContent(editor, el.value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      });
      writing = false;
      return changed.size;
    }
    const same2 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const draft = () => {
      try {
        const d = JSON.parse(localStorage.getItem(key) || "null");
        if (!d || !d.values) return null;
        if (days2 > 0 && Date.now() - d.at > days2 * 864e5) {
          localStorage.removeItem(key);
          return null;
        }
        return d;
      } catch {
        return null;
      }
    };
    const original = read2();
    function status(text) {
      if (statusEl) render(statusEl, text);
    }
    function save() {
      clearTimeout(timer);
      const values = read2();
      if (same2(values, original)) {
        clear();
        status("");
        return;
      }
      const at = Date.now();
      try {
        localStorage.setItem(key, JSON.stringify({ at, values }));
        status(html`${icon("check")}Draft saved at <time datetime="${new Date(at).toISOString()}">${clock3(at)}</time>`);
        form.dispatchEvent(new CustomEvent("ombri:draft-saved", { bubbles: true, detail: { at } }));
      } catch {
        status("This browser is not keeping drafts");
      }
    }
    function clear() {
      clearTimeout(timer);
      try {
        localStorage.removeItem(key);
      } catch {
      }
      hideNote();
    }
    function hideNote() {
      if (noteEl) noteEl.hidden = true;
    }
    function showNote(at) {
      if (!noteEl) {
        noteEl = document.createElement("div");
        form.prepend(noteEl);
      }
      noteEl.hidden = false;
      noteEl.className = "as-note";
      noteEl.setAttribute("role", "status");
      render(
        noteEl,
        html`${icon("history")}<span>Your draft from ${when(at)} is back in the form.</span
        ><button type="button" class="btn btn-sm btn-neutral" data-autosave-discard>Discard draft</button>`
      );
    }
    function restore() {
      const d = draft();
      if (!d || same2(d.values, read2())) return false;
      write2(d.values);
      showNote(d.at);
      status(html`${icon("check")}Draft saved at <time datetime="${new Date(d.at).toISOString()}">${clock3(d.at)}</time>`);
      form.dispatchEvent(new CustomEvent("ombri:draft-restored", { bubbles: true, detail: { at: d.at } }));
      return true;
    }
    function discard() {
      clear();
      write2(original);
      status("");
      if (noteEl) {
        noteEl.hidden = false;
        render(noteEl, html`${icon("rotate-ccw")}<span>Draft discarded. The form is as it was.</span>`);
      }
      form.dispatchEvent(new CustomEvent("ombri:draft-discarded", { bubbles: true }));
    }
    const later = (e) => {
      if (writing || e.target.closest?.("[data-autosave-skip]")) return;
      clearTimeout(timer);
      status(html`${spinner()}Saving…`);
      timer = setTimeout(save, WAIT2);
    };
    form.addEventListener("input", later);
    form.addEventListener("change", later);
    form.addEventListener("click", (e) => {
      if (e.target.closest("[data-autosave-discard]")) {
        discard();
        (fields()[0] || form).focus?.();
      }
    });
    form.addEventListener("ombri:sent", clear);
    form.addEventListener("ombri:valid", clear);
    form.addEventListener("submit", () => {
      if (!form.hasAttribute("data-validate") && form.checkValidity()) clear();
    });
    form.addEventListener("reset", () => setTimeout(() => (clear(), status(""))));
    window.addEventListener("pagehide", () => timer && save());
    const api = { save, clear, restore, discard, draft };
    forms.set(form, api);
    restore();
    return api;
  }
  function initAutosave(scope = document) {
    $$("form[data-autosave]", scope).forEach((f) => autosave(f));
  }

  // src/js/components/fields.js
  var kb = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`;
  function counts(scope) {
    $$("textarea[data-count], input[data-count]", scope).forEach((field) => {
      const max = Number(field.dataset.count);
      const out = (field.getAttribute("aria-describedby") || "").split(" ").map((id) => document.getElementById(id)).find((el) => el && el.classList.contains("count"));
      if (!out) return;
      let said = "";
      const draw4 = () => {
        const left = max - field.value.length;
        const text = left >= 0 ? `${left} characters left` : `${-left} characters over the limit`;
        out.classList.toggle("over", left < 0);
        out.classList.toggle("near", left >= 0 && left <= max * 0.1);
        field.setCustomValidity(left < 0 ? text : "");
        if (text !== said) out.textContent = text;
        said = text;
      };
      field.addEventListener("input", draw4);
      draw4();
    });
  }
  function rangeOuts(scope) {
    $$("input[data-range-out]", scope).forEach((range) => {
      const out = document.getElementById(range.dataset.rangeOut);
      if (!out) return;
      const labels = range.dataset.labels ? range.dataset.labels.split("|") : null;
      const say2 = () => {
        const v = Number(range.value);
        const text = labels ? labels[v - Number(range.min || 0)] : `${range.dataset.prefix || ""}${v.toLocaleString()}${range.dataset.unit || ""}`;
        out.value = text;
        if (labels) range.setAttribute("aria-valuetext", text);
        range.style.setProperty("--fill", `${(v - (+range.min || 0)) / ((+range.max || 100) - (+range.min || 0)) * 100}%`);
      };
      range.addEventListener("input", say2);
      say2();
    });
  }
  function steppers(scope) {
    $$("[data-stepper]", scope).forEach((box) => {
      const input = $("input", box);
      const [down, up] = $$("button", box);
      const min = input.min === "" ? -Infinity : Number(input.min);
      const max = input.max === "" ? Infinity : Number(input.max);
      const step3 = Number(input.step) || 1;
      const sync = () => {
        const v = Number(input.value);
        down.disabled = v <= min;
        up.disabled = v >= max;
      };
      const nudge = (d) => {
        const v = Math.min(max, Math.max(min, (Number(input.value) || 0) + d * step3));
        input.value = String(v);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        sync();
        if (d < 0 && down.disabled || d > 0 && up.disabled) input.focus();
      };
      down.addEventListener("click", () => nudge(-1));
      up.addEventListener("click", () => nudge(1));
      input.addEventListener("input", sync);
      sync();
    });
  }
  function dualRanges(scope) {
    $$("[data-dual-range]", scope).forEach((box) => {
      const [lo, hi] = $$('input[type="range"]', box);
      const outLo = $("[data-low]", box);
      const outHi = $("[data-high]", box);
      const min = Number(lo.min);
      const span2 = Number(lo.max) - min;
      const gap = Number(box.dataset.gap || lo.step || 1);
      const unit = box.dataset.prefix || "";
      const draw4 = (moved) => {
        let a = Number(lo.value);
        let b = Number(hi.value);
        if (a > b - gap) {
          if (moved === lo) a = b - gap;
          else b = a + gap;
          lo.value = String(a);
          hi.value = String(b);
        }
        box.style.setProperty("--lo", `${(a - min) / span2 * 100}%`);
        box.style.setProperty("--hi", `${(b - min) / span2 * 100}%`);
        if (outLo) outLo.value = `${unit}${a.toLocaleString()}`;
        if (outHi) outHi.value = `${unit}${b.toLocaleString()}`;
        lo.setAttribute("aria-valuetext", `${unit}${a.toLocaleString()}`);
        hi.setAttribute("aria-valuetext", `${unit}${b.toLocaleString()}`);
      };
      lo.addEventListener("input", () => draw4(lo));
      hi.addEventListener("input", () => draw4(hi));
      draw4();
    });
  }
  var TYPE_ICON = (f) => f.type.startsWith("image/") ? "image" : f.type === "application/pdf" ? "file-text" : /sheet|csv|excel/.test(f.type) ? "sheet" : "file";
  function dropzones(scope, toast2) {
    $$("[data-dropzone]", scope).forEach((zone) => {
      const input = $('input[type="file"]', zone);
      const list = document.getElementById(zone.dataset.dropzone);
      const max = Number(zone.dataset.maxMb || 10) * 1048576;
      let files = [];
      const draw4 = () => {
        render(
          list,
          html`${files.map(
            (f, i) => html`<li class="dz-file">
              <span class="dz-i" data-shape="soft">${icon(TYPE_ICON(f))}</span>
              <span class="dz-t"><b>${f.name}</b><small>${kb(f.size)}</small></span>
              <button type="button" class="dz-x" data-i="${i}" aria-label="Remove ${f.name}">${icon("x")}</button>
            </li>`
          )}`
        );
        zone.classList.toggle("has-files", files.length > 0);
        const none = list.nextElementSibling;
        if (none?.classList.contains("dz-none")) none.hidden = files.length > 0;
        window.Ombri?.shapes?.apply(list);
      };
      const add3 = (picked) => {
        const big = [...picked].filter((f) => f.size > max);
        files = files.concat([...picked].filter((f) => f.size <= max));
        if (big.length) toast2(`${big.map((f) => f.name).join(", ")} is over ${zone.dataset.maxMb || 10} MB and was left out`);
        else if (picked.length) toast2(`${picked.length === 1 ? picked[0].name : `${picked.length} files`} added`);
        draw4();
      };
      input.addEventListener("change", () => {
        add3(input.files);
        input.value = "";
      });
      ["dragenter", "dragover"].forEach(
        (t2) => zone.addEventListener(t2, (e) => {
          e.preventDefault();
          zone.classList.add("over");
        })
      );
      ["dragleave", "drop"].forEach((t2) => zone.addEventListener(t2, () => zone.classList.remove("over")));
      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        if (e.dataTransfer?.files?.length) add3(e.dataTransfer.files);
      });
      list.addEventListener("click", (e) => {
        const x = e.target.closest(".dz-x");
        if (!x) return;
        const [gone] = files.splice(Number(x.dataset.i), 1);
        draw4();
        toast2(`${gone.name} removed`);
        ($(".dz-x", list) || input).focus();
      });
    });
  }
  function initFields({ toast: toast2, scope = document }) {
    counts(scope);
    rangeOuts(scope);
    steppers(scope);
    dualRanges(scope);
    dropzones(scope, toast2);
  }

  // src/js/components/tags.js
  function initTags({ toast: toast2, scope = document }) {
    scope.querySelectorAll("[data-tags]").forEach((box) => {
      const input = $(".tag-in", box);
      const list = $(".tag-list", box);
      const out = $('input[type="hidden"]', box);
      const live2 = $(".tag-live", box);
      const max = Number(box.dataset.max) || Infinity;
      const required = box.hasAttribute("data-required");
      let tags = out.value ? out.value.split(",").filter(Boolean) : [];
      let ready = false;
      const draw4 = () => {
        render(
          list,
          html`${tags.map(
            (t2, i) => html`<li class="tag">
              <span>${t2}</span><button type="button" class="tag-x" data-i="${i}" aria-label="Remove ${t2}">${icon("x")}</button>
            </li>`
          )}`
        );
        const was = out.value;
        out.value = tags.join(",");
        if (ready && was !== out.value) out.dispatchEvent(new Event("change", { bubbles: true }));
        input.setCustomValidity(required && !tags.length ? "Add at least one tag" : "");
        input.placeholder = tags.length >= max ? `Up to ${max} tags` : box.dataset.placeholder || "Add a tag";
        box.classList.toggle("full", tags.length >= max);
      };
      const say2 = (text) => {
        live2.textContent = text;
      };
      const add3 = (raw2) => {
        const t2 = raw2.trim().replace(/,+$/, "");
        if (!t2) return;
        if (tags.length >= max) {
          say2(`You can add up to ${max} tags`);
          toast2(`Up to ${max} tags`);
          return;
        }
        if (tags.some((x) => x.toLowerCase() === t2.toLowerCase())) {
          say2(`${t2} is already added`);
          return;
        }
        tags.push(t2);
        draw4();
        say2(`${t2} added, ${tags.length} tags`);
      };
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === ",") {
          e.preventDefault();
          add3(input.value);
          input.value = "";
        } else if (e.key === "Backspace" && !input.value && tags.length) {
          const gone = tags.pop();
          draw4();
          say2(`${gone} removed`);
        }
      });
      input.addEventListener("input", (e) => {
        if (e.inputType === "insertReplacementText" || box.dataset.suggest && box.dataset.suggest.split("|").includes(input.value)) {
          add3(input.value);
          input.value = "";
        }
      });
      input.addEventListener("blur", () => {
        if (input.value.trim()) {
          add3(input.value);
          input.value = "";
        }
      });
      list.addEventListener("click", (e) => {
        const x = e.target.closest(".tag-x");
        if (!x) return;
        const [gone] = tags.splice(Number(x.dataset.i), 1);
        draw4();
        say2(`${gone} removed`);
        input.focus();
      });
      box.addEventListener("click", (e) => {
        if (e.target === box || e.target === list) input.focus();
      });
      box.closest("form")?.addEventListener("reset", () => {
        tags = [];
        setTimeout(draw4);
      });
      draw4();
      ready = true;
    });
  }

  // src/js/components/combo.js
  var combos = 0;
  function initCombos({ scope = document } = {}) {
    scope.querySelectorAll("[data-combo]").forEach((box) => {
      const n = ++combos;
      const input = $(".combo-in", box);
      const list = $('[role="listbox"]', box);
      const out = $('input[type="hidden"]', box);
      const empty3 = $(".combo-none", box);
      const options2 = $$('[role="option"]', list);
      const label2 = (o) => o.dataset.label || o.textContent.trim();
      options2.forEach((o, i) => {
        o.id || (o.id = `combo${n}-o${i}`);
        o.setAttribute("aria-selected", "false");
      });
      let active = -1;
      let picked = options2.find((o) => o.dataset.value === out.value) || null;
      const shown = () => options2.filter((o) => !o.hidden);
      const setActive = (i) => {
        const vis = shown();
        active = vis.length ? (i + vis.length) % vis.length : -1;
        options2.forEach((o2) => o2.classList.remove("active"));
        const o = vis[active];
        if (o) {
          o.classList.add("active");
          input.setAttribute("aria-activedescendant", o.id);
          scrollWithin(list, o);
        } else input.removeAttribute("aria-activedescendant");
      };
      const place3 = () => {
        box.classList.remove("up");
        const f = input.getBoundingClientRect();
        const below = innerHeight - f.bottom - 18;
        box.classList.toggle("up", list.offsetHeight > below && f.top - 18 > below);
      };
      const open5 = () => {
        if (box.classList.contains("open")) return;
        box.classList.add("open");
        input.setAttribute("aria-expanded", "true");
        place3();
      };
      const close4 = () => {
        box.classList.remove("open");
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
        active = -1;
        options2.forEach((o) => o.classList.remove("active"));
      };
      const filter = () => {
        const typed2 = input.value.trim().toLowerCase();
        const q = picked && input.value === label2(picked) ? "" : typed2;
        options2.forEach((o) => {
          o.hidden = q !== "" && !label2(o).toLowerCase().includes(q);
        });
        if (empty3) empty3.hidden = shown().length > 0;
      };
      const pick4 = (o) => {
        picked = o;
        options2.forEach((x) => x.setAttribute("aria-selected", String(x === o)));
        input.value = label2(o);
        out.value = o.dataset.value;
        out.dispatchEvent(new Event("change", { bubbles: true }));
        input.setCustomValidity("");
        close4();
      };
      const check = () => {
        if (picked && input.value === label2(picked)) return;
        picked = null;
        out.value = "";
        options2.forEach((x) => x.setAttribute("aria-selected", "false"));
        input.setCustomValidity(input.required || input.value ? "Pick one from the list" : "");
      };
      input.addEventListener("input", () => {
        filter();
        open5();
        setActive(0);
        check();
      });
      input.addEventListener("focus", () => {
        filter();
      });
      const reopen = () => {
        filter();
        open5();
        setActive(Math.max(0, shown().indexOf(picked)));
        if (picked && !picked.hidden) scrollWithin(list, picked, "center");
      };
      input.addEventListener("click", () => {
        if (box.classList.contains("open")) close4();
        else reopen();
      });
      input.addEventListener("keydown", (e) => {
        const isOpen = box.classList.contains("open");
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (!isOpen) reopen();
          else setActive(active + (e.key === "ArrowDown" ? 1 : -1));
        } else if (e.key === "Enter" && isOpen) {
          e.preventDefault();
          const o = shown()[active];
          if (o) pick4(o);
        } else if (e.key === "Escape") {
          if (isOpen) {
            e.preventDefault();
            e.stopPropagation();
            close4();
          } else if (input.value) {
            input.value = "";
            check();
          }
        } else if (e.key === "Tab") close4();
      });
      list.addEventListener("pointerdown", (e) => e.preventDefault());
      list.addEventListener("click", (e) => {
        const o = e.target.closest('[role="option"]');
        if (o) pick4(o);
      });
      input.addEventListener("blur", () => {
        close4();
        check();
      });
      box.closest("form")?.addEventListener("reset", () => {
        picked = null;
        setTimeout(() => {
          out.value = "";
          input.setCustomValidity(input.required ? "Pick one from the list" : "");
          options2.forEach((x) => x.setAttribute("aria-selected", "false"));
        });
      });
      if (picked) pick4(picked);
      else check();
    });
  }

  // src/js/components/wizard.js
  function valueOf(form, name) {
    const el = form.elements.namedItem(name);
    if (!el) return "";
    if (el instanceof RadioNodeList || el.type === "radio") {
      const on = [...el.length ? el : [el]].find((r) => r.checked);
      return on ? (form.querySelector(`label[for="${on.id}"] .tile-t b`)?.textContent || on.value).trim() : "";
    }
    if (el.tagName === "SELECT") return el.selectedOptions[0]?.textContent.trim() || "";
    if (el.type === "checkbox") return el.checked ? "Yes" : "No";
    if (el.type === "password") return el.value ? "\u2022".repeat(Math.min(12, el.value.length)) : "";
    return el.value.trim();
  }
  function initWizards({ toast: toast2, scope = document }) {
    $$("form[data-wizard]", scope).forEach((form) => {
      const steps = $$(".wz-step", form);
      const panels = $$(".wz-panel", form);
      const back = $('[data-wz="back"]', form);
      const next = $('[data-wz="next"]', form);
      const finish = $('[type="submit"]', form);
      const bar = $(".wz-bar", form);
      const count = $(".wz-count", form);
      let at = 0;
      let reached = 0;
      const fieldsOf = (panel) => $$("input, select, textarea", panel).filter((f) => !f.disabled && f.type !== "hidden");
      const valid = (panel) => fieldsOf(panel).every((f) => f.checkValidity());
      const show4 = (i, focus = true) => {
        at = i;
        reached = Math.max(reached, i);
        panels.forEach((p, k) => {
          p.hidden = k !== i;
        });
        steps.forEach((s, k) => {
          const li = s.parentElement;
          li.classList.toggle("is-done", k < reached);
          li.classList.toggle("is-now", k === i);
          s.disabled = k > reached;
          if (k === i) s.setAttribute("aria-current", "step");
          else s.removeAttribute("aria-current");
        });
        back.hidden = i === 0;
        next.hidden = i === panels.length - 1;
        finish.hidden = i !== panels.length - 1;
        const share = form.dataset.wzFill === "count" ? (i + 1) / panels.length : i / (panels.length - 1);
        if (bar) bar.style.setProperty("--done", `${share * 100}%`);
        if (count) count.textContent = `Step ${i + 1} of ${panels.length}`;
        if (i === panels.length - 1) {
          $$("[data-review]", form).forEach((el) => {
            el.textContent = valueOf(form, el.dataset.review) || "\u2014";
          });
        }
        if (focus) $("h2, h3", panels[i])?.focus();
      };
      const tryNext = () => {
        const panel = panels[at];
        if (!valid(panel)) {
          panel.classList.add("was-validated");
          fieldsOf(panel).find((f) => !f.checkValidity())?.focus();
          return false;
        }
        panel.classList.remove("was-validated");
        show4(at + 1);
        return true;
      };
      next.addEventListener("click", tryNext);
      back.addEventListener("click", () => show4(at - 1));
      steps.forEach(
        (s, k) => s.addEventListener("click", () => {
          if (k === at) return;
          if (k < at) show4(k);
          else if (k <= reached && valid(panels[at])) show4(k);
          else tryNext();
        })
      );
      form.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target.matches('input:not([type="checkbox"], [type="radio"])') && at < panels.length - 1) {
          e.preventDefault();
          tryNext();
        }
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const panel = panels[at];
        if (!valid(panel)) {
          panel.classList.add("was-validated");
          fieldsOf(panel).find((f) => !f.checkValidity())?.focus();
          return;
        }
        const done2 = $(".wz-done", form.parentElement);
        form.hidden = true;
        if (done2) {
          done2.hidden = false;
          $("h2", done2)?.focus();
        }
        toast2(form.dataset.doneToast || "All done");
      });
      $('[data-wz="again"]', form.parentElement)?.addEventListener("click", () => {
        form.reset();
        panels.forEach((p) => p.classList.remove("was-validated"));
        reached = 0;
        form.hidden = false;
        $(".wz-done", form.parentElement).hidden = true;
        form.dispatchEvent(new Event("input", { bubbles: true }));
        show4(0);
      });
      show4(0, false);
    });
  }

  // src/js/components/inputs.js
  function autosize(scope) {
    $$("textarea[data-autosize]", scope).forEach((ta) => {
      const max = Number(ta.dataset.maxRows || 0);
      const fit2 = () => {
        ta.style.height = "auto";
        const cs = getComputedStyle(ta);
        const line = parseFloat(cs.lineHeight) || 20;
        const pad2 = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
        const cap = max ? max * line + pad2 : Infinity;
        const h = Math.min(ta.scrollHeight + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth), cap);
        ta.style.height = `${h}px`;
        ta.style.overflowY = ta.scrollHeight > cap ? "auto" : "hidden";
      };
      ta.addEventListener("input", fit2);
      new ResizeObserver(() => fit2()).observe(ta.parentElement);
      fit2();
    });
  }
  function avatars(scope, toast2) {
    $$('input[type="file"][data-avatar]', scope).forEach((input) => {
      const img = document.getElementById(input.dataset.avatar);
      if (!img) return;
      const original = img.getAttribute("src");
      let url = "";
      const set2 = (src) => {
        if (url) URL.revokeObjectURL(url);
        url = src && src !== original ? src : "";
        img.src = src || original;
      };
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        if (!file) return;
        const maxMb = Number(input.dataset.maxMb || 0);
        if (!file.type.startsWith("image/")) {
          toast2?.(`${file.name} isn\u2019t a picture`);
          input.value = "";
          return;
        }
        if (maxMb && file.size > maxMb * 1048576) {
          toast2?.(`${file.name} is over ${maxMb} MB`);
          input.value = "";
          return;
        }
        set2(URL.createObjectURL(file));
        toast2?.("New picture shown. It stays in your browser on this sample page.");
      });
      $$(`[data-avatar-clear="${input.id}"]`, scope).forEach(
        (btn) => btn.addEventListener("click", () => {
          input.value = "";
          set2("");
        })
      );
    });
  }
  var HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
  var fullHex = (v) => {
    const m = v.trim().match(HEX);
    if (!m) return "";
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return `#${h.toLowerCase()}`;
  };
  function colors(scope) {
    $$('input[type="color"][data-color-sync]', scope).forEach((well) => {
      const text = document.getElementById(well.dataset.colorSync);
      if (!text) return;
      const show4 = (hex) => {
        well.value = hex;
        text.value = hex;
        text.setCustomValidity("");
        (well.closest(".color-box") || well.closest(".color-field"))?.style.setProperty("--pick", hex);
        $$(`[data-color-for="${well.id}"] [data-color-pick]`, scope).forEach(
          (b) => b.setAttribute("aria-pressed", String(fullHex(b.dataset.colorPick) === hex))
        );
      };
      well.addEventListener("input", () => show4(well.value));
      text.addEventListener("input", () => {
        const hex = fullHex(text.value);
        text.setCustomValidity(hex ? "" : "Use a hex colour like #1e7a5f");
        if (hex) {
          well.value = hex;
          (well.closest(".color-box") || well.closest(".color-field"))?.style.setProperty("--pick", hex);
        }
      });
      text.addEventListener("change", () => {
        const hex = fullHex(text.value);
        if (hex) show4(hex);
      });
      $$(`[data-color-for="${well.id}"] [data-color-pick]`, scope).forEach(
        (b) => b.addEventListener("click", () => show4(fullHex(b.dataset.colorPick)))
      );
      show4(fullHex(well.value) || "#000000");
    });
  }
  var digits = (v) => v.replace(/\D/g, "");
  var group2 = (d, sizes2) => {
    const out = [];
    let i = 0;
    for (const n of sizes2) {
      if (i >= d.length) break;
      out.push(d.slice(i, i + n));
      i += n;
    }
    return out;
  };
  var brandOf = (d) => /^3[47]/.test(d) ? "American Express" : /^4/.test(d) ? "Visa" : /^(5[1-5]|2[2-7])/.test(d) ? "Mastercard" : /^6(011|5)/.test(d) ? "Discover" : "";
  var MASKS = {
    card: {
      pattern: "[0-9 ]{15,23}",
      title: "A card number of 15 or 16 digits",
      mode: "numeric",
      format: (v) => {
        const d = digits(v).slice(0, 19);
        const amex = /^3[47]/.test(d);
        return group2(d.slice(0, amex ? 15 : 19), amex ? [4, 6, 5] : [4, 4, 4, 4, 3]).join(" ");
      }
    },
    expiry: {
      pattern: "(0[1-9]|1[0-2]) / [0-9]{2}",
      title: "Month and year, like 08 / 29",
      mode: "numeric",
      format: (v, del) => {
        let d = digits(v).slice(0, 4);
        if (d.length === 1 && Number(d) > 1) d = `0${d}`;
        if (d.length >= 2) return del && d.length === 2 ? d : `${d.slice(0, 2)} / ${d.slice(2)}`;
        return d;
      }
    },
    cvc: { pattern: "[0-9]{3,4}", title: "3 or 4 digits", mode: "numeric", format: (v) => digits(v).slice(0, 4) },
    phone: {
      pattern: "\\+?[0-9 ]{7,17}",
      title: "A phone number of 7 to 15 digits",
      mode: "tel",
      format: (v) => {
        const plus = v.trim().startsWith("+");
        const d = digits(v).slice(0, 15);
        return (plus ? "+" : "") + group2(d, plus ? [2, 4, 3, 3, 3] : [5, 3, 3, 4]).join(" ");
      }
    },
    date: {
      pattern: "(0[1-9]|[12][0-9]|3[01])/(0[1-9]|1[0-2])/[0-9]{4}",
      title: "Day, month and year, like 24/12/2026",
      mode: "numeric",
      format: (v, del) => {
        const p = group2(digits(v).slice(0, 8), [2, 2, 4]);
        const s = p.join("/");
        const full2 = p.length === 1 && p[0].length === 2 || p.length === 2 && p[1].length === 2;
        return !del && full2 ? `${s}/` : s;
      }
    },
    time: {
      pattern: "([01][0-9]|2[0-3]):[0-5][0-9]",
      title: "A 24-hour time, like 09:30",
      mode: "numeric",
      format: (v, del) => {
        const d = digits(v).slice(0, 4);
        if (d.length > 2 || d.length === 2 && !del) return `${d.slice(0, 2)}:${d.slice(2)}`;
        return d;
      }
    },
    money: {
      pattern: "[0-9,]+(\\.[0-9]{1,2})?",
      title: "An amount, like 1,250.00",
      mode: "decimal",
      format: (v) => {
        const clean = v.replace(/[^\d.]/g, "");
        const [whole = "", ...rest] = clean.split(".");
        const w = whole.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return rest.length ? `${w}.${rest.join("").slice(0, 2)}` : w;
      }
    },
    digits: { pattern: "[0-9]+", title: "Numbers only", mode: "numeric", format: (v) => digits(v) }
  };
  function masks(scope) {
    $$("input[data-mask]", scope).forEach((input) => {
      const m = MASKS[input.dataset.mask];
      if (!m) return;
      if (!input.hasAttribute("pattern")) input.setAttribute("pattern", m.pattern);
      if (!input.hasAttribute("inputmode")) input.setAttribute("inputmode", m.mode);
      if (!input.title) input.title = m.title;
      const brand = input.dataset.maskBrand ? document.getElementById(input.dataset.maskBrand) : null;
      const apply2 = (del) => {
        const before = input.value;
        const caretAtEnd = input.selectionStart === before.length;
        const next = m.format(before, del);
        if (next !== before) {
          input.value = next;
          if (caretAtEnd) input.setSelectionRange(next.length, next.length);
        }
        if (brand) {
          const b = brandOf(digits(next));
          brand.textContent = b || "Card";
          brand.dataset.brand = b ? b.toLowerCase().replace(/\s+/g, "-") : "";
        }
      };
      input.addEventListener("input", (e) => apply2((e.inputType || "").startsWith("delete")));
      if (input.value) apply2(true);
    });
  }
  function meters(scope) {
    $$("[data-meter]", scope).forEach((el) => {
      const v = Math.max(0, Math.min(100, Number(el.dataset.meter) || 0));
      el.style.setProperty("--v", String(v));
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "meter");
        el.setAttribute("aria-valuemin", "0");
        el.setAttribute("aria-valuemax", "100");
      }
      el.setAttribute("aria-valuenow", String(v));
    });
  }
  function checkAll(scope) {
    $$("input[data-indeterminate]", scope).forEach((c) => {
      c.indeterminate = true;
    });
    $$("input[data-check-all]", scope).forEach((all) => {
      const kids = () => $$(`input[type="checkbox"][name="${all.dataset.checkAll}"]`, scope).filter((k) => !k.disabled);
      const draw4 = () => {
        const on = kids().filter((k) => k.checked).length;
        all.checked = on > 0 && on === kids().length;
        all.indeterminate = on > 0 && on < kids().length;
      };
      all.addEventListener("change", () => {
        kids().forEach((k) => {
          k.checked = all.checked;
        });
        draw4();
      });
      kids().forEach((k) => k.addEventListener("change", draw4));
      draw4();
    });
  }
  function inlineEdits(scope, toast2) {
    $$("[data-inline-edit]", scope).forEach((box) => {
      const view = $(".ie-view", box);
      const form = $(".ie-form", box);
      const field = form && $("input, textarea, select", form);
      const value = $(".ie-value", box);
      const editBtn = $(".ie-edit", box);
      if (!view || !form || !field || !value || !editBtn) return;
      const open5 = () => {
        field.value = value.textContent.trim();
        view.hidden = true;
        form.hidden = false;
        field.focus();
        field.select?.();
      };
      const close4 = () => {
        form.hidden = true;
        view.hidden = false;
        editBtn.focus();
      };
      editBtn.addEventListener("click", open5);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!field.checkValidity()) {
          field.reportValidity();
          return;
        }
        const next = field.value.trim();
        const changed = next !== value.textContent.trim();
        value.textContent = next;
        close4();
        if (changed) toast2?.(`${box.dataset.inlineEdit || "Value"} saved`);
      });
      $(".ie-cancel", form)?.addEventListener("click", close4);
      form.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close4();
        }
      });
    });
  }
  function chips(scope, toast2) {
    scope.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-x > button");
      if (!btn || btn.closest("[data-chip-own]")) return;
      const chip = btn.parentElement;
      const box = chip.parentElement;
      const all = $$(".chip-x > button", box);
      const i = all.indexOf(btn);
      const next = all[i + 1] || all[i - 1];
      const name = chip.textContent.trim();
      chip.remove();
      if (next) {
        next.focus();
      } else {
        box.setAttribute("tabindex", "-1");
        box.focus();
      }
      toast2?.(`${name} removed`);
    });
  }
  function moreLabels(scope) {
    $$("[data-more-label][data-bs-target]", scope).forEach((btn) => {
      const target = document.querySelector(btn.dataset.bsTarget);
      if (!target) return;
      const closed = btn.textContent;
      const open5 = btn.dataset.moreLabel;
      target.addEventListener("shown.bs.collapse", () => {
        btn.textContent = open5;
      });
      target.addEventListener("hidden.bs.collapse", () => {
        btn.textContent = closed;
      });
    });
  }
  function initInputs({ toast: toast2, scope = document } = {}) {
    autosize(scope);
    avatars(scope, toast2);
    colors(scope);
    masks(scope);
    checkAll(scope);
    meters(scope);
    inlineEdits(scope, toast2);
    chips(scope, toast2);
    moreLabels(scope);
  }

  // src/js/components/transfer.js
  function initTransfers({ toast: toast2, scope = document } = {}) {
    $$("[data-transfer]", scope).forEach((box) => {
      const [from, to] = $$(".xfer-pane", box);
      if (!from || !to) return;
      const hidden = $('input[type="hidden"]', box);
      const live2 = $(".xfer-live", box);
      const lists3 = { from: $(".xfer-list", from), to: $(".xfer-list", to) };
      const items = (pane) => $$(".xfer-item", pane);
      const shown = (pane) => items(pane).filter((li) => !li.hidden);
      const sync = () => {
        for (const pane of [from, to]) {
          const all = items(pane);
          const n = $(".xfer-n", pane);
          if (n) n.textContent = `${all.filter((li) => $("input", li).checked).length} of ${all.length} ticked`;
          $(".xfer-empty", pane)?.toggleAttribute("hidden", shown(pane).length > 0);
        }
        const pick4 = (dir) => items(dir === "add" ? from : to).some((li) => !li.hidden && $("input", li).checked);
        const any = (pane) => shown(pane).length > 0;
        $$("[data-xfer]", box).forEach((b) => {
          const a = b.dataset.xfer;
          b.disabled = a === "add" ? !pick4("add") : a === "remove" ? !pick4("remove") : a === "add-all" ? !any(from) : !any(to);
        });
        if (hidden)
          hidden.value = items(to).map((li) => li.dataset.value).join(",");
      };
      const move2 = (src, dst, all) => {
        const list = dst === to ? lists3.to : lists3.from;
        const moving = shown(src).filter((li) => all || $("input", li).checked);
        moving.forEach((li) => {
          $("input", li).checked = false;
          list.append(li);
        });
        [...list.children].sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order)).forEach((li) => list.append(li));
        const msg = `${moving.length} ${moving.length === 1 ? "item" : "items"} moved to ${$(".xfer-h b", dst).textContent}`;
        if (live2) live2.textContent = msg;
        if (moving.length) toast2?.(msg);
        filter(dst);
        sync();
      };
      const filter = (pane) => {
        const q = ($('input[type="search"]', pane)?.value || "").trim().toLowerCase();
        items(pane).forEach((li) => {
          li.hidden = q !== "" && !li.textContent.toLowerCase().includes(q);
        });
      };
      items(box).forEach((li, i) => {
        li.dataset.order = String(i);
      });
      box.addEventListener("change", sync);
      [from, to].forEach(
        (pane) => $('input[type="search"]', pane)?.addEventListener("input", () => {
          filter(pane);
          sync();
        })
      );
      box.addEventListener("dblclick", (e) => {
        const li = e.target.closest(".xfer-item");
        if (!li) return;
        $("input", li).checked = true;
        li.closest(".xfer-pane") === from ? move2(from, to) : move2(to, from);
      });
      $$("[data-xfer]", box).forEach(
        (b) => b.addEventListener("click", () => {
          const a = b.dataset.xfer;
          if (a === "add") move2(from, to);
          else if (a === "add-all") move2(from, to, true);
          else if (a === "remove") move2(to, from);
          else move2(to, from, true);
        })
      );
      sync();
    });
  }

  // src/js/layout/sidebar.js
  var OPEN = { duration: 240, easing: "cubic-bezier(.2, 0, 0, 1)" };
  var SHUT = { duration: 200, easing: "cubic-bezier(.4, 0, 1, 1)" };
  var RAIL = { duration: 240, easing: "cubic-bezier(.2, 0, 0, 1)" };
  var RAIL_WAIT = 80;
  function initSidebar({ settings: S, toast: toast2 }) {
    const root2 = document.documentElement;
    const nav = $(".nav-scroll");
    if (!nav) return;
    const desk = matchMedia("(min-width: 992px)");
    $$(".ni > a", nav).forEach((a, i) => {
      a.dataset.nid = String(i);
    });
    const subOf = (li) => li.querySelector(":scope > .sub");
    const btnOf = (li) => li.querySelector(":scope > button");
    const setOpen = (li, open5) => {
      li.classList.toggle("open", open5);
      btnOf(li).setAttribute("aria-expanded", String(open5));
    };
    const resetBelow = (li) => $$(".ni.open, .ni.closing", li).forEach((n) => {
      const sb = subOf(n);
      if (sb) {
        sb.anim?.cancel();
        sb.fade?.cancel();
      }
      n.classList.remove("closing");
      setOpen(n, false);
    });
    function slide(li, open5) {
      const sub = subOf(li);
      const ul = sub.firstElementChild;
      const from = sub.getBoundingClientRect().height;
      sub.rail?.cancel();
      sub.railFade?.cancel();
      sub.anim?.cancel();
      sub.fade?.cancel();
      if (open5) {
        resetBelow(li);
        li.classList.remove("closing");
      }
      setOpen(li, open5);
      if (!open5) li.classList.add("closing");
      const to = sub.getBoundingClientRect().height;
      if (reducedMotion() || !sub.offsetParent) {
        li.classList.remove("closing");
        if (!open5) resetBelow(li);
        return;
      }
      const o = open5 ? OPEN : SHUT;
      sub.anim = sub.animate([{ height: `${from}px` }, { height: `${to}px` }], o);
      sub.fade = ul.animate(
        open5 ? [
          { opacity: 0, transform: "translateY(-4px)" },
          { opacity: 1, transform: "none" }
        ] : [{ opacity: 1 }, { opacity: 0 }],
        o
      );
      sub.anim.onfinish = () => {
        if (!open5) {
          li.classList.remove("closing");
          resetBelow(li);
        }
      };
    }
    function toggle(li) {
      const open5 = !li.classList.contains("open");
      if (open5) {
        const top = li.parentElement.classList.contains("nl");
        const others = top ? $$(".nl > .ni.open", li.closest(".nav-scroll, .fly")) : $$(":scope > .ni.open", li.parentElement);
        others.forEach((n) => {
          if (n !== li) slide(n, false);
        });
      }
      slide(li, open5);
    }
    function setCurrent(a) {
      $$(".ni > a.on, .ni > a.cur", nav).forEach((x) => x.classList.remove("on", "cur"));
      $$(".ni.has-cur", nav).forEach((x) => x.classList.remove("has-cur"));
      a.classList.add(a.closest(".sub") ? "cur" : "on");
      a.setAttribute("aria-current", "page");
      $$(".ni > a[aria-current]", nav).forEach((x) => {
        if (x !== a) x.removeAttribute("aria-current");
      });
      let p = a.parentElement.parentElement.closest(".ni");
      while (p) {
        p.classList.add("has-cur");
        p = p.parentElement.closest(".ni");
      }
    }
    const fly = Object.assign(document.createElement("div"), { className: "fly" });
    fly.setAttribute("role", "group");
    document.body.appendChild(fly);
    let flyFor = null;
    let hideT = 0;
    const rail = () => desk.matches && root2.dataset.sb === "collapsed";
    function hideFly() {
      clearTimeout(hideT);
      fly.classList.remove("show");
      if (flyFor) flyFor.classList.remove("fly-on");
      flyFor = null;
    }
    function place3(li, centred) {
      const r = li.getBoundingClientRect();
      const side2 = $(".side").getBoundingClientRect();
      fly.style.left = `${root2.dir === "rtl" ? side2.left - fly.offsetWidth - 8 : side2.right + 8}px`;
      fly.style.top = centred ? `${r.top + r.height / 2 - fly.offsetHeight / 2}px` : `${Math.max(8, Math.min(r.top - 4, innerHeight - fly.offsetHeight - 8))}px`;
    }
    function showFly(li, focus) {
      clearTimeout(hideT);
      if (flyFor === li && fly.classList.contains("show")) return;
      if (flyFor) flyFor.classList.remove("fly-on");
      flyFor = li;
      li.classList.add("fly-on");
      const sub = subOf(li);
      const label2 = li.querySelector(":scope > :is(a, button) .lbl").textContent;
      fly.classList.toggle("tip", !sub);
      if (!sub) {
        render(fly, html`<div class="fly-h">${label2}</div>`);
        place3(li, true);
        fly.classList.add("show");
        return;
      }
      const ul = sub.firstElementChild.cloneNode(true);
      $$(".ni", ul).forEach((n) => {
        n.classList.remove("open", "closing");
        btnOf(n)?.setAttribute("aria-expanded", "false");
      });
      $$(".sub", ul).forEach((sb) => sb.removeAttribute("style"));
      render(fly, html`<div class="fly-h">${label2}</div>`, ul);
      place3(li, false);
      fly.classList.add("show");
      if (focus) $("a, button", ul)?.focus();
    }
    const soonHide = () => {
      clearTimeout(hideT);
      hideT = setTimeout(hideFly, 180);
    };
    $$(".nl > .ni", nav).forEach((li) => {
      li.addEventListener("mouseenter", () => {
        if (rail()) showFly(li);
      });
      li.addEventListener("mouseleave", () => {
        if (!rail()) return;
        if (subOf(li)) soonHide();
        else hideFly();
      });
      if (!subOf(li)) {
        li.addEventListener("focusin", () => {
          if (rail()) showFly(li);
        });
        li.addEventListener("focusout", () => {
          if (rail()) hideFly();
        });
      }
    });
    fly.addEventListener("mouseenter", () => clearTimeout(hideT));
    fly.addEventListener("mouseleave", soonHide);
    new MutationObserver(hideFly).observe(root2, { attributes: true, attributeFilter: ["data-sb"] });
    desk.addEventListener("change", hideFly);
    document.addEventListener("click", (e) => {
      const inNav = (el) => el && (el.closest(".side") || el.closest(".fly"));
      const btn = e.target.closest(".ni > button");
      if (inNav(btn)) {
        const li = btn.parentElement;
        if (rail() && btn.closest(".side") && li.parentElement.classList.contains("nl")) {
          if (flyFor === li && fly.classList.contains("show")) hideFly();
          else showFly(li, e.detail === 0);
          return;
        }
        toggle(li);
        return;
      }
      const a = e.target.closest(".ni > a");
      if (inNav(a)) {
        hideFly();
        if (a.hasAttribute("data-soon")) {
          e.preventDefault();
          toast2(t("nav.soon", { name: a.querySelector(".lbl").textContent.trim() }));
          return;
        }
        if (a.getAttribute("aria-current") === "page") {
          e.preventDefault();
          if (!desk.matches) document.body.classList.remove("menu-open");
          return;
        }
        setCurrent(a.closest(".fly") ? $(`.ni > a[data-nid="${a.dataset.nid}"]`, nav) : a);
        return;
      }
      if (fly.classList.contains("show") && !e.target.closest(".fly")) hideFly();
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && flyFor) {
        const b = btnOf(flyFor);
        hideFly();
        b.focus();
      }
      if (e.key === "Escape") document.body.classList.remove("menu-open");
    });
    addEventListener("resize", hideFly);
    const side = nav.closest(".side");
    const hoverOpen = (next) => next || side.matches(":hover, :focus-within, .peek");
    const isRail = (open5 = false) => desk.matches && (root2.dataset.sb === "collapsed" || root2.dataset.sb === "hover" && !hoverOpen(open5));
    let railNow = isRail();
    function fold(rail2, wait = 0) {
      if (rail2 === railNow) return;
      railNow = rail2;
      if (reducedMotion()) return;
      $$(".nl > .ni.open > .sub", nav).forEach((sub) => {
        const running = sub.rail?.playState === "running";
        const full2 = sub.scrollHeight;
        const from = running ? sub.getBoundingClientRect().height : rail2 ? full2 : 0;
        sub.rail?.cancel();
        sub.railFade?.cancel();
        const timing = { ...RAIL, delay: running || rail2 ? 0 : wait, fill: "backwards" };
        sub.rail = sub.animate([{ height: `${from}px` }, { height: `${rail2 ? 0 : full2}px` }], timing);
        sub.railFade = sub.firstElementChild.animate([{ opacity: rail2 ? 1 : 0 }, { opacity: rail2 ? 0 : 1 }], {
          ...timing,
          duration: rail2 ? RAIL.duration / 2 : RAIL.duration
        });
      });
    }
    const main = $(".main");
    const shift = parseFloat(getComputedStyle(root2).getPropertyValue("--sb-shift")) || 184;
    const isNarrow = () => desk.matches && (root2.dataset.sb === "collapsed" || root2.dataset.sb === "hover");
    let narrowNow = isNarrow();
    const left = (a) => a?.playState === "running" ? a.offset * (1 - a.effect.getComputedTiming().progress) : 0;
    function moveColumn(narrow) {
      if (narrow === narrowNow) return;
      narrowNow = narrow;
      if (reducedMotion() || !main) {
        main?.slide?.cancel();
        side.slide?.cancel();
        return;
      }
      const dir = root2.getAttribute("dir") === "rtl" ? -1 : 1;
      const dx = (narrow ? shift : -shift) * dir + left(main.slide);
      const dm = (narrow ? -shift : shift) + left(side.slide);
      main.slide?.cancel();
      side.slide?.cancel();
      main.slide = main.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], RAIL);
      main.slide.offset = dx;
      side.slide = side.animate([{ marginInlineEnd: `${dm}px` }, { marginInlineEnd: "0px" }], RAIL);
      side.slide.offset = dm;
    }
    S.subscribe((s, changed) => {
      if (changed.includes("sidebar") || changed.includes("layout")) {
        moveColumn(isNarrow());
        fold(isRail());
      }
    });
    desk.addEventListener("change", () => {
      railNow = isRail();
      narrowNow = isNarrow();
    });
    side.addEventListener("pointerenter", () => fold(isRail(true), RAIL_WAIT));
    side.addEventListener("pointerleave", () => fold(isRail()));
    side.addEventListener("focusin", () => fold(isRail(true), RAIL_WAIT));
    side.addEventListener("focusout", (e) => {
      if (!side.contains(e.relatedTarget)) fold(desk.matches && root2.dataset.sb === "hover" ? !side.matches(":hover, .peek") : isRail());
    });
    $("#sbToggle").addEventListener("click", () => {
      if (desk.matches) S.set("sidebar", S.get("sidebar") === "full" ? "rail" : "full");
      else document.body.classList.toggle("menu-open");
    });
    $("#scrim").addEventListener("click", () => document.body.classList.remove("menu-open"));
    const KEY = "ombri.navScroll";
    addEventListener("pagehide", () => {
      try {
        sessionStorage.setItem(KEY, String(Math.round(nav.scrollTop)));
      } catch {
      }
    });
    let kept = null;
    try {
      kept = sessionStorage.getItem(KEY);
    } catch {
    }
    if (kept !== null) nav.scrollTop = Number(kept) || 0;
    const here = $('.ni > a[aria-current="page"]', nav);
    if (here) {
      const r = here.getBoundingClientRect();
      const box = nav.getBoundingClientRect();
      if (box.height && (r.top < box.top || r.bottom > box.bottom)) nav.scrollTop += r.top - box.top - (box.height - r.height) / 2;
    }
  }

  // src/js/layout/topnav.js
  function initTopnav() {
    const nav = $(".side .nav-scroll");
    const top = $(".main > .top");
    if (!nav || !top) return;
    const groups = [];
    $$(":scope > .grp", nav).forEach((label2) => {
      const list = label2.nextElementSibling;
      if (list?.matches("ul.nl")) groups.push({ label: label2.textContent.trim(), list });
    });
    if (!groups.length) return;
    const leaf = (a) => {
      const link = html`<a class="hn-l" href="${a.getAttribute("href")}">${[...a.cloneNode(true).childNodes]}</a>`.firstElementChild;
      if (a.hasAttribute("aria-current")) link.setAttribute("aria-current", "page");
      if (a.hasAttribute("data-soon")) link.setAttribute("data-soon", "");
      $$(".car", link).forEach((c) => c.remove());
      return link;
    };
    const panelItems = (list) => $$(":scope > .ni", list).map((li) => {
      const btn = $(":scope > button", li);
      if (!btn) return html`<li>${leaf($(":scope > a", li))}</li>`;
      const name = btn.cloneNode(true);
      $$(".car", name).forEach((c) => c.remove());
      return html`<li class="hn-sec">
        <span class="hn-h">${[...name.childNodes]}</span>
        <ul>
          ${$$(":scope > .sub > ul > .ni", li).map((kid) => {
        const sub = $(":scope > button", kid);
        if (!sub) return html`<li>${leaf($(":scope > a", kid))}</li>`;
        return html`<li class="hn-pair">
              <span class="hn-pn">${$(".lbl", sub).textContent.trim()}</span>
              ${$$(":scope > .sub a", kid).map((a) => {
          const l = leaf(a);
          l.classList.add("hn-alt");
          return l;
        })}
            </li>`;
      })}
        </ul>
      </li>`;
    });
    const bar = html`<nav class="hnav" aria-label="Main menu">
    <ul class="hn-bar">
      ${groups.map(
      (g, i) => html`<li class="hn-i${g.list.querySelector('[aria-current="page"]') ? " is-cur" : ""}">
            <button type="button" class="hn-b" aria-expanded="false" aria-controls="hnP${i}">${g.label}${icon("chevron-down")}</button>
            <div class="hn-p${g.list.querySelectorAll("a").length > 10 ? " is-wide" : ""}" id="hnP${i}" hidden>
              <ul class="hn-list">
                ${panelItems(g.list)}
              </ul>
            </div>
          </li>`
    )}
    </ul>
  </nav>`.firstElementChild;
    top.append(bar);
    const buttons = $$(".hn-b", bar);
    const panelOf = (b) => document.getElementById(b.getAttribute("aria-controls"));
    const linksOf = (b) => $$("a", panelOf(b));
    let openBtn = null;
    function close4(focus = false) {
      if (!openBtn) return;
      const b = openBtn;
      openBtn = null;
      b.setAttribute("aria-expanded", "false");
      panelOf(b).hidden = true;
      if (focus) b.focus();
    }
    function open5(b) {
      if (openBtn === b) return;
      close4();
      openBtn = b;
      b.setAttribute("aria-expanded", "true");
      const p = panelOf(b);
      p.hidden = false;
      p.style.removeProperty("--hn-shift");
      const r = p.getBoundingClientRect();
      const rtl2 = document.documentElement.dir === "rtl";
      const over = rtl2 ? 8 - r.left : r.right - (innerWidth - 8);
      if (over > 0) p.style.setProperty("--hn-shift", `${Math.ceil(over)}px`);
    }
    bar.addEventListener("click", (e) => {
      const b = e.target.closest(".hn-b");
      if (b) {
        if (openBtn === b) close4();
        else open5(b);
        return;
      }
      if (e.target.closest(".hn-l")) close4();
    });
    bar.addEventListener("keydown", (e) => {
      const b = e.target.closest(".hn-b");
      const rtl2 = document.documentElement.dir === "rtl";
      const next = rtl2 ? "ArrowLeft" : "ArrowRight";
      const prev = rtl2 ? "ArrowRight" : "ArrowLeft";
      if (b) {
        const i2 = buttons.indexOf(b);
        let to2 = null;
        if (e.key === next) to2 = buttons[(i2 + 1) % buttons.length];
        else if (e.key === prev) to2 = buttons[(i2 - 1 + buttons.length) % buttons.length];
        else if (e.key === "Home") to2 = buttons[0];
        else if (e.key === "End") to2 = buttons[buttons.length - 1];
        else if (e.key === "ArrowDown") {
          e.preventDefault();
          open5(b);
          linksOf(b)[0]?.focus();
          return;
        }
        if (to2) {
          e.preventDefault();
          const was = openBtn;
          to2.focus();
          if (was) open5(to2);
        }
        return;
      }
      if (!openBtn) return;
      const links = linksOf(openBtn);
      const i = links.indexOf(document.activeElement);
      let to = null;
      if (e.key === "ArrowDown") to = links[Math.min(i + 1, links.length - 1)];
      else if (e.key === "ArrowUp") to = i <= 0 ? openBtn : links[i - 1];
      else if (e.key === "Home") to = links[0];
      else if (e.key === "End") to = links[links.length - 1];
      if (to) {
        e.preventDefault();
        to.focus();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && openBtn && bar.contains(document.activeElement)) close4(true);
    });
    document.addEventListener("pointerdown", (e) => {
      if (openBtn && !bar.contains(e.target)) close4();
    });
    bar.addEventListener("focusout", (e) => {
      if (openBtn && !bar.contains(e.relatedTarget)) close4();
    });
    document.addEventListener("ombri:settings", () => close4());
    matchMedia("(min-width: 992px)").addEventListener("change", () => close4());
  }

  // src/js/layout/topbar.js
  var import_dropdown3 = __toESM(require_dropdown(), 1);
  var NOTES = [
    {
      icon: "credit-card",
      shape: "cookie",
      tone: 0,
      t: "Priya paid order #AR-3928",
      m: "$248.00 \xB7 2 min ago",
      unread: true,
      href: "orders.html"
    },
    {
      icon: "package",
      shape: "flower",
      tone: 1,
      t: "Linen tote is running low",
      m: "8 left in stock \xB7 18 min ago",
      unread: true,
      href: "products.html"
    },
    {
      icon: "sparkles",
      shape: "clover",
      tone: 2,
      t: "Diego left a 5-star review",
      m: "Wool throw \xB7 1 hour ago",
      unread: true,
      href: "product.html?id=NW-1170"
    },
    { icon: "file-text", shape: "soft", tone: 3, t: "Your weekly report is ready", m: "Yesterday", unread: false, href: "analytics.html" },
    { icon: "truck", shape: "flower", tone: 4, t: "Hana\u2019s order #AR-3926 was packed", m: "Yesterday", unread: false, href: "orders.html" }
  ];
  var MSGS = [
    { who: "Priya Raman", shape: "cookie", tone: 0, t: "Thanks! Could the tote ship with the throw?", m: "4 min", unread: true },
    { who: "Tom Becker", shape: "soft", tone: 3, t: "The desk lamp arrived, works perfectly.", m: "1 h", unread: true },
    { who: "Hana Sato", shape: "clover", tone: 2, t: "Is the mug set dishwasher safe?", m: "Yesterday", unread: false }
  ];
  var empty2 = (name, title, text) => html`<div class="pop-empty">
    <span class="pop-empty-i" data-shape="cookie">${icon(name, "")}</span><b>${title}</b><span>${text}</span>
  </div>`;
  var skeleton = () => html`<div class="skel" aria-hidden="true">
    <i></i><span><i></i><i></i></span>
  </div>`;
  function initTopbar({ settings: S }) {
    const root2 = document.documentElement;
    const dark = () => root2.dataset.bsTheme === "dark";
    const themeBtn = $("#themeBtn");
    const syncTheme = () => {
      const say2 = dark() ? t("top.lightMode") : t("top.darkMode");
      $$("#themeBtn, [data-theme-toggle]").forEach((b) => {
        b.querySelector("use").setAttribute("href", dark() ? "#i-sun" : "#i-moon");
        const label2 = b.querySelector("[data-theme-label]") || b.querySelector("span");
        if (label2) label2.textContent = say2;
        if (b.dataset.tip) {
          b.dataset.tip = say2;
          b.setAttribute("aria-label", dark() ? t("top.toLight") : t("top.toDark"));
        }
      });
    };
    themeBtn?.addEventListener("click", () => S.toggleScheme());
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-theme-toggle]")) S.toggleScheme();
    });
    S.subscribe(syncTheme);
    syncTheme();
    document.addEventListener("ombri:lang", syncTheme);
    const langMenu = $("#langMenu");
    const LANG_SHAPES = ["cookie", "flower", "clover", "soft"];
    const drawLangs = () => {
      if (!langMenu) return;
      let named = (code) => code;
      try {
        const dn = new Intl.DisplayNames([lang()], { type: "language" });
        named = (code) => dn.of(code) || code;
      } catch {
      }
      const current2 = languages().find((l) => l.code === lang());
      render(
        langMenu,
        html`<div class="pop-h" role="none">
          <p class="pop-title">${t("top.language")}</p>
          <span class="pop-c" lang="${current2?.code}">${current2?.name}</span>
        </div>
        <div class="pop-list" role="none">
          ${languages().map((l, i) => {
          const on = l.code === lang();
          return html`<button
              type="button"
              class="dropdown-item pop-i"
              role="menuitemradio"
              aria-checked="${String(on)}"
              data-lang="${l.code}"
            >
              <span class="fi ${tone(i)}" data-shape="${LANG_SHAPES[i % LANG_SHAPES.length]}" aria-hidden="true"
                ><span class="pop-code">${l.code}</span></span
              ><span class="txt"><b lang="${l.code}">${l.name}</b><small>${named(l.code)}${on ? ` \xB7 ${t("top.inUse")}` : ""}</small></span
              ><span class="pop-tick">${on ? icon("check") : ""}</span>
            </button>`;
        })}
        </div>
        <div class="pop-f" role="none">
          <a class="dropdown-item pop-more" role="menuitem" href="settings.html#account"
            >${icon("settings-2")}<span>${t("top.langSettings")}</span></a
          >
        </div>`
      );
      applyShapes(langMenu);
    };
    langMenu?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (b) use(b.dataset.lang, S);
    });
    drawLangs();
    document.addEventListener("ombri:lang", drawLangs);
    if (!$("#noteBtn")) return;
    const noteBtn = $("#noteBtn");
    const msgBtn = $("#msgBtn");
    const noteList = $("#noteList");
    const msgList = $("#msgList");
    let noteFilter = "all";
    let noteSeen = false;
    function labelBell(unread) {
      noteBtn.querySelector(".pip").textContent = unread ? String(unread) : "";
      noteBtn.setAttribute("aria-label", unread ? t("top.notificationsUnread", { n: unread }) : t("top.notifications"));
    }
    function drawNotes() {
      const unread = NOTES.filter((n) => n.unread).length;
      labelBell(unread);
      $("#noteCount").textContent = unread ? t("top.newCount", { n: unread }) : "";
      $("#noteAll").hidden = !unread;
      const rows2 = NOTES.map((n, i) => [n, i]).filter(([n]) => noteFilter === "all" || n.unread);
      render(
        noteList,
        rows2.length ? html`${rows2.map(
          ([n, i]) => html`<a class="dropdown-item pop-i${n.unread ? " unread" : ""}" href="${n.href}" data-n="${i}"
                ><span class="fi ${tone(n.tone)}" data-shape="${n.shape}">${icon(n.icon)}</span
                ><span class="txt"><b>${n.t}</b><small>${n.m}</small></span
                ><span class="ud">${n.unread ? html`<span class="visually-hidden">${t("top.unread")}</span>` : ""}</span></a
              >`
        )}` : empty2("bell-off", t("top.caughtUp"), t("top.caughtUpText"))
      );
      applyShapes(noteList);
    }
    function drawMsgs() {
      const unread = MSGS.filter((m) => m.unread).length;
      msgBtn.querySelector(".dot").hidden = !unread;
      msgBtn.setAttribute("aria-label", unread ? t("top.messagesUnread", { n: unread }) : t("top.messages"));
      $("#msgCount").textContent = unread ? t("top.unreadCount", { n: unread }) : "";
      render(
        msgList,
        MSGS.length ? html`${MSGS.map(
          (m, i) => html`<a class="dropdown-item pop-i${m.unread ? " unread" : ""}" href="email.html" data-m="${i}"
                ><span class="av ${tone(m.tone)}" data-shape="${m.shape}">${initials(m.who)}</span
                ><span class="txt"><b>${m.who}</b><em>${m.t}</em></span
                ><small class="tm">${m.m}</small><span class="ud"></span
              ></a>`
        )}` : empty2("inbox", t("top.noMessages"), t("top.noMessagesText"))
      );
      applyShapes(msgList);
    }
    const hideMenu = (btn) => import_dropdown3.default.getOrCreateInstance(btn).hide();
    noteBtn.addEventListener("shown.bs.dropdown", () => {
      if (noteSeen) {
        applyShapes(noteList);
        return;
      }
      noteSeen = true;
      if (reducedMotion()) {
        drawNotes();
        return;
      }
      render(noteList, skeleton(), skeleton(), skeleton());
      setTimeout(drawNotes, 450);
    });
    msgBtn.addEventListener("shown.bs.dropdown", () => applyShapes(msgList));
    $("#noteAll").addEventListener("click", () => {
      NOTES.forEach((n) => {
        n.unread = false;
      });
      drawNotes();
      $('.pop-seg [aria-pressed="true"]').focus();
    });
    $$(".pop-seg button").forEach(
      (b) => b.addEventListener("click", () => {
        noteFilter = b.dataset.f;
        $$(".pop-seg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        drawNotes();
      })
    );
    noteList.addEventListener("click", (e) => {
      const a = e.target.closest("[data-n]");
      if (!a) return;
      NOTES[a.dataset.n].unread = false;
      drawNotes();
      hideMenu(noteBtn);
    });
    msgList.addEventListener("click", (e) => {
      const a = e.target.closest("[data-m]");
      if (!a) return;
      MSGS[a.dataset.m].unread = false;
      drawMsgs();
      hideMenu(msgBtn);
    });
    drawNotes();
    drawMsgs();
    render(noteList);
    document.addEventListener("ombri:lang", () => {
      if (noteSeen) drawNotes();
      else labelBell(NOTES.filter((n) => n.unread).length);
      drawMsgs();
    });
    document.addEventListener("shown.bs.dropdown", (e) => applyShapes(e.target.closest(".dropdown, .dropup") || document));
  }

  // src/js/layout/shell.js
  var LAYOUT_KEYS = ["sidebar", "nav", "width", "density", "text", "radius", "figures", "dir", "header", "motion"];
  function initShell({ settings: S, toast: toast2 }) {
    const root2 = document.documentElement;
    if (window.chrome && CSS.supports("backdrop-filter", "url(#lensf) blur(3px)")) root2.classList.add("lens");
    const ring2 = (kind, size, opacity) => svg`<path d="${shapeData(kind, size, size)}" transform="translate(${200 - size / 2} ${200 - size / 2})" stroke-opacity="${opacity}"></path>`;
    $$(".hero-art").forEach((el) => {
      render(el, svg`<g>${ring2("cookie", 380, 0.12)}${ring2("cookie", 220, 0.14)}</g><g>${ring2("flower", 300, 0.1)}</g>`);
    });
    let redrawT = 0;
    const moveMs = (parseFloat(getComputedStyle(root2).getPropertyValue("--sb-t")) || 0.24) * 1e3;
    const relayout = () => {
      clearTimeout(redrawT);
      root2.classList.remove("is-moving");
      applyShapes();
      document.dispatchEvent(new CustomEvent("ombri:relayout"));
    };
    const ANIMATED_KEYS = ["sidebar", "nav"];
    S.subscribe((s, changed) => {
      if (!changed.some((k) => LAYOUT_KEYS.includes(k))) return;
      clearTimeout(redrawT);
      const wait = !reducedMotion() && changed.some((k) => ANIMATED_KEYS.includes(k));
      if (wait) {
        root2.classList.add("is-moving");
        redrawT = setTimeout(relayout, moveMs + 40);
      } else requestAnimationFrame(relayout);
    });
    addEventListener("scroll", () => root2.classList.toggle("scrolled", scrollY > 4), { passive: true });
    document.addEventListener("click", (e) => {
      const t2 = e.target.closest("[data-toast]");
      if (!t2) return;
      e.preventDefault();
      toast2(t2.dataset.toast);
    });
    document.fonts.ready.then(relayout);
    applyShapes();
    requestAnimationFrame(() => {
      document.body.classList.add("ready");
      setTimeout(() => $(".head h1")?.classList.add("wide"), 250);
    });
  }

  // src/js/ombri.js
  /*!
   * Ombri admin template, shared script (built to js/ombri.min.js).
   * Every page loads it after the page markup; page scripts (js/pages/*.min.js) load after it
   * and use the API below. ombri-settings.js runs earlier, in <head>, so settings apply before paint.
   *
   * window.Ombri:
   *   settings   the settings API (from ombri-settings.js)
   *   customizer { open, close, element }
   *   command    { open, close, register(items) }   (null on the blank layout, which has no sidebar)
   *   toast(message, { undo, ms })
   *   i18n       { t, use, add, apply, lang, languages }   the interface language (core/i18n.js)
   *   charts     { area, bars, ring, wave, countUp, tabs, smooth, figure }   (the hero and first-row charts)
   *   viz, stats, table       charts, stat cards and data tables come from the data add-on, js/ombri-data.min.js
   *                           (src/js/ombri-data.js), which the build adds only to the pages that use them
   *   dateRange(host, opts)   date-range picker with presets and a two-month calendar
   *   states     { loading, empty }
   *   data       { rng, series, pick, days, label }   seeded sample-data helpers
   *   dom        { $, $$, html, svg, raw, render, icon, fmt, initials, tone, esc, reducedMotion, layoutMoving, onResize }
   *   shapes     { apply, path, data }
   *   faces      { face(seed), apply(scope) }   illustrated people for avatars (.av with initials; .av-initials keeps letters)
   *   scenes     { scene(name), apply(scope) }  scene drawings for error, empty and coming-soon moments ([data-scene])
   *   initTips(scope)         switch on Bootstrap tooltips and popovers inside scope
   *   lightbox(el)            open the picture viewer on an item (components/lightbox.js)
   *   tour(name)              start a guided tour (components/tour.js)
   *   crop(el)                the cropper on an element: { area, toBlob, setImage } (components/cropper.js)
   *   autosave(form, opts)    keep a form's draft in the browser: { save, clear, restore, discard, draft }
   *                           (components/autosave.js)
   *   enhance(scope)          switch on the field helpers (fields, tags, searchable selects, tips, players, sliders) in markup a page adds
   *                           later; call it once for each new piece, never on markup that was there at load
   *
   * Data attributes that work on every page: see components/forms.js (validation, password, one-time code,
   * send again), fields.js (character count, range read-out, stepper, two-handle range, drop area), tags.js,
   * combo.js (searchable select), wizard.js (step-by-step form), actions.js (go back, reload, copy), sortable.js
   * (drag into order), tree.js (tree view), cards.js (card actions), context.js (right-click menus), repeater.js
   * (repeating groups of fields), signature.js (signature field), lightbox.js (picture viewer), tabs.js (tabs
   * that close and open), tour.js (guided tour), cropper.js (image cropper), autosave.js (form drafts), player.js
   * (video player), slider.js (a row of cards that scrolls, with arrows and dots) and imgload.js (a shimmer
   * until a picture arrives).
   *
   * window.bootstrap is Bootstrap's own API: Collapse, Dropdown, Tooltip and Popover from here, and Modal, Offcanvas,
   * Tab, Toast, Alert, Button, Carousel and ScrollSpy from js/ombri-bs.min.js on the pages that use them.
   */
  var Ombri = window.Ombri || {};
  window.Ombri = Ombri;
  window.bootstrap = Object.assign(window.bootstrap || {}, bootstrap);
  Ombri.bootstrapParts = SHARED_PARTS;
  var settings = Ombri.settings;
  var toast = createToast(document.body, "toast-o");
  var customizer = initCustomizer({ settings });
  var command = document.querySelector(".side") ? initCommand({ settings, customizer }) : null;
  Object.assign(Ombri, {
    customizer,
    command,
    toast,
    i18n: {
      t,
      num,
      add: add2,
      apply,
      lang,
      languages,
      use: (code) => use(code, settings)
    },
    charts: charts_exports,
    dateRange,
    picker,
    colorPicker,
    states: states_exports,
    data: data_exports,
    dom: dom_exports,
    shapes: { apply: applyShapes, path: shapePath, data: shapeData },
    faces: { face, apply: initFaces },
    scenes: { scene, apply: initScenes },
    initTips,
    lightbox: openLightbox,
    tour: startTour,
    crop,
    autosave,
    enhance: (scope) => {
      initFields({ toast, scope });
      initTags({ toast, scope });
      initCombos({ scope });
      initTips(scope);
      apply(scope);
      initTrees(scope);
      initCroppers(scope);
      applyShapes(scope);
      initPlayers(scope);
      initSliders(scope);
    }
  });
  initI18n({ settings });
  initSidebar({ settings, toast });
  initTopnav();
  initTopbar({ settings });
  initShell({ settings, toast });
  initFields({ toast });
  initTags({ toast });
  initCombos();
  initInputs({ toast });
  initPickers();
  initColorPickers();
  initSuggest();
  initSelectLists();
  initTransfers({ toast });
  initEditors({ toast });
  initWizards({ toast });
  initForms({ toast });
  initActions({ toast });
  initSortable();
  initArrange({ toast });
  initTrees();
  initCards({ toast });
  initContextMenus();
  initRepeaters({ toast });
  initSignatures();
  initLightbox();
  initPlayers();
  initSliders();
  initImgLoad();
  initClosableTabs({ toast });
  initTour();
  initCroppers();
  initAutosave();
  initTips();
  initFaces();
  initScenes();
  initBidi({ settings });
  initScrollHints();
})();
