/**
 * BindingManager
 * Author: Omaine Lewis
 * Company: Lewis Advirtising & Marketing
 *
 * Provides a lightweight two-way binding system between a JavaScript data
 * object and DOM elements. It creates reactive proxies for data objects
 * and keeps a registry of bindings (dot-separated paths -> DOM elements).
 * When a bound element changes, the corresponding property on the data
 * object is updated. When the data object changes programmatically, bound
 * elements are updated.
 *
 * Example:
 * const manager = new BindingManager();
 * const proxy = manager.bindElement(inputEl, dataObj, 'user.name');
 *
 * The class is intentionally small and framework-agnostic.
 */
export class BindingManager {
  /**
   * Create a new BindingManager.
   * Initializes internal maps used to track bindings and created proxies.
   */
  constructor() {
    this.bindings = new Map();
    this.proxies = new WeakMap();
  }

  /**
   * Bind a DOM element to a property path on a data object.
   * Creates a reactive proxy for `data` (if not already created), sets the
   * element's initial value from the data, and registers an event listener
   * to update the data when the element changes.
   *
   * @param {HTMLElement} element - DOM element to bind (input, textarea, select, or other).
   * @param {Object} data - Plain object that will be wrapped with a Proxy.
   * @param {string} path - Dot-separated path into `data` (e.g. "user.name").
   * @returns {Object} Reactive proxy wrapping `data`.
   */
  bindElement(element, data, path) {
    const proxy = this._reactive(data);

    // Set initial value
    this._updateElement(element, this._getValue(proxy, path));

    // Create listener
    const listener = this._createListener(proxy, path);
    const eventType = this._getEventType(element);
    element.addEventListener(eventType, listener);

    // Store binding
    if (!this.bindings.has(path)) {
      this.bindings.set(path, new Set());
    }
    this.bindings.get(path).add({ element, listener, eventType });

    // Return proxy for further use (optional)
    return proxy;
  }

  /**
   * Determine the most appropriate event type for an input element.
   * Checkboxes and radio buttons use 'change'; other inputs use 'input'.
   * @private
   * @param {HTMLElement} element
   * @returns {string}
   */
  _getEventType(element) {
    const tag = element.tagName.toLowerCase();
    const type = element.type;
    if (tag === 'input' && (type === 'checkbox' || type === 'radio')) {
      return 'change';
    }
    return 'input';
  }

  /**
   * Create an input/change event listener that writes the element value
   * back to the reactive `proxy` at the specified `path`.
   * @private
   * @param {Object} proxy - Reactive proxy returned from `_reactive`.
   * @param {string} path - Dot-separated property path.
   * @returns {Function} Event listener.
   */
  _createListener(proxy, path) {
    return (e) => {
      let value;
      if (e.target.type === 'checkbox') {
        value = e.target.checked;
      } else if (e.target.type === 'radio') {
        value = e.target.value;
      } else {
        value = e.target.value;
      }
      this._setValue(proxy, path, value);
    };
  }

  /**
   * Update all DOM elements bound to the given `path` with `newValue`.
   * Called by the reactive proxy when a property changes.
   *
   * @param {string} path
   * @param {*} newValue
   */
  updateBoundElements(path, newValue) {
    const bindings = this.bindings.get(path);
    if (bindings) {
      bindings.forEach(({ element }) => this._updateElement(element, newValue));
    }
  }

  /**
   * Make an object deeply reactive using `Proxy`.
   * Wraps nested objects on-demand and stores proxies in a WeakMap to avoid
   * re-wrapping the same object.
   *
   * @private
   * @param {*} obj - Object to wrap; non-objects are returned as-is.
   * @param {string} [rootPath=''] - Internal use only; path prefix for nested objects.
   * @returns {*} Proxy-wrapped object (or the original value for non-objects).
   */
  _reactive(obj, rootPath = '') {
    if (obj === null || typeof obj !== 'object') return obj;

    // Return existing proxy if already wrapped
    if (this.proxies.has(obj)) return this.proxies.get(obj);

    const self = this;
    const handler = {
      get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        // If value is object, make it reactive too
        if (value && typeof value === 'object') {
          const nestedPath = rootPath ? `${rootPath}.${prop}` : prop;
          return self._reactive(value, nestedPath);
        }
        return value;
      },
      set(target, prop, newValue, receiver) {
        const oldValue = target[prop];
        if (oldValue === newValue) return true;
        const result = Reflect.set(target, prop, newValue, receiver);
        // Compute full path and notify
        const fullPath = rootPath ? `${rootPath}.${prop}` : prop;
        self.updateBoundElements(fullPath, newValue);
        return result;
      }
    };

    const proxy = new Proxy(obj, handler);
    this.proxies.set(obj, proxy);
    return proxy;
  }

  /**
   * Update a single DOM element with a value. Handles different element
   * types appropriately (checkbox, radio, inputs, textarea, select, others).
   * @private
   * @param {HTMLElement} el
   * @param {*} value
   */
  _updateElement(el, value) {
    const tag = el.tagName.toLowerCase();
    if (tag === 'input' && el.type === 'checkbox') {
      el.checked = !!value;
    } else if (tag === 'input' && el.type === 'radio') {
      el.checked = (el.value === value);
    } else if (tag === 'input' || tag === 'textarea' || tag === 'select') {
      el.value = value != null ? value : '';
    } else {
      el.textContent = value != null ? value : '';
    }
  }

  /**
   * Read a nested value from `obj` using a dot-separated `path`.
   * Returns `undefined` if any intermediate property is missing.
   * @private
   * @param {Object} obj
   * @param {string} path
   * @returns {*}
   */
  _getValue(obj, path) {
    return path.split('.').reduce((cur, key) => cur?.[key], obj);
  }

  /**
   * Write a value to `obj` at the dot-separated `path`, creating nested
   * intermediate objects as needed.
   * @private
   * @param {Object} obj
   * @param {string} path
   * @param {*} value
   */
  _setValue(obj, path, value) {
    const parts = path.split('.');
    const last = parts.pop();
    const target = parts.reduce((cur, key) => cur[key] = cur[key] || {}, obj);
    target[last] = value;
  }

  /**
   * Remove all bindings and event listeners, and reset proxy cache.
   * Use this when tearing down UI to avoid memory leaks.
   */
  clear() {
    // Remove all event listeners
    for (const set of this.bindings.values()) {
      set.forEach(({ element, listener, eventType }) => {
        element.removeEventListener(eventType, listener);
      });
    }
    this.bindings.clear();
    this.proxies = new WeakMap();
  }
}