(function () {
  if (typeof window === "undefined") return;

  function patchFetchOn(target) {
    if (!target) return;
    try {
      var desc = Object.getOwnPropertyDescriptor(target, "fetch");
      if (desc && desc.configurable && !desc.writable && !desc.set) {
        var origFetch = typeof desc.get === "function" ? desc.get.call(window) : window.fetch;
        Object.defineProperty(target, "fetch", {
          configurable: true,
          enumerable: true,
          get: function () {
            return origFetch;
          },
          set: function (val) {
            if (typeof val === "function") origFetch = val;
          },
        });
      }
    } catch (_) {
      // ignore if non-configurable
    }
  }

  patchFetchOn(window);
  try {
    patchFetchOn(Object.getPrototypeOf(window));
  } catch (_) {
    // ignore
  }

  var EXT_RE = /(?:chrome|moz|safari|safari-web)-extension:\/\/|requests\.js|executors\/200\.js/i;
  var FETCH_ERR_RE = /Cannot set property fetch of #<Window>/i;

  function shouldSuppress(value) {
    return typeof value === "string" && (EXT_RE.test(value) || FETCH_ERR_RE.test(value));
  }

  window.addEventListener(
    "error",
    function (event) {
      var filename = event && event.filename;
      var msg = event && event.message;
      var stack = event && event.error && event.error.stack;
      if (shouldSuppress(filename) || shouldSuppress(msg) || shouldSuppress(stack)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );

  window.addEventListener(
    "unhandledrejection",
    function (event) {
      var reason = event && event.reason;
      var stack = reason && reason.stack;
      var message = reason && reason.message;
      if (shouldSuppress(stack) || shouldSuppress(message)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );

  var prevOnError = window.onerror;
  window.onerror = function (message, source, lineno, colno, error) {
    var stack = error && error.stack;
    if (shouldSuppress(String(message || "")) || shouldSuppress(String(source || "")) || shouldSuppress(stack)) {
      return true;
    }
    if (typeof prevOnError === "function") {
      return prevOnError.call(this, message, source, lineno, colno, error);
    }
    return false;
  };
})();
