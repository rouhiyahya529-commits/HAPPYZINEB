var gh = e => {
    throw TypeError(e)
};
var $l = (e, t, n) => t.has(e) || gh("Cannot " + n);
var R = (e, t, n) => ($l(e, t, "read from private field"), n ? n.call(e) : t.get(e)),
    ee = (e, t, n) => t.has(e) ? gh("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n),
    K = (e, t, n, r) => ($l(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n),
    Le = (e, t, n) => ($l(e, t, "access private method"), n);
var Co = (e, t, n, r) => ({
    set _(s) {
        K(e, t, s, n)
    },
    get _() {
        return R(e, t, r)
    }
});

function Bw(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const s in r)
                if (s !== "default" && !(s in e)) {
                    const i = Object.getOwnPropertyDescriptor(r, s);
                    i && Object.defineProperty(e, s, i.get ? i : {
                        enumerable: !0,
                        get: () => r[s]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
    new MutationObserver(s => {
        for (const i of s)
            if (i.type === "childList")
                for (const o of i.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(s) {
        const i = {};
        return s.integrity && (i.integrity = s.integrity), s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i
    }

    function r(s) {
        if (s.ep) return;
        s.ep = !0;
        const i = n(s);
        fetch(s.href, i)
    }
})();

function Ig(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Vg = {
        exports: {}
    },
    nl = {},
    Fg = {
        exports: {}
    },
    q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ao = Symbol.for("react.element"),
    Uw = Symbol.for("react.portal"),
    Ww = Symbol.for("react.fragment"),
    Hw = Symbol.for("react.strict_mode"),
    Kw = Symbol.for("react.profiler"),
    Gw = Symbol.for("react.provider"),
    Yw = Symbol.for("react.context"),
    Qw = Symbol.for("react.forward_ref"),
    Xw = Symbol.for("react.suspense"),
    qw = Symbol.for("react.memo"),
    Zw = Symbol.for("react.lazy"),
    yh = Symbol.iterator;

function Jw(e) {
    return e === null || typeof e != "object" ? null : (e = yh && e[yh] || e["@@iterator"], typeof e == "function" ? e : null)
}
var zg = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    },
    $g = Object.assign,
    Bg = {};

function Hs(e, t, n) {
    this.props = e, this.context = t, this.refs = Bg, this.updater = n || zg
}
Hs.prototype.isReactComponent = {};
Hs.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
};
Hs.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
};

function Ug() {}
Ug.prototype = Hs.prototype;

function gd(e, t, n) {
    this.props = e, this.context = t, this.refs = Bg, this.updater = n || zg
}
var yd = gd.prototype = new Ug;
yd.constructor = gd;
$g(yd, Hs.prototype);
yd.isPureReactComponent = !0;
var vh = Array.isArray,
    Wg = Object.prototype.hasOwnProperty,
    vd = {
        current: null
    },
    Hg = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Kg(e, t, n) {
    var r, s = {},
        i = null,
        o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (i = "" + t.key), t) Wg.call(t, r) && !Hg.hasOwnProperty(r) && (s[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1) s.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++) l[u] = arguments[u + 2];
        s.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps, a) s[r] === void 0 && (s[r] = a[r]);
    return {
        $$typeof: ao,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: vd.current
    }
}

function eS(e, t) {
    return {
        $$typeof: ao,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}

function xd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ao
}

function tS(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var xh = /\/+/g;

function Bl(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? tS("" + e.key) : t.toString(36)
}

function Xo(e, t, n, r, s) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var o = !1;
    if (e === null) o = !0;
    else switch (i) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (e.$$typeof) {
                case ao:
                case Uw:
                    o = !0
            }
    }
    if (o) return o = e, s = s(o), e = r === "" ? "." + Bl(o, 0) : r, vh(s) ? (n = "", e != null && (n = e.replace(xh, "$&/") + "/"), Xo(s, t, n, "", function(u) {
        return u
    })) : s != null && (xd(s) && (s = eS(s, n + (!s.key || o && o.key === s.key ? "" : ("" + s.key).replace(xh, "$&/") + "/") + e)), t.push(s)), 1;
    if (o = 0, r = r === "" ? "." : r + ":", vh(e))
        for (var a = 0; a < e.length; a++) {
            i = e[a];
            var l = r + Bl(i, a);
            o += Xo(i, t, n, l, s)
        } else if (l = Jw(e), typeof l == "function")
            for (e = l.call(e), a = 0; !(i = e.next()).done;) i = i.value, l = r + Bl(i, a++), o += Xo(i, t, n, l, s);
        else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o
}

function Eo(e, t, n) {
    if (e == null) return e;
    var r = [],
        s = 0;
    return Xo(e, r, "", "", function(i) {
        return t.call(n, i, s++)
    }), r
}

function nS(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
    }
    if (e._status === 1) return e._result.default;
    throw e._result
}
var Ge = {
        current: null
    },
    qo = {
        transition: null
    },
    rS = {
        ReactCurrentDispatcher: Ge,
        ReactCurrentBatchConfig: qo,
        ReactCurrentOwner: vd
    };

function Gg() {
    throw Error("act(...) is not supported in production builds of React.")
}
q.Children = {
    map: Eo,
    forEach: function(e, t, n) {
        Eo(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return Eo(e, function() {
            t++
        }), t
    },
    toArray: function(e) {
        return Eo(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!xd(e)) throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
q.Component = Hs;
q.Fragment = Ww;
q.Profiler = Kw;
q.PureComponent = gd;
q.StrictMode = Hw;
q.Suspense = Xw;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = rS;
q.act = Gg;
q.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = $g({}, e.props),
        s = e.key,
        i = e.ref,
        o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref, o = vd.current), t.key !== void 0 && (s = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
        for (l in t) Wg.call(t, l) && !Hg.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1) r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++) a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: ao,
        type: e.type,
        key: s,
        ref: i,
        props: r,
        _owner: o
    }
};
q.createContext = function(e) {
    return e = {
        $$typeof: Yw,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    }, e.Provider = {
        $$typeof: Gw,
        _context: e
    }, e.Consumer = e
};
q.createElement = Kg;
q.createFactory = function(e) {
    var t = Kg.bind(null, e);
    return t.type = e, t
};
q.createRef = function() {
    return {
        current: null
    }
};
q.forwardRef = function(e) {
    return {
        $$typeof: Qw,
        render: e
    }
};
q.isValidElement = xd;
q.lazy = function(e) {
    return {
        $$typeof: Zw,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: nS
    }
};
q.memo = function(e, t) {
    return {
        $$typeof: qw,
        type: e,
        compare: t === void 0 ? null : t
    }
};
q.startTransition = function(e) {
    var t = qo.transition;
    qo.transition = {};
    try {
        e()
    } finally {
        qo.transition = t
    }
};
q.unstable_act = Gg;
q.useCallback = function(e, t) {
    return Ge.current.useCallback(e, t)
};
q.useContext = function(e) {
    return Ge.current.useContext(e)
};
q.useDebugValue = function() {};
q.useDeferredValue = function(e) {
    return Ge.current.useDeferredValue(e)
};
q.useEffect = function(e, t) {
    return Ge.current.useEffect(e, t)
};
q.useId = function() {
    return Ge.current.useId()
};
q.useImperativeHandle = function(e, t, n) {
    return Ge.current.useImperativeHandle(e, t, n)
};
q.useInsertionEffect = function(e, t) {
    return Ge.current.useInsertionEffect(e, t)
};
q.useLayoutEffect = function(e, t) {
    return Ge.current.useLayoutEffect(e, t)
};
q.useMemo = function(e, t) {
    return Ge.current.useMemo(e, t)
};
q.useReducer = function(e, t, n) {
    return Ge.current.useReducer(e, t, n)
};
q.useRef = function(e) {
    return Ge.current.useRef(e)
};
q.useState = function(e) {
    return Ge.current.useState(e)
};
q.useSyncExternalStore = function(e, t, n) {
    return Ge.current.useSyncExternalStore(e, t, n)
};
q.useTransition = function() {
    return Ge.current.useTransition()
};
q.version = "18.3.1";
Fg.exports = q;
var S = Fg.exports;
const _ = Ig(S),
    Yg = Bw({
        __proto__: null,
        default: _
    }, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sS = S,
    iS = Symbol.for("react.element"),
    oS = Symbol.for("react.fragment"),
    aS = Object.prototype.hasOwnProperty,
    lS = sS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    uS = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Qg(e, t, n) {
    var r, s = {},
        i = null,
        o = null;
    n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (o = t.ref);
    for (r in t) aS.call(t, r) && !uS.hasOwnProperty(r) && (s[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps, t) s[r] === void 0 && (s[r] = t[r]);
    return {
        $$typeof: iS,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: lS.current
    }
}
nl.Fragment = oS;
nl.jsx = Qg;
nl.jsxs = Qg;
Vg.exports = nl;
var p = Vg.exports,
    Xg = {
        exports: {}
    },
    ct = {},
    qg = {
        exports: {}
    },
    Zg = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(k, A) {
        var D = k.length;
        k.push(A);
        e: for (; 0 < D;) {
            var W = D - 1 >>> 1,
                B = k[W];
            if (0 < s(B, A)) k[W] = A, k[D] = B, D = W;
            else break e
        }
    }

    function n(k) {
        return k.length === 0 ? null : k[0]
    }

    function r(k) {
        if (k.length === 0) return null;
        var A = k[0],
            D = k.pop();
        if (D !== A) {
            k[0] = D;
            e: for (var W = 0, B = k.length, X = B >>> 1; W < X;) {
                var Z = 2 * (W + 1) - 1,
                    we = k[Z],
                    _e = Z + 1,
                    te = k[_e];
                if (0 > s(we, D)) _e < B && 0 > s(te, we) ? (k[W] = te, k[_e] = D, W = _e) : (k[W] = we, k[Z] = D, W = Z);
                else if (_e < B && 0 > s(te, D)) k[W] = te, k[_e] = D, W = _e;
                else break e
            }
        }
        return A
    }

    function s(k, A) {
        var D = k.sortIndex - A.sortIndex;
        return D !== 0 ? D : k.id - A.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var o = Date,
            a = o.now();
        e.unstable_now = function() {
            return o.now() - a
        }
    }
    var l = [],
        u = [],
        c = 1,
        d = null,
        f = 3,
        h = !1,
        x = !1,
        y = !1,
        w = typeof setTimeout == "function" ? setTimeout : null,
        m = typeof clearTimeout == "function" ? clearTimeout : null,
        g = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function v(k) {
        for (var A = n(u); A !== null;) {
            if (A.callback === null) r(u);
            else if (A.startTime <= k) r(u), A.sortIndex = A.expirationTime, t(l, A);
            else break;
            A = n(u)
        }
    }

    function b(k) {
        if (y = !1, v(k), !x)
            if (n(l) !== null) x = !0, U(C);
            else {
                var A = n(u);
                A !== null && F(b, A.startTime - k)
            }
    }

    function C(k, A) {
        x = !1, y && (y = !1, m(P), P = -1), h = !0;
        var D = f;
        try {
            for (v(A), d = n(l); d !== null && (!(d.expirationTime > A) || k && !z());) {
                var W = d.callback;
                if (typeof W == "function") {
                    d.callback = null, f = d.priorityLevel;
                    var B = W(d.expirationTime <= A);
                    A = e.unstable_now(), typeof B == "function" ? d.callback = B : d === n(l) && r(l), v(A)
                } else r(l);
                d = n(l)
            }
            if (d !== null) var X = !0;
            else {
                var Z = n(u);
                Z !== null && F(b, Z.startTime - A), X = !1
            }
            return X
        } finally {
            d = null, f = D, h = !1
        }
    }
    var E = !1,
        T = null,
        P = -1,
        j = 5,
        N = -1;

    function z() {
        return !(e.unstable_now() - N < j)
    }

    function O() {
        if (T !== null) {
            var k = e.unstable_now();
            N = k;
            var A = !0;
            try {
                A = T(!0, k)
            } finally {
                A ? G() : (E = !1, T = null)
            }
        } else E = !1
    }
    var G;
    if (typeof g == "function") G = function() {
        g(O)
    };
    else if (typeof MessageChannel < "u") {
        var L = new MessageChannel,
            Q = L.port2;
        L.port1.onmessage = O, G = function() {
            Q.postMessage(null)
        }
    } else G = function() {
        w(O, 0)
    };

    function U(k) {
        T = k, E || (E = !0, G())
    }

    function F(k, A) {
        P = w(function() {
            k(e.unstable_now())
        }, A)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(k) {
        k.callback = null
    }, e.unstable_continueExecution = function() {
        x || h || (x = !0, U(C))
    }, e.unstable_forceFrameRate = function(k) {
        0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : j = 0 < k ? Math.floor(1e3 / k) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
        return f
    }, e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }, e.unstable_next = function(k) {
        switch (f) {
            case 1:
            case 2:
            case 3:
                var A = 3;
                break;
            default:
                A = f
        }
        var D = f;
        f = A;
        try {
            return k()
        } finally {
            f = D
        }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(k, A) {
        switch (k) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                k = 3
        }
        var D = f;
        f = k;
        try {
            return A()
        } finally {
            f = D
        }
    }, e.unstable_scheduleCallback = function(k, A, D) {
        var W = e.unstable_now();
        switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? W + D : W) : D = W, k) {
            case 1:
                var B = -1;
                break;
            case 2:
                B = 250;
                break;
            case 5:
                B = 1073741823;
                break;
            case 4:
                B = 1e4;
                break;
            default:
                B = 5e3
        }
        return B = D + B, k = {
            id: c++,
            callback: A,
            priorityLevel: k,
            startTime: D,
            expirationTime: B,
            sortIndex: -1
        }, D > W ? (k.sortIndex = D, t(u, k), n(l) === null && k === n(u) && (y ? (m(P), P = -1) : y = !0, F(b, D - W))) : (k.sortIndex = B, t(l, k), x || h || (x = !0, U(C))), k
    }, e.unstable_shouldYield = z, e.unstable_wrapCallback = function(k) {
        var A = f;
        return function() {
            var D = f;
            f = A;
            try {
                return k.apply(this, arguments)
            } finally {
                f = D
            }
        }
    }
})(Zg);
qg.exports = Zg;
var cS = qg.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dS = S,
    ut = cS;

function M(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Jg = new Set,
    _i = {};

function zr(e, t) {
    Ls(e, t), Ls(e + "Capture", t)
}

function Ls(e, t) {
    for (_i[e] = t, e = 0; e < t.length; e++) Jg.add(t[e])
}
var fn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    Vu = Object.prototype.hasOwnProperty,
    fS = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    wh = {},
    Sh = {};

function hS(e) {
    return Vu.call(Sh, e) ? !0 : Vu.call(wh, e) ? !1 : fS.test(e) ? Sh[e] = !0 : (wh[e] = !0, !1)
}

function pS(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}

function mS(e, t, n, r) {
    if (t === null || typeof t > "u" || pS(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
    }
    return !1
}

function Ye(e, t, n, r, s, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o
}
var Me = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Me[e] = new Ye(e, 0, !1, e, null, !1, !1)
});
[
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
].forEach(function(e) {
    var t = e[0];
    Me[t] = new Ye(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Me[e] = new Ye(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Me[e] = new Ye(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Me[e] = new Ye(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Me[e] = new Ye(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function(e) {
    Me[e] = new Ye(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Me[e] = new Ye(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function(e) {
    Me[e] = new Ye(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var wd = /[\-:]([a-z])/g;

function Sd(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(wd, Sd);
    Me[t] = new Ye(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(wd, Sd);
    Me[t] = new Ye(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(wd, Sd);
    Me[t] = new Ye(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Me[e] = new Ye(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
Me.xlinkHref = new Ye("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Me[e] = new Ye(e, 1, !1, e.toLowerCase(), null, !0, !0)
});

function bd(e, t, n, r) {
    var s = Me.hasOwnProperty(t) ? Me[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (mS(t, n, s, r) && (n = null), r || s === null ? hS(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, r = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var xn = dS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    To = Symbol.for("react.element"),
    Jr = Symbol.for("react.portal"),
    es = Symbol.for("react.fragment"),
    Cd = Symbol.for("react.strict_mode"),
    Fu = Symbol.for("react.profiler"),
    ey = Symbol.for("react.provider"),
    ty = Symbol.for("react.context"),
    Ed = Symbol.for("react.forward_ref"),
    zu = Symbol.for("react.suspense"),
    $u = Symbol.for("react.suspense_list"),
    Td = Symbol.for("react.memo"),
    Mn = Symbol.for("react.lazy"),
    ny = Symbol.for("react.offscreen"),
    bh = Symbol.iterator;

function ni(e) {
    return e === null || typeof e != "object" ? null : (e = bh && e[bh] || e["@@iterator"], typeof e == "function" ? e : null)
}
var me = Object.assign,
    Ul;

function pi(e) {
    if (Ul === void 0) try {
        throw Error()
    } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Ul = t && t[1] || ""
    }
    return `
` + Ul + e
}
var Wl = !1;

function Hl(e, t) {
    if (!e || Wl) return "";
    Wl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                    throw Error()
                }, Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var s = u.stack.split(`
`), i = r.stack.split(`
`), o = s.length - 1, a = i.length - 1; 1 <= o && 0 <= a && s[o] !== i[a];) a--;
            for (; 1 <= o && 0 <= a; o--, a--)
                if (s[o] !== i[a]) {
                    if (o !== 1 || a !== 1)
                        do
                            if (o--, a--, 0 > a || s[o] !== i[a]) {
                                var l = `
` + s[o].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)), l
                            }
                    while (1 <= o && 0 <= a);
                    break
                }
        }
    } finally {
        Wl = !1, Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? pi(e) : ""
}

function gS(e) {
    switch (e.tag) {
        case 5:
            return pi(e.type);
        case 16:
            return pi("Lazy");
        case 13:
            return pi("Suspense");
        case 19:
            return pi("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = Hl(e.type, !1), e;
        case 11:
            return e = Hl(e.type.render, !1), e;
        case 1:
            return e = Hl(e.type, !0), e;
        default:
            return ""
    }
}

function Bu(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
        case es:
            return "Fragment";
        case Jr:
            return "Portal";
        case Fu:
            return "Profiler";
        case Cd:
            return "StrictMode";
        case zu:
            return "Suspense";
        case $u:
            return "SuspenseList"
    }
    if (typeof e == "object") switch (e.$$typeof) {
        case ty:
            return (e.displayName || "Context") + ".Consumer";
        case ey:
            return (e._context.displayName || "Context") + ".Provider";
        case Ed:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Td:
            return t = e.displayName || null, t !== null ? t : Bu(e.type) || "Memo";
        case Mn:
            t = e._payload, e = e._init;
            try {
                return Bu(e(t))
            } catch {}
    }
    return null
}

function yS(e) {
    var t = e.type;
    switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return Bu(t);
        case 8:
            return t === Cd ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function") return t.displayName || t.name || null;
            if (typeof t == "string") return t
    }
    return null
}

function Jn(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}

function ry(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}

function vS(e) {
    var t = ry(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var s = n.get,
            i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return s.call(this)
            },
            set: function(o) {
                r = "" + o, i.call(this, o)
            }
        }), Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }), {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                e._valueTracker = null, delete e[t]
            }
        }
    }
}

function Po(e) {
    e._valueTracker || (e._valueTracker = vS(e))
}

function sy(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
        r = "";
    return e && (r = ry(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
}

function ya(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}

function Uu(e, t) {
    var n = t.checked;
    return me({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ? ? e._wrapperState.initialChecked
    })
}

function Ch(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
    n = Jn(t.value != null ? t.value : n), e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}

function iy(e, t) {
    t = t.checked, t != null && bd(e, "checked", t, !1)
}

function Wu(e, t) {
    iy(e, t);
    var n = Jn(t.value),
        r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Hu(e, t.type, n) : t.hasOwnProperty("defaultValue") && Hu(e, t.type, Jn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}

function Eh(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
        t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
}

function Hu(e, t, n) {
    (t !== "number" || ya(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var mi = Array.isArray;

function gs(e, t, n, r) {
    if (e = e.options, t) {
        t = {};
        for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
        for (n = 0; n < e.length; n++) s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Jn(n), t = null, s = 0; s < e.length; s++) {
            if (e[s].value === n) {
                e[s].selected = !0, r && (e[s].defaultSelected = !0);
                return
            }
            t !== null || e[s].disabled || (t = e[s])
        }
        t !== null && (t.selected = !0)
    }
}

function Ku(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(M(91));
    return me({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}

function Th(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
            if (t != null) throw Error(M(92));
            if (mi(n)) {
                if (1 < n.length) throw Error(M(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""), n = t
    }
    e._wrapperState = {
        initialValue: Jn(n)
    }
}

function oy(e, t) {
    var n = Jn(t.value),
        r = Jn(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
}

function Ph(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}

function ay(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}

function Gu(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ay(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var ko, ly = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, s)
        })
    } : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
        for (ko = ko || document.createElement("div"), ko.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ko.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
    }
});

function Li(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var xi = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    },
    xS = ["Webkit", "ms", "Moz", "O"];
Object.keys(xi).forEach(function(e) {
    xS.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), xi[t] = xi[e]
    })
});

function uy(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || xi.hasOwnProperty(e) && xi[e] ? ("" + t).trim() : t + "px"
}

function cy(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0,
                s = uy(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, s) : e[n] = s
        }
}
var wS = me({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});

function Yu(e, t) {
    if (t) {
        if (wS[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(M(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(M(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(M(61))
        }
        if (t.style != null && typeof t.style != "object") throw Error(M(62))
    }
}

function Qu(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
    }
}
var Xu = null;

function Pd(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
}
var qu = null,
    ys = null,
    vs = null;

function kh(e) {
    if (e = co(e)) {
        if (typeof qu != "function") throw Error(M(280));
        var t = e.stateNode;
        t && (t = al(t), qu(e.stateNode, e.type, t))
    }
}

function dy(e) {
    ys ? vs ? vs.push(e) : vs = [e] : ys = e
}

function fy() {
    if (ys) {
        var e = ys,
            t = vs;
        if (vs = ys = null, kh(e), t)
            for (e = 0; e < t.length; e++) kh(t[e])
    }
}

function hy(e, t) {
    return e(t)
}

function py() {}
var Kl = !1;

function my(e, t, n) {
    if (Kl) return e(t, n);
    Kl = !0;
    try {
        return hy(e, t, n)
    } finally {
        Kl = !1, (ys !== null || vs !== null) && (py(), fy())
    }
}

function Di(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = al(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
            break e;
        default:
            e = !1
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(M(231, t, typeof n));
    return n
}
var Zu = !1;
if (fn) try {
    var ri = {};
    Object.defineProperty(ri, "passive", {
        get: function() {
            Zu = !0
        }
    }), window.addEventListener("test", ri, ri), window.removeEventListener("test", ri, ri)
} catch {
    Zu = !1
}

function SS(e, t, n, r, s, i, o, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var wi = !1,
    va = null,
    xa = !1,
    Ju = null,
    bS = {
        onError: function(e) {
            wi = !0, va = e
        }
    };

function CS(e, t, n, r, s, i, o, a, l) {
    wi = !1, va = null, SS.apply(bS, arguments)
}

function ES(e, t, n, r, s, i, o, a, l) {
    if (CS.apply(this, arguments), wi) {
        if (wi) {
            var u = va;
            wi = !1, va = null
        } else throw Error(M(198));
        xa || (xa = !0, Ju = u)
    }
}

function $r(e) {
    var t = e,
        n = e;
    if (e.alternate)
        for (; t.return;) t = t.return;
    else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
    }
    return t.tag === 3 ? n : null
}

function gy(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
    }
    return null
}

function Rh(e) {
    if ($r(e) !== e) throw Error(M(188))
}

function TS(e) {
    var t = e.alternate;
    if (!t) {
        if (t = $r(e), t === null) throw Error(M(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t;;) {
        var s = n.return;
        if (s === null) break;
        var i = s.alternate;
        if (i === null) {
            if (r = s.return, r !== null) {
                n = r;
                continue
            }
            break
        }
        if (s.child === i.child) {
            for (i = s.child; i;) {
                if (i === n) return Rh(s), e;
                if (i === r) return Rh(s), t;
                i = i.sibling
            }
            throw Error(M(188))
        }
        if (n.return !== r.return) n = s, r = i;
        else {
            for (var o = !1, a = s.child; a;) {
                if (a === n) {
                    o = !0, n = s, r = i;
                    break
                }
                if (a === r) {
                    o = !0, r = s, n = i;
                    break
                }
                a = a.sibling
            }
            if (!o) {
                for (a = i.child; a;) {
                    if (a === n) {
                        o = !0, n = i, r = s;
                        break
                    }
                    if (a === r) {
                        o = !0, r = i, n = s;
                        break
                    }
                    a = a.sibling
                }
                if (!o) throw Error(M(189))
            }
        }
        if (n.alternate !== r) throw Error(M(190))
    }
    if (n.tag !== 3) throw Error(M(188));
    return n.stateNode.current === n ? e : t
}

function yy(e) {
    return e = TS(e), e !== null ? vy(e) : null
}

function vy(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
        var t = vy(e);
        if (t !== null) return t;
        e = e.sibling
    }
    return null
}
var xy = ut.unstable_scheduleCallback,
    Ah = ut.unstable_cancelCallback,
    PS = ut.unstable_shouldYield,
    kS = ut.unstable_requestPaint,
    xe = ut.unstable_now,
    RS = ut.unstable_getCurrentPriorityLevel,
    kd = ut.unstable_ImmediatePriority,
    wy = ut.unstable_UserBlockingPriority,
    wa = ut.unstable_NormalPriority,
    AS = ut.unstable_LowPriority,
    Sy = ut.unstable_IdlePriority,
    rl = null,
    Xt = null;

function jS(e) {
    if (Xt && typeof Xt.onCommitFiberRoot == "function") try {
        Xt.onCommitFiberRoot(rl, e, void 0, (e.current.flags & 128) === 128)
    } catch {}
}
var Ot = Math.clz32 ? Math.clz32 : _S,
    NS = Math.log,
    MS = Math.LN2;

function _S(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (NS(e) / MS | 0) | 0
}
var Ro = 64,
    Ao = 4194304;

function gi(e) {
    switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
    }
}

function Sa(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
        s = e.suspendedLanes,
        i = e.pingedLanes,
        o = n & 268435455;
    if (o !== 0) {
        var a = o & ~s;
        a !== 0 ? r = gi(a) : (i &= o, i !== 0 && (r = gi(i)))
    } else o = n & ~s, o !== 0 ? r = gi(o) : i !== 0 && (r = gi(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && !(t & s) && (s = r & -r, i = t & -t, s >= i || s === 16 && (i & 4194240) !== 0)) return t;
    if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= r; 0 < t;) n = 31 - Ot(t), s = 1 << n, r |= e[n], t &= ~s;
    return r
}

function LS(e, t) {
    switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
    }
}

function DS(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, i = e.pendingLanes; 0 < i;) {
        var o = 31 - Ot(i),
            a = 1 << o,
            l = s[o];
        l === -1 ? (!(a & n) || a & r) && (s[o] = LS(a, t)) : l <= t && (e.expiredLanes |= a), i &= ~a
    }
}

function ec(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}

function by() {
    var e = Ro;
    return Ro <<= 1, !(Ro & 4194240) && (Ro = 64), e
}

function Gl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t
}

function lo(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ot(t), e[t] = n
}

function OS(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var s = 31 - Ot(n),
            i = 1 << s;
        t[s] = 0, r[s] = -1, e[s] = -1, n &= ~i
    }
}

function Rd(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var r = 31 - Ot(n),
            s = 1 << r;
        s & t | e[r] & t && (e[r] |= t), n &= ~s
    }
}
var ne = 0;

function Cy(e) {
    return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Ey, Ad, Ty, Py, ky, tc = !1,
    jo = [],
    Hn = null,
    Kn = null,
    Gn = null,
    Oi = new Map,
    Ii = new Map,
    Ln = [],
    IS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

function jh(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            Hn = null;
            break;
        case "dragenter":
        case "dragleave":
            Kn = null;
            break;
        case "mouseover":
        case "mouseout":
            Gn = null;
            break;
        case "pointerover":
        case "pointerout":
            Oi.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Ii.delete(t.pointerId)
    }
}

function si(e, t, n, r, s, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [s]
    }, t !== null && (t = co(t), t !== null && Ad(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e)
}

function VS(e, t, n, r, s) {
    switch (t) {
        case "focusin":
            return Hn = si(Hn, e, t, n, r, s), !0;
        case "dragenter":
            return Kn = si(Kn, e, t, n, r, s), !0;
        case "mouseover":
            return Gn = si(Gn, e, t, n, r, s), !0;
        case "pointerover":
            var i = s.pointerId;
            return Oi.set(i, si(Oi.get(i) || null, e, t, n, r, s)), !0;
        case "gotpointercapture":
            return i = s.pointerId, Ii.set(i, si(Ii.get(i) || null, e, t, n, r, s)), !0
    }
    return !1
}

function Ry(e) {
    var t = xr(e.target);
    if (t !== null) {
        var n = $r(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = gy(n), t !== null) {
                    e.blockedOn = t, ky(e.priority, function() {
                        Ty(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}

function Zo(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = nc(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            Xu = r, n.target.dispatchEvent(r), Xu = null
        } else return t = co(n), t !== null && Ad(t), e.blockedOn = n, !1;
        t.shift()
    }
    return !0
}

function Nh(e, t, n) {
    Zo(e) && n.delete(t)
}

function FS() {
    tc = !1, Hn !== null && Zo(Hn) && (Hn = null), Kn !== null && Zo(Kn) && (Kn = null), Gn !== null && Zo(Gn) && (Gn = null), Oi.forEach(Nh), Ii.forEach(Nh)
}

function ii(e, t) {
    e.blockedOn === t && (e.blockedOn = null, tc || (tc = !0, ut.unstable_scheduleCallback(ut.unstable_NormalPriority, FS)))
}

function Vi(e) {
    function t(s) {
        return ii(s, e)
    }
    if (0 < jo.length) {
        ii(jo[0], e);
        for (var n = 1; n < jo.length; n++) {
            var r = jo[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Hn !== null && ii(Hn, e), Kn !== null && ii(Kn, e), Gn !== null && ii(Gn, e), Oi.forEach(t), Ii.forEach(t), n = 0; n < Ln.length; n++) r = Ln[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Ln.length && (n = Ln[0], n.blockedOn === null);) Ry(n), n.blockedOn === null && Ln.shift()
}
var xs = xn.ReactCurrentBatchConfig,
    ba = !0;

function zS(e, t, n, r) {
    var s = ne,
        i = xs.transition;
    xs.transition = null;
    try {
        ne = 1, jd(e, t, n, r)
    } finally {
        ne = s, xs.transition = i
    }
}

function $S(e, t, n, r) {
    var s = ne,
        i = xs.transition;
    xs.transition = null;
    try {
        ne = 4, jd(e, t, n, r)
    } finally {
        ne = s, xs.transition = i
    }
}

function jd(e, t, n, r) {
    if (ba) {
        var s = nc(e, t, n, r);
        if (s === null) ru(e, t, r, Ca, n), jh(e, r);
        else if (VS(s, e, t, n, r)) r.stopPropagation();
        else if (jh(e, r), t & 4 && -1 < IS.indexOf(e)) {
            for (; s !== null;) {
                var i = co(s);
                if (i !== null && Ey(i), i = nc(e, t, n, r), i === null && ru(e, t, r, Ca, n), i === s) break;
                s = i
            }
            s !== null && r.stopPropagation()
        } else ru(e, t, r, null, n)
    }
}
var Ca = null;

function nc(e, t, n, r) {
    if (Ca = null, e = Pd(r), e = xr(e), e !== null)
        if (t = $r(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = gy(t), e !== null) return e;
        e = null
    } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
    } else t !== e && (e = null);
    return Ca = e, null
}

function Ay(e) {
    switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (RS()) {
                case kd:
                    return 1;
                case wy:
                    return 4;
                case wa:
                case AS:
                    return 16;
                case Sy:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var $n = null,
    Nd = null,
    Jo = null;

function jy() {
    if (Jo) return Jo;
    var e, t = Nd,
        n = t.length,
        r, s = "value" in $n ? $n.value : $n.textContent,
        i = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++);
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === s[i - r]; r++);
    return Jo = s.slice(e, 1 < r ? 1 - r : void 0)
}

function ea(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
}

function No() {
    return !0
}

function Mh() {
    return !1
}

function dt(e) {
    function t(n, r, s, i, o) {
        this._reactName = n, this._targetInst = s, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
        for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(i) : i[a]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? No : Mh, this.isPropagationStopped = Mh, this
    }
    return me(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = No)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = No)
        },
        persist: function() {},
        isPersistent: No
    }), t
}
var Ks = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    },
    Md = dt(Ks),
    uo = me({}, Ks, {
        view: 0,
        detail: 0
    }),
    BS = dt(uo),
    Yl, Ql, oi, sl = me({}, uo, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: _d,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== oi && (oi && e.type === "mousemove" ? (Yl = e.screenX - oi.screenX, Ql = e.screenY - oi.screenY) : Ql = Yl = 0, oi = e), Yl)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : Ql
        }
    }),
    _h = dt(sl),
    US = me({}, sl, {
        dataTransfer: 0
    }),
    WS = dt(US),
    HS = me({}, uo, {
        relatedTarget: 0
    }),
    Xl = dt(HS),
    KS = me({}, Ks, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    GS = dt(KS),
    YS = me({}, Ks, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }),
    QS = dt(YS),
    XS = me({}, Ks, {
        data: 0
    }),
    Lh = dt(XS),
    qS = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    },
    ZS = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    },
    JS = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };

function eb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = JS[e]) ? !!t[e] : !1
}

function _d() {
    return eb
}
var tb = me({}, uo, {
        key: function(e) {
            if (e.key) {
                var t = qS[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = ea(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ZS[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: _d,
        charCode: function(e) {
            return e.type === "keypress" ? ea(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? ea(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }),
    nb = dt(tb),
    rb = me({}, sl, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }),
    Dh = dt(rb),
    sb = me({}, uo, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: _d
    }),
    ib = dt(sb),
    ob = me({}, Ks, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    ab = dt(ob),
    lb = me({}, sl, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }),
    ub = dt(lb),
    cb = [9, 13, 27, 32],
    Ld = fn && "CompositionEvent" in window,
    Si = null;
fn && "documentMode" in document && (Si = document.documentMode);
var db = fn && "TextEvent" in window && !Si,
    Ny = fn && (!Ld || Si && 8 < Si && 11 >= Si),
    Oh = " ",
    Ih = !1;

function My(e, t) {
    switch (e) {
        case "keyup":
            return cb.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}

function _y(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
}
var ts = !1;

function fb(e, t) {
    switch (e) {
        case "compositionend":
            return _y(t);
        case "keypress":
            return t.which !== 32 ? null : (Ih = !0, Oh);
        case "textInput":
            return e = t.data, e === Oh && Ih ? null : e;
        default:
            return null
    }
}

function hb(e, t) {
    if (ts) return e === "compositionend" || !Ld && My(e, t) ? (e = jy(), Jo = Nd = $n = null, ts = !1, e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length) return t.char;
                if (t.which) return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Ny && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var pb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};

function Vh(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!pb[e.type] : t === "textarea"
}

function Ly(e, t, n, r) {
    dy(r), t = Ea(t, "onChange"), 0 < t.length && (n = new Md("onChange", "change", null, n, r), e.push({
        event: n,
        listeners: t
    }))
}
var bi = null,
    Fi = null;

function mb(e) {
    Hy(e, 0)
}

function il(e) {
    var t = ss(e);
    if (sy(t)) return e
}

function gb(e, t) {
    if (e === "change") return t
}
var Dy = !1;
if (fn) {
    var ql;
    if (fn) {
        var Zl = "oninput" in document;
        if (!Zl) {
            var Fh = document.createElement("div");
            Fh.setAttribute("oninput", "return;"), Zl = typeof Fh.oninput == "function"
        }
        ql = Zl
    } else ql = !1;
    Dy = ql && (!document.documentMode || 9 < document.documentMode)
}

function zh() {
    bi && (bi.detachEvent("onpropertychange", Oy), Fi = bi = null)
}

function Oy(e) {
    if (e.propertyName === "value" && il(Fi)) {
        var t = [];
        Ly(t, Fi, e, Pd(e)), my(mb, t)
    }
}

function yb(e, t, n) {
    e === "focusin" ? (zh(), bi = t, Fi = n, bi.attachEvent("onpropertychange", Oy)) : e === "focusout" && zh()
}

function vb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return il(Fi)
}

function xb(e, t) {
    if (e === "click") return il(t)
}

function wb(e, t) {
    if (e === "input" || e === "change") return il(t)
}

function Sb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Vt = typeof Object.is == "function" ? Object.is : Sb;

function zi(e, t) {
    if (Vt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
        var s = n[r];
        if (!Vu.call(t, s) || !Vt(e[s], t[s])) return !1
    }
    return !0
}

function $h(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e
}

function Bh(e, t) {
    var n = $h(e);
    e = 0;
    for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length, e <= t && r >= t) return {
                node: n,
                offset: t - e
            };
            e = r
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = $h(n)
    }
}

function Iy(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Iy(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}

function Vy() {
    for (var e = window, t = ya(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = ya(e.document)
    }
    return t
}

function Dd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}

function bb(e) {
    var t = Vy(),
        n = e.focusedElem,
        r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Iy(n.ownerDocument.documentElement, n)) {
        if (r !== null && Dd(n)) {
            if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                e = e.getSelection();
                var s = n.textContent.length,
                    i = Math.min(r.start, s);
                r = r.end === void 0 ? i : Math.min(r.end, s), !e.extend && i > r && (s = r, r = i, i = s), s = Bh(n, i);
                var o = Bh(n, r);
                s && o && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)))
            }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
        });
        for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
    }
}
var Cb = fn && "documentMode" in document && 11 >= document.documentMode,
    ns = null,
    rc = null,
    Ci = null,
    sc = !1;

function Uh(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    sc || ns == null || ns !== ya(r) || (r = ns, "selectionStart" in r && Dd(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }), Ci && zi(Ci, r) || (Ci = r, r = Ea(rc, "onSelect"), 0 < r.length && (t = new Md("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: r
    }), t.target = ns)))
}

function Mo(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
}
var rs = {
        animationend: Mo("Animation", "AnimationEnd"),
        animationiteration: Mo("Animation", "AnimationIteration"),
        animationstart: Mo("Animation", "AnimationStart"),
        transitionend: Mo("Transition", "TransitionEnd")
    },
    Jl = {},
    Fy = {};
fn && (Fy = document.createElement("div").style, "AnimationEvent" in window || (delete rs.animationend.animation, delete rs.animationiteration.animation, delete rs.animationstart.animation), "TransitionEvent" in window || delete rs.transitionend.transition);

function ol(e) {
    if (Jl[e]) return Jl[e];
    if (!rs[e]) return e;
    var t = rs[e],
        n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Fy) return Jl[e] = t[n];
    return e
}
var zy = ol("animationend"),
    $y = ol("animationiteration"),
    By = ol("animationstart"),
    Uy = ol("transitionend"),
    Wy = new Map,
    Wh = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

function ar(e, t) {
    Wy.set(e, t), zr(t, [e])
}
for (var eu = 0; eu < Wh.length; eu++) {
    var tu = Wh[eu],
        Eb = tu.toLowerCase(),
        Tb = tu[0].toUpperCase() + tu.slice(1);
    ar(Eb, "on" + Tb)
}
ar(zy, "onAnimationEnd");
ar($y, "onAnimationIteration");
ar(By, "onAnimationStart");
ar("dblclick", "onDoubleClick");
ar("focusin", "onFocus");
ar("focusout", "onBlur");
ar(Uy, "onTransitionEnd");
Ls("onMouseEnter", ["mouseout", "mouseover"]);
Ls("onMouseLeave", ["mouseout", "mouseover"]);
Ls("onPointerEnter", ["pointerout", "pointerover"]);
Ls("onPointerLeave", ["pointerout", "pointerover"]);
zr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
zr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
zr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
zr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
zr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
zr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var yi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    Pb = new Set("cancel close invalid load scroll toggle".split(" ").concat(yi));

function Hh(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, ES(r, t, void 0, e), e.currentTarget = null
}

function Hy(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n],
            s = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var a = r[o],
                        l = a.instance,
                        u = a.currentTarget;
                    if (a = a.listener, l !== i && s.isPropagationStopped()) break e;
                    Hh(s, a, u), i = l
                } else
                    for (o = 0; o < r.length; o++) {
                        if (a = r[o], l = a.instance, u = a.currentTarget, a = a.listener, l !== i && s.isPropagationStopped()) break e;
                        Hh(s, a, u), i = l
                    }
        }
    }
    if (xa) throw e = Ju, xa = !1, Ju = null, e
}

function ae(e, t) {
    var n = t[uc];
    n === void 0 && (n = t[uc] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Ky(t, e, 2, !1), n.add(r))
}

function nu(e, t, n) {
    var r = 0;
    t && (r |= 4), Ky(n, e, r, t)
}
var _o = "_reactListening" + Math.random().toString(36).slice(2);

function $i(e) {
    if (!e[_o]) {
        e[_o] = !0, Jg.forEach(function(n) {
            n !== "selectionchange" && (Pb.has(n) || nu(n, !1, e), nu(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[_o] || (t[_o] = !0, nu("selectionchange", !1, t))
    }
}

function Ky(e, t, n, r) {
    switch (Ay(t)) {
        case 1:
            var s = zS;
            break;
        case 4:
            s = $S;
            break;
        default:
            s = jd
    }
    n = s.bind(null, t, n, e), s = void 0, !Zu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), r ? s !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
        passive: s
    }) : e.addEventListener(t, n, !1)
}

function ru(e, t, n, r, s) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
        if (r === null) return;
        var o = r.tag;
        if (o === 3 || o === 4) {
            var a = r.stateNode.containerInfo;
            if (a === s || a.nodeType === 8 && a.parentNode === s) break;
            if (o === 4)
                for (o = r.return; o !== null;) {
                    var l = o.tag;
                    if ((l === 3 || l === 4) && (l = o.stateNode.containerInfo, l === s || l.nodeType === 8 && l.parentNode === s)) return;
                    o = o.return
                }
            for (; a !== null;) {
                if (o = xr(a), o === null) return;
                if (l = o.tag, l === 5 || l === 6) {
                    r = i = o;
                    continue e
                }
                a = a.parentNode
            }
        }
        r = r.return
    }
    my(function() {
        var u = i,
            c = Pd(n),
            d = [];
        e: {
            var f = Wy.get(e);
            if (f !== void 0) {
                var h = Md,
                    x = e;
                switch (e) {
                    case "keypress":
                        if (ea(n) === 0) break e;
                    case "keydown":
                    case "keyup":
                        h = nb;
                        break;
                    case "focusin":
                        x = "focus", h = Xl;
                        break;
                    case "focusout":
                        x = "blur", h = Xl;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        h = Xl;
                        break;
                    case "click":
                        if (n.button === 2) break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        h = _h;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        h = WS;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        h = ib;
                        break;
                    case zy:
                    case $y:
                    case By:
                        h = GS;
                        break;
                    case Uy:
                        h = ab;
                        break;
                    case "scroll":
                        h = BS;
                        break;
                    case "wheel":
                        h = ub;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        h = QS;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        h = Dh
                }
                var y = (t & 4) !== 0,
                    w = !y && e === "scroll",
                    m = y ? f !== null ? f + "Capture" : null : f;
                y = [];
                for (var g = u, v; g !== null;) {
                    v = g;
                    var b = v.stateNode;
                    if (v.tag === 5 && b !== null && (v = b, m !== null && (b = Di(g, m), b != null && y.push(Bi(g, b, v)))), w) break;
                    g = g.return
                }
                0 < y.length && (f = new h(f, x, null, n, c), d.push({
                    event: f,
                    listeners: y
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", f && n !== Xu && (x = n.relatedTarget || n.fromElement) && (xr(x) || x[hn])) break e;
                if ((h || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window, h ? (x = n.relatedTarget || n.toElement, h = u, x = x ? xr(x) : null, x !== null && (w = $r(x), x !== w || x.tag !== 5 && x.tag !== 6) && (x = null)) : (h = null, x = u), h !== x)) {
                    if (y = _h, b = "onMouseLeave", m = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (y = Dh, b = "onPointerLeave", m = "onPointerEnter", g = "pointer"), w = h == null ? f : ss(h), v = x == null ? f : ss(x), f = new y(b, g + "leave", h, n, c), f.target = w, f.relatedTarget = v, b = null, xr(c) === u && (y = new y(m, g + "enter", x, n, c), y.target = v, y.relatedTarget = w, b = y), w = b, h && x) t: {
                        for (y = h, m = x, g = 0, v = y; v; v = Qr(v)) g++;
                        for (v = 0, b = m; b; b = Qr(b)) v++;
                        for (; 0 < g - v;) y = Qr(y),
                        g--;
                        for (; 0 < v - g;) m = Qr(m),
                        v--;
                        for (; g--;) {
                            if (y === m || m !== null && y === m.alternate) break t;
                            y = Qr(y), m = Qr(m)
                        }
                        y = null
                    }
                    else y = null;
                    h !== null && Kh(d, f, h, y, !1), x !== null && w !== null && Kh(d, w, x, y, !0)
                }
            }
            e: {
                if (f = u ? ss(u) : window, h = f.nodeName && f.nodeName.toLowerCase(), h === "select" || h === "input" && f.type === "file") var C = gb;
                else if (Vh(f))
                    if (Dy) C = wb;
                    else {
                        C = vb;
                        var E = yb
                    }
                else(h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (C = xb);
                if (C && (C = C(e, u))) {
                    Ly(d, C, n, c);
                    break e
                }
                E && E(e, f, u),
                e === "focusout" && (E = f._wrapperState) && E.controlled && f.type === "number" && Hu(f, "number", f.value)
            }
            switch (E = u ? ss(u) : window, e) {
                case "focusin":
                    (Vh(E) || E.contentEditable === "true") && (ns = E, rc = u, Ci = null);
                    break;
                case "focusout":
                    Ci = rc = ns = null;
                    break;
                case "mousedown":
                    sc = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    sc = !1, Uh(d, n, c);
                    break;
                case "selectionchange":
                    if (Cb) break;
                case "keydown":
                case "keyup":
                    Uh(d, n, c)
            }
            var T;
            if (Ld) e: {
                switch (e) {
                    case "compositionstart":
                        var P = "onCompositionStart";
                        break e;
                    case "compositionend":
                        P = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        P = "onCompositionUpdate";
                        break e
                }
                P = void 0
            }
            else ts ? My(e, n) && (P = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");P && (Ny && n.locale !== "ko" && (ts || P !== "onCompositionStart" ? P === "onCompositionEnd" && ts && (T = jy()) : ($n = c, Nd = "value" in $n ? $n.value : $n.textContent, ts = !0)), E = Ea(u, P), 0 < E.length && (P = new Lh(P, e, null, n, c), d.push({
                event: P,
                listeners: E
            }), T ? P.data = T : (T = _y(n), T !== null && (P.data = T)))),
            (T = db ? fb(e, n) : hb(e, n)) && (u = Ea(u, "onBeforeInput"), 0 < u.length && (c = new Lh("onBeforeInput", "beforeinput", null, n, c), d.push({
                event: c,
                listeners: u
            }), c.data = T))
        }
        Hy(d, t)
    })
}

function Bi(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}

function Ea(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
        var s = e,
            i = s.stateNode;
        s.tag === 5 && i !== null && (s = i, i = Di(e, n), i != null && r.unshift(Bi(e, i, s)), i = Di(e, t), i != null && r.push(Bi(e, i, s))), e = e.return
    }
    return r
}

function Qr(e) {
    if (e === null) return null;
    do e = e.return; while (e && e.tag !== 5);
    return e || null
}

function Kh(e, t, n, r, s) {
    for (var i = t._reactName, o = []; n !== null && n !== r;) {
        var a = n,
            l = a.alternate,
            u = a.stateNode;
        if (l !== null && l === r) break;
        a.tag === 5 && u !== null && (a = u, s ? (l = Di(n, i), l != null && o.unshift(Bi(n, l, a))) : s || (l = Di(n, i), l != null && o.push(Bi(n, l, a)))), n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var kb = /\r\n?/g,
    Rb = /\u0000|\uFFFD/g;

function Gh(e) {
    return (typeof e == "string" ? e : "" + e).replace(kb, `
`).replace(Rb, "")
}

function Lo(e, t, n) {
    if (t = Gh(t), Gh(e) !== t && n) throw Error(M(425))
}

function Ta() {}
var ic = null,
    oc = null;

function ac(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var lc = typeof setTimeout == "function" ? setTimeout : void 0,
    Ab = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Yh = typeof Promise == "function" ? Promise : void 0,
    jb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Yh < "u" ? function(e) {
        return Yh.resolve(null).then(e).catch(Nb)
    } : lc;

function Nb(e) {
    setTimeout(function() {
        throw e
    })
}

function su(e, t) {
    var n = t,
        r = 0;
    do {
        var s = n.nextSibling;
        if (e.removeChild(n), s && s.nodeType === 8)
            if (n = s.data, n === "/$") {
                if (r === 0) {
                    e.removeChild(s), Vi(t);
                    return
                }
                r--
            } else n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = s
    } while (n);
    Vi(t)
}

function Yn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
        }
    }
    return e
}

function Qh(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0) return e;
                t--
            } else n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Gs = Math.random().toString(36).slice(2),
    Yt = "__reactFiber$" + Gs,
    Ui = "__reactProps$" + Gs,
    hn = "__reactContainer$" + Gs,
    uc = "__reactEvents$" + Gs,
    Mb = "__reactListeners$" + Gs,
    _b = "__reactHandles$" + Gs;

function xr(e) {
    var t = e[Yt];
    if (t) return t;
    for (var n = e.parentNode; n;) {
        if (t = n[hn] || n[Yt]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = Qh(e); e !== null;) {
                    if (n = e[Yt]) return n;
                    e = Qh(e)
                }
            return t
        }
        e = n, n = e.parentNode
    }
    return null
}

function co(e) {
    return e = e[Yt] || e[hn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}

function ss(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(M(33))
}

function al(e) {
    return e[Ui] || null
}
var cc = [],
    is = -1;

function lr(e) {
    return {
        current: e
    }
}

function le(e) {
    0 > is || (e.current = cc[is], cc[is] = null, is--)
}

function se(e, t) {
    is++, cc[is] = e.current, e.current = t
}
var er = {},
    ze = lr(er),
    Je = lr(!1),
    _r = er;

function Ds(e, t) {
    var n = e.type.contextTypes;
    if (!n) return er;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var s = {},
        i;
    for (i in n) s[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s
}

function et(e) {
    return e = e.childContextTypes, e != null
}

function Pa() {
    le(Je), le(ze)
}

function Xh(e, t, n) {
    if (ze.current !== er) throw Error(M(168));
    se(ze, t), se(Je, n)
}

function Gy(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var s in r)
        if (!(s in t)) throw Error(M(108, yS(e) || "Unknown", s));
    return me({}, n, r)
}

function ka(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || er, _r = ze.current, se(ze, e), se(Je, Je.current), !0
}

function qh(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(M(169));
    n ? (e = Gy(e, t, _r), r.__reactInternalMemoizedMergedChildContext = e, le(Je), le(ze), se(ze, e)) : le(Je), se(Je, n)
}
var an = null,
    ll = !1,
    iu = !1;

function Yy(e) {
    an === null ? an = [e] : an.push(e)
}

function Lb(e) {
    ll = !0, Yy(e)
}

function ur() {
    if (!iu && an !== null) {
        iu = !0;
        var e = 0,
            t = ne;
        try {
            var n = an;
            for (ne = 1; e < n.length; e++) {
                var r = n[e];
                do r = r(!0); while (r !== null)
            }
            an = null, ll = !1
        } catch (s) {
            throw an !== null && (an = an.slice(e + 1)), xy(kd, ur), s
        } finally {
            ne = t, iu = !1
        }
    }
    return null
}
var os = [],
    as = 0,
    Ra = null,
    Aa = 0,
    pt = [],
    mt = 0,
    Lr = null,
    un = 1,
    cn = "";

function gr(e, t) {
    os[as++] = Aa, os[as++] = Ra, Ra = e, Aa = t
}

function Qy(e, t, n) {
    pt[mt++] = un, pt[mt++] = cn, pt[mt++] = Lr, Lr = e;
    var r = un;
    e = cn;
    var s = 32 - Ot(r) - 1;
    r &= ~(1 << s), n += 1;
    var i = 32 - Ot(t) + s;
    if (30 < i) {
        var o = s - s % 5;
        i = (r & (1 << o) - 1).toString(32), r >>= o, s -= o, un = 1 << 32 - Ot(t) + s | n << s | r, cn = i + e
    } else un = 1 << i | n << s | r, cn = e
}

function Od(e) {
    e.return !== null && (gr(e, 1), Qy(e, 1, 0))
}

function Id(e) {
    for (; e === Ra;) Ra = os[--as], os[as] = null, Aa = os[--as], os[as] = null;
    for (; e === Lr;) Lr = pt[--mt], pt[mt] = null, cn = pt[--mt], pt[mt] = null, un = pt[--mt], pt[mt] = null
}
var at = null,
    ot = null,
    ce = !1,
    Dt = null;

function Xy(e, t) {
    var n = gt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
}

function Zh(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, at = e, ot = Yn(t.firstChild), !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, at = e, ot = null, !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Lr !== null ? {
                id: un,
                overflow: cn
            } : null, e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            }, n = gt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, at = e, ot = null, !0) : !1;
        default:
            return !1
    }
}

function dc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}

function fc(e) {
    if (ce) {
        var t = ot;
        if (t) {
            var n = t;
            if (!Zh(e, t)) {
                if (dc(e)) throw Error(M(418));
                t = Yn(n.nextSibling);
                var r = at;
                t && Zh(e, t) ? Xy(r, n) : (e.flags = e.flags & -4097 | 2, ce = !1, at = e)
            }
        } else {
            if (dc(e)) throw Error(M(418));
            e.flags = e.flags & -4097 | 2, ce = !1, at = e
        }
    }
}

function Jh(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
    at = e
}

function Do(e) {
    if (e !== at) return !1;
    if (!ce) return Jh(e), ce = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ac(e.type, e.memoizedProps)), t && (t = ot)) {
        if (dc(e)) throw qy(), Error(M(418));
        for (; t;) Xy(e, t), t = Yn(t.nextSibling)
    }
    if (Jh(e), e.tag === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(M(317));
        e: {
            for (e = e.nextSibling, t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            ot = Yn(e.nextSibling);
                            break e
                        }
                        t--
                    } else n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            ot = null
        }
    } else ot = at ? Yn(e.stateNode.nextSibling) : null;
    return !0
}

function qy() {
    for (var e = ot; e;) e = Yn(e.nextSibling)
}

function Os() {
    ot = at = null, ce = !1
}

function Vd(e) {
    Dt === null ? Dt = [e] : Dt.push(e)
}
var Db = xn.ReactCurrentBatchConfig;

function ai(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner, n) {
                if (n.tag !== 1) throw Error(M(309));
                var r = n.stateNode
            }
            if (!r) throw Error(M(147, e));
            var s = r,
                i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
                var a = s.refs;
                o === null ? delete a[i] : a[i] = o
            }, t._stringRef = i, t)
        }
        if (typeof e != "string") throw Error(M(284));
        if (!n._owner) throw Error(M(290, e))
    }
    return e
}

function Oo(e, t) {
    throw e = Object.prototype.toString.call(t), Error(M(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}

function ep(e) {
    var t = e._init;
    return t(e._payload)
}

function Zy(e) {
    function t(m, g) {
        if (e) {
            var v = m.deletions;
            v === null ? (m.deletions = [g], m.flags |= 16) : v.push(g)
        }
    }

    function n(m, g) {
        if (!e) return null;
        for (; g !== null;) t(m, g), g = g.sibling;
        return null
    }

    function r(m, g) {
        for (m = new Map; g !== null;) g.key !== null ? m.set(g.key, g) : m.set(g.index, g), g = g.sibling;
        return m
    }

    function s(m, g) {
        return m = Zn(m, g), m.index = 0, m.sibling = null, m
    }

    function i(m, g, v) {
        return m.index = v, e ? (v = m.alternate, v !== null ? (v = v.index, v < g ? (m.flags |= 2, g) : v) : (m.flags |= 2, g)) : (m.flags |= 1048576, g)
    }

    function o(m) {
        return e && m.alternate === null && (m.flags |= 2), m
    }

    function a(m, g, v, b) {
        return g === null || g.tag !== 6 ? (g = fu(v, m.mode, b), g.return = m, g) : (g = s(g, v), g.return = m, g)
    }

    function l(m, g, v, b) {
        var C = v.type;
        return C === es ? c(m, g, v.props.children, b, v.key) : g !== null && (g.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Mn && ep(C) === g.type) ? (b = s(g, v.props), b.ref = ai(m, g, v), b.return = m, b) : (b = aa(v.type, v.key, v.props, null, m.mode, b), b.ref = ai(m, g, v), b.return = m, b)
    }

    function u(m, g, v, b) {
        return g === null || g.tag !== 4 || g.stateNode.containerInfo !== v.containerInfo || g.stateNode.implementation !== v.implementation ? (g = hu(v, m.mode, b), g.return = m, g) : (g = s(g, v.children || []), g.return = m, g)
    }

    function c(m, g, v, b, C) {
        return g === null || g.tag !== 7 ? (g = Nr(v, m.mode, b, C), g.return = m, g) : (g = s(g, v), g.return = m, g)
    }

    function d(m, g, v) {
        if (typeof g == "string" && g !== "" || typeof g == "number") return g = fu("" + g, m.mode, v), g.return = m, g;
        if (typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
                case To:
                    return v = aa(g.type, g.key, g.props, null, m.mode, v), v.ref = ai(m, null, g), v.return = m, v;
                case Jr:
                    return g = hu(g, m.mode, v), g.return = m, g;
                case Mn:
                    var b = g._init;
                    return d(m, b(g._payload), v)
            }
            if (mi(g) || ni(g)) return g = Nr(g, m.mode, v, null), g.return = m, g;
            Oo(m, g)
        }
        return null
    }

    function f(m, g, v, b) {
        var C = g !== null ? g.key : null;
        if (typeof v == "string" && v !== "" || typeof v == "number") return C !== null ? null : a(m, g, "" + v, b);
        if (typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
                case To:
                    return v.key === C ? l(m, g, v, b) : null;
                case Jr:
                    return v.key === C ? u(m, g, v, b) : null;
                case Mn:
                    return C = v._init, f(m, g, C(v._payload), b)
            }
            if (mi(v) || ni(v)) return C !== null ? null : c(m, g, v, b, null);
            Oo(m, v)
        }
        return null
    }

    function h(m, g, v, b, C) {
        if (typeof b == "string" && b !== "" || typeof b == "number") return m = m.get(v) || null, a(g, m, "" + b, C);
        if (typeof b == "object" && b !== null) {
            switch (b.$$typeof) {
                case To:
                    return m = m.get(b.key === null ? v : b.key) || null, l(g, m, b, C);
                case Jr:
                    return m = m.get(b.key === null ? v : b.key) || null, u(g, m, b, C);
                case Mn:
                    var E = b._init;
                    return h(m, g, v, E(b._payload), C)
            }
            if (mi(b) || ni(b)) return m = m.get(v) || null, c(g, m, b, C, null);
            Oo(g, b)
        }
        return null
    }

    function x(m, g, v, b) {
        for (var C = null, E = null, T = g, P = g = 0, j = null; T !== null && P < v.length; P++) {
            T.index > P ? (j = T, T = null) : j = T.sibling;
            var N = f(m, T, v[P], b);
            if (N === null) {
                T === null && (T = j);
                break
            }
            e && T && N.alternate === null && t(m, T), g = i(N, g, P), E === null ? C = N : E.sibling = N, E = N, T = j
        }
        if (P === v.length) return n(m, T), ce && gr(m, P), C;
        if (T === null) {
            for (; P < v.length; P++) T = d(m, v[P], b), T !== null && (g = i(T, g, P), E === null ? C = T : E.sibling = T, E = T);
            return ce && gr(m, P), C
        }
        for (T = r(m, T); P < v.length; P++) j = h(T, m, P, v[P], b), j !== null && (e && j.alternate !== null && T.delete(j.key === null ? P : j.key), g = i(j, g, P), E === null ? C = j : E.sibling = j, E = j);
        return e && T.forEach(function(z) {
            return t(m, z)
        }), ce && gr(m, P), C
    }

    function y(m, g, v, b) {
        var C = ni(v);
        if (typeof C != "function") throw Error(M(150));
        if (v = C.call(v), v == null) throw Error(M(151));
        for (var E = C = null, T = g, P = g = 0, j = null, N = v.next(); T !== null && !N.done; P++, N = v.next()) {
            T.index > P ? (j = T, T = null) : j = T.sibling;
            var z = f(m, T, N.value, b);
            if (z === null) {
                T === null && (T = j);
                break
            }
            e && T && z.alternate === null && t(m, T), g = i(z, g, P), E === null ? C = z : E.sibling = z, E = z, T = j
        }
        if (N.done) return n(m, T), ce && gr(m, P), C;
        if (T === null) {
            for (; !N.done; P++, N = v.next()) N = d(m, N.value, b), N !== null && (g = i(N, g, P), E === null ? C = N : E.sibling = N, E = N);
            return ce && gr(m, P), C
        }
        for (T = r(m, T); !N.done; P++, N = v.next()) N = h(T, m, P, N.value, b), N !== null && (e && N.alternate !== null && T.delete(N.key === null ? P : N.key), g = i(N, g, P), E === null ? C = N : E.sibling = N, E = N);
        return e && T.forEach(function(O) {
            return t(m, O)
        }), ce && gr(m, P), C
    }

    function w(m, g, v, b) {
        if (typeof v == "object" && v !== null && v.type === es && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
                case To:
                    e: {
                        for (var C = v.key, E = g; E !== null;) {
                            if (E.key === C) {
                                if (C = v.type, C === es) {
                                    if (E.tag === 7) {
                                        n(m, E.sibling), g = s(E, v.props.children), g.return = m, m = g;
                                        break e
                                    }
                                } else if (E.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Mn && ep(C) === E.type) {
                                    n(m, E.sibling), g = s(E, v.props), g.ref = ai(m, E, v), g.return = m, m = g;
                                    break e
                                }
                                n(m, E);
                                break
                            } else t(m, E);
                            E = E.sibling
                        }
                        v.type === es ? (g = Nr(v.props.children, m.mode, b, v.key), g.return = m, m = g) : (b = aa(v.type, v.key, v.props, null, m.mode, b), b.ref = ai(m, g, v), b.return = m, m = b)
                    }
                    return o(m);
                case Jr:
                    e: {
                        for (E = v.key; g !== null;) {
                            if (g.key === E)
                                if (g.tag === 4 && g.stateNode.containerInfo === v.containerInfo && g.stateNode.implementation === v.implementation) {
                                    n(m, g.sibling), g = s(g, v.children || []), g.return = m, m = g;
                                    break e
                                } else {
                                    n(m, g);
                                    break
                                }
                            else t(m, g);
                            g = g.sibling
                        }
                        g = hu(v, m.mode, b),
                        g.return = m,
                        m = g
                    }
                    return o(m);
                case Mn:
                    return E = v._init, w(m, g, E(v._payload), b)
            }
            if (mi(v)) return x(m, g, v, b);
            if (ni(v)) return y(m, g, v, b);
            Oo(m, v)
        }
        return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, g !== null && g.tag === 6 ? (n(m, g.sibling), g = s(g, v), g.return = m, m = g) : (n(m, g), g = fu(v, m.mode, b), g.return = m, m = g), o(m)) : n(m, g)
    }
    return w
}
var Is = Zy(!0),
    Jy = Zy(!1),
    ja = lr(null),
    Na = null,
    ls = null,
    Fd = null;

function zd() {
    Fd = ls = Na = null
}

function $d(e) {
    var t = ja.current;
    le(ja), e._currentValue = t
}

function hc(e, t, n) {
    for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
        e = e.return
    }
}

function ws(e, t) {
    Na = e, Fd = ls = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ze = !0), e.firstContext = null)
}

function St(e) {
    var t = e._currentValue;
    if (Fd !== e)
        if (e = {
                context: e,
                memoizedValue: t,
                next: null
            }, ls === null) {
            if (Na === null) throw Error(M(308));
            ls = e, Na.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else ls = ls.next = e;
    return t
}
var wr = null;

function Bd(e) {
    wr === null ? wr = [e] : wr.push(e)
}

function e0(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n, Bd(t)) : (n.next = s.next, s.next = n), t.interleaved = n, pn(e, r)
}

function pn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var _n = !1;

function Ud(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}

function t0(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}

function dn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}

function Qn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, J & 2) {
        var s = r.pending;
        return s === null ? t.next = t : (t.next = s.next, s.next = t), r.pending = t, pn(e, n)
    }
    return s = r.interleaved, s === null ? (t.next = t, Bd(r)) : (t.next = s.next, s.next = t), r.interleaved = t, pn(e, n)
}

function ta(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Rd(e, n)
    }
}

function tp(e, t) {
    var n = e.updateQueue,
        r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
        var s = null,
            i = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var o = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? s = i = o : i = i.next = o, n = n.next
            } while (n !== null);
            i === null ? s = i = t : i = i.next = t
        } else s = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        }, e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
}

function Ma(e, t, n, r) {
    var s = e.updateQueue;
    _n = !1;
    var i = s.firstBaseUpdate,
        o = s.lastBaseUpdate,
        a = s.shared.pending;
    if (a !== null) {
        s.shared.pending = null;
        var l = a,
            u = l.next;
        l.next = null, o === null ? i = u : o.next = u, o = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue, a = c.lastBaseUpdate, a !== o && (a === null ? c.firstBaseUpdate = u : a.next = u, c.lastBaseUpdate = l))
    }
    if (i !== null) {
        var d = s.baseState;
        o = 0, c = u = l = null, a = i;
        do {
            var f = a.lane,
                h = a.eventTime;
            if ((r & f) === f) {
                c !== null && (c = c.next = {
                    eventTime: h,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var x = e,
                        y = a;
                    switch (f = t, h = n, y.tag) {
                        case 1:
                            if (x = y.payload, typeof x == "function") {
                                d = x.call(h, d, f);
                                break e
                            }
                            d = x;
                            break e;
                        case 3:
                            x.flags = x.flags & -65537 | 128;
                        case 0:
                            if (x = y.payload, f = typeof x == "function" ? x.call(h, d, f) : x, f == null) break e;
                            d = me({}, d, f);
                            break e;
                        case 2:
                            _n = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64, f = s.effects, f === null ? s.effects = [a] : f.push(a))
            } else h = {
                eventTime: h,
                lane: f,
                tag: a.tag,
                payload: a.payload,
                callback: a.callback,
                next: null
            }, c === null ? (u = c = h, l = d) : c = c.next = h, o |= f;
            if (a = a.next, a === null) {
                if (a = s.shared.pending, a === null) break;
                f = a, a = f.next, f.next = null, s.lastBaseUpdate = f, s.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = d), s.baseState = l, s.firstBaseUpdate = u, s.lastBaseUpdate = c, t = s.shared.interleaved, t !== null) {
            s = t;
            do o |= s.lane, s = s.next; while (s !== t)
        } else i === null && (s.shared.lanes = 0);
        Or |= o, e.lanes = o, e.memoizedState = d
    }
}

function np(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t],
                s = r.callback;
            if (s !== null) {
                if (r.callback = null, r = n, typeof s != "function") throw Error(M(191, s));
                s.call(r)
            }
        }
}
var fo = {},
    qt = lr(fo),
    Wi = lr(fo),
    Hi = lr(fo);

function Sr(e) {
    if (e === fo) throw Error(M(174));
    return e
}

function Wd(e, t) {
    switch (se(Hi, t), se(Wi, e), se(qt, fo), e = t.nodeType, e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : Gu(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Gu(t, e)
    }
    le(qt), se(qt, t)
}

function Vs() {
    le(qt), le(Wi), le(Hi)
}

function n0(e) {
    Sr(Hi.current);
    var t = Sr(qt.current),
        n = Gu(t, e.type);
    t !== n && (se(Wi, e), se(qt, n))
}

function Hd(e) {
    Wi.current === e && (le(qt), le(Wi))
}
var fe = lr(0);

function _a(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t
        } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
    }
    return null
}
var ou = [];

function Kd() {
    for (var e = 0; e < ou.length; e++) ou[e]._workInProgressVersionPrimary = null;
    ou.length = 0
}
var na = xn.ReactCurrentDispatcher,
    au = xn.ReactCurrentBatchConfig,
    Dr = 0,
    pe = null,
    Ee = null,
    ke = null,
    La = !1,
    Ei = !1,
    Ki = 0,
    Ob = 0;

function De() {
    throw Error(M(321))
}

function Gd(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Vt(e[n], t[n])) return !1;
    return !0
}

function Yd(e, t, n, r, s, i) {
    if (Dr = i, pe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, na.current = e === null || e.memoizedState === null ? zb : $b, e = n(r, s), Ei) {
        i = 0;
        do {
            if (Ei = !1, Ki = 0, 25 <= i) throw Error(M(301));
            i += 1, ke = Ee = null, t.updateQueue = null, na.current = Bb, e = n(r, s)
        } while (Ei)
    }
    if (na.current = Da, t = Ee !== null && Ee.next !== null, Dr = 0, ke = Ee = pe = null, La = !1, t) throw Error(M(300));
    return e
}

function Qd() {
    var e = Ki !== 0;
    return Ki = 0, e
}

function Ut() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return ke === null ? pe.memoizedState = ke = e : ke = ke.next = e, ke
}

function bt() {
    if (Ee === null) {
        var e = pe.alternate;
        e = e !== null ? e.memoizedState : null
    } else e = Ee.next;
    var t = ke === null ? pe.memoizedState : ke.next;
    if (t !== null) ke = t, Ee = e;
    else {
        if (e === null) throw Error(M(310));
        Ee = e, e = {
            memoizedState: Ee.memoizedState,
            baseState: Ee.baseState,
            baseQueue: Ee.baseQueue,
            queue: Ee.queue,
            next: null
        }, ke === null ? pe.memoizedState = ke = e : ke = ke.next = e
    }
    return ke
}

function Gi(e, t) {
    return typeof t == "function" ? t(e) : t
}

function lu(e) {
    var t = bt(),
        n = t.queue;
    if (n === null) throw Error(M(311));
    n.lastRenderedReducer = e;
    var r = Ee,
        s = r.baseQueue,
        i = n.pending;
    if (i !== null) {
        if (s !== null) {
            var o = s.next;
            s.next = i.next, i.next = o
        }
        r.baseQueue = s = i, n.pending = null
    }
    if (s !== null) {
        i = s.next, r = r.baseState;
        var a = o = null,
            l = null,
            u = i;
        do {
            var c = u.lane;
            if ((Dr & c) === c) l !== null && (l = l.next = {
                lane: 0,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null
            }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d, o = r) : l = l.next = d, pe.lanes |= c, Or |= c
            }
            u = u.next
        } while (u !== null && u !== i);
        l === null ? o = r : l.next = a, Vt(r, t.memoizedState) || (Ze = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = l, n.lastRenderedState = r
    }
    if (e = n.interleaved, e !== null) {
        s = e;
        do i = s.lane, pe.lanes |= i, Or |= i, s = s.next; while (s !== e)
    } else s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}

function uu(e) {
    var t = bt(),
        n = t.queue;
    if (n === null) throw Error(M(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
        s = n.pending,
        i = t.memoizedState;
    if (s !== null) {
        n.pending = null;
        var o = s = s.next;
        do i = e(i, o.action), o = o.next; while (o !== s);
        Vt(i, t.memoizedState) || (Ze = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i
    }
    return [i, r]
}

function r0() {}

function s0(e, t) {
    var n = pe,
        r = bt(),
        s = t(),
        i = !Vt(r.memoizedState, s);
    if (i && (r.memoizedState = s, Ze = !0), r = r.queue, Xd(a0.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || ke !== null && ke.memoizedState.tag & 1) {
        if (n.flags |= 2048, Yi(9, o0.bind(null, n, r, s, t), void 0, null), Re === null) throw Error(M(349));
        Dr & 30 || i0(n, t, s)
    }
    return s
}

function i0(e, t, n) {
    e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
    }, t = pe.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, pe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
}

function o0(e, t, n, r) {
    t.value = n, t.getSnapshot = r, l0(t) && u0(e)
}

function a0(e, t, n) {
    return n(function() {
        l0(t) && u0(e)
    })
}

function l0(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Vt(e, n)
    } catch {
        return !0
    }
}

function u0(e) {
    var t = pn(e, 1);
    t !== null && It(t, e, 1, -1)
}

function rp(e) {
    var t = Ut();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Gi,
        lastRenderedState: e
    }, t.queue = e, e = e.dispatch = Fb.bind(null, pe, e), [t.memoizedState, e]
}

function Yi(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    }, t = pe.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, pe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
}

function c0() {
    return bt().memoizedState
}

function ra(e, t, n, r) {
    var s = Ut();
    pe.flags |= e, s.memoizedState = Yi(1 | t, n, void 0, r === void 0 ? null : r)
}

function ul(e, t, n, r) {
    var s = bt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Ee !== null) {
        var o = Ee.memoizedState;
        if (i = o.destroy, r !== null && Gd(r, o.deps)) {
            s.memoizedState = Yi(t, n, i, r);
            return
        }
    }
    pe.flags |= e, s.memoizedState = Yi(1 | t, n, i, r)
}

function sp(e, t) {
    return ra(8390656, 8, e, t)
}

function Xd(e, t) {
    return ul(2048, 8, e, t)
}

function d0(e, t) {
    return ul(4, 2, e, t)
}

function f0(e, t) {
    return ul(4, 4, e, t)
}

function h0(e, t) {
    if (typeof t == "function") return e = e(), t(e),
        function() {
            t(null)
        };
    if (t != null) return e = e(), t.current = e,
        function() {
            t.current = null
        }
}

function p0(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ul(4, 4, h0.bind(null, t, e), n)
}

function qd() {}

function m0(e, t) {
    var n = bt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Gd(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
}

function g0(e, t) {
    var n = bt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Gd(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
}

function y0(e, t, n) {
    return Dr & 21 ? (Vt(n, t) || (n = by(), pe.lanes |= n, Or |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ze = !0), e.memoizedState = n)
}

function Ib(e, t) {
    var n = ne;
    ne = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = au.transition;
    au.transition = {};
    try {
        e(!1), t()
    } finally {
        ne = n, au.transition = r
    }
}

function v0() {
    return bt().memoizedState
}

function Vb(e, t, n) {
    var r = qn(e);
    if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, x0(e)) w0(t, n);
    else if (n = e0(e, t, n, r), n !== null) {
        var s = Ke();
        It(n, e, r, s), S0(n, t, r)
    }
}

function Fb(e, t, n) {
    var r = qn(e),
        s = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (x0(e)) w0(t, s);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
            var o = t.lastRenderedState,
                a = i(o, n);
            if (s.hasEagerState = !0, s.eagerState = a, Vt(a, o)) {
                var l = t.interleaved;
                l === null ? (s.next = s, Bd(t)) : (s.next = l.next, l.next = s), t.interleaved = s;
                return
            }
        } catch {} finally {}
        n = e0(e, t, s, r), n !== null && (s = Ke(), It(n, e, r, s), S0(n, t, r))
    }
}

function x0(e) {
    var t = e.alternate;
    return e === pe || t !== null && t === pe
}

function w0(e, t) {
    Ei = La = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
}

function S0(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Rd(e, n)
    }
}
var Da = {
        readContext: St,
        useCallback: De,
        useContext: De,
        useEffect: De,
        useImperativeHandle: De,
        useInsertionEffect: De,
        useLayoutEffect: De,
        useMemo: De,
        useReducer: De,
        useRef: De,
        useState: De,
        useDebugValue: De,
        useDeferredValue: De,
        useTransition: De,
        useMutableSource: De,
        useSyncExternalStore: De,
        useId: De,
        unstable_isNewReconciler: !1
    },
    zb = {
        readContext: St,
        useCallback: function(e, t) {
            return Ut().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: St,
        useEffect: sp,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([e]) : null, ra(4194308, 4, h0.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return ra(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return ra(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = Ut();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
            var r = Ut();
            return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, r.queue = e, e = e.dispatch = Vb.bind(null, pe, e), [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = Ut();
            return e = {
                current: e
            }, t.memoizedState = e
        },
        useState: rp,
        useDebugValue: qd,
        useDeferredValue: function(e) {
            return Ut().memoizedState = e
        },
        useTransition: function() {
            var e = rp(!1),
                t = e[0];
            return e = Ib.bind(null, e[1]), Ut().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var r = pe,
                s = Ut();
            if (ce) {
                if (n === void 0) throw Error(M(407));
                n = n()
            } else {
                if (n = t(), Re === null) throw Error(M(349));
                Dr & 30 || i0(r, t, n)
            }
            s.memoizedState = n;
            var i = {
                value: n,
                getSnapshot: t
            };
            return s.queue = i, sp(a0.bind(null, r, i, e), [e]), r.flags |= 2048, Yi(9, o0.bind(null, r, i, n, t), void 0, null), n
        },
        useId: function() {
            var e = Ut(),
                t = Re.identifierPrefix;
            if (ce) {
                var n = cn,
                    r = un;
                n = (r & ~(1 << 32 - Ot(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ki++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = Ob++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    },
    $b = {
        readContext: St,
        useCallback: m0,
        useContext: St,
        useEffect: Xd,
        useImperativeHandle: p0,
        useInsertionEffect: d0,
        useLayoutEffect: f0,
        useMemo: g0,
        useReducer: lu,
        useRef: c0,
        useState: function() {
            return lu(Gi)
        },
        useDebugValue: qd,
        useDeferredValue: function(e) {
            var t = bt();
            return y0(t, Ee.memoizedState, e)
        },
        useTransition: function() {
            var e = lu(Gi)[0],
                t = bt().memoizedState;
            return [e, t]
        },
        useMutableSource: r0,
        useSyncExternalStore: s0,
        useId: v0,
        unstable_isNewReconciler: !1
    },
    Bb = {
        readContext: St,
        useCallback: m0,
        useContext: St,
        useEffect: Xd,
        useImperativeHandle: p0,
        useInsertionEffect: d0,
        useLayoutEffect: f0,
        useMemo: g0,
        useReducer: uu,
        useRef: c0,
        useState: function() {
            return uu(Gi)
        },
        useDebugValue: qd,
        useDeferredValue: function(e) {
            var t = bt();
            return Ee === null ? t.memoizedState = e : y0(t, Ee.memoizedState, e)
        },
        useTransition: function() {
            var e = uu(Gi)[0],
                t = bt().memoizedState;
            return [e, t]
        },
        useMutableSource: r0,
        useSyncExternalStore: s0,
        useId: v0,
        unstable_isNewReconciler: !1
    };

function jt(e, t) {
    if (e && e.defaultProps) {
        t = me({}, t), e = e.defaultProps;
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}

function pc(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : me({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
}
var cl = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? $r(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ke(),
            s = qn(e),
            i = dn(r, s);
        i.payload = t, n != null && (i.callback = n), t = Qn(e, i, s), t !== null && (It(t, e, s, r), ta(t, e, s))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ke(),
            s = qn(e),
            i = dn(r, s);
        i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Qn(e, i, s), t !== null && (It(t, e, s, r), ta(t, e, s))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Ke(),
            r = qn(e),
            s = dn(n, r);
        s.tag = 2, t != null && (s.callback = t), t = Qn(e, s, r), t !== null && (It(t, e, r, n), ta(t, e, r))
    }
};

function ip(e, t, n, r, s, i, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !zi(n, r) || !zi(s, i) : !0
}

function b0(e, t, n) {
    var r = !1,
        s = er,
        i = t.contextType;
    return typeof i == "object" && i !== null ? i = St(i) : (s = et(t) ? _r : ze.current, r = t.contextTypes, i = (r = r != null) ? Ds(e, s) : er), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = cl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = i), t
}

function op(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && cl.enqueueReplaceState(t, t.state, null)
}

function mc(e, t, n, r) {
    var s = e.stateNode;
    s.props = n, s.state = e.memoizedState, s.refs = {}, Ud(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? s.context = St(i) : (i = et(t) ? _r : ze.current, s.context = Ds(e, i)), s.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (pc(e, t, i, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && cl.enqueueReplaceState(s, s.state, null), Ma(e, n, s, r), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308)
}

function Fs(e, t) {
    try {
        var n = "",
            r = t;
        do n += gS(r), r = r.return; while (r);
        var s = n
    } catch (i) {
        s = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: s,
        digest: null
    }
}

function cu(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ? ? null,
        digest: t ? ? null
    }
}

function gc(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var Ub = typeof WeakMap == "function" ? WeakMap : Map;

function C0(e, t, n) {
    n = dn(-1, n), n.tag = 3, n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Ia || (Ia = !0, Pc = r), gc(e, t)
    }, n
}

function E0(e, t, n) {
    n = dn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var s = t.value;
        n.payload = function() {
            return r(s)
        }, n.callback = function() {
            gc(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        gc(e, t), typeof r != "function" && (Xn === null ? Xn = new Set([this]) : Xn.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }), n
}

function ap(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new Ub;
        var s = new Set;
        r.set(t, s)
    } else s = r.get(t), s === void 0 && (s = new Set, r.set(t, s));
    s.has(n) || (s.add(n), e = r2.bind(null, e, t, n), t.then(e, e))
}

function lp(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
        e = e.return
    } while (e !== null);
    return null
}

function up(e, t, n, r, s) {
    return e.mode & 1 ? (e.flags |= 65536, e.lanes = s, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = dn(-1, 1), t.tag = 2, Qn(n, t, 1))), n.lanes |= 1), e)
}
var Wb = xn.ReactCurrentOwner,
    Ze = !1;

function Be(e, t, n, r) {
    t.child = e === null ? Jy(t, null, n, r) : Is(t, e.child, n, r)
}

function cp(e, t, n, r, s) {
    n = n.render;
    var i = t.ref;
    return ws(t, s), r = Yd(e, t, n, r, i, s), n = Qd(), e !== null && !Ze ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, mn(e, t, s)) : (ce && n && Od(t), t.flags |= 1, Be(e, t, r, s), t.child)
}

function dp(e, t, n, r, s) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && ! of (i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, T0(e, t, i, r, s)) : (e = aa(n.type, null, r, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e)
    }
    if (i = e.child, !(e.lanes & s)) {
        var o = i.memoizedProps;
        if (n = n.compare, n = n !== null ? n : zi, n(o, r) && e.ref === t.ref) return mn(e, t, s)
    }
    return t.flags |= 1, e = Zn(i, r), e.ref = t.ref, e.return = t, t.child = e
}

function T0(e, t, n, r, s) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (zi(i, r) && e.ref === t.ref)
            if (Ze = !1, t.pendingProps = r = i, (e.lanes & s) !== 0) e.flags & 131072 && (Ze = !0);
            else return t.lanes = e.lanes, mn(e, t, s)
    }
    return yc(e, t, n, r, s)
}

function P0(e, t, n) {
    var r = t.pendingProps,
        s = r.children,
        i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, se(cs, st), st |= n;
        else {
            if (!(n & 1073741824)) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, se(cs, st), st |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = i !== null ? i.baseLanes : n, se(cs, st), st |= r
        }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, se(cs, st), st |= r;
    return Be(e, t, s, n), t.child
}

function k0(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
}

function yc(e, t, n, r, s) {
    var i = et(n) ? _r : ze.current;
    return i = Ds(t, i), ws(t, s), n = Yd(e, t, n, r, i, s), r = Qd(), e !== null && !Ze ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, mn(e, t, s)) : (ce && r && Od(t), t.flags |= 1, Be(e, t, n, s), t.child)
}

function fp(e, t, n, r, s) {
    if (et(n)) {
        var i = !0;
        ka(t)
    } else i = !1;
    if (ws(t, s), t.stateNode === null) sa(e, t), b0(t, n, r), mc(t, n, r, s), r = !0;
    else if (e === null) {
        var o = t.stateNode,
            a = t.memoizedProps;
        o.props = a;
        var l = o.context,
            u = n.contextType;
        typeof u == "object" && u !== null ? u = St(u) : (u = et(n) ? _r : ze.current, u = Ds(t, u));
        var c = n.getDerivedStateFromProps,
            d = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || l !== u) && op(t, o, r, u), _n = !1;
        var f = t.memoizedState;
        o.state = f, Ma(t, r, o, s), l = t.memoizedState, a !== r || f !== l || Je.current || _n ? (typeof c == "function" && (pc(t, n, c, r), l = t.memoizedState), (a = _n || ip(t, n, a, r, f, l, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), o.props = r, o.state = l, o.context = u, r = a) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
    } else {
        o = t.stateNode, t0(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : jt(t.type, a), o.props = u, d = t.pendingProps, f = o.context, l = n.contextType, typeof l == "object" && l !== null ? l = St(l) : (l = et(n) ? _r : ze.current, l = Ds(t, l));
        var h = n.getDerivedStateFromProps;
        (c = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== d || f !== l) && op(t, o, r, l), _n = !1, f = t.memoizedState, o.state = f, Ma(t, r, o, s);
        var x = t.memoizedState;
        a !== d || f !== x || Je.current || _n ? (typeof h == "function" && (pc(t, n, h, r), x = t.memoizedState), (u = _n || ip(t, n, u, r, f, x, l) || !1) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, x, l), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, x, l)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = x), o.props = r, o.state = x, o.context = l, r = u) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1)
    }
    return vc(e, t, n, r, i, s)
}

function vc(e, t, n, r, s, i) {
    k0(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return s && qh(t, n, !1), mn(e, t, i);
    r = t.stateNode, Wb.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && o ? (t.child = Is(t, e.child, null, i), t.child = Is(t, null, a, i)) : Be(e, t, a, i), t.memoizedState = r.state, s && qh(t, n, !0), t.child
}

function R0(e) {
    var t = e.stateNode;
    t.pendingContext ? Xh(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Xh(e, t.context, !1), Wd(e, t.containerInfo)
}

function hp(e, t, n, r, s) {
    return Os(), Vd(s), t.flags |= 256, Be(e, t, n, r), t.child
}
var xc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};

function wc(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}

function A0(e, t, n) {
    var r = t.pendingProps,
        s = fe.current,
        i = !1,
        o = (t.flags & 128) !== 0,
        a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), a ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), se(fe, s & 1), e === null) return fc(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = {
        mode: "hidden",
        children: o
    }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = hl(o, r, 0, null), e = Nr(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = wc(n), t.memoizedState = xc, e) : Zd(t, o));
    if (s = e.memoizedState, s !== null && (a = s.dehydrated, a !== null)) return Hb(e, t, o, r, a, s, n);
    if (i) {
        i = r.fallback, o = t.mode, s = e.child, a = s.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && t.child !== s ? (r = t.child, r.childLanes = 0, r.pendingProps = l, t.deletions = null) : (r = Zn(s, l), r.subtreeFlags = s.subtreeFlags & 14680064), a !== null ? i = Zn(a, i) : (i = Nr(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? wc(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = xc, r
    }
    return i = e.child, e = i.sibling, r = Zn(i, {
        mode: "visible",
        children: r.children
    }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
}

function Zd(e, t) {
    return t = hl({
        mode: "visible",
        children: t
    }, e.mode, 0, null), t.return = e, e.child = t
}

function Io(e, t, n, r) {
    return r !== null && Vd(r), Is(t, e.child, null, n), e = Zd(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
}

function Hb(e, t, n, r, s, i, o) {
    if (n) return t.flags & 256 ? (t.flags &= -257, r = cu(Error(M(422))), Io(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, s = t.mode, r = hl({
        mode: "visible",
        children: r.children
    }, s, 0, null), i = Nr(i, s, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && Is(t, e.child, null, o), t.child.memoizedState = wc(o), t.memoizedState = xc, i);
    if (!(t.mode & 1)) return Io(e, t, o, null);
    if (s.data === "$!") {
        if (r = s.nextSibling && s.nextSibling.dataset, r) var a = r.dgst;
        return r = a, i = Error(M(419)), r = cu(i, r, void 0), Io(e, t, o, r)
    }
    if (a = (o & e.childLanes) !== 0, Ze || a) {
        if (r = Re, r !== null) {
            switch (o & -o) {
                case 4:
                    s = 2;
                    break;
                case 16:
                    s = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    s = 32;
                    break;
                case 536870912:
                    s = 268435456;
                    break;
                default:
                    s = 0
            }
            s = s & (r.suspendedLanes | o) ? 0 : s, s !== 0 && s !== i.retryLane && (i.retryLane = s, pn(e, s), It(r, e, s, -1))
        }
        return sf(), r = cu(Error(M(421))), Io(e, t, o, r)
    }
    return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = s2.bind(null, e), s._reactRetry = t, null) : (e = i.treeContext, ot = Yn(s.nextSibling), at = t, ce = !0, Dt = null, e !== null && (pt[mt++] = un, pt[mt++] = cn, pt[mt++] = Lr, un = e.id, cn = e.overflow, Lr = t), t = Zd(t, r.children), t.flags |= 4096, t)
}

function pp(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), hc(e.return, t, n)
}

function du(e, t, n, r, s) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: s
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = s)
}

function j0(e, t, n) {
    var r = t.pendingProps,
        s = r.revealOrder,
        i = r.tail;
    if (Be(e, t, r.children, n), r = fe.current, r & 2) r = r & 1 | 2, t.flags |= 128;
    else {
        if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && pp(e, n, t);
            else if (e.tag === 19) pp(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        r &= 1
    }
    if (se(fe, r), !(t.mode & 1)) t.memoizedState = null;
    else switch (s) {
        case "forwards":
            for (n = t.child, s = null; n !== null;) e = n.alternate, e !== null && _a(e) === null && (s = n), n = n.sibling;
            n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), du(t, !1, s, n, i);
            break;
        case "backwards":
            for (n = null, s = t.child, t.child = null; s !== null;) {
                if (e = s.alternate, e !== null && _a(e) === null) {
                    t.child = s;
                    break
                }
                e = s.sibling, s.sibling = n, n = s, s = e
            }
            du(t, !0, n, null, i);
            break;
        case "together":
            du(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
    }
    return t.child
}

function sa(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
}

function mn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Or |= t.lanes, !(n & t.childLanes)) return null;
    if (e !== null && t.child !== e.child) throw Error(M(153));
    if (t.child !== null) {
        for (e = t.child, n = Zn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Zn(e, e.pendingProps), n.return = t;
        n.sibling = null
    }
    return t.child
}

function Kb(e, t, n) {
    switch (t.tag) {
        case 3:
            R0(t), Os();
            break;
        case 5:
            n0(t);
            break;
        case 1:
            et(t.type) && ka(t);
            break;
        case 4:
            Wd(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context,
                s = t.memoizedProps.value;
            se(ja, r._currentValue), r._currentValue = s;
            break;
        case 13:
            if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (se(fe, fe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? A0(e, t, n) : (se(fe, fe.current & 1), e = mn(e, t, n), e !== null ? e.sibling : null);
            se(fe, fe.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0, e.flags & 128) {
                if (r) return j0(e, t, n);
                t.flags |= 128
            }
            if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), se(fe, fe.current), r) break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0, P0(e, t, n)
    }
    return mn(e, t, n)
}
var N0, Sc, M0, _0;
N0 = function(e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
        }
        if (n === t) break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
        }
        n.sibling.return = n.return, n = n.sibling
    }
};
Sc = function() {};
M0 = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
        e = t.stateNode, Sr(qt.current);
        var i = null;
        switch (n) {
            case "input":
                s = Uu(e, s), r = Uu(e, r), i = [];
                break;
            case "select":
                s = me({}, s, {
                    value: void 0
                }), r = me({}, r, {
                    value: void 0
                }), i = [];
                break;
            case "textarea":
                s = Ku(e, s), r = Ku(e, r), i = [];
                break;
            default:
                typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ta)
        }
        Yu(n, r);
        var o;
        n = null;
        for (u in s)
            if (!r.hasOwnProperty(u) && s.hasOwnProperty(u) && s[u] != null)
                if (u === "style") {
                    var a = s[u];
                    for (o in a) a.hasOwnProperty(o) && (n || (n = {}), n[o] = "")
                } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (_i.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = s != null ? s[u] : void 0, r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (o in a) !a.hasOwnProperty(o) || l && l.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
                        for (o in l) l.hasOwnProperty(o) && a[o] !== l[o] && (n || (n = {}), n[o] = l[o])
                    } else n || (i || (i = []), i.push(u, n)), n = l;
            else u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, a = a ? a.__html : void 0, l != null && a !== l && (i = i || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (i = i || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (_i.hasOwnProperty(u) ? (l != null && u === "onScroll" && ae("scroll", e), i || a === l || (i = [])) : (i = i || []).push(u, l))
        }
        n && (i = i || []).push("style", n);
        var u = i;
        (t.updateQueue = u) && (t.flags |= 4)
    }
};
_0 = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
};

function li(e, t) {
    if (!ce) switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
    }
}

function Oe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
    if (t)
        for (var s = e.child; s !== null;) n |= s.lanes | s.childLanes, r |= s.subtreeFlags & 14680064, r |= s.flags & 14680064, s.return = e, s = s.sibling;
    else
        for (s = e.child; s !== null;) n |= s.lanes | s.childLanes, r |= s.subtreeFlags, r |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t
}

function Gb(e, t, n) {
    var r = t.pendingProps;
    switch (Id(t), t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return Oe(t), null;
        case 1:
            return et(t.type) && Pa(), Oe(t), null;
        case 3:
            return r = t.stateNode, Vs(), le(Je), le(ze), Kd(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Do(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Dt !== null && (Ac(Dt), Dt = null))), Sc(e, t), Oe(t), null;
        case 5:
            Hd(t);
            var s = Sr(Hi.current);
            if (n = t.type, e !== null && t.stateNode != null) M0(e, t, n, r, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
                if (!r) {
                    if (t.stateNode === null) throw Error(M(166));
                    return Oe(t), null
                }
                if (e = Sr(qt.current), Do(t)) {
                    r = t.stateNode, n = t.type;
                    var i = t.memoizedProps;
                    switch (r[Yt] = t, r[Ui] = i, e = (t.mode & 1) !== 0, n) {
                        case "dialog":
                            ae("cancel", r), ae("close", r);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            ae("load", r);
                            break;
                        case "video":
                        case "audio":
                            for (s = 0; s < yi.length; s++) ae(yi[s], r);
                            break;
                        case "source":
                            ae("error", r);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            ae("error", r), ae("load", r);
                            break;
                        case "details":
                            ae("toggle", r);
                            break;
                        case "input":
                            Ch(r, i), ae("invalid", r);
                            break;
                        case "select":
                            r._wrapperState = {
                                wasMultiple: !!i.multiple
                            }, ae("invalid", r);
                            break;
                        case "textarea":
                            Th(r, i), ae("invalid", r)
                    }
                    Yu(n, i), s = null;
                    for (var o in i)
                        if (i.hasOwnProperty(o)) {
                            var a = i[o];
                            o === "children" ? typeof a == "string" ? r.textContent !== a && (i.suppressHydrationWarning !== !0 && Lo(r.textContent, a, e), s = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && Lo(r.textContent, a, e), s = ["children", "" + a]) : _i.hasOwnProperty(o) && a != null && o === "onScroll" && ae("scroll", r)
                        }
                    switch (n) {
                        case "input":
                            Po(r), Eh(r, i, !0);
                            break;
                        case "textarea":
                            Po(r), Ph(r);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof i.onClick == "function" && (r.onclick = Ta)
                    }
                    r = s, t.updateQueue = r, r !== null && (t.flags |= 4)
                } else {
                    o = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ay(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                        is: r.is
                    }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Yt] = t, e[Ui] = r, N0(e, t, !1, !1), t.stateNode = e;
                    e: {
                        switch (o = Qu(n, r), n) {
                            case "dialog":
                                ae("cancel", e), ae("close", e), s = r;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                ae("load", e), s = r;
                                break;
                            case "video":
                            case "audio":
                                for (s = 0; s < yi.length; s++) ae(yi[s], e);
                                s = r;
                                break;
                            case "source":
                                ae("error", e), s = r;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                ae("error", e), ae("load", e), s = r;
                                break;
                            case "details":
                                ae("toggle", e), s = r;
                                break;
                            case "input":
                                Ch(e, r), s = Uu(e, r), ae("invalid", e);
                                break;
                            case "option":
                                s = r;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!r.multiple
                                }, s = me({}, r, {
                                    value: void 0
                                }), ae("invalid", e);
                                break;
                            case "textarea":
                                Th(e, r), s = Ku(e, r), ae("invalid", e);
                                break;
                            default:
                                s = r
                        }
                        Yu(n, s),
                        a = s;
                        for (i in a)
                            if (a.hasOwnProperty(i)) {
                                var l = a[i];
                                i === "style" ? cy(e, l) : i === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, l != null && ly(e, l)) : i === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Li(e, l) : typeof l == "number" && Li(e, "" + l) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (_i.hasOwnProperty(i) ? l != null && i === "onScroll" && ae("scroll", e) : l != null && bd(e, i, l, o))
                            }
                        switch (n) {
                            case "input":
                                Po(e), Eh(e, r, !1);
                                break;
                            case "textarea":
                                Po(e), Ph(e);
                                break;
                            case "option":
                                r.value != null && e.setAttribute("value", "" + Jn(r.value));
                                break;
                            case "select":
                                e.multiple = !!r.multiple, i = r.value, i != null ? gs(e, !!r.multiple, i, !1) : r.defaultValue != null && gs(e, !!r.multiple, r.defaultValue, !0);
                                break;
                            default:
                                typeof s.onClick == "function" && (e.onclick = Ta)
                        }
                        switch (n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                r = !!r.autoFocus;
                                break e;
                            case "img":
                                r = !0;
                                break e;
                            default:
                                r = !1
                        }
                    }
                    r && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return Oe(t), null;
        case 6:
            if (e && t.stateNode != null) _0(e, t, e.memoizedProps, r);
            else {
                if (typeof r != "string" && t.stateNode === null) throw Error(M(166));
                if (n = Sr(Hi.current), Sr(qt.current), Do(t)) {
                    if (r = t.stateNode, n = t.memoizedProps, r[Yt] = t, (i = r.nodeValue !== n) && (e = at, e !== null)) switch (e.tag) {
                        case 3:
                            Lo(r.nodeValue, n, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && Lo(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                    i && (t.flags |= 4)
                } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Yt] = t, t.stateNode = r
            }
            return Oe(t), null;
        case 13:
            if (le(fe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (ce && ot !== null && t.mode & 1 && !(t.flags & 128)) qy(), Os(), t.flags |= 98560, i = !1;
                else if (i = Do(t), r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!i) throw Error(M(318));
                        if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(M(317));
                        i[Yt] = t
                    } else Os(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    Oe(t), i = !1
                } else Dt !== null && (Ac(Dt), Dt = null), i = !0;
                if (!i) return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || fe.current & 1 ? Pe === 0 && (Pe = 3) : sf())), t.updateQueue !== null && (t.flags |= 4), Oe(t), null);
        case 4:
            return Vs(), Sc(e, t), e === null && $i(t.stateNode.containerInfo), Oe(t), null;
        case 10:
            return $d(t.type._context), Oe(t), null;
        case 17:
            return et(t.type) && Pa(), Oe(t), null;
        case 19:
            if (le(fe), i = t.memoizedState, i === null) return Oe(t), null;
            if (r = (t.flags & 128) !== 0, o = i.rendering, o === null)
                if (r) li(i, !1);
                else {
                    if (Pe !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (o = _a(e), o !== null) {
                                for (t.flags |= 128, li(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }), n = n.sibling;
                                return se(fe, fe.current & 1 | 2), t.child
                            }
                            e = e.sibling
                        }
                    i.tail !== null && xe() > zs && (t.flags |= 128, r = !0, li(i, !1), t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = _a(o), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), li(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !ce) return Oe(t), null
                    } else 2 * xe() - i.renderingStartTime > zs && n !== 1073741824 && (t.flags |= 128, r = !0, li(i, !1), t.lanes = 4194304);
                i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o)
            }
            return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = xe(), t.sibling = null, n = fe.current, se(fe, r ? n & 1 | 2 : n & 1), t) : (Oe(t), null);
        case 22:
        case 23:
            return rf(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? st & 1073741824 && (Oe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Oe(t), null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error(M(156, t.tag))
}

function Yb(e, t) {
    switch (Id(t), t.tag) {
        case 1:
            return et(t.type) && Pa(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
            return Vs(), le(Je), le(ze), Kd(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
            return Hd(t), null;
        case 13:
            if (le(fe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null) throw Error(M(340));
                Os()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
            return le(fe), null;
        case 4:
            return Vs(), null;
        case 10:
            return $d(t.type._context), null;
        case 22:
        case 23:
            return rf(), null;
        case 24:
            return null;
        default:
            return null
    }
}
var Vo = !1,
    Ve = !1,
    Qb = typeof WeakSet == "function" ? WeakSet : Set,
    I = null;

function us(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function") try {
            n(null)
        } catch (r) {
            ye(e, t, r)
        } else n.current = null
}

function bc(e, t, n) {
    try {
        n()
    } catch (r) {
        ye(e, t, r)
    }
}
var mp = !1;

function Xb(e, t) {
    if (ic = ba, e = Vy(), Dd(e)) {
        if ("selectionStart" in e) var n = {
            start: e.selectionStart,
            end: e.selectionEnd
        };
        else e: {
            n = (n = e.ownerDocument) && n.defaultView || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
                n = r.anchorNode;
                var s = r.anchorOffset,
                    i = r.focusNode;
                r = r.focusOffset;
                try {
                    n.nodeType, i.nodeType
                } catch {
                    n = null;
                    break e
                }
                var o = 0,
                    a = -1,
                    l = -1,
                    u = 0,
                    c = 0,
                    d = e,
                    f = null;
                t: for (;;) {
                    for (var h; d !== n || s !== 0 && d.nodeType !== 3 || (a = o + s), d !== i || r !== 0 && d.nodeType !== 3 || (l = o + r), d.nodeType === 3 && (o += d.nodeValue.length), (h = d.firstChild) !== null;) f = d, d = h;
                    for (;;) {
                        if (d === e) break t;
                        if (f === n && ++u === s && (a = o), f === i && ++c === r && (l = o), (h = d.nextSibling) !== null) break;
                        d = f, f = d.parentNode
                    }
                    d = h
                }
                n = a === -1 || l === -1 ? null : {
                    start: a,
                    end: l
                }
            } else n = null
        }
        n = n || {
            start: 0,
            end: 0
        }
    } else n = null;
    for (oc = {
            focusedElem: e,
            selectionRange: n
        }, ba = !1, I = t; I !== null;)
        if (t = I, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, I = e;
        else
            for (; I !== null;) {
                t = I;
                try {
                    var x = t.alternate;
                    if (t.flags & 1024) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (x !== null) {
                                var y = x.memoizedProps,
                                    w = x.memoizedState,
                                    m = t.stateNode,
                                    g = m.getSnapshotBeforeUpdate(t.elementType === t.type ? y : jt(t.type, y), w);
                                m.__reactInternalSnapshotBeforeUpdate = g
                            }
                            break;
                        case 3:
                            var v = t.stateNode.containerInfo;
                            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(M(163))
                    }
                } catch (b) {
                    ye(t, t.return, b)
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, I = e;
                    break
                }
                I = t.return
            }
    return x = mp, mp = !1, x
}

function Ti(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
        var s = r = r.next;
        do {
            if ((s.tag & e) === e) {
                var i = s.destroy;
                s.destroy = void 0, i !== void 0 && bc(t, n, i)
            }
            s = s.next
        } while (s !== r)
    }
}

function dl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}

function Cc(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}

function L0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, L0(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Yt], delete t[Ui], delete t[uc], delete t[Mb], delete t[_b])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
}

function D0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}

function gp(e) {
    e: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || D0(e.return)) return null;
            e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
    }
}

function Ec(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ta));
    else if (r !== 4 && (e = e.child, e !== null))
        for (Ec(e, t, n), e = e.sibling; e !== null;) Ec(e, t, n), e = e.sibling
}

function Tc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null))
        for (Tc(e, t, n), e = e.sibling; e !== null;) Tc(e, t, n), e = e.sibling
}
var Ae = null,
    Lt = !1;

function Pn(e, t, n) {
    for (n = n.child; n !== null;) O0(e, t, n), n = n.sibling
}

function O0(e, t, n) {
    if (Xt && typeof Xt.onCommitFiberUnmount == "function") try {
        Xt.onCommitFiberUnmount(rl, n)
    } catch {}
    switch (n.tag) {
        case 5:
            Ve || us(n, t);
        case 6:
            var r = Ae,
                s = Lt;
            Ae = null, Pn(e, t, n), Ae = r, Lt = s, Ae !== null && (Lt ? (e = Ae, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ae.removeChild(n.stateNode));
            break;
        case 18:
            Ae !== null && (Lt ? (e = Ae, n = n.stateNode, e.nodeType === 8 ? su(e.parentNode, n) : e.nodeType === 1 && su(e, n), Vi(e)) : su(Ae, n.stateNode));
            break;
        case 4:
            r = Ae, s = Lt, Ae = n.stateNode.containerInfo, Lt = !0, Pn(e, t, n), Ae = r, Lt = s;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!Ve && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                s = r = r.next;
                do {
                    var i = s,
                        o = i.destroy;
                    i = i.tag, o !== void 0 && (i & 2 || i & 4) && bc(n, t, o), s = s.next
                } while (s !== r)
            }
            Pn(e, t, n);
            break;
        case 1:
            if (!Ve && (us(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
            } catch (a) {
                ye(n, t, a)
            }
            Pn(e, t, n);
            break;
        case 21:
            Pn(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (Ve = (r = Ve) || n.memoizedState !== null, Pn(e, t, n), Ve = r) : Pn(e, t, n);
            break;
        default:
            Pn(e, t, n)
    }
}

function yp(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new Qb), t.forEach(function(r) {
            var s = i2.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(s, s))
        })
    }
}

function Pt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var s = n[r];
            try {
                var i = e,
                    o = t,
                    a = o;
                e: for (; a !== null;) {
                    switch (a.tag) {
                        case 5:
                            Ae = a.stateNode, Lt = !1;
                            break e;
                        case 3:
                            Ae = a.stateNode.containerInfo, Lt = !0;
                            break e;
                        case 4:
                            Ae = a.stateNode.containerInfo, Lt = !0;
                            break e
                    }
                    a = a.return
                }
                if (Ae === null) throw Error(M(160));
                O0(i, o, s), Ae = null, Lt = !1;
                var l = s.alternate;
                l !== null && (l.return = null), s.return = null
            } catch (u) {
                ye(s, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) I0(t, e), t = t.sibling
}

function I0(e, t) {
    var n = e.alternate,
        r = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Pt(t, e), Bt(e), r & 4) {
                try {
                    Ti(3, e, e.return), dl(3, e)
                } catch (y) {
                    ye(e, e.return, y)
                }
                try {
                    Ti(5, e, e.return)
                } catch (y) {
                    ye(e, e.return, y)
                }
            }
            break;
        case 1:
            Pt(t, e), Bt(e), r & 512 && n !== null && us(n, n.return);
            break;
        case 5:
            if (Pt(t, e), Bt(e), r & 512 && n !== null && us(n, n.return), e.flags & 32) {
                var s = e.stateNode;
                try {
                    Li(s, "")
                } catch (y) {
                    ye(e, e.return, y)
                }
            }
            if (r & 4 && (s = e.stateNode, s != null)) {
                var i = e.memoizedProps,
                    o = n !== null ? n.memoizedProps : i,
                    a = e.type,
                    l = e.updateQueue;
                if (e.updateQueue = null, l !== null) try {
                    a === "input" && i.type === "radio" && i.name != null && iy(s, i), Qu(a, o);
                    var u = Qu(a, i);
                    for (o = 0; o < l.length; o += 2) {
                        var c = l[o],
                            d = l[o + 1];
                        c === "style" ? cy(s, d) : c === "dangerouslySetInnerHTML" ? ly(s, d) : c === "children" ? Li(s, d) : bd(s, c, d, u)
                    }
                    switch (a) {
                        case "input":
                            Wu(s, i);
                            break;
                        case "textarea":
                            oy(s, i);
                            break;
                        case "select":
                            var f = s._wrapperState.wasMultiple;
                            s._wrapperState.wasMultiple = !!i.multiple;
                            var h = i.value;
                            h != null ? gs(s, !!i.multiple, h, !1) : f !== !!i.multiple && (i.defaultValue != null ? gs(s, !!i.multiple, i.defaultValue, !0) : gs(s, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    s[Ui] = i
                } catch (y) {
                    ye(e, e.return, y)
                }
            }
            break;
        case 6:
            if (Pt(t, e), Bt(e), r & 4) {
                if (e.stateNode === null) throw Error(M(162));
                s = e.stateNode, i = e.memoizedProps;
                try {
                    s.nodeValue = i
                } catch (y) {
                    ye(e, e.return, y)
                }
            }
            break;
        case 3:
            if (Pt(t, e), Bt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                Vi(t.containerInfo)
            } catch (y) {
                ye(e, e.return, y)
            }
            break;
        case 4:
            Pt(t, e), Bt(e);
            break;
        case 13:
            Pt(t, e), Bt(e), s = e.child, s.flags & 8192 && (i = s.memoizedState !== null, s.stateNode.isHidden = i, !i || s.alternate !== null && s.alternate.memoizedState !== null || (tf = xe())), r & 4 && yp(e);
            break;
        case 22:
            if (c = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ve = (u = Ve) || c, Pt(t, e), Ve = u) : Pt(t, e), Bt(e), r & 8192) {
                if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !c && e.mode & 1)
                    for (I = e, c = e.child; c !== null;) {
                        for (d = I = c; I !== null;) {
                            switch (f = I, h = f.child, f.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    Ti(4, f, f.return);
                                    break;
                                case 1:
                                    us(f, f.return);
                                    var x = f.stateNode;
                                    if (typeof x.componentWillUnmount == "function") {
                                        r = f, n = f.return;
                                        try {
                                            t = r, x.props = t.memoizedProps, x.state = t.memoizedState, x.componentWillUnmount()
                                        } catch (y) {
                                            ye(r, n, y)
                                        }
                                    }
                                    break;
                                case 5:
                                    us(f, f.return);
                                    break;
                                case 22:
                                    if (f.memoizedState !== null) {
                                        xp(d);
                                        continue
                                    }
                            }
                            h !== null ? (h.return = f, I = h) : xp(d)
                        }
                        c = c.sibling
                    }
                e: for (c = null, d = e;;) {
                    if (d.tag === 5) {
                        if (c === null) {
                            c = d;
                            try {
                                s = d.stateNode, u ? (i = s.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (a = d.stateNode, l = d.memoizedProps.style, o = l != null && l.hasOwnProperty("display") ? l.display : null, a.style.display = uy("display", o))
                            } catch (y) {
                                ye(e, e.return, y)
                            }
                        }
                    } else if (d.tag === 6) {
                        if (c === null) try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (y) {
                            ye(e, e.return, y)
                        }
                    } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                        d.child.return = d, d = d.child;
                        continue
                    }
                    if (d === e) break e;
                    for (; d.sibling === null;) {
                        if (d.return === null || d.return === e) break e;
                        c === d && (c = null), d = d.return
                    }
                    c === d && (c = null), d.sibling.return = d.return, d = d.sibling
                }
            }
            break;
        case 19:
            Pt(t, e), Bt(e), r & 4 && yp(e);
            break;
        case 21:
            break;
        default:
            Pt(t, e), Bt(e)
    }
}

function Bt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (D0(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(M(160))
            }
            switch (r.tag) {
                case 5:
                    var s = r.stateNode;
                    r.flags & 32 && (Li(s, ""), r.flags &= -33);
                    var i = gp(e);
                    Tc(e, i, s);
                    break;
                case 3:
                case 4:
                    var o = r.stateNode.containerInfo,
                        a = gp(e);
                    Ec(e, a, o);
                    break;
                default:
                    throw Error(M(161))
            }
        }
        catch (l) {
            ye(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}

function qb(e, t, n) {
    I = e, V0(e)
}

function V0(e, t, n) {
    for (var r = (e.mode & 1) !== 0; I !== null;) {
        var s = I,
            i = s.child;
        if (s.tag === 22 && r) {
            var o = s.memoizedState !== null || Vo;
            if (!o) {
                var a = s.alternate,
                    l = a !== null && a.memoizedState !== null || Ve;
                a = Vo;
                var u = Ve;
                if (Vo = o, (Ve = l) && !u)
                    for (I = s; I !== null;) o = I, l = o.child, o.tag === 22 && o.memoizedState !== null ? wp(s) : l !== null ? (l.return = o, I = l) : wp(s);
                for (; i !== null;) I = i, V0(i), i = i.sibling;
                I = s, Vo = a, Ve = u
            }
            vp(e)
        } else s.subtreeFlags & 8772 && i !== null ? (i.return = s, I = i) : vp(e)
    }
}

function vp(e) {
    for (; I !== null;) {
        var t = I;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ve || dl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Ve)
                            if (n === null) r.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? n.memoizedProps : jt(t.type, n.memoizedProps);
                                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && np(t, i, r);
                        break;
                    case 3:
                        var o = t.updateQueue;
                        if (o !== null) {
                            if (n = null, t.child !== null) switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                            }
                            np(t, o, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    l.autoFocus && n.focus();
                                    break;
                                case "img":
                                    l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var d = c.dehydrated;
                                    d !== null && Vi(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(M(163))
                }
                Ve || t.flags & 512 && Cc(t)
            } catch (f) {
                ye(t, t.return, f)
            }
        }
        if (t === e) {
            I = null;
            break
        }
        if (n = t.sibling, n !== null) {
            n.return = t.return, I = n;
            break
        }
        I = t.return
    }
}

function xp(e) {
    for (; I !== null;) {
        var t = I;
        if (t === e) {
            I = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return, I = n;
            break
        }
        I = t.return
    }
}

function wp(e) {
    for (; I !== null;) {
        var t = I;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        dl(4, t)
                    } catch (l) {
                        ye(t, n, l)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == "function") {
                        var s = t.return;
                        try {
                            r.componentDidMount()
                        } catch (l) {
                            ye(t, s, l)
                        }
                    }
                    var i = t.return;
                    try {
                        Cc(t)
                    } catch (l) {
                        ye(t, i, l)
                    }
                    break;
                case 5:
                    var o = t.return;
                    try {
                        Cc(t)
                    } catch (l) {
                        ye(t, o, l)
                    }
            }
        } catch (l) {
            ye(t, t.return, l)
        }
        if (t === e) {
            I = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return, I = a;
            break
        }
        I = t.return
    }
}
var Zb = Math.ceil,
    Oa = xn.ReactCurrentDispatcher,
    Jd = xn.ReactCurrentOwner,
    vt = xn.ReactCurrentBatchConfig,
    J = 0,
    Re = null,
    be = null,
    Ne = 0,
    st = 0,
    cs = lr(0),
    Pe = 0,
    Qi = null,
    Or = 0,
    fl = 0,
    ef = 0,
    Pi = null,
    qe = null,
    tf = 0,
    zs = 1 / 0,
    on = null,
    Ia = !1,
    Pc = null,
    Xn = null,
    Fo = !1,
    Bn = null,
    Va = 0,
    ki = 0,
    kc = null,
    ia = -1,
    oa = 0;

function Ke() {
    return J & 6 ? xe() : ia !== -1 ? ia : ia = xe()
}

function qn(e) {
    return e.mode & 1 ? J & 2 && Ne !== 0 ? Ne & -Ne : Db.transition !== null ? (oa === 0 && (oa = by()), oa) : (e = ne, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ay(e.type)), e) : 1
}

function It(e, t, n, r) {
    if (50 < ki) throw ki = 0, kc = null, Error(M(185));
    lo(e, n, r), (!(J & 2) || e !== Re) && (e === Re && (!(J & 2) && (fl |= n), Pe === 4 && Dn(e, Ne)), tt(e, r), n === 1 && J === 0 && !(t.mode & 1) && (zs = xe() + 500, ll && ur()))
}

function tt(e, t) {
    var n = e.callbackNode;
    DS(e, t);
    var r = Sa(e, e === Re ? Ne : 0);
    if (r === 0) n !== null && Ah(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
        if (n != null && Ah(n), t === 1) e.tag === 0 ? Lb(Sp.bind(null, e)) : Yy(Sp.bind(null, e)), jb(function() {
            !(J & 6) && ur()
        }), n = null;
        else {
            switch (Cy(r)) {
                case 1:
                    n = kd;
                    break;
                case 4:
                    n = wy;
                    break;
                case 16:
                    n = wa;
                    break;
                case 536870912:
                    n = Sy;
                    break;
                default:
                    n = wa
            }
            n = K0(n, F0.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
    }
}

function F0(e, t) {
    if (ia = -1, oa = 0, J & 6) throw Error(M(327));
    var n = e.callbackNode;
    if (Ss() && e.callbackNode !== n) return null;
    var r = Sa(e, e === Re ? Ne : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = Fa(e, r);
    else {
        t = r;
        var s = J;
        J |= 2;
        var i = $0();
        (Re !== e || Ne !== t) && (on = null, zs = xe() + 500, jr(e, t));
        do try {
            t2();
            break
        } catch (a) {
            z0(e, a)
        }
        while (!0);
        zd(), Oa.current = i, J = s, be !== null ? t = 0 : (Re = null, Ne = 0, t = Pe)
    }
    if (t !== 0) {
        if (t === 2 && (s = ec(e), s !== 0 && (r = s, t = Rc(e, s))), t === 1) throw n = Qi, jr(e, 0), Dn(e, r), tt(e, xe()), n;
        if (t === 6) Dn(e, r);
        else {
            if (s = e.current.alternate, !(r & 30) && !Jb(s) && (t = Fa(e, r), t === 2 && (i = ec(e), i !== 0 && (r = i, t = Rc(e, i))), t === 1)) throw n = Qi, jr(e, 0), Dn(e, r), tt(e, xe()), n;
            switch (e.finishedWork = s, e.finishedLanes = r, t) {
                case 0:
                case 1:
                    throw Error(M(345));
                case 2:
                    yr(e, qe, on);
                    break;
                case 3:
                    if (Dn(e, r), (r & 130023424) === r && (t = tf + 500 - xe(), 10 < t)) {
                        if (Sa(e, 0) !== 0) break;
                        if (s = e.suspendedLanes, (s & r) !== r) {
                            Ke(), e.pingedLanes |= e.suspendedLanes & s;
                            break
                        }
                        e.timeoutHandle = lc(yr.bind(null, e, qe, on), t);
                        break
                    }
                    yr(e, qe, on);
                    break;
                case 4:
                    if (Dn(e, r), (r & 4194240) === r) break;
                    for (t = e.eventTimes, s = -1; 0 < r;) {
                        var o = 31 - Ot(r);
                        i = 1 << o, o = t[o], o > s && (s = o), r &= ~i
                    }
                    if (r = s, r = xe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Zb(r / 1960)) - r, 10 < r) {
                        e.timeoutHandle = lc(yr.bind(null, e, qe, on), r);
                        break
                    }
                    yr(e, qe, on);
                    break;
                case 5:
                    yr(e, qe, on);
                    break;
                default:
                    throw Error(M(329))
            }
        }
    }
    return tt(e, xe()), e.callbackNode === n ? F0.bind(null, e) : null
}

function Rc(e, t) {
    var n = Pi;
    return e.current.memoizedState.isDehydrated && (jr(e, t).flags |= 256), e = Fa(e, t), e !== 2 && (t = qe, qe = n, t !== null && Ac(t)), e
}

function Ac(e) {
    qe === null ? qe = e : qe.push.apply(qe, e)
}

function Jb(e) {
    for (var t = e;;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores, n !== null))
                for (var r = 0; r < n.length; r++) {
                    var s = n[r],
                        i = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!Vt(i(), s)) return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return !0;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
    }
    return !0
}

function Dn(e, t) {
    for (t &= ~ef, t &= ~fl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - Ot(t),
            r = 1 << n;
        e[n] = -1, t &= ~r
    }
}

function Sp(e) {
    if (J & 6) throw Error(M(327));
    Ss();
    var t = Sa(e, 0);
    if (!(t & 1)) return tt(e, xe()), null;
    var n = Fa(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = ec(e);
        r !== 0 && (t = r, n = Rc(e, r))
    }
    if (n === 1) throw n = Qi, jr(e, 0), Dn(e, t), tt(e, xe()), n;
    if (n === 6) throw Error(M(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, yr(e, qe, on), tt(e, xe()), null
}

function nf(e, t) {
    var n = J;
    J |= 1;
    try {
        return e(t)
    } finally {
        J = n, J === 0 && (zs = xe() + 500, ll && ur())
    }
}

function Ir(e) {
    Bn !== null && Bn.tag === 0 && !(J & 6) && Ss();
    var t = J;
    J |= 1;
    var n = vt.transition,
        r = ne;
    try {
        if (vt.transition = null, ne = 1, e) return e()
    } finally {
        ne = r, vt.transition = n, J = t, !(J & 6) && ur()
    }
}

function rf() {
    st = cs.current, le(cs)
}

function jr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Ab(n)), be !== null)
        for (n = be.return; n !== null;) {
            var r = n;
            switch (Id(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && Pa();
                    break;
                case 3:
                    Vs(), le(Je), le(ze), Kd();
                    break;
                case 5:
                    Hd(r);
                    break;
                case 4:
                    Vs();
                    break;
                case 13:
                    le(fe);
                    break;
                case 19:
                    le(fe);
                    break;
                case 10:
                    $d(r.type._context);
                    break;
                case 22:
                case 23:
                    rf()
            }
            n = n.return
        }
    if (Re = e, be = e = Zn(e.current, null), Ne = st = t, Pe = 0, Qi = null, ef = fl = Or = 0, qe = Pi = null, wr !== null) {
        for (t = 0; t < wr.length; t++)
            if (n = wr[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var s = r.next,
                    i = n.pending;
                if (i !== null) {
                    var o = i.next;
                    i.next = s, r.next = o
                }
                n.pending = r
            }
        wr = null
    }
    return e
}

function z0(e, t) {
    do {
        var n = be;
        try {
            if (zd(), na.current = Da, La) {
                for (var r = pe.memoizedState; r !== null;) {
                    var s = r.queue;
                    s !== null && (s.pending = null), r = r.next
                }
                La = !1
            }
            if (Dr = 0, ke = Ee = pe = null, Ei = !1, Ki = 0, Jd.current = null, n === null || n.return === null) {
                Pe = 1, Qi = t, be = null;
                break
            }
            e: {
                var i = e,
                    o = n.return,
                    a = n,
                    l = t;
                if (t = Ne, a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l,
                        c = a,
                        d = c.tag;
                    if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var f = c.alternate;
                        f ? (c.updateQueue = f.updateQueue, c.memoizedState = f.memoizedState, c.lanes = f.lanes) : (c.updateQueue = null, c.memoizedState = null)
                    }
                    var h = lp(o);
                    if (h !== null) {
                        h.flags &= -257, up(h, o, a, i, t), h.mode & 1 && ap(i, u, t), t = h, l = u;
                        var x = t.updateQueue;
                        if (x === null) {
                            var y = new Set;
                            y.add(l), t.updateQueue = y
                        } else x.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            ap(i, u, t), sf();
                            break e
                        }
                        l = Error(M(426))
                    }
                } else if (ce && a.mode & 1) {
                    var w = lp(o);
                    if (w !== null) {
                        !(w.flags & 65536) && (w.flags |= 256), up(w, o, a, i, t), Vd(Fs(l, a));
                        break e
                    }
                }
                i = l = Fs(l, a),
                Pe !== 4 && (Pe = 2),
                Pi === null ? Pi = [i] : Pi.push(i),
                i = o;do {
                    switch (i.tag) {
                        case 3:
                            i.flags |= 65536, t &= -t, i.lanes |= t;
                            var m = C0(i, l, t);
                            tp(i, m);
                            break e;
                        case 1:
                            a = l;
                            var g = i.type,
                                v = i.stateNode;
                            if (!(i.flags & 128) && (typeof g.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Xn === null || !Xn.has(v)))) {
                                i.flags |= 65536, t &= -t, i.lanes |= t;
                                var b = E0(i, a, t);
                                tp(i, b);
                                break e
                            }
                    }
                    i = i.return
                } while (i !== null)
            }
            U0(n)
        } catch (C) {
            t = C, be === n && n !== null && (be = n = n.return);
            continue
        }
        break
    } while (!0)
}

function $0() {
    var e = Oa.current;
    return Oa.current = Da, e === null ? Da : e
}

function sf() {
    (Pe === 0 || Pe === 3 || Pe === 2) && (Pe = 4), Re === null || !(Or & 268435455) && !(fl & 268435455) || Dn(Re, Ne)
}

function Fa(e, t) {
    var n = J;
    J |= 2;
    var r = $0();
    (Re !== e || Ne !== t) && (on = null, jr(e, t));
    do try {
        e2();
        break
    } catch (s) {
        z0(e, s)
    }
    while (!0);
    if (zd(), J = n, Oa.current = r, be !== null) throw Error(M(261));
    return Re = null, Ne = 0, Pe
}

function e2() {
    for (; be !== null;) B0(be)
}

function t2() {
    for (; be !== null && !PS();) B0(be)
}

function B0(e) {
    var t = H0(e.alternate, e, st);
    e.memoizedProps = e.pendingProps, t === null ? U0(e) : be = t, Jd.current = null
}

function U0(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
            if (n = Yb(n, t), n !== null) {
                n.flags &= 32767, be = n;
                return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
                Pe = 6, be = null;
                return
            }
        } else if (n = Gb(n, t, st), n !== null) {
            be = n;
            return
        }
        if (t = t.sibling, t !== null) {
            be = t;
            return
        }
        be = t = e
    } while (t !== null);
    Pe === 0 && (Pe = 5)
}

function yr(e, t, n) {
    var r = ne,
        s = vt.transition;
    try {
        vt.transition = null, ne = 1, n2(e, t, n, r)
    } finally {
        vt.transition = s, ne = r
    }
    return null
}

function n2(e, t, n, r) {
    do Ss(); while (Bn !== null);
    if (J & 6) throw Error(M(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(M(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (OS(e, i), e === Re && (be = Re = null, Ne = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Fo || (Fo = !0, K0(wa, function() {
            return Ss(), null
        })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
        i = vt.transition, vt.transition = null;
        var o = ne;
        ne = 1;
        var a = J;
        J |= 4, Jd.current = null, Xb(e, n), I0(n, e), bb(oc), ba = !!ic, oc = ic = null, e.current = n, qb(n), kS(), J = a, ne = o, vt.transition = i
    } else e.current = n;
    if (Fo && (Fo = !1, Bn = e, Va = s), i = e.pendingLanes, i === 0 && (Xn = null), jS(n.stateNode), tt(e, xe()), t !== null)
        for (r = e.onRecoverableError, n = 0; n < t.length; n++) s = t[n], r(s.value, {
            componentStack: s.stack,
            digest: s.digest
        });
    if (Ia) throw Ia = !1, e = Pc, Pc = null, e;
    return Va & 1 && e.tag !== 0 && Ss(), i = e.pendingLanes, i & 1 ? e === kc ? ki++ : (ki = 0, kc = e) : ki = 0, ur(), null
}

function Ss() {
    if (Bn !== null) {
        var e = Cy(Va),
            t = vt.transition,
            n = ne;
        try {
            if (vt.transition = null, ne = 16 > e ? 16 : e, Bn === null) var r = !1;
            else {
                if (e = Bn, Bn = null, Va = 0, J & 6) throw Error(M(331));
                var s = J;
                for (J |= 4, I = e.current; I !== null;) {
                    var i = I,
                        o = i.child;
                    if (I.flags & 16) {
                        var a = i.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (I = u; I !== null;) {
                                    var c = I;
                                    switch (c.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Ti(8, c, i)
                                    }
                                    var d = c.child;
                                    if (d !== null) d.return = c, I = d;
                                    else
                                        for (; I !== null;) {
                                            c = I;
                                            var f = c.sibling,
                                                h = c.return;
                                            if (L0(c), c === u) {
                                                I = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = h, I = f;
                                                break
                                            }
                                            I = h
                                        }
                                }
                            }
                            var x = i.alternate;
                            if (x !== null) {
                                var y = x.child;
                                if (y !== null) {
                                    x.child = null;
                                    do {
                                        var w = y.sibling;
                                        y.sibling = null, y = w
                                    } while (y !== null)
                                }
                            }
                            I = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && o !== null) o.return = i, I = o;
                    else e: for (; I !== null;) {
                        if (i = I, i.flags & 2048) switch (i.tag) {
                            case 0:
                            case 11:
                            case 15:
                                Ti(9, i, i.return)
                        }
                        var m = i.sibling;
                        if (m !== null) {
                            m.return = i.return, I = m;
                            break e
                        }
                        I = i.return
                    }
                }
                var g = e.current;
                for (I = g; I !== null;) {
                    o = I;
                    var v = o.child;
                    if (o.subtreeFlags & 2064 && v !== null) v.return = o, I = v;
                    else e: for (o = g; I !== null;) {
                        if (a = I, a.flags & 2048) try {
                            switch (a.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    dl(9, a)
                            }
                        } catch (C) {
                            ye(a, a.return, C)
                        }
                        if (a === o) {
                            I = null;
                            break e
                        }
                        var b = a.sibling;
                        if (b !== null) {
                            b.return = a.return, I = b;
                            break e
                        }
                        I = a.return
                    }
                }
                if (J = s, ur(), Xt && typeof Xt.onPostCommitFiberRoot == "function") try {
                    Xt.onPostCommitFiberRoot(rl, e)
                } catch {}
                r = !0
            }
            return r
        } finally {
            ne = n, vt.transition = t
        }
    }
    return !1
}

function bp(e, t, n) {
    t = Fs(n, t), t = C0(e, t, 1), e = Qn(e, t, 1), t = Ke(), e !== null && (lo(e, 1, t), tt(e, t))
}

function ye(e, t, n) {
    if (e.tag === 3) bp(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                bp(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Xn === null || !Xn.has(r))) {
                    e = Fs(n, e), e = E0(t, e, 1), t = Qn(t, e, 1), e = Ke(), t !== null && (lo(t, 1, e), tt(t, e));
                    break
                }
            }
            t = t.return
        }
}

function r2(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ke(), e.pingedLanes |= e.suspendedLanes & n, Re === e && (Ne & n) === n && (Pe === 4 || Pe === 3 && (Ne & 130023424) === Ne && 500 > xe() - tf ? jr(e, 0) : ef |= n), tt(e, t)
}

function W0(e, t) {
    t === 0 && (e.mode & 1 ? (t = Ao, Ao <<= 1, !(Ao & 130023424) && (Ao = 4194304)) : t = 1);
    var n = Ke();
    e = pn(e, t), e !== null && (lo(e, t, n), tt(e, n))
}

function s2(e) {
    var t = e.memoizedState,
        n = 0;
    t !== null && (n = t.retryLane), W0(e, n)
}

function i2(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var r = e.stateNode,
                s = e.memoizedState;
            s !== null && (n = s.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        default:
            throw Error(M(314))
    }
    r !== null && r.delete(t), W0(e, n)
}
var H0;
H0 = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Je.current) Ze = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return Ze = !1, Kb(e, t, n);
            Ze = !!(e.flags & 131072)
        }
    else Ze = !1, ce && t.flags & 1048576 && Qy(t, Aa, t.index);
    switch (t.lanes = 0, t.tag) {
        case 2:
            var r = t.type;
            sa(e, t), e = t.pendingProps;
            var s = Ds(t, ze.current);
            ws(t, n), s = Yd(null, t, r, e, s, n);
            var i = Qd();
            return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, et(r) ? (i = !0, ka(t)) : i = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, Ud(t), s.updater = cl, t.stateNode = s, s._reactInternals = t, mc(t, r, e, n), t = vc(null, t, r, !0, i, n)) : (t.tag = 0, ce && i && Od(t), Be(null, t, s, n), t = t.child), t;
        case 16:
            r = t.elementType;
            e: {
                switch (sa(e, t), e = t.pendingProps, s = r._init, r = s(r._payload), t.type = r, s = t.tag = a2(r), e = jt(r, e), s) {
                    case 0:
                        t = yc(null, t, r, e, n);
                        break e;
                    case 1:
                        t = fp(null, t, r, e, n);
                        break e;
                    case 11:
                        t = cp(null, t, r, e, n);
                        break e;
                    case 14:
                        t = dp(null, t, r, jt(r.type, e), n);
                        break e
                }
                throw Error(M(306, r, ""))
            }
            return t;
        case 0:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : jt(r, s), yc(e, t, r, s, n);
        case 1:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : jt(r, s), fp(e, t, r, s, n);
        case 3:
            e: {
                if (R0(t), e === null) throw Error(M(387));r = t.pendingProps,
                i = t.memoizedState,
                s = i.element,
                t0(e, t),
                Ma(t, r, null, n);
                var o = t.memoizedState;
                if (r = o.element, i.isDehydrated)
                    if (i = {
                            element: r,
                            isDehydrated: !1,
                            cache: o.cache,
                            pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                            transitions: o.transitions
                        }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
                        s = Fs(Error(M(423)), t), t = hp(e, t, r, n, s);
                        break e
                    } else if (r !== s) {
                    s = Fs(Error(M(424)), t), t = hp(e, t, r, n, s);
                    break e
                } else
                    for (ot = Yn(t.stateNode.containerInfo.firstChild), at = t, ce = !0, Dt = null, n = Jy(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                else {
                    if (Os(), r === s) {
                        t = mn(e, t, n);
                        break e
                    }
                    Be(e, t, r, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return n0(t), e === null && fc(t), r = t.type, s = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = s.children, ac(r, s) ? o = null : i !== null && ac(r, i) && (t.flags |= 32), k0(e, t), Be(e, t, o, n), t.child;
        case 6:
            return e === null && fc(t), null;
        case 13:
            return A0(e, t, n);
        case 4:
            return Wd(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Is(t, null, r, n) : Be(e, t, r, n), t.child;
        case 11:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : jt(r, s), cp(e, t, r, s, n);
        case 7:
            return Be(e, t, t.pendingProps, n), t.child;
        case 8:
            return Be(e, t, t.pendingProps.children, n), t.child;
        case 12:
            return Be(e, t, t.pendingProps.children, n), t.child;
        case 10:
            e: {
                if (r = t.type._context, s = t.pendingProps, i = t.memoizedProps, o = s.value, se(ja, r._currentValue), r._currentValue = o, i !== null)
                    if (Vt(i.value, o)) {
                        if (i.children === s.children && !Je.current) {
                            t = mn(e, t, n);
                            break e
                        }
                    } else
                        for (i = t.child, i !== null && (i.return = t); i !== null;) {
                            var a = i.dependencies;
                            if (a !== null) {
                                o = i.child;
                                for (var l = a.firstContext; l !== null;) {
                                    if (l.context === r) {
                                        if (i.tag === 1) {
                                            l = dn(-1, n & -n), l.tag = 2;
                                            var u = i.updateQueue;
                                            if (u !== null) {
                                                u = u.shared;
                                                var c = u.pending;
                                                c === null ? l.next = l : (l.next = c.next, c.next = l), u.pending = l
                                            }
                                        }
                                        i.lanes |= n, l = i.alternate, l !== null && (l.lanes |= n), hc(i.return, n, t), a.lanes |= n;
                                        break
                                    }
                                    l = l.next
                                }
                            } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
                            else if (i.tag === 18) {
                                if (o = i.return, o === null) throw Error(M(341));
                                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), hc(o, n, t), o = i.sibling
                            } else o = i.child;
                            if (o !== null) o.return = i;
                            else
                                for (o = i; o !== null;) {
                                    if (o === t) {
                                        o = null;
                                        break
                                    }
                                    if (i = o.sibling, i !== null) {
                                        i.return = o.return, o = i;
                                        break
                                    }
                                    o = o.return
                                }
                            i = o
                        }
                Be(e, t, s.children, n),
                t = t.child
            }
            return t;
        case 9:
            return s = t.type, r = t.pendingProps.children, ws(t, n), s = St(s), r = r(s), t.flags |= 1, Be(e, t, r, n), t.child;
        case 14:
            return r = t.type, s = jt(r, t.pendingProps), s = jt(r.type, s), dp(e, t, r, s, n);
        case 15:
            return T0(e, t, t.type, t.pendingProps, n);
        case 17:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : jt(r, s), sa(e, t), t.tag = 1, et(r) ? (e = !0, ka(t)) : e = !1, ws(t, n), b0(t, r, s), mc(t, r, s, n), vc(null, t, r, !0, e, n);
        case 19:
            return j0(e, t, n);
        case 22:
            return P0(e, t, n)
    }
    throw Error(M(156, t.tag))
};

function K0(e, t) {
    return xy(e, t)
}

function o2(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
}

function gt(e, t, n, r) {
    return new o2(e, t, n, r)
}

function of (e) {
    return e = e.prototype, !(!e || !e.isReactComponent)
}

function a2(e) {
    if (typeof e == "function") return of(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof, e === Ed) return 11;
        if (e === Td) return 14
    }
    return 2
}

function Zn(e, t) {
    var n = e.alternate;
    return n === null ? (n = gt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
}

function aa(e, t, n, r, s, i) {
    var o = 2;
    if (r = e, typeof e == "function") of (e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else e: switch (e) {
        case es:
            return Nr(n.children, s, i, t);
        case Cd:
            o = 8, s |= 8;
            break;
        case Fu:
            return e = gt(12, n, t, s | 2), e.elementType = Fu, e.lanes = i, e;
        case zu:
            return e = gt(13, n, t, s), e.elementType = zu, e.lanes = i, e;
        case $u:
            return e = gt(19, n, t, s), e.elementType = $u, e.lanes = i, e;
        case ny:
            return hl(n, s, i, t);
        default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                case ey:
                    o = 10;
                    break e;
                case ty:
                    o = 9;
                    break e;
                case Ed:
                    o = 11;
                    break e;
                case Td:
                    o = 14;
                    break e;
                case Mn:
                    o = 16, r = null;
                    break e
            }
            throw Error(M(130, e == null ? e : typeof e, ""))
    }
    return t = gt(o, n, t, s), t.elementType = e, t.type = r, t.lanes = i, t
}

function Nr(e, t, n, r) {
    return e = gt(7, e, r, t), e.lanes = n, e
}

function hl(e, t, n, r) {
    return e = gt(22, e, r, t), e.elementType = ny, e.lanes = n, e.stateNode = {
        isHidden: !1
    }, e
}

function fu(e, t, n) {
    return e = gt(6, e, null, t), e.lanes = n, e
}

function hu(e, t, n) {
    return t = gt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    }, t
}

function l2(e, t, n, r, s) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Gl(0), this.expirationTimes = Gl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gl(0), this.identifierPrefix = r, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null
}

function af(e, t, n, r, s, i, o, a, l) {
    return e = new l2(e, t, n, a, l), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = gt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    }, Ud(i), e
}

function u2(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Jr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}

function G0(e) {
    if (!e) return er;
    e = e._reactInternals;
    e: {
        if ($r(e) !== e || e.tag !== 1) throw Error(M(170));
        var t = e;do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (et(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error(M(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (et(n)) return Gy(e, n, t)
    }
    return t
}

function Y0(e, t, n, r, s, i, o, a, l) {
    return e = af(n, r, !0, e, s, i, o, a, l), e.context = G0(null), n = e.current, r = Ke(), s = qn(n), i = dn(r, s), i.callback = t ? ? null, Qn(n, i, s), e.current.lanes = s, lo(e, s, r), tt(e, r), e
}

function pl(e, t, n, r) {
    var s = t.current,
        i = Ke(),
        o = qn(s);
    return n = G0(n), t.context === null ? t.context = n : t.pendingContext = n, t = dn(i, o), t.payload = {
        element: e
    }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Qn(s, t, o), e !== null && (It(e, s, o, i), ta(e, s, o)), o
}

function za(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}

function Cp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}

function lf(e, t) {
    Cp(e, t), (e = e.alternate) && Cp(e, t)
}

function c2() {
    return null
}
var Q0 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
};

function uf(e) {
    this._internalRoot = e
}
ml.prototype.render = uf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(M(409));
    pl(e, t, null, null)
};
ml.prototype.unmount = uf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Ir(function() {
            pl(null, e, null, null)
        }), t[hn] = null
    }
};

function ml(e) {
    this._internalRoot = e
}
ml.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Py();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Ln.length && t !== 0 && t < Ln[n].priority; n++);
        Ln.splice(n, 0, e), n === 0 && Ry(e)
    }
};

function cf(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}

function gl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}

function Ep() {}

function d2(e, t, n, r, s) {
    if (s) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var u = za(o);
                i.call(u)
            }
        }
        var o = Y0(t, r, e, 0, null, !1, !1, "", Ep);
        return e._reactRootContainer = o, e[hn] = o.current, $i(e.nodeType === 8 ? e.parentNode : e), Ir(), o
    }
    for (; s = e.lastChild;) e.removeChild(s);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = za(l);
            a.call(u)
        }
    }
    var l = af(e, 0, !1, null, null, !1, !1, "", Ep);
    return e._reactRootContainer = l, e[hn] = l.current, $i(e.nodeType === 8 ? e.parentNode : e), Ir(function() {
        pl(t, l, n, r)
    }), l
}

function yl(e, t, n, r, s) {
    var i = n._reactRootContainer;
    if (i) {
        var o = i;
        if (typeof s == "function") {
            var a = s;
            s = function() {
                var l = za(o);
                a.call(l)
            }
        }
        pl(t, o, e, s)
    } else o = d2(n, t, e, s, r);
    return za(o)
}
Ey = function(e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = gi(t.pendingLanes);
                n !== 0 && (Rd(t, n | 1), tt(t, xe()), !(J & 6) && (zs = xe() + 500, ur()))
            }
            break;
        case 13:
            Ir(function() {
                var r = pn(e, 1);
                if (r !== null) {
                    var s = Ke();
                    It(r, e, 1, s)
                }
            }), lf(e, 1)
    }
};
Ad = function(e) {
    if (e.tag === 13) {
        var t = pn(e, 134217728);
        if (t !== null) {
            var n = Ke();
            It(t, e, 134217728, n)
        }
        lf(e, 134217728)
    }
};
Ty = function(e) {
    if (e.tag === 13) {
        var t = qn(e),
            n = pn(e, t);
        if (n !== null) {
            var r = Ke();
            It(n, e, t, r)
        }
        lf(e, t)
    }
};
Py = function() {
    return ne
};
ky = function(e, t) {
    var n = ne;
    try {
        return ne = e, t()
    } finally {
        ne = n
    }
};
qu = function(e, t, n) {
    switch (t) {
        case "input":
            if (Wu(e, n), t = n.name, n.type === "radio" && t != null) {
                for (n = e; n.parentNode;) n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                        var s = al(r);
                        if (!s) throw Error(M(90));
                        sy(r), Wu(r, s)
                    }
                }
            }
            break;
        case "textarea":
            oy(e, n);
            break;
        case "select":
            t = n.value, t != null && gs(e, !!n.multiple, t, !1)
    }
};
hy = nf;
py = Ir;
var f2 = {
        usingClientEntryPoint: !1,
        Events: [co, ss, al, dy, fy, nf]
    },
    ui = {
        findFiberByHostInstance: xr,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    },
    h2 = {
        bundleType: ui.bundleType,
        version: ui.version,
        rendererPackageName: ui.rendererPackageName,
        rendererConfig: ui.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: xn.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = yy(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: ui.findFiberByHostInstance || c2,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var zo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zo.isDisabled && zo.supportsFiber) try {
        rl = zo.inject(h2), Xt = zo
    } catch {}
}
ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = f2;
ct.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!cf(t)) throw Error(M(200));
    return u2(e, t, null, n)
};
ct.createRoot = function(e, t) {
    if (!cf(e)) throw Error(M(299));
    var n = !1,
        r = "",
        s = Q0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = af(e, 1, !1, null, null, n, !1, r, s), e[hn] = t.current, $i(e.nodeType === 8 ? e.parentNode : e), new uf(t)
};
ct.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(M(188)) : (e = Object.keys(e).join(","), Error(M(268, e)));
    return e = yy(t), e = e === null ? null : e.stateNode, e
};
ct.flushSync = function(e) {
    return Ir(e)
};
ct.hydrate = function(e, t, n) {
    if (!gl(t)) throw Error(M(200));
    return yl(null, e, t, !0, n)
};
ct.hydrateRoot = function(e, t, n) {
    if (!cf(e)) throw Error(M(405));
    var r = n != null && n.hydratedSources || null,
        s = !1,
        i = "",
        o = Q0;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Y0(t, null, e, 1, n ? ? null, s, !1, i, o), e[hn] = t.current, $i(e), r)
        for (e = 0; e < r.length; e++) n = r[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(n, s);
    return new ml(t)
};
ct.render = function(e, t, n) {
    if (!gl(t)) throw Error(M(200));
    return yl(null, e, t, !1, n)
};
ct.unmountComponentAtNode = function(e) {
    if (!gl(e)) throw Error(M(40));
    return e._reactRootContainer ? (Ir(function() {
        yl(null, null, e, !1, function() {
            e._reactRootContainer = null, e[hn] = null
        })
    }), !0) : !1
};
ct.unstable_batchedUpdates = nf;
ct.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!gl(n)) throw Error(M(200));
    if (e == null || e._reactInternals === void 0) throw Error(M(38));
    return yl(e, t, n, !1, r)
};
ct.version = "18.3.1-next-f1338f8080-20240426";

function X0() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(X0)
    } catch (e) {
        console.error(e)
    }
}
X0(), Xg.exports = ct;
var ho = Xg.exports;
const q0 = Ig(ho);
var Z0, Tp = ho;
Z0 = Tp.createRoot, Tp.hydrateRoot;
const p2 = 1,
    m2 = 1e6;
let pu = 0;

function g2() {
    return pu = (pu + 1) % Number.MAX_SAFE_INTEGER, pu.toString()
}
const mu = new Map,
    Pp = e => {
        if (mu.has(e)) return;
        const t = setTimeout(() => {
            mu.delete(e), Ri({
                type: "REMOVE_TOAST",
                toastId: e
            })
        }, m2);
        mu.set(e, t)
    },
    y2 = (e, t) => {
        switch (t.type) {
            case "ADD_TOAST":
                return { ...e,
                    toasts: [t.toast, ...e.toasts].slice(0, p2)
                };
            case "UPDATE_TOAST":
                return { ...e,
                    toasts: e.toasts.map(n => n.id === t.toast.id ? { ...n,
                        ...t.toast
                    } : n)
                };
            case "DISMISS_TOAST":
                {
                    const {
                        toastId: n
                    } = t;
                    return n ? Pp(n) : e.toasts.forEach(r => {
                        Pp(r.id)
                    }),
                    { ...e,
                        toasts: e.toasts.map(r => r.id === n || n === void 0 ? { ...r,
                            open: !1
                        } : r)
                    }
                }
            case "REMOVE_TOAST":
                return t.toastId === void 0 ? { ...e,
                    toasts: []
                } : { ...e,
                    toasts: e.toasts.filter(n => n.id !== t.toastId)
                }
        }
    },
    la = [];
let ua = {
    toasts: []
};

function Ri(e) {
    ua = y2(ua, e), la.forEach(t => {
        t(ua)
    })
}

function v2({ ...e
}) {
    const t = g2(),
        n = s => Ri({
            type: "UPDATE_TOAST",
            toast: { ...s,
                id: t
            }
        }),
        r = () => Ri({
            type: "DISMISS_TOAST",
            toastId: t
        });
    return Ri({
        type: "ADD_TOAST",
        toast: { ...e,
            id: t,
            open: !0,
            onOpenChange: s => {
                s || r()
            }
        }
    }), {
        id: t,
        dismiss: r,
        update: n
    }
}

function x2() {
    const [e, t] = S.useState(ua);
    return S.useEffect(() => (la.push(t), () => {
        const n = la.indexOf(t);
        n > -1 && la.splice(n, 1)
    }), [e]), { ...e,
        toast: v2,
        dismiss: n => Ri({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}

function Te(e, t, {
    checkForDefaultPrevented: n = !0
} = {}) {
    return function(s) {
        if (e == null || e(s), n === !1 || !s.defaultPrevented) return t == null ? void 0 : t(s)
    }
}

function kp(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t)
}

function J0(...e) {
    return t => {
        let n = !1;
        const r = e.map(s => {
            const i = kp(s, t);
            return !n && typeof i == "function" && (n = !0), i
        });
        if (n) return () => {
            for (let s = 0; s < r.length; s++) {
                const i = r[s];
                typeof i == "function" ? i() : kp(e[s], null)
            }
        }
    }
}

function Ft(...e) {
    return S.useCallback(J0(...e), e)
}

function vl(e, t = []) {
    let n = [];

    function r(i, o) {
        const a = S.createContext(o),
            l = n.length;
        n = [...n, o];
        const u = d => {
            var m;
            const {
                scope: f,
                children: h,
                ...x
            } = d, y = ((m = f == null ? void 0 : f[e]) == null ? void 0 : m[l]) || a, w = S.useMemo(() => x, Object.values(x));
            return p.jsx(y.Provider, {
                value: w,
                children: h
            })
        };
        u.displayName = i + "Provider";

        function c(d, f) {
            var y;
            const h = ((y = f == null ? void 0 : f[e]) == null ? void 0 : y[l]) || a,
                x = S.useContext(h);
            if (x) return x;
            if (o !== void 0) return o;
            throw new Error(`\`${d}\` must be used within \`${i}\``)
        }
        return [u, c]
    }
    const s = () => {
        const i = n.map(o => S.createContext(o));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || i;
            return S.useMemo(() => ({
                [`__scope${e}`]: { ...a,
                    [e]: l
                }
            }), [a, l])
        }
    };
    return s.scopeName = e, [r, w2(s, ...t)]
}

function w2(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
        const r = e.map(s => ({
            useScope: s(),
            scopeName: s.scopeName
        }));
        return function(i) {
            const o = r.reduce((a, {
                useScope: l,
                scopeName: u
            }) => {
                const d = l(i)[`__scope${u}`];
                return { ...a,
                    ...d
                }
            }, {});
            return S.useMemo(() => ({
                [`__scope${t.scopeName}`]: o
            }), [o])
        }
    };
    return n.scopeName = t.scopeName, n
}

function jc(e) {
    const t = S2(e),
        n = S.forwardRef((r, s) => {
            const {
                children: i,
                ...o
            } = r, a = S.Children.toArray(i), l = a.find(C2);
            if (l) {
                const u = l.props.children,
                    c = a.map(d => d === l ? S.Children.count(u) > 1 ? S.Children.only(null) : S.isValidElement(u) ? u.props.children : null : d);
                return p.jsx(t, { ...o,
                    ref: s,
                    children: S.isValidElement(u) ? S.cloneElement(u, void 0, c) : null
                })
            }
            return p.jsx(t, { ...o,
                ref: s,
                children: i
            })
        });
    return n.displayName = `${e}.Slot`, n
}

function S2(e) {
    const t = S.forwardRef((n, r) => {
        const {
            children: s,
            ...i
        } = n;
        if (S.isValidElement(s)) {
            const o = T2(s),
                a = E2(i, s.props);
            return s.type !== S.Fragment && (a.ref = r ? J0(r, o) : o), S.cloneElement(s, a)
        }
        return S.Children.count(s) > 1 ? S.Children.only(null) : null
    });
    return t.displayName = `${e}.SlotClone`, t
}
var ev = Symbol("radix.slottable");

function b2(e) {
    const t = ({
        children: n
    }) => p.jsx(p.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`, t.__radixId = ev, t
}

function C2(e) {
    return S.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ev
}

function E2(e, t) {
    const n = { ...t
    };
    for (const r in t) {
        const s = e[r],
            i = t[r];
        /^on[A-Z]/.test(r) ? s && i ? n[r] = (...a) => {
            const l = i(...a);
            return s(...a), l
        } : s && (n[r] = s) : r === "style" ? n[r] = { ...s,
            ...i
        } : r === "className" && (n[r] = [s, i].filter(Boolean).join(" "))
    }
    return { ...e,
        ...n
    }
}

function T2(e) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function P2(e) {
    const t = e + "CollectionProvider",
        [n, r] = vl(t),
        [s, i] = n(t, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        o = y => {
            const {
                scope: w,
                children: m
            } = y, g = _.useRef(null), v = _.useRef(new Map).current;
            return p.jsx(s, {
                scope: w,
                itemMap: v,
                collectionRef: g,
                children: m
            })
        };
    o.displayName = t;
    const a = e + "CollectionSlot",
        l = jc(a),
        u = _.forwardRef((y, w) => {
            const {
                scope: m,
                children: g
            } = y, v = i(a, m), b = Ft(w, v.collectionRef);
            return p.jsx(l, {
                ref: b,
                children: g
            })
        });
    u.displayName = a;
    const c = e + "CollectionItemSlot",
        d = "data-radix-collection-item",
        f = jc(c),
        h = _.forwardRef((y, w) => {
            const {
                scope: m,
                children: g,
                ...v
            } = y, b = _.useRef(null), C = Ft(w, b), E = i(c, m);
            return _.useEffect(() => (E.itemMap.set(b, {
                ref: b,
                ...v
            }), () => void E.itemMap.delete(b))), p.jsx(f, {
                [d]: "",
                ref: C,
                children: g
            })
        });
    h.displayName = c;

    function x(y) {
        const w = i(e + "CollectionConsumer", y);
        return _.useCallback(() => {
            const g = w.collectionRef.current;
            if (!g) return [];
            const v = Array.from(g.querySelectorAll(`[${d}]`));
            return Array.from(w.itemMap.values()).sort((E, T) => v.indexOf(E.ref.current) - v.indexOf(T.ref.current))
        }, [w.collectionRef, w.itemMap])
    }
    return [{
        Provider: o,
        Slot: u,
        ItemSlot: h
    }, x, r]
}
var k2 = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
    rt = k2.reduce((e, t) => {
        const n = jc(`Primitive.${t}`),
            r = S.forwardRef((s, i) => {
                const {
                    asChild: o,
                    ...a
                } = s, l = o ? n : t;
                return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), p.jsx(l, { ...a,
                    ref: i
                })
            });
        return r.displayName = `Primitive.${t}`, { ...e,
            [t]: r
        }
    }, {});

function tv(e, t) {
    e && ho.flushSync(() => e.dispatchEvent(t))
}

function tr(e) {
    const t = S.useRef(e);
    return S.useEffect(() => {
        t.current = e
    }), S.useMemo(() => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }, [])
}

function R2(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = tr(e);
    S.useEffect(() => {
        const r = s => {
            s.key === "Escape" && n(s)
        };
        return t.addEventListener("keydown", r, {
            capture: !0
        }), () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }, [n, t])
}
var A2 = "DismissableLayer",
    Nc = "dismissableLayer.update",
    j2 = "dismissableLayer.pointerDownOutside",
    N2 = "dismissableLayer.focusOutside",
    Rp, nv = S.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set
    }),
    df = S.forwardRef((e, t) => {
        const {
            disableOutsidePointerEvents: n = !1,
            onEscapeKeyDown: r,
            onPointerDownOutside: s,
            onFocusOutside: i,
            onInteractOutside: o,
            onDismiss: a,
            ...l
        } = e, u = S.useContext(nv), [c, d] = S.useState(null), f = (c == null ? void 0 : c.ownerDocument) ? ? (globalThis == null ? void 0 : globalThis.document), [, h] = S.useState({}), x = Ft(t, T => d(T)), y = Array.from(u.layers), [w] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), m = y.indexOf(w), g = c ? y.indexOf(c) : -1, v = u.layersWithOutsidePointerEventsDisabled.size > 0, b = g >= m, C = _2(T => {
            const P = T.target,
                j = [...u.branches].some(N => N.contains(P));
            !b || j || (s == null || s(T), o == null || o(T), T.defaultPrevented || a == null || a())
        }, f), E = L2(T => {
            const P = T.target;
            [...u.branches].some(N => N.contains(P)) || (i == null || i(T), o == null || o(T), T.defaultPrevented || a == null || a())
        }, f);
        return R2(T => {
            g === u.layers.size - 1 && (r == null || r(T), !T.defaultPrevented && a && (T.preventDefault(), a()))
        }, f), S.useEffect(() => {
            if (c) return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Rp = f.body.style.pointerEvents, f.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(c)), u.layers.add(c), Ap(), () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (f.body.style.pointerEvents = Rp)
            }
        }, [c, f, n, u]), S.useEffect(() => () => {
            c && (u.layers.delete(c), u.layersWithOutsidePointerEventsDisabled.delete(c), Ap())
        }, [c, u]), S.useEffect(() => {
            const T = () => h({});
            return document.addEventListener(Nc, T), () => document.removeEventListener(Nc, T)
        }, []), p.jsx(rt.div, { ...l,
            ref: x,
            style: {
                pointerEvents: v ? b ? "auto" : "none" : void 0,
                ...e.style
            },
            onFocusCapture: Te(e.onFocusCapture, E.onFocusCapture),
            onBlurCapture: Te(e.onBlurCapture, E.onBlurCapture),
            onPointerDownCapture: Te(e.onPointerDownCapture, C.onPointerDownCapture)
        })
    });
df.displayName = A2;
var M2 = "DismissableLayerBranch",
    rv = S.forwardRef((e, t) => {
        const n = S.useContext(nv),
            r = S.useRef(null),
            s = Ft(t, r);
        return S.useEffect(() => {
            const i = r.current;
            if (i) return n.branches.add(i), () => {
                n.branches.delete(i)
            }
        }, [n.branches]), p.jsx(rt.div, { ...e,
            ref: s
        })
    });
rv.displayName = M2;

function _2(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = tr(e),
        r = S.useRef(!1),
        s = S.useRef(() => {});
    return S.useEffect(() => {
        const i = a => {
                if (a.target && !r.current) {
                    let l = function() {
                        sv(j2, n, u, {
                            discrete: !0
                        })
                    };
                    const u = {
                        originalEvent: a
                    };
                    a.pointerType === "touch" ? (t.removeEventListener("click", s.current), s.current = l, t.addEventListener("click", s.current, {
                        once: !0
                    })) : l()
                } else t.removeEventListener("click", s.current);
                r.current = !1
            },
            o = window.setTimeout(() => {
                t.addEventListener("pointerdown", i)
            }, 0);
        return () => {
            window.clearTimeout(o), t.removeEventListener("pointerdown", i), t.removeEventListener("click", s.current)
        }
    }, [t, n]), {
        onPointerDownCapture: () => r.current = !0
    }
}

function L2(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = tr(e),
        r = S.useRef(!1);
    return S.useEffect(() => {
        const s = i => {
            i.target && !r.current && sv(N2, n, {
                originalEvent: i
            }, {
                discrete: !1
            })
        };
        return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s)
    }, [t, n]), {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}

function Ap() {
    const e = new CustomEvent(Nc);
    document.dispatchEvent(e)
}

function sv(e, t, n, {
    discrete: r
}) {
    const s = n.originalEvent.target,
        i = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
        });
    t && s.addEventListener(e, t, {
        once: !0
    }), r ? tv(s, i) : s.dispatchEvent(i)
}
var D2 = df,
    O2 = rv,
    nr = globalThis != null && globalThis.document ? S.useLayoutEffect : () => {},
    I2 = "Portal",
    iv = S.forwardRef((e, t) => {
        var a;
        const {
            container: n,
            ...r
        } = e, [s, i] = S.useState(!1);
        nr(() => i(!0), []);
        const o = n || s && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
        return o ? q0.createPortal(p.jsx(rt.div, { ...r,
            ref: t
        }), o) : null
    });
iv.displayName = I2;

function V2(e, t) {
    return S.useReducer((n, r) => t[n][r] ? ? n, e)
}
var ff = e => {
    const {
        present: t,
        children: n
    } = e, r = F2(t), s = typeof n == "function" ? n({
        present: r.isPresent
    }) : S.Children.only(n), i = Ft(r.ref, z2(s));
    return typeof n == "function" || r.isPresent ? S.cloneElement(s, {
        ref: i
    }) : null
};
ff.displayName = "Presence";

function F2(e) {
    const [t, n] = S.useState(), r = S.useRef(null), s = S.useRef(e), i = S.useRef("none"), o = e ? "mounted" : "unmounted", [a, l] = V2(o, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return S.useEffect(() => {
        const u = $o(r.current);
        i.current = a === "mounted" ? u : "none"
    }, [a]), nr(() => {
        const u = r.current,
            c = s.current;
        if (c !== e) {
            const f = i.current,
                h = $o(u);
            e ? l("MOUNT") : h === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && f !== h ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e
        }
    }, [e, l]), nr(() => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ? ? window,
                d = h => {
                    const y = $o(r.current).includes(h.animationName);
                    if (h.target === t && y && (l("ANIMATION_END"), !s.current)) {
                        const w = t.style.animationFillMode;
                        t.style.animationFillMode = "forwards", u = c.setTimeout(() => {
                            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w)
                        })
                    }
                },
                f = h => {
                    h.target === t && (i.current = $o(r.current))
                };
            return t.addEventListener("animationstart", f), t.addEventListener("animationcancel", d), t.addEventListener("animationend", d), () => {
                c.clearTimeout(u), t.removeEventListener("animationstart", f), t.removeEventListener("animationcancel", d), t.removeEventListener("animationend", d)
            }
        } else l("ANIMATION_END")
    }, [t, l]), {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: S.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null, n(u)
        }, [])
    }
}

function $o(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}

function z2(e) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var $2 = Yg[" useInsertionEffect ".trim().toString()] || nr;

function B2({
    prop: e,
    defaultProp: t,
    onChange: n = () => {},
    caller: r
}) {
    const [s, i, o] = U2({
        defaultProp: t,
        onChange: n
    }), a = e !== void 0, l = a ? e : s; {
        const c = S.useRef(e !== void 0);
        S.useEffect(() => {
            const d = c.current;
            d !== a && console.warn(`${r} is changing from ${d?"controlled":"uncontrolled"} to ${a?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), c.current = a
        }, [a, r])
    }
    const u = S.useCallback(c => {
        var d;
        if (a) {
            const f = W2(c) ? c(e) : c;
            f !== e && ((d = o.current) == null || d.call(o, f))
        } else i(c)
    }, [a, e, i, o]);
    return [l, u]
}

function U2({
    defaultProp: e,
    onChange: t
}) {
    const [n, r] = S.useState(e), s = S.useRef(n), i = S.useRef(t);
    return $2(() => {
        i.current = t
    }, [t]), S.useEffect(() => {
        var o;
        s.current !== n && ((o = i.current) == null || o.call(i, n), s.current = n)
    }, [n, s]), [n, r, i]
}

function W2(e) {
    return typeof e == "function"
}
var H2 = Object.freeze({
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal"
    }),
    K2 = "VisuallyHidden",
    xl = S.forwardRef((e, t) => p.jsx(rt.span, { ...e,
        ref: t,
        style: { ...H2,
            ...e.style
        }
    }));
xl.displayName = K2;
var G2 = xl,
    hf = "ToastProvider",
    [pf, Y2, Q2] = P2("Toast"),
    [ov, A4] = vl("Toast", [Q2]),
    [X2, wl] = ov(hf),
    av = e => {
        const {
            __scopeToast: t,
            label: n = "Notification",
            duration: r = 5e3,
            swipeDirection: s = "right",
            swipeThreshold: i = 50,
            children: o
        } = e, [a, l] = S.useState(null), [u, c] = S.useState(0), d = S.useRef(!1), f = S.useRef(!1);
        return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${hf}\`. Expected non-empty \`string\`.`), p.jsx(pf.Provider, {
            scope: t,
            children: p.jsx(X2, {
                scope: t,
                label: n,
                duration: r,
                swipeDirection: s,
                swipeThreshold: i,
                toastCount: u,
                viewport: a,
                onViewportChange: l,
                onToastAdd: S.useCallback(() => c(h => h + 1), []),
                onToastRemove: S.useCallback(() => c(h => h - 1), []),
                isFocusedToastEscapeKeyDownRef: d,
                isClosePausedRef: f,
                children: o
            })
        })
    };
av.displayName = hf;
var lv = "ToastViewport",
    q2 = ["F8"],
    Mc = "toast.viewportPause",
    _c = "toast.viewportResume",
    uv = S.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            hotkey: r = q2,
            label: s = "Notifications ({hotkey})",
            ...i
        } = e, o = wl(lv, n), a = Y2(n), l = S.useRef(null), u = S.useRef(null), c = S.useRef(null), d = S.useRef(null), f = Ft(t, d, o.onViewportChange), h = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), x = o.toastCount > 0;
        S.useEffect(() => {
            const w = m => {
                var v;
                r.length !== 0 && r.every(b => m[b] || m.code === b) && ((v = d.current) == null || v.focus())
            };
            return document.addEventListener("keydown", w), () => document.removeEventListener("keydown", w)
        }, [r]), S.useEffect(() => {
            const w = l.current,
                m = d.current;
            if (x && w && m) {
                const g = () => {
                        if (!o.isClosePausedRef.current) {
                            const E = new CustomEvent(Mc);
                            m.dispatchEvent(E), o.isClosePausedRef.current = !0
                        }
                    },
                    v = () => {
                        if (o.isClosePausedRef.current) {
                            const E = new CustomEvent(_c);
                            m.dispatchEvent(E), o.isClosePausedRef.current = !1
                        }
                    },
                    b = E => {
                        !w.contains(E.relatedTarget) && v()
                    },
                    C = () => {
                        w.contains(document.activeElement) || v()
                    };
                return w.addEventListener("focusin", g), w.addEventListener("focusout", b), w.addEventListener("pointermove", g), w.addEventListener("pointerleave", C), window.addEventListener("blur", g), window.addEventListener("focus", v), () => {
                    w.removeEventListener("focusin", g), w.removeEventListener("focusout", b), w.removeEventListener("pointermove", g), w.removeEventListener("pointerleave", C), window.removeEventListener("blur", g), window.removeEventListener("focus", v)
                }
            }
        }, [x, o.isClosePausedRef]);
        const y = S.useCallback(({
            tabbingDirection: w
        }) => {
            const g = a().map(v => {
                const b = v.ref.current,
                    C = [b, ...cC(b)];
                return w === "forwards" ? C : C.reverse()
            });
            return (w === "forwards" ? g.reverse() : g).flat()
        }, [a]);
        return S.useEffect(() => {
            const w = d.current;
            if (w) {
                const m = g => {
                    var C, E, T;
                    const v = g.altKey || g.ctrlKey || g.metaKey;
                    if (g.key === "Tab" && !v) {
                        const P = document.activeElement,
                            j = g.shiftKey;
                        if (g.target === w && j) {
                            (C = u.current) == null || C.focus();
                            return
                        }
                        const O = y({
                                tabbingDirection: j ? "backwards" : "forwards"
                            }),
                            G = O.findIndex(L => L === P);
                        gu(O.slice(G + 1)) ? g.preventDefault() : j ? (E = u.current) == null || E.focus() : (T = c.current) == null || T.focus()
                    }
                };
                return w.addEventListener("keydown", m), () => w.removeEventListener("keydown", m)
            }
        }, [a, y]), p.jsxs(O2, {
            ref: l,
            role: "region",
            "aria-label": s.replace("{hotkey}", h),
            tabIndex: -1,
            style: {
                pointerEvents: x ? void 0 : "none"
            },
            children: [x && p.jsx(Lc, {
                ref: u,
                onFocusFromOutsideViewport: () => {
                    const w = y({
                        tabbingDirection: "forwards"
                    });
                    gu(w)
                }
            }), p.jsx(pf.Slot, {
                scope: n,
                children: p.jsx(rt.ol, {
                    tabIndex: -1,
                    ...i,
                    ref: f
                })
            }), x && p.jsx(Lc, {
                ref: c,
                onFocusFromOutsideViewport: () => {
                    const w = y({
                        tabbingDirection: "backwards"
                    });
                    gu(w)
                }
            })]
        })
    });
uv.displayName = lv;
var cv = "ToastFocusProxy",
    Lc = S.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            onFocusFromOutsideViewport: r,
            ...s
        } = e, i = wl(cv, n);
        return p.jsx(xl, {
            "aria-hidden": !0,
            tabIndex: 0,
            ...s,
            ref: t,
            style: {
                position: "fixed"
            },
            onFocus: o => {
                var u;
                const a = o.relatedTarget;
                !((u = i.viewport) != null && u.contains(a)) && r()
            }
        })
    });
Lc.displayName = cv;
var po = "Toast",
    Z2 = "toast.swipeStart",
    J2 = "toast.swipeMove",
    eC = "toast.swipeCancel",
    tC = "toast.swipeEnd",
    dv = S.forwardRef((e, t) => {
        const {
            forceMount: n,
            open: r,
            defaultOpen: s,
            onOpenChange: i,
            ...o
        } = e, [a, l] = B2({
            prop: r,
            defaultProp: s ? ? !0,
            onChange: i,
            caller: po
        });
        return p.jsx(ff, {
            present: n || a,
            children: p.jsx(sC, {
                open: a,
                ...o,
                ref: t,
                onClose: () => l(!1),
                onPause: tr(e.onPause),
                onResume: tr(e.onResume),
                onSwipeStart: Te(e.onSwipeStart, u => {
                    u.currentTarget.setAttribute("data-swipe", "start")
                }),
                onSwipeMove: Te(e.onSwipeMove, u => {
                    const {
                        x: c,
                        y: d
                    } = u.detail.delta;
                    u.currentTarget.setAttribute("data-swipe", "move"), u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${d}px`)
                }),
                onSwipeCancel: Te(e.onSwipeCancel, u => {
                    u.currentTarget.setAttribute("data-swipe", "cancel"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
                }),
                onSwipeEnd: Te(e.onSwipeEnd, u => {
                    const {
                        x: c,
                        y: d
                    } = u.detail.delta;
                    u.currentTarget.setAttribute("data-swipe", "end"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${d}px`), l(!1)
                })
            })
        })
    });
dv.displayName = po;
var [nC, rC] = ov(po, {
    onClose() {}
}), sC = S.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: r = "foreground",
        duration: s,
        open: i,
        onClose: o,
        onEscapeKeyDown: a,
        onPause: l,
        onResume: u,
        onSwipeStart: c,
        onSwipeMove: d,
        onSwipeCancel: f,
        onSwipeEnd: h,
        ...x
    } = e, y = wl(po, n), [w, m] = S.useState(null), g = Ft(t, L => m(L)), v = S.useRef(null), b = S.useRef(null), C = s || y.duration, E = S.useRef(0), T = S.useRef(C), P = S.useRef(0), {
        onToastAdd: j,
        onToastRemove: N
    } = y, z = tr(() => {
        var Q;
        (w == null ? void 0 : w.contains(document.activeElement)) && ((Q = y.viewport) == null || Q.focus()), o()
    }), O = S.useCallback(L => {
        !L || L === 1 / 0 || (window.clearTimeout(P.current), E.current = new Date().getTime(), P.current = window.setTimeout(z, L))
    }, [z]);
    S.useEffect(() => {
        const L = y.viewport;
        if (L) {
            const Q = () => {
                    O(T.current), u == null || u()
                },
                U = () => {
                    const F = new Date().getTime() - E.current;
                    T.current = T.current - F, window.clearTimeout(P.current), l == null || l()
                };
            return L.addEventListener(Mc, U), L.addEventListener(_c, Q), () => {
                L.removeEventListener(Mc, U), L.removeEventListener(_c, Q)
            }
        }
    }, [y.viewport, C, l, u, O]), S.useEffect(() => {
        i && !y.isClosePausedRef.current && O(C)
    }, [i, C, y.isClosePausedRef, O]), S.useEffect(() => (j(), () => N()), [j, N]);
    const G = S.useMemo(() => w ? vv(w) : null, [w]);
    return y.viewport ? p.jsxs(p.Fragment, {
        children: [G && p.jsx(iC, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: G
        }), p.jsx(nC, {
            scope: n,
            onClose: z,
            children: ho.createPortal(p.jsx(pf.ItemSlot, {
                scope: n,
                children: p.jsx(D2, {
                    asChild: !0,
                    onEscapeKeyDown: Te(a, () => {
                        y.isFocusedToastEscapeKeyDownRef.current || z(), y.isFocusedToastEscapeKeyDownRef.current = !1
                    }),
                    children: p.jsx(rt.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": i ? "open" : "closed",
                        "data-swipe-direction": y.swipeDirection,
                        ...x,
                        ref: g,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Te(e.onKeyDown, L => {
                            L.key === "Escape" && (a == null || a(L.nativeEvent), L.nativeEvent.defaultPrevented || (y.isFocusedToastEscapeKeyDownRef.current = !0, z()))
                        }),
                        onPointerDown: Te(e.onPointerDown, L => {
                            L.button === 0 && (v.current = {
                                x: L.clientX,
                                y: L.clientY
                            })
                        }),
                        onPointerMove: Te(e.onPointerMove, L => {
                            if (!v.current) return;
                            const Q = L.clientX - v.current.x,
                                U = L.clientY - v.current.y,
                                F = !!b.current,
                                k = ["left", "right"].includes(y.swipeDirection),
                                A = ["left", "up"].includes(y.swipeDirection) ? Math.min : Math.max,
                                D = k ? A(0, Q) : 0,
                                W = k ? 0 : A(0, U),
                                B = L.pointerType === "touch" ? 10 : 2,
                                X = {
                                    x: D,
                                    y: W
                                },
                                Z = {
                                    originalEvent: L,
                                    delta: X
                                };
                            F ? (b.current = X, Bo(J2, d, Z, {
                                discrete: !1
                            })) : jp(X, y.swipeDirection, B) ? (b.current = X, Bo(Z2, c, Z, {
                                discrete: !1
                            }), L.target.setPointerCapture(L.pointerId)) : (Math.abs(Q) > B || Math.abs(U) > B) && (v.current = null)
                        }),
                        onPointerUp: Te(e.onPointerUp, L => {
                            const Q = b.current,
                                U = L.target;
                            if (U.hasPointerCapture(L.pointerId) && U.releasePointerCapture(L.pointerId), b.current = null, v.current = null, Q) {
                                const F = L.currentTarget,
                                    k = {
                                        originalEvent: L,
                                        delta: Q
                                    };
                                jp(Q, y.swipeDirection, y.swipeThreshold) ? Bo(tC, h, k, {
                                    discrete: !0
                                }) : Bo(eC, f, k, {
                                    discrete: !0
                                }), F.addEventListener("click", A => A.preventDefault(), {
                                    once: !0
                                })
                            }
                        })
                    })
                })
            }), y.viewport)
        })]
    }) : null
}), iC = e => {
    const {
        __scopeToast: t,
        children: n,
        ...r
    } = e, s = wl(po, t), [i, o] = S.useState(!1), [a, l] = S.useState(!1);
    return lC(() => o(!0)), S.useEffect(() => {
        const u = window.setTimeout(() => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }, []), a ? null : p.jsx(iv, {
        asChild: !0,
        children: p.jsx(xl, { ...r,
            children: i && p.jsxs(p.Fragment, {
                children: [s.label, " ", n]
            })
        })
    })
}, oC = "ToastTitle", fv = S.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        ...r
    } = e;
    return p.jsx(rt.div, { ...r,
        ref: t
    })
});
fv.displayName = oC;
var aC = "ToastDescription",
    hv = S.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...r
        } = e;
        return p.jsx(rt.div, { ...r,
            ref: t
        })
    });
hv.displayName = aC;
var pv = "ToastAction",
    mv = S.forwardRef((e, t) => {
        const {
            altText: n,
            ...r
        } = e;
        return n.trim() ? p.jsx(yv, {
            altText: n,
            asChild: !0,
            children: p.jsx(mf, { ...r,
                ref: t
            })
        }) : (console.error(`Invalid prop \`altText\` supplied to \`${pv}\`. Expected non-empty \`string\`.`), null)
    });
mv.displayName = pv;
var gv = "ToastClose",
    mf = S.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...r
        } = e, s = rC(gv, n);
        return p.jsx(yv, {
            asChild: !0,
            children: p.jsx(rt.button, {
                type: "button",
                ...r,
                ref: t,
                onClick: Te(e.onClick, s.onClose)
            })
        })
    });
mf.displayName = gv;
var yv = S.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        altText: r,
        ...s
    } = e;
    return p.jsx(rt.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...s,
        ref: t
    })
});

function vv(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), uC(r)) {
            const s = r.ariaHidden || r.hidden || r.style.display === "none",
                i = r.dataset.radixToastAnnounceExclude === "";
            if (!s)
                if (i) {
                    const o = r.dataset.radixToastAnnounceAlt;
                    o && t.push(o)
                } else t.push(...vv(r))
        }
    }), t
}

function Bo(e, t, n, {
    discrete: r
}) {
    const s = n.originalEvent.currentTarget,
        i = new CustomEvent(e, {
            bubbles: !0,
            cancelable: !0,
            detail: n
        });
    t && s.addEventListener(e, t, {
        once: !0
    }), r ? tv(s, i) : s.dispatchEvent(i)
}
var jp = (e, t, n = 0) => {
    const r = Math.abs(e.x),
        s = Math.abs(e.y),
        i = r > s;
    return t === "left" || t === "right" ? i && r > n : !i && s > n
};

function lC(e = () => {}) {
    const t = tr(e);
    nr(() => {
        let n = 0,
            r = 0;
        return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)), () => {
            window.cancelAnimationFrame(n), window.cancelAnimationFrame(r)
        }
    }, [t])
}

function uC(e) {
    return e.nodeType === e.ELEMENT_NODE
}

function cC(e) {
    const t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: r => {
                const s = r.tagName === "INPUT" && r.type === "hidden";
                return r.disabled || r.hidden || s ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t
}

function gu(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(), document.activeElement !== t))
}
var dC = av,
    xv = uv,
    wv = dv,
    Sv = fv,
    bv = hv,
    Cv = mv,
    Ev = mf;

function Tv(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number") r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var s = e.length;
            for (t = 0; t < s; t++) e[t] && (n = Tv(e[t])) && (r && (r += " "), r += n)
        } else
            for (n in e) e[n] && (r && (r += " "), r += n);
    return r
}

function Pv() {
    for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++)(e = arguments[n]) && (t = Tv(e)) && (r && (r += " "), r += t);
    return r
}
const Np = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e,
    Mp = Pv,
    fC = (e, t) => n => {
        var r;
        if ((t == null ? void 0 : t.variants) == null) return Mp(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
        const {
            variants: s,
            defaultVariants: i
        } = t, o = Object.keys(s).map(u => {
            const c = n == null ? void 0 : n[u],
                d = i == null ? void 0 : i[u];
            if (c === null) return null;
            const f = Np(c) || Np(d);
            return s[u][f]
        }), a = n && Object.entries(n).reduce((u, c) => {
            let [d, f] = c;
            return f === void 0 || (u[d] = f), u
        }, {}), l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((u, c) => {
            let {
                class: d,
                className: f,
                ...h
            } = c;
            return Object.entries(h).every(x => {
                let [y, w] = x;
                return Array.isArray(w) ? w.includes({ ...i,
                    ...a
                }[y]) : { ...i,
                    ...a
                }[y] === w
            }) ? [...u, d, f] : u
        }, []);
        return Mp(e, o, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
    };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hC = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    kv = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var pC = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mC = S.forwardRef(({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: s = "",
    children: i,
    iconNode: o,
    ...a
}, l) => S.createElement("svg", {
    ref: l,
    ...pC,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: kv("lucide", s),
    ...a
}, [...o.map(([u, c]) => S.createElement(u, c)), ...Array.isArray(i) ? i : [i]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gC = (e, t) => {
    const n = S.forwardRef(({
        className: r,
        ...s
    }, i) => S.createElement(mC, {
        ref: i,
        iconNode: t,
        className: kv(`lucide-${hC(e)}`, r),
        ...s
    }));
    return n.displayName = `${e}`, n
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yC = gC("X", [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ]),
    gf = "-",
    vC = e => {
        const t = wC(e),
            {
                conflictingClassGroups: n,
                conflictingClassGroupModifiers: r
            } = e;
        return {
            getClassGroupId: o => {
                const a = o.split(gf);
                return a[0] === "" && a.length !== 1 && a.shift(), Rv(a, t) || xC(o)
            },
            getConflictingClassGroupIds: (o, a) => {
                const l = n[o] || [];
                return a && r[o] ? [...l, ...r[o]] : l
            }
        }
    },
    Rv = (e, t) => {
        var o;
        if (e.length === 0) return t.classGroupId;
        const n = e[0],
            r = t.nextPart.get(n),
            s = r ? Rv(e.slice(1), r) : void 0;
        if (s) return s;
        if (t.validators.length === 0) return;
        const i = e.join(gf);
        return (o = t.validators.find(({
            validator: a
        }) => a(i))) == null ? void 0 : o.classGroupId
    },
    _p = /^\[(.+)\]$/,
    xC = e => {
        if (_p.test(e)) {
            const t = _p.exec(e)[1],
                n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
            if (n) return "arbitrary.." + n
        }
    },
    wC = e => {
        const {
            theme: t,
            prefix: n
        } = e, r = {
            nextPart: new Map,
            validators: []
        };
        return bC(Object.entries(e.classGroups), n).forEach(([i, o]) => {
            Dc(o, r, i, t)
        }), r
    },
    Dc = (e, t, n, r) => {
        e.forEach(s => {
            if (typeof s == "string") {
                const i = s === "" ? t : Lp(t, s);
                i.classGroupId = n;
                return
            }
            if (typeof s == "function") {
                if (SC(s)) {
                    Dc(s(r), t, n, r);
                    return
                }
                t.validators.push({
                    validator: s,
                    classGroupId: n
                });
                return
            }
            Object.entries(s).forEach(([i, o]) => {
                Dc(o, Lp(t, i), n, r)
            })
        })
    },
    Lp = (e, t) => {
        let n = e;
        return t.split(gf).forEach(r => {
            n.nextPart.has(r) || n.nextPart.set(r, {
                nextPart: new Map,
                validators: []
            }), n = n.nextPart.get(r)
        }), n
    },
    SC = e => e.isThemeGetter,
    bC = (e, t) => t ? e.map(([n, r]) => {
        const s = r.map(i => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map(([o, a]) => [t + o, a])) : i);
        return [n, s]
    }) : e,
    CC = e => {
        if (e < 1) return {
            get: () => {},
            set: () => {}
        };
        let t = 0,
            n = new Map,
            r = new Map;
        const s = (i, o) => {
            n.set(i, o), t++, t > e && (t = 0, r = n, n = new Map)
        };
        return {
            get(i) {
                let o = n.get(i);
                if (o !== void 0) return o;
                if ((o = r.get(i)) !== void 0) return s(i, o), o
            },
            set(i, o) {
                n.has(i) ? n.set(i, o) : s(i, o)
            }
        }
    },
    Av = "!",
    EC = e => {
        const {
            separator: t,
            experimentalParseClassName: n
        } = e, r = t.length === 1, s = t[0], i = t.length, o = a => {
            const l = [];
            let u = 0,
                c = 0,
                d;
            for (let w = 0; w < a.length; w++) {
                let m = a[w];
                if (u === 0) {
                    if (m === s && (r || a.slice(w, w + i) === t)) {
                        l.push(a.slice(c, w)), c = w + i;
                        continue
                    }
                    if (m === "/") {
                        d = w;
                        continue
                    }
                }
                m === "[" ? u++ : m === "]" && u--
            }
            const f = l.length === 0 ? a : a.substring(c),
                h = f.startsWith(Av),
                x = h ? f.substring(1) : f,
                y = d && d > c ? d - c : void 0;
            return {
                modifiers: l,
                hasImportantModifier: h,
                baseClassName: x,
                maybePostfixModifierPosition: y
            }
        };
        return n ? a => n({
            className: a,
            parseClassName: o
        }) : o
    },
    TC = e => {
        if (e.length <= 1) return e;
        const t = [];
        let n = [];
        return e.forEach(r => {
            r[0] === "[" ? (t.push(...n.sort(), r), n = []) : n.push(r)
        }), t.push(...n.sort()), t
    },
    PC = e => ({
        cache: CC(e.cacheSize),
        parseClassName: EC(e),
        ...vC(e)
    }),
    kC = /\s+/,
    RC = (e, t) => {
        const {
            parseClassName: n,
            getClassGroupId: r,
            getConflictingClassGroupIds: s
        } = t, i = [], o = e.trim().split(kC);
        let a = "";
        for (let l = o.length - 1; l >= 0; l -= 1) {
            const u = o[l],
                {
                    modifiers: c,
                    hasImportantModifier: d,
                    baseClassName: f,
                    maybePostfixModifierPosition: h
                } = n(u);
            let x = !!h,
                y = r(x ? f.substring(0, h) : f);
            if (!y) {
                if (!x) {
                    a = u + (a.length > 0 ? " " + a : a);
                    continue
                }
                if (y = r(f), !y) {
                    a = u + (a.length > 0 ? " " + a : a);
                    continue
                }
                x = !1
            }
            const w = TC(c).join(":"),
                m = d ? w + Av : w,
                g = m + y;
            if (i.includes(g)) continue;
            i.push(g);
            const v = s(y, x);
            for (let b = 0; b < v.length; ++b) {
                const C = v[b];
                i.push(m + C)
            }
            a = u + (a.length > 0 ? " " + a : a)
        }
        return a
    };

function AC() {
    let e = 0,
        t, n, r = "";
    for (; e < arguments.length;)(t = arguments[e++]) && (n = jv(t)) && (r && (r += " "), r += n);
    return r
}
const jv = e => {
    if (typeof e == "string") return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++) e[r] && (t = jv(e[r])) && (n && (n += " "), n += t);
    return n
};

function jC(e, ...t) {
    let n, r, s, i = o;

    function o(l) {
        const u = t.reduce((c, d) => d(c), e());
        return n = PC(u), r = n.cache.get, s = n.cache.set, i = a, a(l)
    }

    function a(l) {
        const u = r(l);
        if (u) return u;
        const c = RC(l, n);
        return s(l, c), c
    }
    return function() {
        return i(AC.apply(null, arguments))
    }
}
const oe = e => {
        const t = n => n[e] || [];
        return t.isThemeGetter = !0, t
    },
    Nv = /^\[(?:([a-z-]+):)?(.+)\]$/i,
    NC = /^\d+\/\d+$/,
    MC = new Set(["px", "full", "screen"]),
    _C = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    LC = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    DC = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
    OC = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    IC = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    rn = e => bs(e) || MC.has(e) || NC.test(e),
    kn = e => Ys(e, "length", HC),
    bs = e => !!e && !Number.isNaN(Number(e)),
    yu = e => Ys(e, "number", bs),
    ci = e => !!e && Number.isInteger(Number(e)),
    VC = e => e.endsWith("%") && bs(e.slice(0, -1)),
    Y = e => Nv.test(e),
    Rn = e => _C.test(e),
    FC = new Set(["length", "size", "percentage"]),
    zC = e => Ys(e, FC, Mv),
    $C = e => Ys(e, "position", Mv),
    BC = new Set(["image", "url"]),
    UC = e => Ys(e, BC, GC),
    WC = e => Ys(e, "", KC),
    di = () => !0,
    Ys = (e, t, n) => {
        const r = Nv.exec(e);
        return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
    },
    HC = e => LC.test(e) && !DC.test(e),
    Mv = () => !1,
    KC = e => OC.test(e),
    GC = e => IC.test(e),
    YC = () => {
        const e = oe("colors"),
            t = oe("spacing"),
            n = oe("blur"),
            r = oe("brightness"),
            s = oe("borderColor"),
            i = oe("borderRadius"),
            o = oe("borderSpacing"),
            a = oe("borderWidth"),
            l = oe("contrast"),
            u = oe("grayscale"),
            c = oe("hueRotate"),
            d = oe("invert"),
            f = oe("gap"),
            h = oe("gradientColorStops"),
            x = oe("gradientColorStopPositions"),
            y = oe("inset"),
            w = oe("margin"),
            m = oe("opacity"),
            g = oe("padding"),
            v = oe("saturate"),
            b = oe("scale"),
            C = oe("sepia"),
            E = oe("skew"),
            T = oe("space"),
            P = oe("translate"),
            j = () => ["auto", "contain", "none"],
            N = () => ["auto", "hidden", "clip", "visible", "scroll"],
            z = () => ["auto", Y, t],
            O = () => [Y, t],
            G = () => ["", rn, kn],
            L = () => ["auto", bs, Y],
            Q = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
            U = () => ["solid", "dashed", "dotted", "double", "none"],
            F = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
            k = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
            A = () => ["", "0", Y],
            D = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
            W = () => [bs, Y];
        return {
            cacheSize: 500,
            separator: ":",
            theme: {
                colors: [di],
                spacing: [rn, kn],
                blur: ["none", "", Rn, Y],
                brightness: W(),
                borderColor: [e],
                borderRadius: ["none", "", "full", Rn, Y],
                borderSpacing: O(),
                borderWidth: G(),
                contrast: W(),
                grayscale: A(),
                hueRotate: W(),
                invert: A(),
                gap: O(),
                gradientColorStops: [e],
                gradientColorStopPositions: [VC, kn],
                inset: z(),
                margin: z(),
                opacity: W(),
                padding: O(),
                saturate: W(),
                scale: W(),
                sepia: A(),
                skew: W(),
                space: O(),
                translate: O()
            },
            classGroups: {
                aspect: [{
                    aspect: ["auto", "square", "video", Y]
                }],
                container: ["container"],
                columns: [{
                    columns: [Rn]
                }],
                "break-after": [{
                    "break-after": D()
                }],
                "break-before": [{
                    "break-before": D()
                }],
                "break-inside": [{
                    "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                }],
                "box-decoration": [{
                    "box-decoration": ["slice", "clone"]
                }],
                box: [{
                    box: ["border", "content"]
                }],
                display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                float: [{
                    float: ["right", "left", "none", "start", "end"]
                }],
                clear: [{
                    clear: ["left", "right", "both", "none", "start", "end"]
                }],
                isolation: ["isolate", "isolation-auto"],
                "object-fit": [{
                    object: ["contain", "cover", "fill", "none", "scale-down"]
                }],
                "object-position": [{
                    object: [...Q(), Y]
                }],
                overflow: [{
                    overflow: N()
                }],
                "overflow-x": [{
                    "overflow-x": N()
                }],
                "overflow-y": [{
                    "overflow-y": N()
                }],
                overscroll: [{
                    overscroll: j()
                }],
                "overscroll-x": [{
                    "overscroll-x": j()
                }],
                "overscroll-y": [{
                    "overscroll-y": j()
                }],
                position: ["static", "fixed", "absolute", "relative", "sticky"],
                inset: [{
                    inset: [y]
                }],
                "inset-x": [{
                    "inset-x": [y]
                }],
                "inset-y": [{
                    "inset-y": [y]
                }],
                start: [{
                    start: [y]
                }],
                end: [{
                    end: [y]
                }],
                top: [{
                    top: [y]
                }],
                right: [{
                    right: [y]
                }],
                bottom: [{
                    bottom: [y]
                }],
                left: [{
                    left: [y]
                }],
                visibility: ["visible", "invisible", "collapse"],
                z: [{
                    z: ["auto", ci, Y]
                }],
                basis: [{
                    basis: z()
                }],
                "flex-direction": [{
                    flex: ["row", "row-reverse", "col", "col-reverse"]
                }],
                "flex-wrap": [{
                    flex: ["wrap", "wrap-reverse", "nowrap"]
                }],
                flex: [{
                    flex: ["1", "auto", "initial", "none", Y]
                }],
                grow: [{
                    grow: A()
                }],
                shrink: [{
                    shrink: A()
                }],
                order: [{
                    order: ["first", "last", "none", ci, Y]
                }],
                "grid-cols": [{
                    "grid-cols": [di]
                }],
                "col-start-end": [{
                    col: ["auto", {
                        span: ["full", ci, Y]
                    }, Y]
                }],
                "col-start": [{
                    "col-start": L()
                }],
                "col-end": [{
                    "col-end": L()
                }],
                "grid-rows": [{
                    "grid-rows": [di]
                }],
                "row-start-end": [{
                    row: ["auto", {
                        span: [ci, Y]
                    }, Y]
                }],
                "row-start": [{
                    "row-start": L()
                }],
                "row-end": [{
                    "row-end": L()
                }],
                "grid-flow": [{
                    "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                }],
                "auto-cols": [{
                    "auto-cols": ["auto", "min", "max", "fr", Y]
                }],
                "auto-rows": [{
                    "auto-rows": ["auto", "min", "max", "fr", Y]
                }],
                gap: [{
                    gap: [f]
                }],
                "gap-x": [{
                    "gap-x": [f]
                }],
                "gap-y": [{
                    "gap-y": [f]
                }],
                "justify-content": [{
                    justify: ["normal", ...k()]
                }],
                "justify-items": [{
                    "justify-items": ["start", "end", "center", "stretch"]
                }],
                "justify-self": [{
                    "justify-self": ["auto", "start", "end", "center", "stretch"]
                }],
                "align-content": [{
                    content: ["normal", ...k(), "baseline"]
                }],
                "align-items": [{
                    items: ["start", "end", "center", "baseline", "stretch"]
                }],
                "align-self": [{
                    self: ["auto", "start", "end", "center", "stretch", "baseline"]
                }],
                "place-content": [{
                    "place-content": [...k(), "baseline"]
                }],
                "place-items": [{
                    "place-items": ["start", "end", "center", "baseline", "stretch"]
                }],
                "place-self": [{
                    "place-self": ["auto", "start", "end", "center", "stretch"]
                }],
                p: [{
                    p: [g]
                }],
                px: [{
                    px: [g]
                }],
                py: [{
                    py: [g]
                }],
                ps: [{
                    ps: [g]
                }],
                pe: [{
                    pe: [g]
                }],
                pt: [{
                    pt: [g]
                }],
                pr: [{
                    pr: [g]
                }],
                pb: [{
                    pb: [g]
                }],
                pl: [{
                    pl: [g]
                }],
                m: [{
                    m: [w]
                }],
                mx: [{
                    mx: [w]
                }],
                my: [{
                    my: [w]
                }],
                ms: [{
                    ms: [w]
                }],
                me: [{
                    me: [w]
                }],
                mt: [{
                    mt: [w]
                }],
                mr: [{
                    mr: [w]
                }],
                mb: [{
                    mb: [w]
                }],
                ml: [{
                    ml: [w]
                }],
                "space-x": [{
                    "space-x": [T]
                }],
                "space-x-reverse": ["space-x-reverse"],
                "space-y": [{
                    "space-y": [T]
                }],
                "space-y-reverse": ["space-y-reverse"],
                w: [{
                    w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", Y, t]
                }],
                "min-w": [{
                    "min-w": [Y, t, "min", "max", "fit"]
                }],
                "max-w": [{
                    "max-w": [Y, t, "none", "full", "min", "max", "fit", "prose", {
                        screen: [Rn]
                    }, Rn]
                }],
                h: [{
                    h: [Y, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "min-h": [{
                    "min-h": [Y, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "max-h": [{
                    "max-h": [Y, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                size: [{
                    size: [Y, t, "auto", "min", "max", "fit"]
                }],
                "font-size": [{
                    text: ["base", Rn, kn]
                }],
                "font-smoothing": ["antialiased", "subpixel-antialiased"],
                "font-style": ["italic", "not-italic"],
                "font-weight": [{
                    font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", yu]
                }],
                "font-family": [{
                    font: [di]
                }],
                "fvn-normal": ["normal-nums"],
                "fvn-ordinal": ["ordinal"],
                "fvn-slashed-zero": ["slashed-zero"],
                "fvn-figure": ["lining-nums", "oldstyle-nums"],
                "fvn-spacing": ["proportional-nums", "tabular-nums"],
                "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                tracking: [{
                    tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", Y]
                }],
                "line-clamp": [{
                    "line-clamp": ["none", bs, yu]
                }],
                leading: [{
                    leading: ["none", "tight", "snug", "normal", "relaxed", "loose", rn, Y]
                }],
                "list-image": [{
                    "list-image": ["none", Y]
                }],
                "list-style-type": [{
                    list: ["none", "disc", "decimal", Y]
                }],
                "list-style-position": [{
                    list: ["inside", "outside"]
                }],
                "placeholder-color": [{
                    placeholder: [e]
                }],
                "placeholder-opacity": [{
                    "placeholder-opacity": [m]
                }],
                "text-alignment": [{
                    text: ["left", "center", "right", "justify", "start", "end"]
                }],
                "text-color": [{
                    text: [e]
                }],
                "text-opacity": [{
                    "text-opacity": [m]
                }],
                "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                "text-decoration-style": [{
                    decoration: [...U(), "wavy"]
                }],
                "text-decoration-thickness": [{
                    decoration: ["auto", "from-font", rn, kn]
                }],
                "underline-offset": [{
                    "underline-offset": ["auto", rn, Y]
                }],
                "text-decoration-color": [{
                    decoration: [e]
                }],
                "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                "text-wrap": [{
                    text: ["wrap", "nowrap", "balance", "pretty"]
                }],
                indent: [{
                    indent: O()
                }],
                "vertical-align": [{
                    align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Y]
                }],
                whitespace: [{
                    whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                }],
                break: [{
                    break: ["normal", "words", "all", "keep"]
                }],
                hyphens: [{
                    hyphens: ["none", "manual", "auto"]
                }],
                content: [{
                    content: ["none", Y]
                }],
                "bg-attachment": [{
                    bg: ["fixed", "local", "scroll"]
                }],
                "bg-clip": [{
                    "bg-clip": ["border", "padding", "content", "text"]
                }],
                "bg-opacity": [{
                    "bg-opacity": [m]
                }],
                "bg-origin": [{
                    "bg-origin": ["border", "padding", "content"]
                }],
                "bg-position": [{
                    bg: [...Q(), $C]
                }],
                "bg-repeat": [{
                    bg: ["no-repeat", {
                        repeat: ["", "x", "y", "round", "space"]
                    }]
                }],
                "bg-size": [{
                    bg: ["auto", "cover", "contain", zC]
                }],
                "bg-image": [{
                    bg: ["none", {
                        "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, UC]
                }],
                "bg-color": [{
                    bg: [e]
                }],
                "gradient-from-pos": [{
                    from: [x]
                }],
                "gradient-via-pos": [{
                    via: [x]
                }],
                "gradient-to-pos": [{
                    to: [x]
                }],
                "gradient-from": [{
                    from: [h]
                }],
                "gradient-via": [{
                    via: [h]
                }],
                "gradient-to": [{
                    to: [h]
                }],
                rounded: [{
                    rounded: [i]
                }],
                "rounded-s": [{
                    "rounded-s": [i]
                }],
                "rounded-e": [{
                    "rounded-e": [i]
                }],
                "rounded-t": [{
                    "rounded-t": [i]
                }],
                "rounded-r": [{
                    "rounded-r": [i]
                }],
                "rounded-b": [{
                    "rounded-b": [i]
                }],
                "rounded-l": [{
                    "rounded-l": [i]
                }],
                "rounded-ss": [{
                    "rounded-ss": [i]
                }],
                "rounded-se": [{
                    "rounded-se": [i]
                }],
                "rounded-ee": [{
                    "rounded-ee": [i]
                }],
                "rounded-es": [{
                    "rounded-es": [i]
                }],
                "rounded-tl": [{
                    "rounded-tl": [i]
                }],
                "rounded-tr": [{
                    "rounded-tr": [i]
                }],
                "rounded-br": [{
                    "rounded-br": [i]
                }],
                "rounded-bl": [{
                    "rounded-bl": [i]
                }],
                "border-w": [{
                    border: [a]
                }],
                "border-w-x": [{
                    "border-x": [a]
                }],
                "border-w-y": [{
                    "border-y": [a]
                }],
                "border-w-s": [{
                    "border-s": [a]
                }],
                "border-w-e": [{
                    "border-e": [a]
                }],
                "border-w-t": [{
                    "border-t": [a]
                }],
                "border-w-r": [{
                    "border-r": [a]
                }],
                "border-w-b": [{
                    "border-b": [a]
                }],
                "border-w-l": [{
                    "border-l": [a]
                }],
                "border-opacity": [{
                    "border-opacity": [m]
                }],
                "border-style": [{
                    border: [...U(), "hidden"]
                }],
                "divide-x": [{
                    "divide-x": [a]
                }],
                "divide-x-reverse": ["divide-x-reverse"],
                "divide-y": [{
                    "divide-y": [a]
                }],
                "divide-y-reverse": ["divide-y-reverse"],
                "divide-opacity": [{
                    "divide-opacity": [m]
                }],
                "divide-style": [{
                    divide: U()
                }],
                "border-color": [{
                    border: [s]
                }],
                "border-color-x": [{
                    "border-x": [s]
                }],
                "border-color-y": [{
                    "border-y": [s]
                }],
                "border-color-s": [{
                    "border-s": [s]
                }],
                "border-color-e": [{
                    "border-e": [s]
                }],
                "border-color-t": [{
                    "border-t": [s]
                }],
                "border-color-r": [{
                    "border-r": [s]
                }],
                "border-color-b": [{
                    "border-b": [s]
                }],
                "border-color-l": [{
                    "border-l": [s]
                }],
                "divide-color": [{
                    divide: [s]
                }],
                "outline-style": [{
                    outline: ["", ...U()]
                }],
                "outline-offset": [{
                    "outline-offset": [rn, Y]
                }],
                "outline-w": [{
                    outline: [rn, kn]
                }],
                "outline-color": [{
                    outline: [e]
                }],
                "ring-w": [{
                    ring: G()
                }],
                "ring-w-inset": ["ring-inset"],
                "ring-color": [{
                    ring: [e]
                }],
                "ring-opacity": [{
                    "ring-opacity": [m]
                }],
                "ring-offset-w": [{
                    "ring-offset": [rn, kn]
                }],
                "ring-offset-color": [{
                    "ring-offset": [e]
                }],
                shadow: [{
                    shadow: ["", "inner", "none", Rn, WC]
                }],
                "shadow-color": [{
                    shadow: [di]
                }],
                opacity: [{
                    opacity: [m]
                }],
                "mix-blend": [{
                    "mix-blend": [...F(), "plus-lighter", "plus-darker"]
                }],
                "bg-blend": [{
                    "bg-blend": F()
                }],
                filter: [{
                    filter: ["", "none"]
                }],
                blur: [{
                    blur: [n]
                }],
                brightness: [{
                    brightness: [r]
                }],
                contrast: [{
                    contrast: [l]
                }],
                "drop-shadow": [{
                    "drop-shadow": ["", "none", Rn, Y]
                }],
                grayscale: [{
                    grayscale: [u]
                }],
                "hue-rotate": [{
                    "hue-rotate": [c]
                }],
                invert: [{
                    invert: [d]
                }],
                saturate: [{
                    saturate: [v]
                }],
                sepia: [{
                    sepia: [C]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": ["", "none"]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": [n]
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [r]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [l]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": [u]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [c]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": [d]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [m]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [v]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": [C]
                }],
                "border-collapse": [{
                    border: ["collapse", "separate"]
                }],
                "border-spacing": [{
                    "border-spacing": [o]
                }],
                "border-spacing-x": [{
                    "border-spacing-x": [o]
                }],
                "border-spacing-y": [{
                    "border-spacing-y": [o]
                }],
                "table-layout": [{
                    table: ["auto", "fixed"]
                }],
                caption: [{
                    caption: ["top", "bottom"]
                }],
                transition: [{
                    transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", Y]
                }],
                duration: [{
                    duration: W()
                }],
                ease: [{
                    ease: ["linear", "in", "out", "in-out", Y]
                }],
                delay: [{
                    delay: W()
                }],
                animate: [{
                    animate: ["none", "spin", "ping", "pulse", "bounce", Y]
                }],
                transform: [{
                    transform: ["", "gpu", "none"]
                }],
                scale: [{
                    scale: [b]
                }],
                "scale-x": [{
                    "scale-x": [b]
                }],
                "scale-y": [{
                    "scale-y": [b]
                }],
                rotate: [{
                    rotate: [ci, Y]
                }],
                "translate-x": [{
                    "translate-x": [P]
                }],
                "translate-y": [{
                    "translate-y": [P]
                }],
                "skew-x": [{
                    "skew-x": [E]
                }],
                "skew-y": [{
                    "skew-y": [E]
                }],
                "transform-origin": [{
                    origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", Y]
                }],
                accent: [{
                    accent: ["auto", e]
                }],
                appearance: [{
                    appearance: ["none", "auto"]
                }],
                cursor: [{
                    cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Y]
                }],
                "caret-color": [{
                    caret: [e]
                }],
                "pointer-events": [{
                    "pointer-events": ["none", "auto"]
                }],
                resize: [{
                    resize: ["none", "y", "x", ""]
                }],
                "scroll-behavior": [{
                    scroll: ["auto", "smooth"]
                }],
                "scroll-m": [{
                    "scroll-m": O()
                }],
                "scroll-mx": [{
                    "scroll-mx": O()
                }],
                "scroll-my": [{
                    "scroll-my": O()
                }],
                "scroll-ms": [{
                    "scroll-ms": O()
                }],
                "scroll-me": [{
                    "scroll-me": O()
                }],
                "scroll-mt": [{
                    "scroll-mt": O()
                }],
                "scroll-mr": [{
                    "scroll-mr": O()
                }],
                "scroll-mb": [{
                    "scroll-mb": O()
                }],
                "scroll-ml": [{
                    "scroll-ml": O()
                }],
                "scroll-p": [{
                    "scroll-p": O()
                }],
                "scroll-px": [{
                    "scroll-px": O()
                }],
                "scroll-py": [{
                    "scroll-py": O()
                }],
                "scroll-ps": [{
                    "scroll-ps": O()
                }],
                "scroll-pe": [{
                    "scroll-pe": O()
                }],
                "scroll-pt": [{
                    "scroll-pt": O()
                }],
                "scroll-pr": [{
                    "scroll-pr": O()
                }],
                "scroll-pb": [{
                    "scroll-pb": O()
                }],
                "scroll-pl": [{
                    "scroll-pl": O()
                }],
                "snap-align": [{
                    snap: ["start", "end", "center", "align-none"]
                }],
                "snap-stop": [{
                    snap: ["normal", "always"]
                }],
                "snap-type": [{
                    snap: ["none", "x", "y", "both"]
                }],
                "snap-strictness": [{
                    snap: ["mandatory", "proximity"]
                }],
                touch: [{
                    touch: ["auto", "none", "manipulation"]
                }],
                "touch-x": [{
                    "touch-pan": ["x", "left", "right"]
                }],
                "touch-y": [{
                    "touch-pan": ["y", "up", "down"]
                }],
                "touch-pz": ["touch-pinch-zoom"],
                select: [{
                    select: ["none", "text", "all", "auto"]
                }],
                "will-change": [{
                    "will-change": ["auto", "scroll", "contents", "transform", Y]
                }],
                fill: [{
                    fill: [e, "none"]
                }],
                "stroke-w": [{
                    stroke: [rn, kn, yu]
                }],
                stroke: [{
                    stroke: [e, "none"]
                }],
                sr: ["sr-only", "not-sr-only"],
                "forced-color-adjust": [{
                    "forced-color-adjust": ["auto", "none"]
                }]
            },
            conflictingClassGroups: {
                overflow: ["overflow-x", "overflow-y"],
                overscroll: ["overscroll-x", "overscroll-y"],
                inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                "inset-x": ["right", "left"],
                "inset-y": ["top", "bottom"],
                flex: ["basis", "grow", "shrink"],
                gap: ["gap-x", "gap-y"],
                p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                px: ["pr", "pl"],
                py: ["pt", "pb"],
                m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                mx: ["mr", "ml"],
                my: ["mt", "mb"],
                size: ["w", "h"],
                "font-size": ["leading"],
                "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                "fvn-ordinal": ["fvn-normal"],
                "fvn-slashed-zero": ["fvn-normal"],
                "fvn-figure": ["fvn-normal"],
                "fvn-spacing": ["fvn-normal"],
                "fvn-fraction": ["fvn-normal"],
                "line-clamp": ["display", "overflow"],
                rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                "rounded-s": ["rounded-ss", "rounded-es"],
                "rounded-e": ["rounded-se", "rounded-ee"],
                "rounded-t": ["rounded-tl", "rounded-tr"],
                "rounded-r": ["rounded-tr", "rounded-br"],
                "rounded-b": ["rounded-br", "rounded-bl"],
                "rounded-l": ["rounded-tl", "rounded-bl"],
                "border-spacing": ["border-spacing-x", "border-spacing-y"],
                "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                "border-w-x": ["border-w-r", "border-w-l"],
                "border-w-y": ["border-w-t", "border-w-b"],
                "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                "border-color-x": ["border-color-r", "border-color-l"],
                "border-color-y": ["border-color-t", "border-color-b"],
                "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                "scroll-mx": ["scroll-mr", "scroll-ml"],
                "scroll-my": ["scroll-mt", "scroll-mb"],
                "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                "scroll-px": ["scroll-pr", "scroll-pl"],
                "scroll-py": ["scroll-pt", "scroll-pb"],
                touch: ["touch-x", "touch-y", "touch-pz"],
                "touch-x": ["touch"],
                "touch-y": ["touch"],
                "touch-pz": ["touch"]
            },
            conflictingClassGroupModifiers: {
                "font-size": ["leading"]
            }
        }
    },
    QC = jC(YC);

function Br(...e) {
    return QC(Pv(e))
}
const XC = dC,
    _v = S.forwardRef(({
        className: e,
        ...t
    }, n) => p.jsx(xv, {
        ref: n,
        className: Br("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
        ...t
    }));
_v.displayName = xv.displayName;
const qC = fC("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
        variants: {
            variant: {
                default: "border bg-background text-foreground",
                destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }),
    Lv = S.forwardRef(({
        className: e,
        variant: t,
        ...n
    }, r) => p.jsx(wv, {
        ref: r,
        className: Br(qC({
            variant: t
        }), e),
        ...n
    }));
Lv.displayName = wv.displayName;
const ZC = S.forwardRef(({
    className: e,
    ...t
}, n) => p.jsx(Cv, {
    ref: n,
    className: Br("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
ZC.displayName = Cv.displayName;
const Dv = S.forwardRef(({
    className: e,
    ...t
}, n) => p.jsx(Ev, {
    ref: n,
    className: Br("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: p.jsx(yC, {
        className: "h-4 w-4"
    })
}));
Dv.displayName = Ev.displayName;
const Ov = S.forwardRef(({
    className: e,
    ...t
}, n) => p.jsx(Sv, {
    ref: n,
    className: Br("text-sm font-semibold", e),
    ...t
}));
Ov.displayName = Sv.displayName;
const Iv = S.forwardRef(({
    className: e,
    ...t
}, n) => p.jsx(bv, {
    ref: n,
    className: Br("text-sm opacity-90", e),
    ...t
}));
Iv.displayName = bv.displayName;

function JC() {
    const {
        toasts: e
    } = x2();
    return p.jsxs(XC, {
        children: [e.map(function({
            id: t,
            title: n,
            description: r,
            action: s,
            ...i
        }) {
            return p.jsxs(Lv, { ...i,
                children: [p.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && p.jsx(Ov, {
                        children: n
                    }), r && p.jsx(Iv, {
                        children: r
                    })]
                }), s, p.jsx(Dv, {})]
            }, t)
        }), p.jsx(_v, {})]
    })
}
var Dp = ["light", "dark"],
    eE = "(prefers-color-scheme: dark)",
    tE = S.createContext(void 0),
    nE = {
        setTheme: e => {},
        themes: []
    },
    rE = () => {
        var e;
        return (e = S.useContext(tE)) != null ? e : nE
    };
S.memo(({
    forcedTheme: e,
    storageKey: t,
    attribute: n,
    enableSystem: r,
    enableColorScheme: s,
    defaultTheme: i,
    value: o,
    attrs: a,
    nonce: l
}) => {
    let u = i === "system",
        c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${a.map(x=>`'${x}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`,
        d = s ? Dp.includes(i) && i ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : "",
        f = (x, y = !1, w = !0) => {
            let m = o ? o[x] : x,
                g = y ? x + "|| ''" : `'${m}'`,
                v = "";
            return s && w && !y && Dp.includes(x) && (v += `d.style.colorScheme = '${x}';`), n === "class" ? y || m ? v += `c.add(${g})` : v += "null" : m && (v += `d[s](n,${g})`), v
        },
        h = e ? `!function(){${c}${f(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${eE}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f("dark")}}else{${f("light")}}}else if(e){${o?`var x=${JSON.stringify(o)};`:""}${f(o?"x[e]":"e",!0)}}${u?"":"else{"+f(i,!1,!1)+"}"}${d}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${o?`var x=${JSON.stringify(o)};`:""}${f(o?"x[e]":"e",!0)}}else{${f(i,!1,!1)};}${d}}catch(t){}}();`;
    return S.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: h
        }
    })
});
var sE = e => {
        switch (e) {
            case "success":
                return aE;
            case "info":
                return uE;
            case "warning":
                return lE;
            case "error":
                return cE;
            default:
                return null
        }
    },
    iE = Array(12).fill(0),
    oE = ({
        visible: e,
        className: t
    }) => _.createElement("div", {
        className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
        "data-visible": e
    }, _.createElement("div", {
        className: "sonner-spinner"
    }, iE.map((n, r) => _.createElement("div", {
        className: "sonner-loading-bar",
        key: `spinner-bar-${r}`
    })))),
    aE = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
        clipRule: "evenodd"
    })),
    lE = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
        clipRule: "evenodd"
    })),
    uE = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
        clipRule: "evenodd"
    })),
    cE = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
        clipRule: "evenodd"
    })),
    dE = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, _.createElement("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
    }), _.createElement("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
    })),
    fE = () => {
        let [e, t] = _.useState(document.hidden);
        return _.useEffect(() => {
            let n = () => {
                t(document.hidden)
            };
            return document.addEventListener("visibilitychange", n), () => window.removeEventListener("visibilitychange", n)
        }, []), e
    },
    Oc = 1,
    hE = class {
        constructor() {
            this.subscribe = e => (this.subscribers.push(e), () => {
                let t = this.subscribers.indexOf(e);
                this.subscribers.splice(t, 1)
            }), this.publish = e => {
                this.subscribers.forEach(t => t(e))
            }, this.addToast = e => {
                this.publish(e), this.toasts = [...this.toasts, e]
            }, this.create = e => {
                var t;
                let {
                    message: n,
                    ...r
                } = e, s = typeof(e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : Oc++, i = this.toasts.find(a => a.id === s), o = e.dismissible === void 0 ? !0 : e.dismissible;
                return this.dismissedToasts.has(s) && this.dismissedToasts.delete(s), i ? this.toasts = this.toasts.map(a => a.id === s ? (this.publish({ ...a,
                    ...e,
                    id: s,
                    title: n
                }), { ...a,
                    ...e,
                    id: s,
                    dismissible: o,
                    title: n
                }) : a) : this.addToast({
                    title: n,
                    ...r,
                    dismissible: o,
                    id: s
                }), s
            }, this.dismiss = e => (this.dismissedToasts.add(e), e || this.toasts.forEach(t => {
                this.subscribers.forEach(n => n({
                    id: t.id,
                    dismiss: !0
                }))
            }), this.subscribers.forEach(t => t({
                id: e,
                dismiss: !0
            })), e), this.message = (e, t) => this.create({ ...t,
                message: e
            }), this.error = (e, t) => this.create({ ...t,
                message: e,
                type: "error"
            }), this.success = (e, t) => this.create({ ...t,
                type: "success",
                message: e
            }), this.info = (e, t) => this.create({ ...t,
                type: "info",
                message: e
            }), this.warning = (e, t) => this.create({ ...t,
                type: "warning",
                message: e
            }), this.loading = (e, t) => this.create({ ...t,
                type: "loading",
                message: e
            }), this.promise = (e, t) => {
                if (!t) return;
                let n;
                t.loading !== void 0 && (n = this.create({ ...t,
                    promise: e,
                    type: "loading",
                    message: t.loading,
                    description: typeof t.description != "function" ? t.description : void 0
                }));
                let r = e instanceof Promise ? e : e(),
                    s = n !== void 0,
                    i, o = r.then(async l => {
                        if (i = ["resolve", l], _.isValidElement(l)) s = !1, this.create({
                            id: n,
                            type: "default",
                            message: l
                        });
                        else if (mE(l) && !l.ok) {
                            s = !1;
                            let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error,
                                c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                            this.create({
                                id: n,
                                type: "error",
                                message: u,
                                description: c
                            })
                        } else if (t.success !== void 0) {
                            s = !1;
                            let u = typeof t.success == "function" ? await t.success(l) : t.success,
                                c = typeof t.description == "function" ? await t.description(l) : t.description;
                            this.create({
                                id: n,
                                type: "success",
                                message: u,
                                description: c
                            })
                        }
                    }).catch(async l => {
                        if (i = ["reject", l], t.error !== void 0) {
                            s = !1;
                            let u = typeof t.error == "function" ? await t.error(l) : t.error,
                                c = typeof t.description == "function" ? await t.description(l) : t.description;
                            this.create({
                                id: n,
                                type: "error",
                                message: u,
                                description: c
                            })
                        }
                    }).finally(() => {
                        var l;
                        s && (this.dismiss(n), n = void 0), (l = t.finally) == null || l.call(t)
                    }),
                    a = () => new Promise((l, u) => o.then(() => i[0] === "reject" ? u(i[1]) : l(i[1])).catch(u));
                return typeof n != "string" && typeof n != "number" ? {
                    unwrap: a
                } : Object.assign(n, {
                    unwrap: a
                })
            }, this.custom = (e, t) => {
                let n = (t == null ? void 0 : t.id) || Oc++;
                return this.create({
                    jsx: e(n),
                    id: n,
                    ...t
                }), n
            }, this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = new Set
        }
    },
    Xe = new hE,
    pE = (e, t) => {
        let n = (t == null ? void 0 : t.id) || Oc++;
        return Xe.addToast({
            title: e,
            ...t,
            id: n
        }), n
    },
    mE = e => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number",
    gE = pE,
    yE = () => Xe.toasts,
    vE = () => Xe.getActiveToasts();
Object.assign(gE, {
    success: Xe.success,
    info: Xe.info,
    warning: Xe.warning,
    error: Xe.error,
    custom: Xe.custom,
    message: Xe.message,
    promise: Xe.promise,
    dismiss: Xe.dismiss,
    loading: Xe.loading
}, {
    getHistory: yE,
    getToasts: vE
});

function xE(e, {
    insertAt: t
} = {}) {
    if (typeof document > "u") return;
    let n = document.head || document.getElementsByTagName("head")[0],
        r = document.createElement("style");
    r.type = "text/css", t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r), r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
xE(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);

function Uo(e) {
    return e.label !== void 0
}
var wE = 3,
    SE = "32px",
    bE = "16px",
    Op = 4e3,
    CE = 356,
    EE = 14,
    TE = 20,
    PE = 200;

function kt(...e) {
    return e.filter(Boolean).join(" ")
}

function kE(e) {
    let [t, n] = e.split("-"), r = [];
    return t && r.push(t), n && r.push(n), r
}
var RE = e => {
    var t, n, r, s, i, o, a, l, u, c, d;
    let {
        invert: f,
        toast: h,
        unstyled: x,
        interacting: y,
        setHeights: w,
        visibleToasts: m,
        heights: g,
        index: v,
        toasts: b,
        expanded: C,
        removeToast: E,
        defaultRichColors: T,
        closeButton: P,
        style: j,
        cancelButtonStyle: N,
        actionButtonStyle: z,
        className: O = "",
        descriptionClassName: G = "",
        duration: L,
        position: Q,
        gap: U,
        loadingIcon: F,
        expandByDefault: k,
        classNames: A,
        icons: D,
        closeButtonAriaLabel: W = "Close toast",
        pauseWhenPageIsHidden: B
    } = e, [X, Z] = _.useState(null), [we, _e] = _.useState(null), [te, Ur] = _.useState(!1), [wn, fr] = _.useState(!1), [Sn, Wr] = _.useState(!1), [bn, wo] = _.useState(!1), [Il, So] = _.useState(!1), [Vl, ei] = _.useState(0), [Hr, ch] = _.useState(0), ti = _.useRef(h.duration || L || Op), dh = _.useRef(null), hr = _.useRef(null), _w = v === 0, Lw = v + 1 <= m, ft = h.type, Kr = h.dismissible !== !1, Dw = h.className || "", Ow = h.descriptionClassName || "", bo = _.useMemo(() => g.findIndex(H => H.toastId === h.id) || 0, [g, h.id]), Iw = _.useMemo(() => {
        var H;
        return (H = h.closeButton) != null ? H : P
    }, [h.closeButton, P]), fh = _.useMemo(() => h.duration || L || Op, [h.duration, L]), Fl = _.useRef(0), Gr = _.useRef(0), hh = _.useRef(0), Yr = _.useRef(null), [Vw, Fw] = Q.split("-"), ph = _.useMemo(() => g.reduce((H, re, ue) => ue >= bo ? H : H + re.height, 0), [g, bo]), mh = fE(), zw = h.invert || f, zl = ft === "loading";
    Gr.current = _.useMemo(() => bo * U + ph, [bo, ph]), _.useEffect(() => {
        ti.current = fh
    }, [fh]), _.useEffect(() => {
        Ur(!0)
    }, []), _.useEffect(() => {
        let H = hr.current;
        if (H) {
            let re = H.getBoundingClientRect().height;
            return ch(re), w(ue => [{
                toastId: h.id,
                height: re,
                position: h.position
            }, ...ue]), () => w(ue => ue.filter(Ct => Ct.toastId !== h.id))
        }
    }, [w, h.id]), _.useLayoutEffect(() => {
        if (!te) return;
        let H = hr.current,
            re = H.style.height;
        H.style.height = "auto";
        let ue = H.getBoundingClientRect().height;
        H.style.height = re, ch(ue), w(Ct => Ct.find(Et => Et.toastId === h.id) ? Ct.map(Et => Et.toastId === h.id ? { ...Et,
            height: ue
        } : Et) : [{
            toastId: h.id,
            height: ue,
            position: h.position
        }, ...Ct])
    }, [te, h.title, h.description, w, h.id]);
    let Cn = _.useCallback(() => {
        fr(!0), ei(Gr.current), w(H => H.filter(re => re.toastId !== h.id)), setTimeout(() => {
            E(h)
        }, PE)
    }, [h, E, w, Gr]);
    _.useEffect(() => {
        if (h.promise && ft === "loading" || h.duration === 1 / 0 || h.type === "loading") return;
        let H;
        return C || y || B && mh ? (() => {
            if (hh.current < Fl.current) {
                let re = new Date().getTime() - Fl.current;
                ti.current = ti.current - re
            }
            hh.current = new Date().getTime()
        })() : ti.current !== 1 / 0 && (Fl.current = new Date().getTime(), H = setTimeout(() => {
            var re;
            (re = h.onAutoClose) == null || re.call(h, h), Cn()
        }, ti.current)), () => clearTimeout(H)
    }, [C, y, h, ft, B, mh, Cn]), _.useEffect(() => {
        h.delete && Cn()
    }, [Cn, h.delete]);

    function $w() {
        var H, re, ue;
        return D != null && D.loading ? _.createElement("div", {
            className: kt(A == null ? void 0 : A.loader, (H = h == null ? void 0 : h.classNames) == null ? void 0 : H.loader, "sonner-loader"),
            "data-visible": ft === "loading"
        }, D.loading) : F ? _.createElement("div", {
            className: kt(A == null ? void 0 : A.loader, (re = h == null ? void 0 : h.classNames) == null ? void 0 : re.loader, "sonner-loader"),
            "data-visible": ft === "loading"
        }, F) : _.createElement(oE, {
            className: kt(A == null ? void 0 : A.loader, (ue = h == null ? void 0 : h.classNames) == null ? void 0 : ue.loader),
            visible: ft === "loading"
        })
    }
    return _.createElement("li", {
        tabIndex: 0,
        ref: hr,
        className: kt(O, Dw, A == null ? void 0 : A.toast, (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast, A == null ? void 0 : A.default, A == null ? void 0 : A[ft], (n = h == null ? void 0 : h.classNames) == null ? void 0 : n[ft]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = h.richColors) != null ? r : T,
        "data-styled": !(h.jsx || h.unstyled || x),
        "data-mounted": te,
        "data-promise": !!h.promise,
        "data-swiped": Il,
        "data-removed": wn,
        "data-visible": Lw,
        "data-y-position": Vw,
        "data-x-position": Fw,
        "data-index": v,
        "data-front": _w,
        "data-swiping": Sn,
        "data-dismissible": Kr,
        "data-type": ft,
        "data-invert": zw,
        "data-swipe-out": bn,
        "data-swipe-direction": we,
        "data-expanded": !!(C || k && te),
        style: {
            "--index": v,
            "--toasts-before": v,
            "--z-index": b.length - v,
            "--offset": `${wn?Vl:Gr.current}px`,
            "--initial-height": k ? "auto" : `${Hr}px`,
            ...j,
            ...h.style
        },
        onDragEnd: () => {
            Wr(!1), Z(null), Yr.current = null
        },
        onPointerDown: H => {
            zl || !Kr || (dh.current = new Date, ei(Gr.current), H.target.setPointerCapture(H.pointerId), H.target.tagName !== "BUTTON" && (Wr(!0), Yr.current = {
                x: H.clientX,
                y: H.clientY
            }))
        },
        onPointerUp: () => {
            var H, re, ue, Ct;
            if (bn || !Kr) return;
            Yr.current = null;
            let Et = Number(((H = hr.current) == null ? void 0 : H.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0),
                En = Number(((re = hr.current) == null ? void 0 : re.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0),
                pr = new Date().getTime() - ((ue = dh.current) == null ? void 0 : ue.getTime()),
                Tt = X === "x" ? Et : En,
                Tn = Math.abs(Tt) / pr;
            if (Math.abs(Tt) >= TE || Tn > .11) {
                ei(Gr.current), (Ct = h.onDismiss) == null || Ct.call(h, h), _e(X === "x" ? Et > 0 ? "right" : "left" : En > 0 ? "down" : "up"), Cn(), wo(!0), So(!1);
                return
            }
            Wr(!1), Z(null)
        },
        onPointerMove: H => {
            var re, ue, Ct, Et;
            if (!Yr.current || !Kr || ((re = window.getSelection()) == null ? void 0 : re.toString().length) > 0) return;
            let En = H.clientY - Yr.current.y,
                pr = H.clientX - Yr.current.x,
                Tt = (ue = e.swipeDirections) != null ? ue : kE(Q);
            !X && (Math.abs(pr) > 1 || Math.abs(En) > 1) && Z(Math.abs(pr) > Math.abs(En) ? "x" : "y");
            let Tn = {
                x: 0,
                y: 0
            };
            X === "y" ? (Tt.includes("top") || Tt.includes("bottom")) && (Tt.includes("top") && En < 0 || Tt.includes("bottom") && En > 0) && (Tn.y = En) : X === "x" && (Tt.includes("left") || Tt.includes("right")) && (Tt.includes("left") && pr < 0 || Tt.includes("right") && pr > 0) && (Tn.x = pr), (Math.abs(Tn.x) > 0 || Math.abs(Tn.y) > 0) && So(!0), (Ct = hr.current) == null || Ct.style.setProperty("--swipe-amount-x", `${Tn.x}px`), (Et = hr.current) == null || Et.style.setProperty("--swipe-amount-y", `${Tn.y}px`)
        }
    }, Iw && !h.jsx ? _.createElement("button", {
        "aria-label": W,
        "data-disabled": zl,
        "data-close-button": !0,
        onClick: zl || !Kr ? () => {} : () => {
            var H;
            Cn(), (H = h.onDismiss) == null || H.call(h, h)
        },
        className: kt(A == null ? void 0 : A.closeButton, (s = h == null ? void 0 : h.classNames) == null ? void 0 : s.closeButton)
    }, (i = D == null ? void 0 : D.close) != null ? i : dE) : null, h.jsx || S.isValidElement(h.title) ? h.jsx ? h.jsx : typeof h.title == "function" ? h.title() : h.title : _.createElement(_.Fragment, null, ft || h.icon || h.promise ? _.createElement("div", {
        "data-icon": "",
        className: kt(A == null ? void 0 : A.icon, (o = h == null ? void 0 : h.classNames) == null ? void 0 : o.icon)
    }, h.promise || h.type === "loading" && !h.icon ? h.icon || $w() : null, h.type !== "loading" ? h.icon || (D == null ? void 0 : D[ft]) || sE(ft) : null) : null, _.createElement("div", {
        "data-content": "",
        className: kt(A == null ? void 0 : A.content, (a = h == null ? void 0 : h.classNames) == null ? void 0 : a.content)
    }, _.createElement("div", {
        "data-title": "",
        className: kt(A == null ? void 0 : A.title, (l = h == null ? void 0 : h.classNames) == null ? void 0 : l.title)
    }, typeof h.title == "function" ? h.title() : h.title), h.description ? _.createElement("div", {
        "data-description": "",
        className: kt(G, Ow, A == null ? void 0 : A.description, (u = h == null ? void 0 : h.classNames) == null ? void 0 : u.description)
    }, typeof h.description == "function" ? h.description() : h.description) : null), S.isValidElement(h.cancel) ? h.cancel : h.cancel && Uo(h.cancel) ? _.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: h.cancelButtonStyle || N,
        onClick: H => {
            var re, ue;
            Uo(h.cancel) && Kr && ((ue = (re = h.cancel).onClick) == null || ue.call(re, H), Cn())
        },
        className: kt(A == null ? void 0 : A.cancelButton, (c = h == null ? void 0 : h.classNames) == null ? void 0 : c.cancelButton)
    }, h.cancel.label) : null, S.isValidElement(h.action) ? h.action : h.action && Uo(h.action) ? _.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: h.actionButtonStyle || z,
        onClick: H => {
            var re, ue;
            Uo(h.action) && ((ue = (re = h.action).onClick) == null || ue.call(re, H), !H.defaultPrevented && Cn())
        },
        className: kt(A == null ? void 0 : A.actionButton, (d = h == null ? void 0 : h.classNames) == null ? void 0 : d.actionButton)
    }, h.action.label) : null))
};

function Ip() {
    if (typeof window > "u" || typeof document > "u") return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}

function AE(e, t) {
    let n = {};
    return [e, t].forEach((r, s) => {
        let i = s === 1,
            o = i ? "--mobile-offset" : "--offset",
            a = i ? bE : SE;

        function l(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${o}-${c}`] = typeof u == "number" ? `${u}px` : u
            })
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${o}-${u}`] = a : n[`${o}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }) : l(a)
    }), n
}
var jE = S.forwardRef(function(e, t) {
    let {
        invert: n,
        position: r = "bottom-right",
        hotkey: s = ["altKey", "KeyT"],
        expand: i,
        closeButton: o,
        className: a,
        offset: l,
        mobileOffset: u,
        theme: c = "light",
        richColors: d,
        duration: f,
        style: h,
        visibleToasts: x = wE,
        toastOptions: y,
        dir: w = Ip(),
        gap: m = EE,
        loadingIcon: g,
        icons: v,
        containerAriaLabel: b = "Notifications",
        pauseWhenPageIsHidden: C
    } = e, [E, T] = _.useState([]), P = _.useMemo(() => Array.from(new Set([r].concat(E.filter(B => B.position).map(B => B.position)))), [E, r]), [j, N] = _.useState([]), [z, O] = _.useState(!1), [G, L] = _.useState(!1), [Q, U] = _.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), F = _.useRef(null), k = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""), A = _.useRef(null), D = _.useRef(!1), W = _.useCallback(B => {
        T(X => {
            var Z;
            return (Z = X.find(we => we.id === B.id)) != null && Z.delete || Xe.dismiss(B.id), X.filter(({
                id: we
            }) => we !== B.id)
        })
    }, []);
    return _.useEffect(() => Xe.subscribe(B => {
        if (B.dismiss) {
            T(X => X.map(Z => Z.id === B.id ? { ...Z,
                delete: !0
            } : Z));
            return
        }
        setTimeout(() => {
            q0.flushSync(() => {
                T(X => {
                    let Z = X.findIndex(we => we.id === B.id);
                    return Z !== -1 ? [...X.slice(0, Z), { ...X[Z],
                        ...B
                    }, ...X.slice(Z + 1)] : [B, ...X]
                })
            })
        })
    }), []), _.useEffect(() => {
        if (c !== "system") {
            U(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? U("dark") : U("light")), typeof window > "u") return;
        let B = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            B.addEventListener("change", ({
                matches: X
            }) => {
                U(X ? "dark" : "light")
            })
        } catch {
            B.addListener(({
                matches: Z
            }) => {
                try {
                    U(Z ? "dark" : "light")
                } catch (we) {
                    console.error(we)
                }
            })
        }
    }, [c]), _.useEffect(() => {
        E.length <= 1 && O(!1)
    }, [E]), _.useEffect(() => {
        let B = X => {
            var Z, we;
            s.every(_e => X[_e] || X.code === _e) && (O(!0), (Z = F.current) == null || Z.focus()), X.code === "Escape" && (document.activeElement === F.current || (we = F.current) != null && we.contains(document.activeElement)) && O(!1)
        };
        return document.addEventListener("keydown", B), () => document.removeEventListener("keydown", B)
    }, [s]), _.useEffect(() => {
        if (F.current) return () => {
            A.current && (A.current.focus({
                preventScroll: !0
            }), A.current = null, D.current = !1)
        }
    }, [F.current]), _.createElement("section", {
        ref: t,
        "aria-label": `${b} ${k}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, P.map((B, X) => {
        var Z;
        let [we, _e] = B.split("-");
        return E.length ? _.createElement("ol", {
            key: B,
            dir: w === "auto" ? Ip() : w,
            tabIndex: -1,
            ref: F,
            className: a,
            "data-sonner-toaster": !0,
            "data-theme": Q,
            "data-y-position": we,
            "data-lifted": z && E.length > 1 && !i,
            "data-x-position": _e,
            style: {
                "--front-toast-height": `${((Z=j[0])==null?void 0:Z.height)||0}px`,
                "--width": `${CE}px`,
                "--gap": `${m}px`,
                ...h,
                ...AE(l, u)
            },
            onBlur: te => {
                D.current && !te.currentTarget.contains(te.relatedTarget) && (D.current = !1, A.current && (A.current.focus({
                    preventScroll: !0
                }), A.current = null))
            },
            onFocus: te => {
                te.target instanceof HTMLElement && te.target.dataset.dismissible === "false" || D.current || (D.current = !0, A.current = te.relatedTarget)
            },
            onMouseEnter: () => O(!0),
            onMouseMove: () => O(!0),
            onMouseLeave: () => {
                G || O(!1)
            },
            onDragEnd: () => O(!1),
            onPointerDown: te => {
                te.target instanceof HTMLElement && te.target.dataset.dismissible === "false" || L(!0)
            },
            onPointerUp: () => L(!1)
        }, E.filter(te => !te.position && X === 0 || te.position === B).map((te, Ur) => {
            var wn, fr;
            return _.createElement(RE, {
                key: te.id,
                icons: v,
                index: Ur,
                toast: te,
                defaultRichColors: d,
                duration: (wn = y == null ? void 0 : y.duration) != null ? wn : f,
                className: y == null ? void 0 : y.className,
                descriptionClassName: y == null ? void 0 : y.descriptionClassName,
                invert: n,
                visibleToasts: x,
                closeButton: (fr = y == null ? void 0 : y.closeButton) != null ? fr : o,
                interacting: G,
                position: B,
                style: y == null ? void 0 : y.style,
                unstyled: y == null ? void 0 : y.unstyled,
                classNames: y == null ? void 0 : y.classNames,
                cancelButtonStyle: y == null ? void 0 : y.cancelButtonStyle,
                actionButtonStyle: y == null ? void 0 : y.actionButtonStyle,
                removeToast: W,
                toasts: E.filter(Sn => Sn.position == te.position),
                heights: j.filter(Sn => Sn.position == te.position),
                setHeights: N,
                expandByDefault: i,
                gap: m,
                loadingIcon: g,
                expanded: z,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        })) : null
    }))
});
const NE = ({ ...e
    }) => {
        const {
            theme: t = "system"
        } = rE();
        return p.jsx(jE, {
            theme: t,
            className: "toaster group",
            toastOptions: {
                classNames: {
                    toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                    description: "group-[.toast]:text-muted-foreground",
                    actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                    cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
                }
            },
            ...e
        })
    },
    ME = ["top", "right", "bottom", "left"],
    rr = Math.min,
    it = Math.max,
    $a = Math.round,
    Wo = Math.floor,
    Zt = e => ({
        x: e,
        y: e
    }),
    _E = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
    },
    LE = {
        start: "end",
        end: "start"
    };

function Ic(e, t, n) {
    return it(e, rr(t, n))
}

function gn(e, t) {
    return typeof e == "function" ? e(t) : e
}

function yn(e) {
    return e.split("-")[0]
}

function Qs(e) {
    return e.split("-")[1]
}

function yf(e) {
    return e === "x" ? "y" : "x"
}

function vf(e) {
    return e === "y" ? "height" : "width"
}
const DE = new Set(["top", "bottom"]);

function Qt(e) {
    return DE.has(yn(e)) ? "y" : "x"
}

function xf(e) {
    return yf(Qt(e))
}

function OE(e, t, n) {
    n === void 0 && (n = !1);
    const r = Qs(e),
        s = xf(e),
        i = vf(s);
    let o = s === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[i] > t.floating[i] && (o = Ba(o)), [o, Ba(o)]
}

function IE(e) {
    const t = Ba(e);
    return [Vc(e), t, Vc(t)]
}

function Vc(e) {
    return e.replace(/start|end/g, t => LE[t])
}
const Vp = ["left", "right"],
    Fp = ["right", "left"],
    VE = ["top", "bottom"],
    FE = ["bottom", "top"];

function zE(e, t, n) {
    switch (e) {
        case "top":
        case "bottom":
            return n ? t ? Fp : Vp : t ? Vp : Fp;
        case "left":
        case "right":
            return t ? VE : FE;
        default:
            return []
    }
}

function $E(e, t, n, r) {
    const s = Qs(e);
    let i = zE(yn(e), n === "start", r);
    return s && (i = i.map(o => o + "-" + s), t && (i = i.concat(i.map(Vc)))), i
}

function Ba(e) {
    return e.replace(/left|right|bottom|top/g, t => _E[t])
}

function BE(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}

function Vv(e) {
    return typeof e != "number" ? BE(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}

function Ua(e) {
    const {
        x: t,
        y: n,
        width: r,
        height: s
    } = e;
    return {
        width: r,
        height: s,
        top: n,
        left: t,
        right: t + r,
        bottom: n + s,
        x: t,
        y: n
    }
}

function zp(e, t, n) {
    let {
        reference: r,
        floating: s
    } = e;
    const i = Qt(t),
        o = xf(t),
        a = vf(o),
        l = yn(t),
        u = i === "y",
        c = r.x + r.width / 2 - s.width / 2,
        d = r.y + r.height / 2 - s.height / 2,
        f = r[a] / 2 - s[a] / 2;
    let h;
    switch (l) {
        case "top":
            h = {
                x: c,
                y: r.y - s.height
            };
            break;
        case "bottom":
            h = {
                x: c,
                y: r.y + r.height
            };
            break;
        case "right":
            h = {
                x: r.x + r.width,
                y: d
            };
            break;
        case "left":
            h = {
                x: r.x - s.width,
                y: d
            };
            break;
        default:
            h = {
                x: r.x,
                y: r.y
            }
    }
    switch (Qs(t)) {
        case "start":
            h[o] -= f * (n && u ? -1 : 1);
            break;
        case "end":
            h[o] += f * (n && u ? -1 : 1);
            break
    }
    return h
}
const UE = async (e, t, n) => {
    const {
        placement: r = "bottom",
        strategy: s = "absolute",
        middleware: i = [],
        platform: o
    } = n, a = i.filter(Boolean), l = await (o.isRTL == null ? void 0 : o.isRTL(t));
    let u = await o.getElementRects({
            reference: e,
            floating: t,
            strategy: s
        }),
        {
            x: c,
            y: d
        } = zp(u, r, l),
        f = r,
        h = {},
        x = 0;
    for (let y = 0; y < a.length; y++) {
        const {
            name: w,
            fn: m
        } = a[y], {
            x: g,
            y: v,
            data: b,
            reset: C
        } = await m({
            x: c,
            y: d,
            initialPlacement: r,
            placement: f,
            strategy: s,
            middlewareData: h,
            rects: u,
            platform: o,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = g ? ? c, d = v ? ? d, h = { ...h,
            [w]: { ...h[w],
                ...b
            }
        }, C && x <= 50 && (x++, typeof C == "object" && (C.placement && (f = C.placement), C.rects && (u = C.rects === !0 ? await o.getElementRects({
            reference: e,
            floating: t,
            strategy: s
        }) : C.rects), {
            x: c,
            y: d
        } = zp(u, f, l)), y = -1)
    }
    return {
        x: c,
        y: d,
        placement: f,
        strategy: s,
        middlewareData: h
    }
};
async function Xi(e, t) {
    var n;
    t === void 0 && (t = {});
    const {
        x: r,
        y: s,
        platform: i,
        rects: o,
        elements: a,
        strategy: l
    } = e, {
        boundary: u = "clippingAncestors",
        rootBoundary: c = "viewport",
        elementContext: d = "floating",
        altBoundary: f = !1,
        padding: h = 0
    } = gn(t, e), x = Vv(h), w = a[f ? d === "floating" ? "reference" : "floating" : d], m = Ua(await i.getClippingRect({
        element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(a.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: l
    })), g = d === "floating" ? {
        x: r,
        y: s,
        width: o.floating.width,
        height: o.floating.height
    } : o.reference, v = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(a.floating)), b = await (i.isElement == null ? void 0 : i.isElement(v)) ? await (i.getScale == null ? void 0 : i.getScale(v)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }, C = Ua(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: a,
        rect: g,
        offsetParent: v,
        strategy: l
    }) : g);
    return {
        top: (m.top - C.top + x.top) / b.y,
        bottom: (C.bottom - m.bottom + x.bottom) / b.y,
        left: (m.left - C.left + x.left) / b.x,
        right: (C.right - m.right + x.right) / b.x
    }
}
const WE = e => ({
        name: "arrow",
        options: e,
        async fn(t) {
            const {
                x: n,
                y: r,
                placement: s,
                rects: i,
                platform: o,
                elements: a,
                middlewareData: l
            } = t, {
                element: u,
                padding: c = 0
            } = gn(e, t) || {};
            if (u == null) return {};
            const d = Vv(c),
                f = {
                    x: n,
                    y: r
                },
                h = xf(s),
                x = vf(h),
                y = await o.getDimensions(u),
                w = h === "y",
                m = w ? "top" : "left",
                g = w ? "bottom" : "right",
                v = w ? "clientHeight" : "clientWidth",
                b = i.reference[x] + i.reference[h] - f[h] - i.floating[x],
                C = f[h] - i.reference[h],
                E = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(u));
            let T = E ? E[v] : 0;
            (!T || !await (o.isElement == null ? void 0 : o.isElement(E))) && (T = a.floating[v] || i.floating[x]);
            const P = b / 2 - C / 2,
                j = T / 2 - y[x] / 2 - 1,
                N = rr(d[m], j),
                z = rr(d[g], j),
                O = N,
                G = T - y[x] - z,
                L = T / 2 - y[x] / 2 + P,
                Q = Ic(O, L, G),
                U = !l.arrow && Qs(s) != null && L !== Q && i.reference[x] / 2 - (L < O ? N : z) - y[x] / 2 < 0,
                F = U ? L < O ? L - O : L - G : 0;
            return {
                [h]: f[h] + F,
                data: {
                    [h]: Q,
                    centerOffset: L - Q - F,
                    ...U && {
                        alignmentOffset: F
                    }
                },
                reset: U
            }
        }
    }),
    HE = function(e) {
        return e === void 0 && (e = {}), {
            name: "flip",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    placement: s,
                    middlewareData: i,
                    rects: o,
                    initialPlacement: a,
                    platform: l,
                    elements: u
                } = t, {
                    mainAxis: c = !0,
                    crossAxis: d = !0,
                    fallbackPlacements: f,
                    fallbackStrategy: h = "bestFit",
                    fallbackAxisSideDirection: x = "none",
                    flipAlignment: y = !0,
                    ...w
                } = gn(e, t);
                if ((n = i.arrow) != null && n.alignmentOffset) return {};
                const m = yn(s),
                    g = Qt(a),
                    v = yn(a) === a,
                    b = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)),
                    C = f || (v || !y ? [Ba(a)] : IE(a)),
                    E = x !== "none";
                !f && E && C.push(...$E(a, y, x, b));
                const T = [a, ...C],
                    P = await Xi(t, w),
                    j = [];
                let N = ((r = i.flip) == null ? void 0 : r.overflows) || [];
                if (c && j.push(P[m]), d) {
                    const L = OE(s, o, b);
                    j.push(P[L[0]], P[L[1]])
                }
                if (N = [...N, {
                        placement: s,
                        overflows: j
                    }], !j.every(L => L <= 0)) {
                    var z, O;
                    const L = (((z = i.flip) == null ? void 0 : z.index) || 0) + 1,
                        Q = T[L];
                    if (Q && (!(d === "alignment" ? g !== Qt(Q) : !1) || N.every(k => k.overflows[0] > 0 && Qt(k.placement) === g))) return {
                        data: {
                            index: L,
                            overflows: N
                        },
                        reset: {
                            placement: Q
                        }
                    };
                    let U = (O = N.filter(F => F.overflows[0] <= 0).sort((F, k) => F.overflows[1] - k.overflows[1])[0]) == null ? void 0 : O.placement;
                    if (!U) switch (h) {
                        case "bestFit":
                            {
                                var G;
                                const F = (G = N.filter(k => {
                                    if (E) {
                                        const A = Qt(k.placement);
                                        return A === g || A === "y"
                                    }
                                    return !0
                                }).map(k => [k.placement, k.overflows.filter(A => A > 0).reduce((A, D) => A + D, 0)]).sort((k, A) => k[1] - A[1])[0]) == null ? void 0 : G[0];F && (U = F);
                                break
                            }
                        case "initialPlacement":
                            U = a;
                            break
                    }
                    if (s !== U) return {
                        reset: {
                            placement: U
                        }
                    }
                }
                return {}
            }
        }
    };

function $p(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}

function Bp(e) {
    return ME.some(t => e[t] >= 0)
}
const KE = function(e) {
        return e === void 0 && (e = {}), {
            name: "hide",
            options: e,
            async fn(t) {
                const {
                    rects: n
                } = t, {
                    strategy: r = "referenceHidden",
                    ...s
                } = gn(e, t);
                switch (r) {
                    case "referenceHidden":
                        {
                            const i = await Xi(t, { ...s,
                                    elementContext: "reference"
                                }),
                                o = $p(i, n.reference);
                            return {
                                data: {
                                    referenceHiddenOffsets: o,
                                    referenceHidden: Bp(o)
                                }
                            }
                        }
                    case "escaped":
                        {
                            const i = await Xi(t, { ...s,
                                    altBoundary: !0
                                }),
                                o = $p(i, n.floating);
                            return {
                                data: {
                                    escapedOffsets: o,
                                    escaped: Bp(o)
                                }
                            }
                        }
                    default:
                        return {}
                }
            }
        }
    },
    Fv = new Set(["left", "top"]);
async function GE(e, t) {
    const {
        placement: n,
        platform: r,
        elements: s
    } = e, i = await (r.isRTL == null ? void 0 : r.isRTL(s.floating)), o = yn(n), a = Qs(n), l = Qt(n) === "y", u = Fv.has(o) ? -1 : 1, c = i && l ? -1 : 1, d = gn(t, e);
    let {
        mainAxis: f,
        crossAxis: h,
        alignmentAxis: x
    } = typeof d == "number" ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return a && typeof x == "number" && (h = a === "end" ? x * -1 : x), l ? {
        x: h * c,
        y: f * u
    } : {
        x: f * u,
        y: h * c
    }
}
const YE = function(e) {
        return e === void 0 && (e = 0), {
            name: "offset",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    x: s,
                    y: i,
                    placement: o,
                    middlewareData: a
                } = t, l = await GE(t, e);
                return o === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
                    x: s + l.x,
                    y: i + l.y,
                    data: { ...l,
                        placement: o
                    }
                }
            }
        }
    },
    QE = function(e) {
        return e === void 0 && (e = {}), {
            name: "shift",
            options: e,
            async fn(t) {
                const {
                    x: n,
                    y: r,
                    placement: s
                } = t, {
                    mainAxis: i = !0,
                    crossAxis: o = !1,
                    limiter: a = {
                        fn: w => {
                            let {
                                x: m,
                                y: g
                            } = w;
                            return {
                                x: m,
                                y: g
                            }
                        }
                    },
                    ...l
                } = gn(e, t), u = {
                    x: n,
                    y: r
                }, c = await Xi(t, l), d = Qt(yn(s)), f = yf(d);
                let h = u[f],
                    x = u[d];
                if (i) {
                    const w = f === "y" ? "top" : "left",
                        m = f === "y" ? "bottom" : "right",
                        g = h + c[w],
                        v = h - c[m];
                    h = Ic(g, h, v)
                }
                if (o) {
                    const w = d === "y" ? "top" : "left",
                        m = d === "y" ? "bottom" : "right",
                        g = x + c[w],
                        v = x - c[m];
                    x = Ic(g, x, v)
                }
                const y = a.fn({ ...t,
                    [f]: h,
                    [d]: x
                });
                return { ...y,
                    data: {
                        x: y.x - n,
                        y: y.y - r,
                        enabled: {
                            [f]: i,
                            [d]: o
                        }
                    }
                }
            }
        }
    },
    XE = function(e) {
        return e === void 0 && (e = {}), {
            options: e,
            fn(t) {
                const {
                    x: n,
                    y: r,
                    placement: s,
                    rects: i,
                    middlewareData: o
                } = t, {
                    offset: a = 0,
                    mainAxis: l = !0,
                    crossAxis: u = !0
                } = gn(e, t), c = {
                    x: n,
                    y: r
                }, d = Qt(s), f = yf(d);
                let h = c[f],
                    x = c[d];
                const y = gn(a, t),
                    w = typeof y == "number" ? {
                        mainAxis: y,
                        crossAxis: 0
                    } : {
                        mainAxis: 0,
                        crossAxis: 0,
                        ...y
                    };
                if (l) {
                    const v = f === "y" ? "height" : "width",
                        b = i.reference[f] - i.floating[v] + w.mainAxis,
                        C = i.reference[f] + i.reference[v] - w.mainAxis;
                    h < b ? h = b : h > C && (h = C)
                }
                if (u) {
                    var m, g;
                    const v = f === "y" ? "width" : "height",
                        b = Fv.has(yn(s)),
                        C = i.reference[d] - i.floating[v] + (b && ((m = o.offset) == null ? void 0 : m[d]) || 0) + (b ? 0 : w.crossAxis),
                        E = i.reference[d] + i.reference[v] + (b ? 0 : ((g = o.offset) == null ? void 0 : g[d]) || 0) - (b ? w.crossAxis : 0);
                    x < C ? x = C : x > E && (x = E)
                }
                return {
                    [f]: h,
                    [d]: x
                }
            }
        }
    },
    qE = function(e) {
        return e === void 0 && (e = {}), {
            name: "size",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    placement: s,
                    rects: i,
                    platform: o,
                    elements: a
                } = t, {
                    apply: l = () => {},
                    ...u
                } = gn(e, t), c = await Xi(t, u), d = yn(s), f = Qs(s), h = Qt(s) === "y", {
                    width: x,
                    height: y
                } = i.floating;
                let w, m;
                d === "top" || d === "bottom" ? (w = d, m = f === (await (o.isRTL == null ? void 0 : o.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (m = d, w = f === "end" ? "top" : "bottom");
                const g = y - c.top - c.bottom,
                    v = x - c.left - c.right,
                    b = rr(y - c[w], g),
                    C = rr(x - c[m], v),
                    E = !t.middlewareData.shift;
                let T = b,
                    P = C;
                if ((n = t.middlewareData.shift) != null && n.enabled.x && (P = v), (r = t.middlewareData.shift) != null && r.enabled.y && (T = g), E && !f) {
                    const N = it(c.left, 0),
                        z = it(c.right, 0),
                        O = it(c.top, 0),
                        G = it(c.bottom, 0);
                    h ? P = x - 2 * (N !== 0 || z !== 0 ? N + z : it(c.left, c.right)) : T = y - 2 * (O !== 0 || G !== 0 ? O + G : it(c.top, c.bottom))
                }
                await l({ ...t,
                    availableWidth: P,
                    availableHeight: T
                });
                const j = await o.getDimensions(a.floating);
                return x !== j.width || y !== j.height ? {
                    reset: {
                        rects: !0
                    }
                } : {}
            }
        }
    };

function Sl() {
    return typeof window < "u"
}

function Xs(e) {
    return zv(e) ? (e.nodeName || "").toLowerCase() : "#document"
}

function lt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}

function nn(e) {
    var t;
    return (t = (zv(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}

function zv(e) {
    return Sl() ? e instanceof Node || e instanceof lt(e).Node : !1
}

function zt(e) {
    return Sl() ? e instanceof Element || e instanceof lt(e).Element : !1
}

function en(e) {
    return Sl() ? e instanceof HTMLElement || e instanceof lt(e).HTMLElement : !1
}

function Up(e) {
    return !Sl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof lt(e).ShadowRoot
}
const ZE = new Set(["inline", "contents"]);

function mo(e) {
    const {
        overflow: t,
        overflowX: n,
        overflowY: r,
        display: s
    } = $t(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !ZE.has(s)
}
const JE = new Set(["table", "td", "th"]);

function eT(e) {
    return JE.has(Xs(e))
}
const tT = [":popover-open", ":modal"];

function bl(e) {
    return tT.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    })
}
const nT = ["transform", "translate", "scale", "rotate", "perspective"],
    rT = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
    sT = ["paint", "layout", "strict", "content"];

function wf(e) {
    const t = Sf(),
        n = zt(e) ? $t(e) : e;
    return nT.some(r => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || rT.some(r => (n.willChange || "").includes(r)) || sT.some(r => (n.contain || "").includes(r))
}

function iT(e) {
    let t = sr(e);
    for (; en(t) && !$s(t);) {
        if (wf(t)) return t;
        if (bl(t)) return null;
        t = sr(t)
    }
    return null
}

function Sf() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const oT = new Set(["html", "body", "#document"]);

function $s(e) {
    return oT.has(Xs(e))
}

function $t(e) {
    return lt(e).getComputedStyle(e)
}

function Cl(e) {
    return zt(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}

function sr(e) {
    if (Xs(e) === "html") return e;
    const t = e.assignedSlot || e.parentNode || Up(e) && e.host || nn(e);
    return Up(t) ? t.host : t
}

function $v(e) {
    const t = sr(e);
    return $s(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : en(t) && mo(t) ? t : $v(t)
}

function qi(e, t, n) {
    var r;
    t === void 0 && (t = []), n === void 0 && (n = !0);
    const s = $v(e),
        i = s === ((r = e.ownerDocument) == null ? void 0 : r.body),
        o = lt(s);
    if (i) {
        const a = Fc(o);
        return t.concat(o, o.visualViewport || [], mo(s) ? s : [], a && n ? qi(a) : [])
    }
    return t.concat(s, qi(s, [], n))
}

function Fc(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function Bv(e) {
    const t = $t(e);
    let n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0;
    const s = en(e),
        i = s ? e.offsetWidth : n,
        o = s ? e.offsetHeight : r,
        a = $a(n) !== i || $a(r) !== o;
    return a && (n = i, r = o), {
        width: n,
        height: r,
        $: a
    }
}

function bf(e) {
    return zt(e) ? e : e.contextElement
}

function Cs(e) {
    const t = bf(e);
    if (!en(t)) return Zt(1);
    const n = t.getBoundingClientRect(),
        {
            width: r,
            height: s,
            $: i
        } = Bv(t);
    let o = (i ? $a(n.width) : n.width) / r,
        a = (i ? $a(n.height) : n.height) / s;
    return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
        x: o,
        y: a
    }
}
const aT = Zt(0);

function Uv(e) {
    const t = lt(e);
    return !Sf() || !t.visualViewport ? aT : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}

function lT(e, t, n) {
    return t === void 0 && (t = !1), !n || t && n !== lt(e) ? !1 : t
}

function Vr(e, t, n, r) {
    t === void 0 && (t = !1), n === void 0 && (n = !1);
    const s = e.getBoundingClientRect(),
        i = bf(e);
    let o = Zt(1);
    t && (r ? zt(r) && (o = Cs(r)) : o = Cs(e));
    const a = lT(i, n, r) ? Uv(i) : Zt(0);
    let l = (s.left + a.x) / o.x,
        u = (s.top + a.y) / o.y,
        c = s.width / o.x,
        d = s.height / o.y;
    if (i) {
        const f = lt(i),
            h = r && zt(r) ? lt(r) : r;
        let x = f,
            y = Fc(x);
        for (; y && r && h !== x;) {
            const w = Cs(y),
                m = y.getBoundingClientRect(),
                g = $t(y),
                v = m.left + (y.clientLeft + parseFloat(g.paddingLeft)) * w.x,
                b = m.top + (y.clientTop + parseFloat(g.paddingTop)) * w.y;
            l *= w.x, u *= w.y, c *= w.x, d *= w.y, l += v, u += b, x = lt(y), y = Fc(x)
        }
    }
    return Ua({
        width: c,
        height: d,
        x: l,
        y: u
    })
}

function Cf(e, t) {
    const n = Cl(e).scrollLeft;
    return t ? t.left + n : Vr(nn(e)).left + n
}

function Wv(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect(),
        s = r.left + t.scrollLeft - (n ? 0 : Cf(e, r)),
        i = r.top + t.scrollTop;
    return {
        x: s,
        y: i
    }
}

function uT(e) {
    let {
        elements: t,
        rect: n,
        offsetParent: r,
        strategy: s
    } = e;
    const i = s === "fixed",
        o = nn(r),
        a = t ? bl(t.floating) : !1;
    if (r === o || a && i) return n;
    let l = {
            scrollLeft: 0,
            scrollTop: 0
        },
        u = Zt(1);
    const c = Zt(0),
        d = en(r);
    if ((d || !d && !i) && ((Xs(r) !== "body" || mo(o)) && (l = Cl(r)), en(r))) {
        const h = Vr(r);
        u = Cs(r), c.x = h.x + r.clientLeft, c.y = h.y + r.clientTop
    }
    const f = o && !d && !i ? Wv(o, l, !0) : Zt(0);
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + c.x + f.x,
        y: n.y * u.y - l.scrollTop * u.y + c.y + f.y
    }
}

function cT(e) {
    return Array.from(e.getClientRects())
}

function dT(e) {
    const t = nn(e),
        n = Cl(e),
        r = e.ownerDocument.body,
        s = it(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
        i = it(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let o = -n.scrollLeft + Cf(e);
    const a = -n.scrollTop;
    return $t(r).direction === "rtl" && (o += it(t.clientWidth, r.clientWidth) - s), {
        width: s,
        height: i,
        x: o,
        y: a
    }
}

function fT(e, t) {
    const n = lt(e),
        r = nn(e),
        s = n.visualViewport;
    let i = r.clientWidth,
        o = r.clientHeight,
        a = 0,
        l = 0;
    if (s) {
        i = s.width, o = s.height;
        const u = Sf();
        (!u || u && t === "fixed") && (a = s.offsetLeft, l = s.offsetTop)
    }
    return {
        width: i,
        height: o,
        x: a,
        y: l
    }
}
const hT = new Set(["absolute", "fixed"]);

function pT(e, t) {
    const n = Vr(e, !0, t === "fixed"),
        r = n.top + e.clientTop,
        s = n.left + e.clientLeft,
        i = en(e) ? Cs(e) : Zt(1),
        o = e.clientWidth * i.x,
        a = e.clientHeight * i.y,
        l = s * i.x,
        u = r * i.y;
    return {
        width: o,
        height: a,
        x: l,
        y: u
    }
}

function Wp(e, t, n) {
    let r;
    if (t === "viewport") r = fT(e, n);
    else if (t === "document") r = dT(nn(e));
    else if (zt(t)) r = pT(t, n);
    else {
        const s = Uv(e);
        r = {
            x: t.x - s.x,
            y: t.y - s.y,
            width: t.width,
            height: t.height
        }
    }
    return Ua(r)
}

function Hv(e, t) {
    const n = sr(e);
    return n === t || !zt(n) || $s(n) ? !1 : $t(n).position === "fixed" || Hv(n, t)
}

function mT(e, t) {
    const n = t.get(e);
    if (n) return n;
    let r = qi(e, [], !1).filter(a => zt(a) && Xs(a) !== "body"),
        s = null;
    const i = $t(e).position === "fixed";
    let o = i ? sr(e) : e;
    for (; zt(o) && !$s(o);) {
        const a = $t(o),
            l = wf(o);
        !l && a.position === "fixed" && (s = null), (i ? !l && !s : !l && a.position === "static" && !!s && hT.has(s.position) || mo(o) && !l && Hv(e, o)) ? r = r.filter(c => c !== o) : s = a, o = sr(o)
    }
    return t.set(e, r), r
}

function gT(e) {
    let {
        element: t,
        boundary: n,
        rootBoundary: r,
        strategy: s
    } = e;
    const o = [...n === "clippingAncestors" ? bl(t) ? [] : mT(t, this._c) : [].concat(n), r],
        a = o[0],
        l = o.reduce((u, c) => {
            const d = Wp(t, c, s);
            return u.top = it(d.top, u.top), u.right = rr(d.right, u.right), u.bottom = rr(d.bottom, u.bottom), u.left = it(d.left, u.left), u
        }, Wp(t, a, s));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}

function yT(e) {
    const {
        width: t,
        height: n
    } = Bv(e);
    return {
        width: t,
        height: n
    }
}

function vT(e, t, n) {
    const r = en(t),
        s = nn(t),
        i = n === "fixed",
        o = Vr(e, !0, i, t);
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = Zt(0);

    function u() {
        l.x = Cf(s)
    }
    if (r || !r && !i)
        if ((Xs(t) !== "body" || mo(s)) && (a = Cl(t)), r) {
            const h = Vr(t, !0, i, t);
            l.x = h.x + t.clientLeft, l.y = h.y + t.clientTop
        } else s && u();
    i && !r && s && u();
    const c = s && !r && !i ? Wv(s, a) : Zt(0),
        d = o.left + a.scrollLeft - l.x - c.x,
        f = o.top + a.scrollTop - l.y - c.y;
    return {
        x: d,
        y: f,
        width: o.width,
        height: o.height
    }
}

function vu(e) {
    return $t(e).position === "static"
}

function Hp(e, t) {
    if (!en(e) || $t(e).position === "fixed") return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return nn(e) === n && (n = n.ownerDocument.body), n
}

function Kv(e, t) {
    const n = lt(e);
    if (bl(e)) return n;
    if (!en(e)) {
        let s = sr(e);
        for (; s && !$s(s);) {
            if (zt(s) && !vu(s)) return s;
            s = sr(s)
        }
        return n
    }
    let r = Hp(e, t);
    for (; r && eT(r) && vu(r);) r = Hp(r, t);
    return r && $s(r) && vu(r) && !wf(r) ? n : r || iT(e) || n
}
const xT = async function(e) {
    const t = this.getOffsetParent || Kv,
        n = this.getDimensions,
        r = await n(e.floating);
    return {
        reference: vT(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};

function wT(e) {
    return $t(e).direction === "rtl"
}
const ST = {
    convertOffsetParentRelativeRectToViewportRelativeRect: uT,
    getDocumentElement: nn,
    getClippingRect: gT,
    getOffsetParent: Kv,
    getElementRects: xT,
    getClientRects: cT,
    getDimensions: yT,
    getScale: Cs,
    isElement: zt,
    isRTL: wT
};

function Gv(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}

function bT(e, t) {
    let n = null,
        r;
    const s = nn(e);

    function i() {
        var a;
        clearTimeout(r), (a = n) == null || a.disconnect(), n = null
    }

    function o(a, l) {
        a === void 0 && (a = !1), l === void 0 && (l = 1), i();
        const u = e.getBoundingClientRect(),
            {
                left: c,
                top: d,
                width: f,
                height: h
            } = u;
        if (a || t(), !f || !h) return;
        const x = Wo(d),
            y = Wo(s.clientWidth - (c + f)),
            w = Wo(s.clientHeight - (d + h)),
            m = Wo(c),
            v = {
                rootMargin: -x + "px " + -y + "px " + -w + "px " + -m + "px",
                threshold: it(0, rr(1, l)) || 1
            };
        let b = !0;

        function C(E) {
            const T = E[0].intersectionRatio;
            if (T !== l) {
                if (!b) return o();
                T ? o(!1, T) : r = setTimeout(() => {
                    o(!1, 1e-7)
                }, 1e3)
            }
            T === 1 && !Gv(u, e.getBoundingClientRect()) && o(), b = !1
        }
        try {
            n = new IntersectionObserver(C, { ...v,
                root: s.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(C, v)
        }
        n.observe(e)
    }
    return o(!0), i
}

function CT(e, t, n, r) {
    r === void 0 && (r = {});
    const {
        ancestorScroll: s = !0,
        ancestorResize: i = !0,
        elementResize: o = typeof ResizeObserver == "function",
        layoutShift: a = typeof IntersectionObserver == "function",
        animationFrame: l = !1
    } = r, u = bf(e), c = s || i ? [...u ? qi(u) : [], ...qi(t)] : [];
    c.forEach(m => {
        s && m.addEventListener("scroll", n, {
            passive: !0
        }), i && m.addEventListener("resize", n)
    });
    const d = u && a ? bT(u, n) : null;
    let f = -1,
        h = null;
    o && (h = new ResizeObserver(m => {
        let [g] = m;
        g && g.target === u && h && (h.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
            var v;
            (v = h) == null || v.observe(t)
        })), n()
    }), u && !l && h.observe(u), h.observe(t));
    let x, y = l ? Vr(e) : null;
    l && w();

    function w() {
        const m = Vr(e);
        y && !Gv(y, m) && n(), y = m, x = requestAnimationFrame(w)
    }
    return n(), () => {
        var m;
        c.forEach(g => {
            s && g.removeEventListener("scroll", n), i && g.removeEventListener("resize", n)
        }), d == null || d(), (m = h) == null || m.disconnect(), h = null, l && cancelAnimationFrame(x)
    }
}
const ET = YE,
    TT = QE,
    PT = HE,
    kT = qE,
    RT = KE,
    Kp = WE,
    AT = XE,
    jT = (e, t, n) => {
        const r = new Map,
            s = {
                platform: ST,
                ...n
            },
            i = { ...s.platform,
                _c: r
            };
        return UE(e, t, { ...s,
            platform: i
        })
    };
var NT = typeof document < "u",
    MT = function() {},
    ca = NT ? S.useLayoutEffect : MT;

function Wa(e, t) {
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if (typeof e == "function" && e.toString() === t.toString()) return !0;
    let n, r, s;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length, n !== t.length) return !1;
            for (r = n; r-- !== 0;)
                if (!Wa(e[r], t[r])) return !1;
            return !0
        }
        if (s = Object.keys(e), n = s.length, n !== Object.keys(t).length) return !1;
        for (r = n; r-- !== 0;)
            if (!{}.hasOwnProperty.call(t, s[r])) return !1;
        for (r = n; r-- !== 0;) {
            const i = s[r];
            if (!(i === "_owner" && e.$$typeof) && !Wa(e[i], t[i])) return !1
        }
        return !0
    }
    return e !== e && t !== t
}

function Yv(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function Gp(e, t) {
    const n = Yv(e);
    return Math.round(t * n) / n
}

function xu(e) {
    const t = S.useRef(e);
    return ca(() => {
        t.current = e
    }), t
}

function _T(e) {
    e === void 0 && (e = {});
    const {
        placement: t = "bottom",
        strategy: n = "absolute",
        middleware: r = [],
        platform: s,
        elements: {
            reference: i,
            floating: o
        } = {},
        transform: a = !0,
        whileElementsMounted: l,
        open: u
    } = e, [c, d] = S.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    }), [f, h] = S.useState(r);
    Wa(f, r) || h(r);
    const [x, y] = S.useState(null), [w, m] = S.useState(null), g = S.useCallback(k => {
        k !== E.current && (E.current = k, y(k))
    }, []), v = S.useCallback(k => {
        k !== T.current && (T.current = k, m(k))
    }, []), b = i || x, C = o || w, E = S.useRef(null), T = S.useRef(null), P = S.useRef(c), j = l != null, N = xu(l), z = xu(s), O = xu(u), G = S.useCallback(() => {
        if (!E.current || !T.current) return;
        const k = {
            placement: t,
            strategy: n,
            middleware: f
        };
        z.current && (k.platform = z.current), jT(E.current, T.current, k).then(A => {
            const D = { ...A,
                isPositioned: O.current !== !1
            };
            L.current && !Wa(P.current, D) && (P.current = D, ho.flushSync(() => {
                d(D)
            }))
        })
    }, [f, t, n, z, O]);
    ca(() => {
        u === !1 && P.current.isPositioned && (P.current.isPositioned = !1, d(k => ({ ...k,
            isPositioned: !1
        })))
    }, [u]);
    const L = S.useRef(!1);
    ca(() => (L.current = !0, () => {
        L.current = !1
    }), []), ca(() => {
        if (b && (E.current = b), C && (T.current = C), b && C) {
            if (N.current) return N.current(b, C, G);
            G()
        }
    }, [b, C, G, N, j]);
    const Q = S.useMemo(() => ({
            reference: E,
            floating: T,
            setReference: g,
            setFloating: v
        }), [g, v]),
        U = S.useMemo(() => ({
            reference: b,
            floating: C
        }), [b, C]),
        F = S.useMemo(() => {
            const k = {
                position: n,
                left: 0,
                top: 0
            };
            if (!U.floating) return k;
            const A = Gp(U.floating, c.x),
                D = Gp(U.floating, c.y);
            return a ? { ...k,
                transform: "translate(" + A + "px, " + D + "px)",
                ...Yv(U.floating) >= 1.5 && {
                    willChange: "transform"
                }
            } : {
                position: n,
                left: A,
                top: D
            }
        }, [n, a, U.floating, c.x, c.y]);
    return S.useMemo(() => ({ ...c,
        update: G,
        refs: Q,
        elements: U,
        floatingStyles: F
    }), [c, G, Q, U, F])
}
const LT = e => {
        function t(n) {
            return {}.hasOwnProperty.call(n, "current")
        }
        return {
            name: "arrow",
            options: e,
            fn(n) {
                const {
                    element: r,
                    padding: s
                } = typeof e == "function" ? e(n) : e;
                return r && t(r) ? r.current != null ? Kp({
                    element: r.current,
                    padding: s
                }).fn(n) : {} : r ? Kp({
                    element: r,
                    padding: s
                }).fn(n) : {}
            }
        }
    },
    DT = (e, t) => ({ ...ET(e),
        options: [e, t]
    }),
    OT = (e, t) => ({ ...TT(e),
        options: [e, t]
    }),
    IT = (e, t) => ({ ...AT(e),
        options: [e, t]
    }),
    VT = (e, t) => ({ ...PT(e),
        options: [e, t]
    }),
    FT = (e, t) => ({ ...kT(e),
        options: [e, t]
    }),
    zT = (e, t) => ({ ...RT(e),
        options: [e, t]
    }),
    $T = (e, t) => ({ ...LT(e),
        options: [e, t]
    });
var BT = "Arrow",
    Qv = S.forwardRef((e, t) => {
        const {
            children: n,
            width: r = 10,
            height: s = 5,
            ...i
        } = e;
        return p.jsx(rt.svg, { ...i,
            ref: t,
            width: r,
            height: s,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild ? n : p.jsx("polygon", {
                points: "0,0 30,0 15,10"
            })
        })
    });
Qv.displayName = BT;
var UT = Qv;

function WT(e) {
    const [t, n] = S.useState(void 0);
    return nr(() => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(s => {
                if (!Array.isArray(s) || !s.length) return;
                const i = s[0];
                let o, a;
                if ("borderBoxSize" in i) {
                    const l = i.borderBoxSize,
                        u = Array.isArray(l) ? l[0] : l;
                    o = u.inlineSize, a = u.blockSize
                } else o = e.offsetWidth, a = e.offsetHeight;
                n({
                    width: o,
                    height: a
                })
            });
            return r.observe(e, {
                box: "border-box"
            }), () => r.unobserve(e)
        } else n(void 0)
    }, [e]), t
}
var Xv = "Popper",
    [qv, Zv] = vl(Xv),
    [j4, Jv] = qv(Xv),
    ex = "PopperAnchor",
    tx = S.forwardRef((e, t) => {
        const {
            __scopePopper: n,
            virtualRef: r,
            ...s
        } = e, i = Jv(ex, n), o = S.useRef(null), a = Ft(t, o);
        return S.useEffect(() => {
            i.onAnchorChange((r == null ? void 0 : r.current) || o.current)
        }), r ? null : p.jsx(rt.div, { ...s,
            ref: a
        })
    });
tx.displayName = ex;
var Ef = "PopperContent",
    [HT, KT] = qv(Ef),
    nx = S.forwardRef((e, t) => {
        var te, Ur, wn, fr, Sn, Wr;
        const {
            __scopePopper: n,
            side: r = "bottom",
            sideOffset: s = 0,
            align: i = "center",
            alignOffset: o = 0,
            arrowPadding: a = 0,
            avoidCollisions: l = !0,
            collisionBoundary: u = [],
            collisionPadding: c = 0,
            sticky: d = "partial",
            hideWhenDetached: f = !1,
            updatePositionStrategy: h = "optimized",
            onPlaced: x,
            ...y
        } = e, w = Jv(Ef, n), [m, g] = S.useState(null), v = Ft(t, bn => g(bn)), [b, C] = S.useState(null), E = WT(b), T = (E == null ? void 0 : E.width) ? ? 0, P = (E == null ? void 0 : E.height) ? ? 0, j = r + (i !== "center" ? "-" + i : ""), N = typeof c == "number" ? c : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...c
        }, z = Array.isArray(u) ? u : [u], O = z.length > 0, G = {
            padding: N,
            boundary: z.filter(YT),
            altBoundary: O
        }, {
            refs: L,
            floatingStyles: Q,
            placement: U,
            isPositioned: F,
            middlewareData: k
        } = _T({
            strategy: "fixed",
            placement: j,
            whileElementsMounted: (...bn) => CT(...bn, {
                animationFrame: h === "always"
            }),
            elements: {
                reference: w.anchor
            },
            middleware: [DT({
                mainAxis: s + P,
                alignmentAxis: o
            }), l && OT({
                mainAxis: !0,
                crossAxis: !1,
                limiter: d === "partial" ? IT() : void 0,
                ...G
            }), l && VT({ ...G
            }), FT({ ...G,
                apply: ({
                    elements: bn,
                    rects: wo,
                    availableWidth: Il,
                    availableHeight: So
                }) => {
                    const {
                        width: Vl,
                        height: ei
                    } = wo.reference, Hr = bn.floating.style;
                    Hr.setProperty("--radix-popper-available-width", `${Il}px`), Hr.setProperty("--radix-popper-available-height", `${So}px`), Hr.setProperty("--radix-popper-anchor-width", `${Vl}px`), Hr.setProperty("--radix-popper-anchor-height", `${ei}px`)
                }
            }), b && $T({
                element: b,
                padding: a
            }), QT({
                arrowWidth: T,
                arrowHeight: P
            }), f && zT({
                strategy: "referenceHidden",
                ...G
            })]
        }), [A, D] = ix(U), W = tr(x);
        nr(() => {
            F && (W == null || W())
        }, [F, W]);
        const B = (te = k.arrow) == null ? void 0 : te.x,
            X = (Ur = k.arrow) == null ? void 0 : Ur.y,
            Z = ((wn = k.arrow) == null ? void 0 : wn.centerOffset) !== 0,
            [we, _e] = S.useState();
        return nr(() => {
            m && _e(window.getComputedStyle(m).zIndex)
        }, [m]), p.jsx("div", {
            ref: L.setFloating,
            "data-radix-popper-content-wrapper": "",
            style: { ...Q,
                transform: F ? Q.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: we,
                "--radix-popper-transform-origin": [(fr = k.transformOrigin) == null ? void 0 : fr.x, (Sn = k.transformOrigin) == null ? void 0 : Sn.y].join(" "),
                ...((Wr = k.hide) == null ? void 0 : Wr.referenceHidden) && {
                    visibility: "hidden",
                    pointerEvents: "none"
                }
            },
            dir: e.dir,
            children: p.jsx(HT, {
                scope: n,
                placedSide: A,
                onArrowChange: C,
                arrowX: B,
                arrowY: X,
                shouldHideArrow: Z,
                children: p.jsx(rt.div, {
                    "data-side": A,
                    "data-align": D,
                    ...y,
                    ref: v,
                    style: { ...y.style,
                        animation: F ? void 0 : "none"
                    }
                })
            })
        })
    });
nx.displayName = Ef;
var rx = "PopperArrow",
    GT = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right"
    },
    sx = S.forwardRef(function(t, n) {
        const {
            __scopePopper: r,
            ...s
        } = t, i = KT(rx, r), o = GT[i.placedSide];
        return p.jsx("span", {
            ref: i.onArrowChange,
            style: {
                position: "absolute",
                left: i.arrowX,
                top: i.arrowY,
                [o]: 0,
                transformOrigin: {
                    top: "",
                    right: "0 0",
                    bottom: "center 0",
                    left: "100% 0"
                }[i.placedSide],
                transform: {
                    top: "translateY(100%)",
                    right: "translateY(50%) rotate(90deg) translateX(-50%)",
                    bottom: "rotate(180deg)",
                    left: "translateY(50%) rotate(-90deg) translateX(50%)"
                }[i.placedSide],
                visibility: i.shouldHideArrow ? "hidden" : void 0
            },
            children: p.jsx(UT, { ...s,
                ref: n,
                style: { ...s.style,
                    display: "block"
                }
            })
        })
    });
sx.displayName = rx;

function YT(e) {
    return e !== null
}
var QT = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var w, m, g;
        const {
            placement: n,
            rects: r,
            middlewareData: s
        } = t, o = ((w = s.arrow) == null ? void 0 : w.centerOffset) !== 0, a = o ? 0 : e.arrowWidth, l = o ? 0 : e.arrowHeight, [u, c] = ix(n), d = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c], f = (((m = s.arrow) == null ? void 0 : m.x) ? ? 0) + a / 2, h = (((g = s.arrow) == null ? void 0 : g.y) ? ? 0) + l / 2;
        let x = "",
            y = "";
        return u === "bottom" ? (x = o ? d : `${f}px`, y = `${-l}px`) : u === "top" ? (x = o ? d : `${f}px`, y = `${r.floating.height+l}px`) : u === "right" ? (x = `${-l}px`, y = o ? d : `${h}px`) : u === "left" && (x = `${r.floating.width+l}px`, y = o ? d : `${h}px`), {
            data: {
                x,
                y
            }
        }
    }
});

function ix(e) {
    const [t, n = "center"] = e.split("-");
    return [t, n]
}
var XT = tx,
    qT = nx,
    ZT = sx,
    [El, N4] = vl("Tooltip", [Zv]),
    Tf = Zv(),
    ox = "TooltipProvider",
    JT = 700,
    Yp = "tooltip.open",
    [eP, ax] = El(ox),
    lx = e => {
        const {
            __scopeTooltip: t,
            delayDuration: n = JT,
            skipDelayDuration: r = 300,
            disableHoverableContent: s = !1,
            children: i
        } = e, o = S.useRef(!0), a = S.useRef(!1), l = S.useRef(0);
        return S.useEffect(() => {
            const u = l.current;
            return () => window.clearTimeout(u)
        }, []), p.jsx(eP, {
            scope: t,
            isOpenDelayedRef: o,
            delayDuration: n,
            onOpen: S.useCallback(() => {
                window.clearTimeout(l.current), o.current = !1
            }, []),
            onClose: S.useCallback(() => {
                window.clearTimeout(l.current), l.current = window.setTimeout(() => o.current = !0, r)
            }, [r]),
            isPointerInTransitRef: a,
            onPointerInTransitChange: S.useCallback(u => {
                a.current = u
            }, []),
            disableHoverableContent: s,
            children: i
        })
    };
lx.displayName = ox;
var ux = "Tooltip",
    [M4, Tl] = El(ux),
    zc = "TooltipTrigger",
    tP = S.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...r
        } = e, s = Tl(zc, n), i = ax(zc, n), o = Tf(n), a = S.useRef(null), l = Ft(t, a, s.onTriggerChange), u = S.useRef(!1), c = S.useRef(!1), d = S.useCallback(() => u.current = !1, []);
        return S.useEffect(() => () => document.removeEventListener("pointerup", d), [d]), p.jsx(XT, {
            asChild: !0,
            ...o,
            children: p.jsx(rt.button, {
                "aria-describedby": s.open ? s.contentId : void 0,
                "data-state": s.stateAttribute,
                ...r,
                ref: l,
                onPointerMove: Te(e.onPointerMove, f => {
                    f.pointerType !== "touch" && !c.current && !i.isPointerInTransitRef.current && (s.onTriggerEnter(), c.current = !0)
                }),
                onPointerLeave: Te(e.onPointerLeave, () => {
                    s.onTriggerLeave(), c.current = !1
                }),
                onPointerDown: Te(e.onPointerDown, () => {
                    s.open && s.onClose(), u.current = !0, document.addEventListener("pointerup", d, {
                        once: !0
                    })
                }),
                onFocus: Te(e.onFocus, () => {
                    u.current || s.onOpen()
                }),
                onBlur: Te(e.onBlur, s.onClose),
                onClick: Te(e.onClick, s.onClose)
            })
        })
    });
tP.displayName = zc;
var nP = "TooltipPortal",
    [_4, rP] = El(nP, {
        forceMount: void 0
    }),
    Bs = "TooltipContent",
    cx = S.forwardRef((e, t) => {
        const n = rP(Bs, e.__scopeTooltip),
            {
                forceMount: r = n.forceMount,
                side: s = "top",
                ...i
            } = e,
            o = Tl(Bs, e.__scopeTooltip);
        return p.jsx(ff, {
            present: r || o.open,
            children: o.disableHoverableContent ? p.jsx(dx, {
                side: s,
                ...i,
                ref: t
            }) : p.jsx(sP, {
                side: s,
                ...i,
                ref: t
            })
        })
    }),
    sP = S.forwardRef((e, t) => {
        const n = Tl(Bs, e.__scopeTooltip),
            r = ax(Bs, e.__scopeTooltip),
            s = S.useRef(null),
            i = Ft(t, s),
            [o, a] = S.useState(null),
            {
                trigger: l,
                onClose: u
            } = n,
            c = s.current,
            {
                onPointerInTransitChange: d
            } = r,
            f = S.useCallback(() => {
                a(null), d(!1)
            }, [d]),
            h = S.useCallback((x, y) => {
                const w = x.currentTarget,
                    m = {
                        x: x.clientX,
                        y: x.clientY
                    },
                    g = uP(m, w.getBoundingClientRect()),
                    v = cP(m, g),
                    b = dP(y.getBoundingClientRect()),
                    C = hP([...v, ...b]);
                a(C), d(!0)
            }, [d]);
        return S.useEffect(() => () => f(), [f]), S.useEffect(() => {
            if (l && c) {
                const x = w => h(w, c),
                    y = w => h(w, l);
                return l.addEventListener("pointerleave", x), c.addEventListener("pointerleave", y), () => {
                    l.removeEventListener("pointerleave", x), c.removeEventListener("pointerleave", y)
                }
            }
        }, [l, c, h, f]), S.useEffect(() => {
            if (o) {
                const x = y => {
                    const w = y.target,
                        m = {
                            x: y.clientX,
                            y: y.clientY
                        },
                        g = (l == null ? void 0 : l.contains(w)) || (c == null ? void 0 : c.contains(w)),
                        v = !fP(m, o);
                    g ? f() : v && (f(), u())
                };
                return document.addEventListener("pointermove", x), () => document.removeEventListener("pointermove", x)
            }
        }, [l, c, o, u, f]), p.jsx(dx, { ...e,
            ref: i
        })
    }),
    [iP, oP] = El(ux, {
        isInside: !1
    }),
    aP = b2("TooltipContent"),
    dx = S.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            children: r,
            "aria-label": s,
            onEscapeKeyDown: i,
            onPointerDownOutside: o,
            ...a
        } = e, l = Tl(Bs, n), u = Tf(n), {
            onClose: c
        } = l;
        return S.useEffect(() => (document.addEventListener(Yp, c), () => document.removeEventListener(Yp, c)), [c]), S.useEffect(() => {
            if (l.trigger) {
                const d = f => {
                    const h = f.target;
                    h != null && h.contains(l.trigger) && c()
                };
                return window.addEventListener("scroll", d, {
                    capture: !0
                }), () => window.removeEventListener("scroll", d, {
                    capture: !0
                })
            }
        }, [l.trigger, c]), p.jsx(df, {
            asChild: !0,
            disableOutsidePointerEvents: !1,
            onEscapeKeyDown: i,
            onPointerDownOutside: o,
            onFocusOutside: d => d.preventDefault(),
            onDismiss: c,
            children: p.jsxs(qT, {
                "data-state": l.stateAttribute,
                ...u,
                ...a,
                ref: t,
                style: { ...a.style,
                    "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                },
                children: [p.jsx(aP, {
                    children: r
                }), p.jsx(iP, {
                    scope: n,
                    isInside: !0,
                    children: p.jsx(G2, {
                        id: l.contentId,
                        role: "tooltip",
                        children: s || r
                    })
                })]
            })
        })
    });
cx.displayName = Bs;
var fx = "TooltipArrow",
    lP = S.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...r
        } = e, s = Tf(n);
        return oP(fx, n).isInside ? null : p.jsx(ZT, { ...s,
            ...r,
            ref: t
        })
    });
lP.displayName = fx;

function uP(e, t) {
    const n = Math.abs(t.top - e.y),
        r = Math.abs(t.bottom - e.y),
        s = Math.abs(t.right - e.x),
        i = Math.abs(t.left - e.x);
    switch (Math.min(n, r, s, i)) {
        case i:
            return "left";
        case s:
            return "right";
        case n:
            return "top";
        case r:
            return "bottom";
        default:
            throw new Error("unreachable")
    }
}

function cP(e, t, n = 5) {
    const r = [];
    switch (t) {
        case "top":
            r.push({
                x: e.x - n,
                y: e.y + n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "bottom":
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y - n
            });
            break;
        case "left":
            r.push({
                x: e.x + n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "right":
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x - n,
                y: e.y + n
            });
            break
    }
    return r
}

function dP(e) {
    const {
        top: t,
        right: n,
        bottom: r,
        left: s
    } = e;
    return [{
        x: s,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: s,
        y: r
    }]
}

function fP(e, t) {
    const {
        x: n,
        y: r
    } = e;
    let s = !1;
    for (let i = 0, o = t.length - 1; i < t.length; o = i++) {
        const a = t[i],
            l = t[o],
            u = a.x,
            c = a.y,
            d = l.x,
            f = l.y;
        c > r != f > r && n < (d - u) * (r - c) / (f - c) + u && (s = !s)
    }
    return s
}

function hP(e) {
    const t = e.slice();
    return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), pP(t)
}

function pP(e) {
    if (e.length <= 1) return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const s = e[r];
        for (; t.length >= 2;) {
            const i = t[t.length - 1],
                o = t[t.length - 2];
            if ((i.x - o.x) * (s.y - o.y) >= (i.y - o.y) * (s.x - o.x)) t.pop();
            else break
        }
        t.push(s)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const s = e[r];
        for (; n.length >= 2;) {
            const i = n[n.length - 1],
                o = n[n.length - 2];
            if ((i.x - o.x) * (s.y - o.y) >= (i.y - o.y) * (s.x - o.x)) n.pop();
            else break
        }
        n.push(s)
    }
    return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var mP = lx,
    hx = cx;
const gP = mP,
    yP = S.forwardRef(({
        className: e,
        sideOffset: t = 4,
        ...n
    }, r) => p.jsx(hx, {
        ref: r,
        sideOffset: t,
        className: Br("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
        ...n
    }));
yP.displayName = hx.displayName;
var Pl = class {
        constructor() {
            this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
        }
        subscribe(e) {
            return this.listeners.add(e), this.onSubscribe(), () => {
                this.listeners.delete(e), this.onUnsubscribe()
            }
        }
        hasListeners() {
            return this.listeners.size > 0
        }
        onSubscribe() {}
        onUnsubscribe() {}
    },
    kl = typeof window > "u" || "Deno" in globalThis;

function Nt() {}

function vP(e, t) {
    return typeof e == "function" ? e(t) : e
}

function xP(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}

function wP(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}

function $c(e, t) {
    return typeof e == "function" ? e(t) : e
}

function SP(e, t) {
    return typeof e == "function" ? e(t) : e
}

function Qp(e, t) {
    const {
        type: n = "all",
        exact: r,
        fetchStatus: s,
        predicate: i,
        queryKey: o,
        stale: a
    } = e;
    if (o) {
        if (r) {
            if (t.queryHash !== Pf(o, t.options)) return !1
        } else if (!Ji(t.queryKey, o)) return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l) return !1
    }
    return !(typeof a == "boolean" && t.isStale() !== a || s && s !== t.state.fetchStatus || i && !i(t))
}

function Xp(e, t) {
    const {
        exact: n,
        status: r,
        predicate: s,
        mutationKey: i
    } = e;
    if (i) {
        if (!t.options.mutationKey) return !1;
        if (n) {
            if (Zi(t.options.mutationKey) !== Zi(i)) return !1
        } else if (!Ji(t.options.mutationKey, i)) return !1
    }
    return !(r && t.state.status !== r || s && !s(t))
}

function Pf(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || Zi)(e)
}

function Zi(e) {
    return JSON.stringify(e, (t, n) => Bc(n) ? Object.keys(n).sort().reduce((r, s) => (r[s] = n[s], r), {}) : n)
}

function Ji(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => Ji(e[n], t[n])) : !1
}

function px(e, t) {
    if (e === t) return e;
    const n = qp(e) && qp(t);
    if (n || Bc(e) && Bc(t)) {
        const r = n ? e : Object.keys(e),
            s = r.length,
            i = n ? t : Object.keys(t),
            o = i.length,
            a = n ? [] : {},
            l = new Set(r);
        let u = 0;
        for (let c = 0; c < o; c++) {
            const d = n ? c : i[c];
            (!n && l.has(d) || n) && e[d] === void 0 && t[d] === void 0 ? (a[d] = void 0, u++) : (a[d] = px(e[d], t[d]), a[d] === e[d] && e[d] !== void 0 && u++)
        }
        return s === o && u === s ? e : a
    }
    return t
}

function qp(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}

function Bc(e) {
    if (!Zp(e)) return !1;
    const t = e.constructor;
    if (t === void 0) return !0;
    const n = t.prototype;
    return !(!Zp(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}

function Zp(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}

function bP(e) {
    return new Promise(t => {
        setTimeout(t, e)
    })
}

function CP(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? px(e, t) : t
}

function EP(e, t, n = 0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}

function TP(e, t, n = 0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var kf = Symbol();

function mx(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === kf ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Er, On, Ps, Ag, PP = (Ag = class extends Pl {
        constructor() {
            super();
            ee(this, Er);
            ee(this, On);
            ee(this, Ps);
            K(this, Ps, t => {
                if (!kl && window.addEventListener) {
                    const n = () => t();
                    return window.addEventListener("visibilitychange", n, !1), () => {
                        window.removeEventListener("visibilitychange", n)
                    }
                }
            })
        }
        onSubscribe() {
            R(this, On) || this.setEventListener(R(this, Ps))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = R(this, On)) == null || t.call(this), K(this, On, void 0))
        }
        setEventListener(t) {
            var n;
            K(this, Ps, t), (n = R(this, On)) == null || n.call(this), K(this, On, t(r => {
                typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
            }))
        }
        setFocused(t) {
            R(this, Er) !== t && (K(this, Er, t), this.onFocus())
        }
        onFocus() {
            const t = this.isFocused();
            this.listeners.forEach(n => {
                n(t)
            })
        }
        isFocused() {
            var t;
            return typeof R(this, Er) == "boolean" ? R(this, Er) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
        }
    }, Er = new WeakMap, On = new WeakMap, Ps = new WeakMap, Ag),
    gx = new PP,
    ks, In, Rs, jg, kP = (jg = class extends Pl {
        constructor() {
            super();
            ee(this, ks, !0);
            ee(this, In);
            ee(this, Rs);
            K(this, Rs, t => {
                if (!kl && window.addEventListener) {
                    const n = () => t(!0),
                        r = () => t(!1);
                    return window.addEventListener("online", n, !1), window.addEventListener("offline", r, !1), () => {
                        window.removeEventListener("online", n), window.removeEventListener("offline", r)
                    }
                }
            })
        }
        onSubscribe() {
            R(this, In) || this.setEventListener(R(this, Rs))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = R(this, In)) == null || t.call(this), K(this, In, void 0))
        }
        setEventListener(t) {
            var n;
            K(this, Rs, t), (n = R(this, In)) == null || n.call(this), K(this, In, t(this.setOnline.bind(this)))
        }
        setOnline(t) {
            R(this, ks) !== t && (K(this, ks, t), this.listeners.forEach(r => {
                r(t)
            }))
        }
        isOnline() {
            return R(this, ks)
        }
    }, ks = new WeakMap, In = new WeakMap, Rs = new WeakMap, jg),
    Ha = new kP;

function RP() {
    let e, t;
    const n = new Promise((s, i) => {
        e = s, t = i
    });
    n.status = "pending", n.catch(() => {});

    function r(s) {
        Object.assign(n, s), delete n.resolve, delete n.reject
    }
    return n.resolve = s => {
        r({
            status: "fulfilled",
            value: s
        }), e(s)
    }, n.reject = s => {
        r({
            status: "rejected",
            reason: s
        }), t(s)
    }, n
}

function AP(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}

function yx(e) {
    return (e ? ? "online") === "online" ? Ha.isOnline() : !0
}
var vx = class extends Error {
    constructor(e) {
        super("CancelledError"), this.revert = e == null ? void 0 : e.revert, this.silent = e == null ? void 0 : e.silent
    }
};

function wu(e) {
    return e instanceof vx
}

function xx(e) {
    let t = !1,
        n = 0,
        r = !1,
        s;
    const i = RP(),
        o = y => {
            var w;
            r || (f(new vx(y)), (w = e.abort) == null || w.call(e))
        },
        a = () => {
            t = !0
        },
        l = () => {
            t = !1
        },
        u = () => gx.isFocused() && (e.networkMode === "always" || Ha.isOnline()) && e.canRun(),
        c = () => yx(e.networkMode) && e.canRun(),
        d = y => {
            var w;
            r || (r = !0, (w = e.onSuccess) == null || w.call(e, y), s == null || s(), i.resolve(y))
        },
        f = y => {
            var w;
            r || (r = !0, (w = e.onError) == null || w.call(e, y), s == null || s(), i.reject(y))
        },
        h = () => new Promise(y => {
            var w;
            s = m => {
                (r || u()) && y(m)
            }, (w = e.onPause) == null || w.call(e)
        }).then(() => {
            var y;
            s = void 0, r || (y = e.onContinue) == null || y.call(e)
        }),
        x = () => {
            if (r) return;
            let y;
            const w = n === 0 ? e.initialPromise : void 0;
            try {
                y = w ? ? e.fn()
            } catch (m) {
                y = Promise.reject(m)
            }
            Promise.resolve(y).then(d).catch(m => {
                var E;
                if (r) return;
                const g = e.retry ? ? (kl ? 0 : 3),
                    v = e.retryDelay ? ? AP,
                    b = typeof v == "function" ? v(n, m) : v,
                    C = g === !0 || typeof g == "number" && n < g || typeof g == "function" && g(n, m);
                if (t || !C) {
                    f(m);
                    return
                }
                n++, (E = e.onFail) == null || E.call(e, n, m), bP(b).then(() => u() ? void 0 : h()).then(() => {
                    t ? f(m) : x()
                })
            })
        };
    return {
        promise: i,
        cancel: o,
        continue: () => (s == null || s(), i),
        cancelRetry: a,
        continueRetry: l,
        canStart: c,
        start: () => (c() ? x() : h().then(x), i)
    }
}
var jP = e => setTimeout(e, 0);

function NP() {
    let e = [],
        t = 0,
        n = a => {
            a()
        },
        r = a => {
            a()
        },
        s = jP;
    const i = a => {
            t ? e.push(a) : s(() => {
                n(a)
            })
        },
        o = () => {
            const a = e;
            e = [], a.length && s(() => {
                r(() => {
                    a.forEach(l => {
                        n(l)
                    })
                })
            })
        };
    return {
        batch: a => {
            let l;
            t++;
            try {
                l = a()
            } finally {
                t--, t || o()
            }
            return l
        },
        batchCalls: a => (...l) => {
            i(() => {
                a(...l)
            })
        },
        schedule: i,
        setNotifyFunction: a => {
            n = a
        },
        setBatchNotifyFunction: a => {
            r = a
        },
        setScheduler: a => {
            s = a
        }
    }
}
var Ue = NP(),
    Tr, Ng, wx = (Ng = class {
        constructor() {
            ee(this, Tr)
        }
        destroy() {
            this.clearGcTimeout()
        }
        scheduleGc() {
            this.clearGcTimeout(), xP(this.gcTime) && K(this, Tr, setTimeout(() => {
                this.optionalRemove()
            }, this.gcTime))
        }
        updateGcTime(e) {
            this.gcTime = Math.max(this.gcTime || 0, e ? ? (kl ? 1 / 0 : 5 * 60 * 1e3))
        }
        clearGcTimeout() {
            R(this, Tr) && (clearTimeout(R(this, Tr)), K(this, Tr, void 0))
        }
    }, Tr = new WeakMap, Ng),
    As, Pr, ht, kr, Ie, io, Rr, Mt, sn, Mg, MP = (Mg = class extends wx {
        constructor(t) {
            super();
            ee(this, Mt);
            ee(this, As);
            ee(this, Pr);
            ee(this, ht);
            ee(this, kr);
            ee(this, Ie);
            ee(this, io);
            ee(this, Rr);
            K(this, Rr, !1), K(this, io, t.defaultOptions), this.setOptions(t.options), this.observers = [], K(this, kr, t.client), K(this, ht, R(this, kr).getQueryCache()), this.queryKey = t.queryKey, this.queryHash = t.queryHash, K(this, As, LP(this.options)), this.state = t.state ? ? R(this, As), this.scheduleGc()
        }
        get meta() {
            return this.options.meta
        }
        get promise() {
            var t;
            return (t = R(this, Ie)) == null ? void 0 : t.promise
        }
        setOptions(t) {
            this.options = { ...R(this, io),
                ...t
            }, this.updateGcTime(this.options.gcTime)
        }
        optionalRemove() {
            !this.observers.length && this.state.fetchStatus === "idle" && R(this, ht).remove(this)
        }
        setData(t, n) {
            const r = CP(this.state.data, t, this.options);
            return Le(this, Mt, sn).call(this, {
                data: r,
                type: "success",
                dataUpdatedAt: n == null ? void 0 : n.updatedAt,
                manual: n == null ? void 0 : n.manual
            }), r
        }
        setState(t, n) {
            Le(this, Mt, sn).call(this, {
                type: "setState",
                state: t,
                setStateOptions: n
            })
        }
        cancel(t) {
            var r, s;
            const n = (r = R(this, Ie)) == null ? void 0 : r.promise;
            return (s = R(this, Ie)) == null || s.cancel(t), n ? n.then(Nt).catch(Nt) : Promise.resolve()
        }
        destroy() {
            super.destroy(), this.cancel({
                silent: !0
            })
        }
        reset() {
            this.destroy(), this.setState(R(this, As))
        }
        isActive() {
            return this.observers.some(t => SP(t.options.enabled, this) !== !1)
        }
        isDisabled() {
            return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === kf || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
        }
        isStatic() {
            return this.getObserversCount() > 0 ? this.observers.some(t => $c(t.options.staleTime, this) === "static") : !1
        }
        isStale() {
            return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
        }
        isStaleByTime(t = 0) {
            return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !wP(this.state.dataUpdatedAt, t)
        }
        onFocus() {
            var n;
            const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = R(this, Ie)) == null || n.continue()
        }
        onOnline() {
            var n;
            const t = this.observers.find(r => r.shouldFetchOnReconnect());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = R(this, Ie)) == null || n.continue()
        }
        addObserver(t) {
            this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), R(this, ht).notify({
                type: "observerAdded",
                query: this,
                observer: t
            }))
        }
        removeObserver(t) {
            this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t), this.observers.length || (R(this, Ie) && (R(this, Rr) ? R(this, Ie).cancel({
                revert: !0
            }) : R(this, Ie).cancelRetry()), this.scheduleGc()), R(this, ht).notify({
                type: "observerRemoved",
                query: this,
                observer: t
            }))
        }
        getObserversCount() {
            return this.observers.length
        }
        invalidate() {
            this.state.isInvalidated || Le(this, Mt, sn).call(this, {
                type: "invalidate"
            })
        }
        fetch(t, n) {
            var u, c, d;
            if (this.state.fetchStatus !== "idle") {
                if (this.state.data !== void 0 && (n != null && n.cancelRefetch)) this.cancel({
                    silent: !0
                });
                else if (R(this, Ie)) return R(this, Ie).continueRetry(), R(this, Ie).promise
            }
            if (t && this.setOptions(t), !this.options.queryFn) {
                const f = this.observers.find(h => h.options.queryFn);
                f && this.setOptions(f.options)
            }
            const r = new AbortController,
                s = f => {
                    Object.defineProperty(f, "signal", {
                        enumerable: !0,
                        get: () => (K(this, Rr, !0), r.signal)
                    })
                },
                i = () => {
                    const f = mx(this.options, n),
                        x = (() => {
                            const y = {
                                client: R(this, kr),
                                queryKey: this.queryKey,
                                meta: this.meta
                            };
                            return s(y), y
                        })();
                    return K(this, Rr, !1), this.options.persister ? this.options.persister(f, x, this) : f(x)
                },
                a = (() => {
                    const f = {
                        fetchOptions: n,
                        options: this.options,
                        queryKey: this.queryKey,
                        client: R(this, kr),
                        state: this.state,
                        fetchFn: i
                    };
                    return s(f), f
                })();
            (u = this.options.behavior) == null || u.onFetch(a, this), K(this, Pr, this.state), (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = a.fetchOptions) == null ? void 0 : c.meta)) && Le(this, Mt, sn).call(this, {
                type: "fetch",
                meta: (d = a.fetchOptions) == null ? void 0 : d.meta
            });
            const l = f => {
                var h, x, y, w;
                wu(f) && f.silent || Le(this, Mt, sn).call(this, {
                    type: "error",
                    error: f
                }), wu(f) || ((x = (h = R(this, ht).config).onError) == null || x.call(h, f, this), (w = (y = R(this, ht).config).onSettled) == null || w.call(y, this.state.data, f, this)), this.scheduleGc()
            };
            return K(this, Ie, xx({
                initialPromise: n == null ? void 0 : n.initialPromise,
                fn: a.fetchFn,
                abort: r.abort.bind(r),
                onSuccess: f => {
                    var h, x, y, w;
                    if (f === void 0) {
                        l(new Error(`${this.queryHash} data is undefined`));
                        return
                    }
                    try {
                        this.setData(f)
                    } catch (m) {
                        l(m);
                        return
                    }(x = (h = R(this, ht).config).onSuccess) == null || x.call(h, f, this), (w = (y = R(this, ht).config).onSettled) == null || w.call(y, f, this.state.error, this), this.scheduleGc()
                },
                onError: l,
                onFail: (f, h) => {
                    Le(this, Mt, sn).call(this, {
                        type: "failed",
                        failureCount: f,
                        error: h
                    })
                },
                onPause: () => {
                    Le(this, Mt, sn).call(this, {
                        type: "pause"
                    })
                },
                onContinue: () => {
                    Le(this, Mt, sn).call(this, {
                        type: "continue"
                    })
                },
                retry: a.options.retry,
                retryDelay: a.options.retryDelay,
                networkMode: a.options.networkMode,
                canRun: () => !0
            })), R(this, Ie).start()
        }
    }, As = new WeakMap, Pr = new WeakMap, ht = new WeakMap, kr = new WeakMap, Ie = new WeakMap, io = new WeakMap, Rr = new WeakMap, Mt = new WeakSet, sn = function(t) {
        const n = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        fetchFailureCount: t.failureCount,
                        fetchFailureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        fetchStatus: "paused"
                    };
                case "continue":
                    return { ...r,
                        fetchStatus: "fetching"
                    };
                case "fetch":
                    return { ...r,
                        ..._P(r.data, this.options),
                        fetchMeta: t.meta ? ? null
                    };
                case "success":
                    return K(this, Pr, void 0), { ...r,
                        data: t.data,
                        dataUpdateCount: r.dataUpdateCount + 1,
                        dataUpdatedAt: t.dataUpdatedAt ? ? Date.now(),
                        error: null,
                        isInvalidated: !1,
                        status: "success",
                        ...!t.manual && {
                            fetchStatus: "idle",
                            fetchFailureCount: 0,
                            fetchFailureReason: null
                        }
                    };
                case "error":
                    const s = t.error;
                    return wu(s) && s.revert && R(this, Pr) ? { ...R(this, Pr),
                        fetchStatus: "idle"
                    } : { ...r,
                        error: s,
                        errorUpdateCount: r.errorUpdateCount + 1,
                        errorUpdatedAt: Date.now(),
                        fetchFailureCount: r.fetchFailureCount + 1,
                        fetchFailureReason: s,
                        fetchStatus: "idle",
                        status: "error"
                    };
                case "invalidate":
                    return { ...r,
                        isInvalidated: !0
                    };
                case "setState":
                    return { ...r,
                        ...t.state
                    }
            }
        };
        this.state = n(this.state), Ue.batch(() => {
            this.observers.forEach(r => {
                r.onQueryUpdate()
            }), R(this, ht).notify({
                query: this,
                type: "updated",
                action: t
            })
        })
    }, Mg);

function _P(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: yx(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}

function LP(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
        n = t !== void 0,
        r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ? ? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Ht, _g, DP = (_g = class extends Pl {
        constructor(t = {}) {
            super();
            ee(this, Ht);
            this.config = t, K(this, Ht, new Map)
        }
        build(t, n, r) {
            const s = n.queryKey,
                i = n.queryHash ? ? Pf(s, n);
            let o = this.get(i);
            return o || (o = new MP({
                client: t,
                queryKey: s,
                queryHash: i,
                options: t.defaultQueryOptions(n),
                state: r,
                defaultOptions: t.getQueryDefaults(s)
            }), this.add(o)), o
        }
        add(t) {
            R(this, Ht).has(t.queryHash) || (R(this, Ht).set(t.queryHash, t), this.notify({
                type: "added",
                query: t
            }))
        }
        remove(t) {
            const n = R(this, Ht).get(t.queryHash);
            n && (t.destroy(), n === t && R(this, Ht).delete(t.queryHash), this.notify({
                type: "removed",
                query: t
            }))
        }
        clear() {
            Ue.batch(() => {
                this.getAll().forEach(t => {
                    this.remove(t)
                })
            })
        }
        get(t) {
            return R(this, Ht).get(t)
        }
        getAll() {
            return [...R(this, Ht).values()]
        }
        find(t) {
            const n = {
                exact: !0,
                ...t
            };
            return this.getAll().find(r => Qp(n, r))
        }
        findAll(t = {}) {
            const n = this.getAll();
            return Object.keys(t).length > 0 ? n.filter(r => Qp(t, r)) : n
        }
        notify(t) {
            Ue.batch(() => {
                this.listeners.forEach(n => {
                    n(t)
                })
            })
        }
        onFocus() {
            Ue.batch(() => {
                this.getAll().forEach(t => {
                    t.onFocus()
                })
            })
        }
        onOnline() {
            Ue.batch(() => {
                this.getAll().forEach(t => {
                    t.onOnline()
                })
            })
        }
    }, Ht = new WeakMap, _g),
    Kt, $e, Ar, Gt, An, Lg, OP = (Lg = class extends wx {
        constructor(t) {
            super();
            ee(this, Gt);
            ee(this, Kt);
            ee(this, $e);
            ee(this, Ar);
            this.mutationId = t.mutationId, K(this, $e, t.mutationCache), K(this, Kt, []), this.state = t.state || IP(), this.setOptions(t.options), this.scheduleGc()
        }
        setOptions(t) {
            this.options = t, this.updateGcTime(this.options.gcTime)
        }
        get meta() {
            return this.options.meta
        }
        addObserver(t) {
            R(this, Kt).includes(t) || (R(this, Kt).push(t), this.clearGcTimeout(), R(this, $e).notify({
                type: "observerAdded",
                mutation: this,
                observer: t
            }))
        }
        removeObserver(t) {
            K(this, Kt, R(this, Kt).filter(n => n !== t)), this.scheduleGc(), R(this, $e).notify({
                type: "observerRemoved",
                mutation: this,
                observer: t
            })
        }
        optionalRemove() {
            R(this, Kt).length || (this.state.status === "pending" ? this.scheduleGc() : R(this, $e).remove(this))
        }
        continue () {
            var t;
            return ((t = R(this, Ar)) == null ? void 0 : t.continue()) ? ? this.execute(this.state.variables)
        }
        async execute(t) {
            var i, o, a, l, u, c, d, f, h, x, y, w, m, g, v, b, C, E, T, P;
            const n = () => {
                Le(this, Gt, An).call(this, {
                    type: "continue"
                })
            };
            K(this, Ar, xx({
                fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
                onFail: (j, N) => {
                    Le(this, Gt, An).call(this, {
                        type: "failed",
                        failureCount: j,
                        error: N
                    })
                },
                onPause: () => {
                    Le(this, Gt, An).call(this, {
                        type: "pause"
                    })
                },
                onContinue: n,
                retry: this.options.retry ? ? 0,
                retryDelay: this.options.retryDelay,
                networkMode: this.options.networkMode,
                canRun: () => R(this, $e).canRun(this)
            }));
            const r = this.state.status === "pending",
                s = !R(this, Ar).canStart();
            try {
                if (r) n();
                else {
                    Le(this, Gt, An).call(this, {
                        type: "pending",
                        variables: t,
                        isPaused: s
                    }), await ((o = (i = R(this, $e).config).onMutate) == null ? void 0 : o.call(i, t, this));
                    const N = await ((l = (a = this.options).onMutate) == null ? void 0 : l.call(a, t));
                    N !== this.state.context && Le(this, Gt, An).call(this, {
                        type: "pending",
                        context: N,
                        variables: t,
                        isPaused: s
                    })
                }
                const j = await R(this, Ar).start();
                return await ((c = (u = R(this, $e).config).onSuccess) == null ? void 0 : c.call(u, j, t, this.state.context, this)), await ((f = (d = this.options).onSuccess) == null ? void 0 : f.call(d, j, t, this.state.context)), await ((x = (h = R(this, $e).config).onSettled) == null ? void 0 : x.call(h, j, null, this.state.variables, this.state.context, this)), await ((w = (y = this.options).onSettled) == null ? void 0 : w.call(y, j, null, t, this.state.context)), Le(this, Gt, An).call(this, {
                    type: "success",
                    data: j
                }), j
            } catch (j) {
                try {
                    throw await ((g = (m = R(this, $e).config).onError) == null ? void 0 : g.call(m, j, t, this.state.context, this)), await ((b = (v = this.options).onError) == null ? void 0 : b.call(v, j, t, this.state.context)), await ((E = (C = R(this, $e).config).onSettled) == null ? void 0 : E.call(C, void 0, j, this.state.variables, this.state.context, this)), await ((P = (T = this.options).onSettled) == null ? void 0 : P.call(T, void 0, j, t, this.state.context)), j
                } finally {
                    Le(this, Gt, An).call(this, {
                        type: "error",
                        error: j
                    })
                }
            } finally {
                R(this, $e).runNext(this)
            }
        }
    }, Kt = new WeakMap, $e = new WeakMap, Ar = new WeakMap, Gt = new WeakSet, An = function(t) {
        const n = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        failureCount: t.failureCount,
                        failureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        isPaused: !0
                    };
                case "continue":
                    return { ...r,
                        isPaused: !1
                    };
                case "pending":
                    return { ...r,
                        context: t.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: t.isPaused,
                        status: "pending",
                        variables: t.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return { ...r,
                        data: t.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: !1
                    };
                case "error":
                    return { ...r,
                        data: void 0,
                        error: t.error,
                        failureCount: r.failureCount + 1,
                        failureReason: t.error,
                        isPaused: !1,
                        status: "error"
                    }
            }
        };
        this.state = n(this.state), Ue.batch(() => {
            R(this, Kt).forEach(r => {
                r.onMutationUpdate(t)
            }), R(this, $e).notify({
                mutation: this,
                type: "updated",
                action: t
            })
        })
    }, Lg);

function IP() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var ln, _t, oo, Dg, VP = (Dg = class extends Pl {
    constructor(t = {}) {
        super();
        ee(this, ln);
        ee(this, _t);
        ee(this, oo);
        this.config = t, K(this, ln, new Set), K(this, _t, new Map), K(this, oo, 0)
    }
    build(t, n, r) {
        const s = new OP({
            mutationCache: this,
            mutationId: ++Co(this, oo)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(s), s
    }
    add(t) {
        R(this, ln).add(t);
        const n = Ho(t);
        if (typeof n == "string") {
            const r = R(this, _t).get(n);
            r ? r.push(t) : R(this, _t).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (R(this, ln).delete(t)) {
            const n = Ho(t);
            if (typeof n == "string") {
                const r = R(this, _t).get(n);
                if (r)
                    if (r.length > 1) {
                        const s = r.indexOf(t);
                        s !== -1 && r.splice(s, 1)
                    } else r[0] === t && R(this, _t).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = Ho(t);
        if (typeof n == "string") {
            const r = R(this, _t).get(n),
                s = r == null ? void 0 : r.find(i => i.state.status === "pending");
            return !s || s === t
        } else return !0
    }
    runNext(t) {
        var r;
        const n = Ho(t);
        if (typeof n == "string") {
            const s = (r = R(this, _t).get(n)) == null ? void 0 : r.find(i => i !== t && i.state.isPaused);
            return (s == null ? void 0 : s.continue()) ? ? Promise.resolve()
        } else return Promise.resolve()
    }
    clear() {
        Ue.batch(() => {
            R(this, ln).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }), R(this, ln).clear(), R(this, _t).clear()
        })
    }
    getAll() {
        return Array.from(R(this, ln))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Xp(n, r))
    }
    findAll(t = {}) {
        return this.getAll().filter(n => Xp(t, n))
    }
    notify(t) {
        Ue.batch(() => {
            this.listeners.forEach(n => {
                n(t)
            })
        })
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Ue.batch(() => Promise.all(t.map(n => n.continue().catch(Nt))))
    }
}, ln = new WeakMap, _t = new WeakMap, oo = new WeakMap, Dg);

function Ho(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}

function Jp(e) {
    return {
        onFetch: (t, n) => {
            var c, d, f, h, x;
            const r = t.options,
                s = (f = (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : f.direction,
                i = ((h = t.state.data) == null ? void 0 : h.pages) || [],
                o = ((x = t.state.data) == null ? void 0 : x.pageParams) || [];
            let a = {
                    pages: [],
                    pageParams: []
                },
                l = 0;
            const u = async () => {
                let y = !1;
                const w = v => {
                        Object.defineProperty(v, "signal", {
                            enumerable: !0,
                            get: () => (t.signal.aborted ? y = !0 : t.signal.addEventListener("abort", () => {
                                y = !0
                            }), t.signal)
                        })
                    },
                    m = mx(t.options, t.fetchOptions),
                    g = async (v, b, C) => {
                        if (y) return Promise.reject();
                        if (b == null && v.pages.length) return Promise.resolve(v);
                        const T = (() => {
                                const z = {
                                    client: t.client,
                                    queryKey: t.queryKey,
                                    pageParam: b,
                                    direction: C ? "backward" : "forward",
                                    meta: t.options.meta
                                };
                                return w(z), z
                            })(),
                            P = await m(T),
                            {
                                maxPages: j
                            } = t.options,
                            N = C ? TP : EP;
                        return {
                            pages: N(v.pages, P, j),
                            pageParams: N(v.pageParams, b, j)
                        }
                    };
                if (s && i.length) {
                    const v = s === "backward",
                        b = v ? FP : em,
                        C = {
                            pages: i,
                            pageParams: o
                        },
                        E = b(r, C);
                    a = await g(C, E, v)
                } else {
                    const v = e ? ? i.length;
                    do {
                        const b = l === 0 ? o[0] ? ? r.initialPageParam : em(r, a);
                        if (l > 0 && b == null) break;
                        a = await g(a, b), l++
                    } while (l < v)
                }
                return a
            };
            t.options.persister ? t.fetchFn = () => {
                var y, w;
                return (w = (y = t.options).persister) == null ? void 0 : w.call(y, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            } : t.fetchFn = u
        }
    }
}

function em(e, {
    pages: t,
    pageParams: n
}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}

function FP(e, {
    pages: t,
    pageParams: n
}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var ge, Vn, Fn, js, Ns, zn, Ms, _s, Og, zP = (Og = class {
        constructor(e = {}) {
            ee(this, ge);
            ee(this, Vn);
            ee(this, Fn);
            ee(this, js);
            ee(this, Ns);
            ee(this, zn);
            ee(this, Ms);
            ee(this, _s);
            K(this, ge, e.queryCache || new DP), K(this, Vn, e.mutationCache || new VP), K(this, Fn, e.defaultOptions || {}), K(this, js, new Map), K(this, Ns, new Map), K(this, zn, 0)
        }
        mount() {
            Co(this, zn)._++, R(this, zn) === 1 && (K(this, Ms, gx.subscribe(async e => {
                e && (await this.resumePausedMutations(), R(this, ge).onFocus())
            })), K(this, _s, Ha.subscribe(async e => {
                e && (await this.resumePausedMutations(), R(this, ge).onOnline())
            })))
        }
        unmount() {
            var e, t;
            Co(this, zn)._--, R(this, zn) === 0 && ((e = R(this, Ms)) == null || e.call(this), K(this, Ms, void 0), (t = R(this, _s)) == null || t.call(this), K(this, _s, void 0))
        }
        isFetching(e) {
            return R(this, ge).findAll({ ...e,
                fetchStatus: "fetching"
            }).length
        }
        isMutating(e) {
            return R(this, Vn).findAll({ ...e,
                status: "pending"
            }).length
        }
        getQueryData(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = R(this, ge).get(t.queryHash)) == null ? void 0 : n.state.data
        }
        ensureQueryData(e) {
            const t = this.defaultQueryOptions(e),
                n = R(this, ge).build(this, t),
                r = n.state.data;
            return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime($c(t.staleTime, n)) && this.prefetchQuery(t), Promise.resolve(r))
        }
        getQueriesData(e) {
            return R(this, ge).findAll(e).map(({
                queryKey: t,
                state: n
            }) => {
                const r = n.data;
                return [t, r]
            })
        }
        setQueryData(e, t, n) {
            const r = this.defaultQueryOptions({
                    queryKey: e
                }),
                s = R(this, ge).get(r.queryHash),
                i = s == null ? void 0 : s.state.data,
                o = vP(t, i);
            if (o !== void 0) return R(this, ge).build(this, r).setData(o, { ...n,
                manual: !0
            })
        }
        setQueriesData(e, t, n) {
            return Ue.batch(() => R(this, ge).findAll(e).map(({
                queryKey: r
            }) => [r, this.setQueryData(r, t, n)]))
        }
        getQueryState(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = R(this, ge).get(t.queryHash)) == null ? void 0 : n.state
        }
        removeQueries(e) {
            const t = R(this, ge);
            Ue.batch(() => {
                t.findAll(e).forEach(n => {
                    t.remove(n)
                })
            })
        }
        resetQueries(e, t) {
            const n = R(this, ge);
            return Ue.batch(() => (n.findAll(e).forEach(r => {
                r.reset()
            }), this.refetchQueries({
                type: "active",
                ...e
            }, t)))
        }
        cancelQueries(e, t = {}) {
            const n = {
                    revert: !0,
                    ...t
                },
                r = Ue.batch(() => R(this, ge).findAll(e).map(s => s.cancel(n)));
            return Promise.all(r).then(Nt).catch(Nt)
        }
        invalidateQueries(e, t = {}) {
            return Ue.batch(() => (R(this, ge).findAll(e).forEach(n => {
                n.invalidate()
            }), (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({ ...e,
                type: (e == null ? void 0 : e.refetchType) ? ? (e == null ? void 0 : e.type) ? ? "active"
            }, t)))
        }
        refetchQueries(e, t = {}) {
            const n = { ...t,
                    cancelRefetch: t.cancelRefetch ? ? !0
                },
                r = Ue.batch(() => R(this, ge).findAll(e).filter(s => !s.isDisabled() && !s.isStatic()).map(s => {
                    let i = s.fetch(void 0, n);
                    return n.throwOnError || (i = i.catch(Nt)), s.state.fetchStatus === "paused" ? Promise.resolve() : i
                }));
            return Promise.all(r).then(Nt)
        }
        fetchQuery(e) {
            const t = this.defaultQueryOptions(e);
            t.retry === void 0 && (t.retry = !1);
            const n = R(this, ge).build(this, t);
            return n.isStaleByTime($c(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
        }
        prefetchQuery(e) {
            return this.fetchQuery(e).then(Nt).catch(Nt)
        }
        fetchInfiniteQuery(e) {
            return e.behavior = Jp(e.pages), this.fetchQuery(e)
        }
        prefetchInfiniteQuery(e) {
            return this.fetchInfiniteQuery(e).then(Nt).catch(Nt)
        }
        ensureInfiniteQueryData(e) {
            return e.behavior = Jp(e.pages), this.ensureQueryData(e)
        }
        resumePausedMutations() {
            return Ha.isOnline() ? R(this, Vn).resumePausedMutations() : Promise.resolve()
        }
        getQueryCache() {
            return R(this, ge)
        }
        getMutationCache() {
            return R(this, Vn)
        }
        getDefaultOptions() {
            return R(this, Fn)
        }
        setDefaultOptions(e) {
            K(this, Fn, e)
        }
        setQueryDefaults(e, t) {
            R(this, js).set(Zi(e), {
                queryKey: e,
                defaultOptions: t
            })
        }
        getQueryDefaults(e) {
            const t = [...R(this, js).values()],
                n = {};
            return t.forEach(r => {
                Ji(e, r.queryKey) && Object.assign(n, r.defaultOptions)
            }), n
        }
        setMutationDefaults(e, t) {
            R(this, Ns).set(Zi(e), {
                mutationKey: e,
                defaultOptions: t
            })
        }
        getMutationDefaults(e) {
            const t = [...R(this, Ns).values()],
                n = {};
            return t.forEach(r => {
                Ji(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
            }), n
        }
        defaultQueryOptions(e) {
            if (e._defaulted) return e;
            const t = { ...R(this, Fn).queries,
                ...this.getQueryDefaults(e.queryKey),
                ...e,
                _defaulted: !0
            };
            return t.queryHash || (t.queryHash = Pf(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === kf && (t.enabled = !1), t
        }
        defaultMutationOptions(e) {
            return e != null && e._defaulted ? e : { ...R(this, Fn).mutations,
                ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
                ...e,
                _defaulted: !0
            }
        }
        clear() {
            R(this, ge).clear(), R(this, Vn).clear()
        }
    }, ge = new WeakMap, Vn = new WeakMap, Fn = new WeakMap, js = new WeakMap, Ns = new WeakMap, zn = new WeakMap, Ms = new WeakMap, _s = new WeakMap, Og),
    $P = S.createContext(void 0),
    BP = ({
        client: e,
        children: t
    }) => (S.useEffect(() => (e.mount(), () => {
        e.unmount()
    }), [e]), p.jsx($P.Provider, {
        value: e,
        children: t
    }));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ka() {
    return Ka = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, Ka.apply(this, arguments)
}
var Un;
(function(e) {
    e.Pop = "POP", e.Push = "PUSH", e.Replace = "REPLACE"
})(Un || (Un = {}));
const tm = "popstate";

function UP(e) {
    e === void 0 && (e = {});

    function t(r, s) {
        let {
            pathname: i,
            search: o,
            hash: a
        } = r.location;
        return Uc("", {
            pathname: i,
            search: o,
            hash: a
        }, s.state && s.state.usr || null, s.state && s.state.key || "default")
    }

    function n(r, s) {
        return typeof s == "string" ? s : bx(s)
    }
    return HP(t, n, null, e)
}

function nt(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function Sx(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}

function WP() {
    return Math.random().toString(36).substr(2, 8)
}

function nm(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}

function Uc(e, t, n, r) {
    return n === void 0 && (n = null), Ka({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? Rl(t) : t, {
        state: n,
        key: t && t.key || r || WP()
    })
}

function bx(e) {
    let {
        pathname: t = "/",
        search: n = "",
        hash: r = ""
    } = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n), r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r), t
}

function Rl(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r), e = e.substr(0, r)), e && (t.pathname = e)
    }
    return t
}

function HP(e, t, n, r) {
    r === void 0 && (r = {});
    let {
        window: s = document.defaultView,
        v5Compat: i = !1
    } = r, o = s.history, a = Un.Pop, l = null, u = c();
    u == null && (u = 0, o.replaceState(Ka({}, o.state, {
        idx: u
    }), ""));

    function c() {
        return (o.state || {
            idx: null
        }).idx
    }

    function d() {
        a = Un.Pop;
        let w = c(),
            m = w == null ? null : w - u;
        u = w, l && l({
            action: a,
            location: y.location,
            delta: m
        })
    }

    function f(w, m) {
        a = Un.Push;
        let g = Uc(y.location, w, m);
        u = c() + 1;
        let v = nm(g, u),
            b = y.createHref(g);
        try {
            o.pushState(v, "", b)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError") throw C;
            s.location.assign(b)
        }
        i && l && l({
            action: a,
            location: y.location,
            delta: 1
        })
    }

    function h(w, m) {
        a = Un.Replace;
        let g = Uc(y.location, w, m);
        u = c();
        let v = nm(g, u),
            b = y.createHref(g);
        o.replaceState(v, "", b), i && l && l({
            action: a,
            location: y.location,
            delta: 0
        })
    }

    function x(w) {
        let m = s.location.origin !== "null" ? s.location.origin : s.location.href,
            g = typeof w == "string" ? w : bx(w);
        return g = g.replace(/ $/, "%20"), nt(m, "No window.location.(origin|href) available to create URL for href: " + g), new URL(g, m)
    }
    let y = {
        get action() {
            return a
        },
        get location() {
            return e(s, o)
        },
        listen(w) {
            if (l) throw new Error("A history only accepts one active listener");
            return s.addEventListener(tm, d), l = w, () => {
                s.removeEventListener(tm, d), l = null
            }
        },
        createHref(w) {
            return t(s, w)
        },
        createURL: x,
        encodeLocation(w) {
            let m = x(w);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: f,
        replace: h,
        go(w) {
            return o.go(w)
        }
    };
    return y
}
var rm;
(function(e) {
    e.data = "data", e.deferred = "deferred", e.redirect = "redirect", e.error = "error"
})(rm || (rm = {}));

function KP(e, t, n) {
    return n === void 0 && (n = "/"), GP(e, t, n, !1)
}

function GP(e, t, n, r) {
    let s = typeof t == "string" ? Rl(t) : t,
        i = Tx(s.pathname || "/", n);
    if (i == null) return null;
    let o = Cx(e);
    YP(o);
    let a = null;
    for (let l = 0; a == null && l < o.length; ++l) {
        let u = ik(i);
        a = rk(o[l], u, r)
    }
    return a
}

function Cx(e, t, n, r) {
    t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
    let s = (i, o, a) => {
        let l = {
            relativePath: a === void 0 ? i.path || "" : a,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: o,
            route: i
        };
        l.relativePath.startsWith("/") && (nt(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."), l.relativePath = l.relativePath.slice(r.length));
        let u = Es([r, l.relativePath]),
            c = n.concat(l);
        i.children && i.children.length > 0 && (nt(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')), Cx(i.children, t, c, u)), !(i.path == null && !i.index) && t.push({
            path: u,
            score: tk(u, i.index),
            routesMeta: c
        })
    };
    return e.forEach((i, o) => {
        var a;
        if (i.path === "" || !((a = i.path) != null && a.includes("?"))) s(i, o);
        else
            for (let l of Ex(i.path)) s(i, o, l)
    }), t
}

function Ex(e) {
    let t = e.split("/");
    if (t.length === 0) return [];
    let [n, ...r] = t, s = n.endsWith("?"), i = n.replace(/\?$/, "");
    if (r.length === 0) return s ? [i, ""] : [i];
    let o = Ex(r.join("/")),
        a = [];
    return a.push(...o.map(l => l === "" ? i : [i, l].join("/"))), s && a.push(...o), a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}

function YP(e) {
    e.sort((t, n) => t.score !== n.score ? n.score - t.score : nk(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const QP = /^:[\w-]+$/,
    XP = 3,
    qP = 2,
    ZP = 1,
    JP = 10,
    ek = -2,
    sm = e => e === "*";

function tk(e, t) {
    let n = e.split("/"),
        r = n.length;
    return n.some(sm) && (r += ek), t && (r += qP), n.filter(s => !sm(s)).reduce((s, i) => s + (QP.test(i) ? XP : i === "" ? ZP : JP), r)
}

function nk(e, t) {
    return e.length === t.length && e.slice(0, -1).every((r, s) => r === t[s]) ? e[e.length - 1] - t[t.length - 1] : 0
}

function rk(e, t, n) {
    let {
        routesMeta: r
    } = e, s = {}, i = "/", o = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a],
            u = a === r.length - 1,
            c = i === "/" ? t : t.slice(i.length) || "/",
            d = im({
                path: l.relativePath,
                caseSensitive: l.caseSensitive,
                end: u
            }, c),
            f = l.route;
        if (!d && u && n && !r[r.length - 1].route.index && (d = im({
                path: l.relativePath,
                caseSensitive: l.caseSensitive,
                end: !1
            }, c)), !d) return null;
        Object.assign(s, d.params), o.push({
            params: s,
            pathname: Es([i, d.pathname]),
            pathnameBase: ok(Es([i, d.pathnameBase])),
            route: f
        }), d.pathnameBase !== "/" && (i = Es([i, d.pathnameBase]))
    }
    return o
}

function im(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let [n, r] = sk(e.path, e.caseSensitive, e.end), s = t.match(n);
    if (!s) return null;
    let i = s[0],
        o = i.replace(/(.)\/+$/, "$1"),
        a = s.slice(1);
    return {
        params: r.reduce((u, c, d) => {
            let {
                paramName: f,
                isOptional: h
            } = c;
            if (f === "*") {
                let y = a[d] || "";
                o = i.slice(0, i.length - y.length).replace(/(.)\/+$/, "$1")
            }
            const x = a[d];
            return h && !x ? u[f] = void 0 : u[f] = (x || "").replace(/%2F/g, "/"), u
        }, {}),
        pathname: i,
        pathnameBase: o,
        pattern: e
    }
}

function sk(e, t, n) {
    t === void 0 && (t = !1), n === void 0 && (n = !0), Sx(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = [],
        s = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, a, l) => (r.push({
            paramName: a,
            isOptional: l != null
        }), l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }), s += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? s += "\\/*$" : e !== "" && e !== "/" && (s += "(?:(?=\\/|$))"), [new RegExp(s, t ? void 0 : "i"), r]
}

function ik(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Sx(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")), e
    }
}

function Tx(e, t) {
    if (t === "/") return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length,
        r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const Es = e => e.join("/").replace(/\/\/+/g, "/"),
    ok = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");

function ak(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
const Px = ["post", "put", "patch", "delete"];
new Set(Px);
const lk = ["get", ...Px];
new Set(lk);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ga() {
    return Ga = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, Ga.apply(this, arguments)
}
const uk = S.createContext(null),
    ck = S.createContext(null),
    kx = S.createContext(null),
    Al = S.createContext(null),
    jl = S.createContext({
        outlet: null,
        matches: [],
        isDataRoute: !1
    }),
    Rx = S.createContext(null);

function Rf() {
    return S.useContext(Al) != null
}

function Ax() {
    return Rf() || nt(!1), S.useContext(Al).location
}

function dk(e, t) {
    return fk(e, t)
}

function fk(e, t, n, r) {
    Rf() || nt(!1);
    let {
        navigator: s
    } = S.useContext(kx), {
        matches: i
    } = S.useContext(jl), o = i[i.length - 1], a = o ? o.params : {};
    o && o.pathname;
    let l = o ? o.pathnameBase : "/";
    o && o.route;
    let u = Ax(),
        c;
    if (t) {
        var d;
        let w = typeof t == "string" ? Rl(t) : t;
        l === "/" || (d = w.pathname) != null && d.startsWith(l) || nt(!1), c = w
    } else c = u;
    let f = c.pathname || "/",
        h = f;
    if (l !== "/") {
        let w = l.replace(/^\//, "").split("/");
        h = "/" + f.replace(/^\//, "").split("/").slice(w.length).join("/")
    }
    let x = KP(e, {
            pathname: h
        }),
        y = yk(x && x.map(w => Object.assign({}, w, {
            params: Object.assign({}, a, w.params),
            pathname: Es([l, s.encodeLocation ? s.encodeLocation(w.pathname).pathname : w.pathname]),
            pathnameBase: w.pathnameBase === "/" ? l : Es([l, s.encodeLocation ? s.encodeLocation(w.pathnameBase).pathname : w.pathnameBase])
        })), i, n, r);
    return t && y ? S.createElement(Al.Provider, {
        value: {
            location: Ga({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: Un.Pop
        }
    }, y) : y
}

function hk() {
    let e = Sk(),
        t = ak(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e),
        n = e instanceof Error ? e.stack : null,
        s = {
            padding: "0.5rem",
            backgroundColor: "rgba(200,200,200, 0.5)"
        };
    return S.createElement(S.Fragment, null, S.createElement("h2", null, "Unexpected Application Error!"), S.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? S.createElement("pre", {
        style: s
    }, n) : null, null)
}
const pk = S.createElement(hk, null);
class mk extends S.Component {
    constructor(t) {
        super(t), this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? S.createElement(jl.Provider, {
            value: this.props.routeContext
        }, S.createElement(Rx.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}

function gk(e) {
    let {
        routeContext: t,
        match: n,
        children: r
    } = e, s = S.useContext(uk);
    return s && s.static && s.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (s.staticContext._deepestRenderedBoundaryId = n.route.id), S.createElement(jl.Provider, {
        value: t
    }, r)
}

function yk(e, t, n, r) {
    var s;
    if (t === void 0 && (t = []), n === void 0 && (n = null), r === void 0 && (r = null), e == null) {
        var i;
        if (!n) return null;
        if (n.errors) e = n.matches;
        else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0) e = n.matches;
        else return null
    }
    let o = e,
        a = (s = n) == null ? void 0 : s.errors;
    if (a != null) {
        let c = o.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        c >= 0 || nt(!1), o = o.slice(0, Math.min(o.length, c + 1))
    }
    let l = !1,
        u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < o.length; c++) {
            let d = o[c];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = c), d.route.id) {
                let {
                    loaderData: f,
                    errors: h
                } = n, x = d.route.loader && f[d.route.id] === void 0 && (!h || h[d.route.id] === void 0);
                if (d.route.lazy || x) {
                    l = !0, u >= 0 ? o = o.slice(0, u + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight((c, d, f) => {
        let h, x = !1,
            y = null,
            w = null;
        n && (h = a && d.route.id ? a[d.route.id] : void 0, y = d.route.errorElement || pk, l && (u < 0 && f === 0 ? (x = !0, w = null) : u === f && (x = !0, w = d.route.hydrateFallbackElement || null)));
        let m = t.concat(o.slice(0, f + 1)),
            g = () => {
                let v;
                return h ? v = y : x ? v = w : d.route.Component ? v = S.createElement(d.route.Component, null) : d.route.element ? v = d.route.element : v = c, S.createElement(gk, {
                    match: d,
                    routeContext: {
                        outlet: c,
                        matches: m,
                        isDataRoute: n != null
                    },
                    children: v
                })
            };
        return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? S.createElement(mk, {
            location: n.location,
            revalidation: n.revalidation,
            component: y,
            error: h,
            children: g(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : g()
    }, null)
}
var Wc = function(e) {
    return e.UseBlocker = "useBlocker", e.UseLoaderData = "useLoaderData", e.UseActionData = "useActionData", e.UseRouteError = "useRouteError", e.UseNavigation = "useNavigation", e.UseRouteLoaderData = "useRouteLoaderData", e.UseMatches = "useMatches", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e.UseRouteId = "useRouteId", e
}(Wc || {});

function vk(e) {
    let t = S.useContext(ck);
    return t || nt(!1), t
}

function xk(e) {
    let t = S.useContext(jl);
    return t || nt(!1), t
}

function wk(e) {
    let t = xk(),
        n = t.matches[t.matches.length - 1];
    return n.route.id || nt(!1), n.route.id
}

function Sk() {
    var e;
    let t = S.useContext(Rx),
        n = vk(Wc.UseRouteError),
        r = wk(Wc.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}

function bk(e, t) {
    e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath
}

function Hc(e) {
    nt(!1)
}

function Ck(e) {
    let {
        basename: t = "/",
        children: n = null,
        location: r,
        navigationType: s = Un.Pop,
        navigator: i,
        static: o = !1,
        future: a
    } = e;
    Rf() && nt(!1);
    let l = t.replace(/^\/*/, "/"),
        u = S.useMemo(() => ({
            basename: l,
            navigator: i,
            static: o,
            future: Ga({
                v7_relativeSplatPath: !1
            }, a)
        }), [l, a, i, o]);
    typeof r == "string" && (r = Rl(r));
    let {
        pathname: c = "/",
        search: d = "",
        hash: f = "",
        state: h = null,
        key: x = "default"
    } = r, y = S.useMemo(() => {
        let w = Tx(c, l);
        return w == null ? null : {
            location: {
                pathname: w,
                search: d,
                hash: f,
                state: h,
                key: x
            },
            navigationType: s
        }
    }, [l, c, d, f, h, x, s]);
    return y == null ? null : S.createElement(kx.Provider, {
        value: u
    }, S.createElement(Al.Provider, {
        children: n,
        value: y
    }))
}

function Ek(e) {
    let {
        children: t,
        location: n
    } = e;
    return dk(Kc(t), n)
}
new Promise(() => {});

function Kc(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return S.Children.forEach(e, (r, s) => {
        if (!S.isValidElement(r)) return;
        let i = [...t, s];
        if (r.type === S.Fragment) {
            n.push.apply(n, Kc(r.props.children, i));
            return
        }
        r.type !== Hc && nt(!1), !r.props.index || !r.props.children || nt(!1);
        let o = {
            id: r.props.id || i.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (o.children = Kc(r.props.children, i)), n.push(o)
    }), n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const Tk = "6";
try {
    window.__reactRouterVersion = Tk
} catch {}
const Pk = "startTransition",
    om = Yg[Pk];

function kk(e) {
    let {
        basename: t,
        children: n,
        future: r,
        window: s
    } = e, i = S.useRef();
    i.current == null && (i.current = UP({
        window: s,
        v5Compat: !0
    }));
    let o = i.current,
        [a, l] = S.useState({
            action: o.action,
            location: o.location
        }),
        {
            v7_startTransition: u
        } = r || {},
        c = S.useCallback(d => {
            u && om ? om(() => l(d)) : l(d)
        }, [l, u]);
    return S.useLayoutEffect(() => o.listen(c), [o, c]), S.useEffect(() => bk(r), [r]), S.createElement(Ck, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: o,
        future: r
    })
}
var am;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration", e.UseSubmit = "useSubmit", e.UseSubmitFetcher = "useSubmitFetcher", e.UseFetcher = "useFetcher", e.useViewTransitionState = "useViewTransitionState"
})(am || (am = {}));
var lm;
(function(e) {
    e.UseFetcher = "useFetcher", e.UseFetchers = "useFetchers", e.UseScrollRestoration = "useScrollRestoration"
})(lm || (lm = {}));
const Rk = "modulepreload",
    Ak = function(e) {
        return "/" + e
    },
    um = {},
    Qe = function(t, n, r) {
        let s = Promise.resolve();
        if (n && n.length > 0) {
            document.getElementsByTagName("link");
            const o = document.querySelector("meta[property=csp-nonce]"),
                a = (o == null ? void 0 : o.nonce) || (o == null ? void 0 : o.getAttribute("nonce"));
            s = Promise.allSettled(n.map(l => {
                if (l = Ak(l), l in um) return;
                um[l] = !0;
                const u = l.endsWith(".css"),
                    c = u ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${l}"]${c}`)) return;
                const d = document.createElement("link");
                if (d.rel = u ? "stylesheet" : Rk, u || (d.as = "script"), d.crossOrigin = "", d.href = l, a && d.setAttribute("nonce", a), document.head.appendChild(d), u) return new Promise((f, h) => {
                    d.addEventListener("load", f), d.addEventListener("error", () => h(new Error(`Unable to preload CSS for ${l}`)))
                })
            }))
        }

        function i(o) {
            const a = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (a.payload = o, window.dispatchEvent(a), !a.defaultPrevented) throw o
        }
        return s.then(o => {
            for (const a of o || []) a.status === "rejected" && i(a.reason);
            return t().catch(i)
        })
    },
    Af = S.createContext({});

function jf(e) {
    const t = S.useRef(null);
    return t.current === null && (t.current = e()), t.current
}
const jx = typeof window < "u",
    Nx = jx ? S.useLayoutEffect : S.useEffect,
    Nl = S.createContext(null);

function Nf(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}

function Ya(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const tn = (e, t, n) => n > t ? t : n < e ? e : n;
let Ml = () => {},
    Us = () => {};
const vn = {},
    Mx = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);

function _x(e) {
    return typeof e == "object" && e !== null
}
const Lx = e => /^0[^.\s]+$/u.test(e);

function Mf(e) {
    let t;
    return () => (t === void 0 && (t = e()), t)
}
const xt = e => e,
    jk = (e, t) => n => t(e(n)),
    go = (...e) => e.reduce(jk),
    eo = (e, t, n) => {
        const r = t - e;
        return r === 0 ? 1 : (n - e) / r
    };
class _f {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return Nf(this.subscriptions, t), () => Ya(this.subscriptions, t)
    }
    notify(t, n, r) {
        const s = this.subscriptions.length;
        if (s)
            if (s === 1) this.subscriptions[0](t, n, r);
            else
                for (let i = 0; i < s; i++) {
                    const o = this.subscriptions[i];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const wt = e => e * 1e3,
    yt = e => e / 1e3;

function Dx(e, t) {
    return t ? e * (1e3 / t) : 0
}
const Ox = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
    Nk = 1e-7,
    Mk = 12;

function _k(e, t, n, r, s) {
    let i, o, a = 0;
    do o = t + (n - t) / 2, i = Ox(o, r, s) - e, i > 0 ? n = o : t = o; while (Math.abs(i) > Nk && ++a < Mk);
    return o
}

function yo(e, t, n, r) {
    if (e === t && n === r) return xt;
    const s = i => _k(i, 0, 1, e, n);
    return i => i === 0 || i === 1 ? i : Ox(s(i), t, r)
}
const Ix = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
    Vx = e => t => 1 - e(1 - t),
    Fx = yo(.33, 1.53, .69, .99),
    Lf = Vx(Fx),
    zx = Ix(Lf),
    $x = e => (e *= 2) < 1 ? .5 * Lf(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))),
    Df = e => 1 - Math.sin(Math.acos(e)),
    Bx = Vx(Df),
    Ux = Ix(Df),
    Lk = yo(.42, 0, 1, 1),
    Dk = yo(0, 0, .58, 1),
    Wx = yo(.42, 0, .58, 1),
    Ok = e => Array.isArray(e) && typeof e[0] != "number",
    Hx = e => Array.isArray(e) && typeof e[0] == "number",
    cm = {
        linear: xt,
        easeIn: Lk,
        easeInOut: Wx,
        easeOut: Dk,
        circIn: Df,
        circInOut: Ux,
        circOut: Bx,
        backIn: Lf,
        backInOut: zx,
        backOut: Fx,
        anticipate: $x
    },
    Ik = e => typeof e == "string",
    dm = e => {
        if (Hx(e)) {
            Us(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
            const [t, n, r, s] = e;
            return yo(t, n, r, s)
        } else if (Ik(e)) return Us(cm[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), cm[e];
        return e
    },
    Ko = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"],
    fm = {
        value: null,
        addProjectionMetrics: null
    };

function Vk(e, t) {
    let n = new Set,
        r = new Set,
        s = !1,
        i = !1;
    const o = new WeakSet;
    let a = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        l = 0;

    function u(d) {
        o.has(d) && (c.schedule(d), e()), l++, d(a)
    }
    const c = {
        schedule: (d, f = !1, h = !1) => {
            const y = h && s ? n : r;
            return f && o.add(d), y.has(d) || y.add(d), d
        },
        cancel: d => {
            r.delete(d), o.delete(d)
        },
        process: d => {
            if (a = d, s) {
                i = !0;
                return
            }
            s = !0, [n, r] = [r, n], n.forEach(u), t && fm.value && fm.value.frameloop[t].push(l), l = 0, n.clear(), s = !1, i && (i = !1, c.process(d))
        }
    };
    return c
}
const Fk = 40;

function Kx(e, t) {
    let n = !1,
        r = !0;
    const s = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        i = () => n = !0,
        o = Ko.reduce((v, b) => (v[b] = Vk(i, t ? b : void 0), v), {}),
        {
            setup: a,
            read: l,
            resolveKeyframes: u,
            preUpdate: c,
            update: d,
            preRender: f,
            render: h,
            postRender: x
        } = o,
        y = () => {
            const v = vn.useManualTiming ? s.timestamp : performance.now();
            n = !1, vn.useManualTiming || (s.delta = r ? 1e3 / 60 : Math.max(Math.min(v - s.timestamp, Fk), 1)), s.timestamp = v, s.isProcessing = !0, a.process(s), l.process(s), u.process(s), c.process(s), d.process(s), f.process(s), h.process(s), x.process(s), s.isProcessing = !1, n && t && (r = !1, e(y))
        },
        w = () => {
            n = !0, r = !0, s.isProcessing || e(y)
        };
    return {
        schedule: Ko.reduce((v, b) => {
            const C = o[b];
            return v[b] = (E, T = !1, P = !1) => (n || w(), C.schedule(E, T, P)), v
        }, {}),
        cancel: v => {
            for (let b = 0; b < Ko.length; b++) o[Ko[b]].cancel(v)
        },
        state: s,
        steps: o
    }
}
const {
    schedule: ie,
    cancel: ir,
    state: je,
    steps: Su
} = Kx(typeof requestAnimationFrame < "u" ? requestAnimationFrame : xt, !0);
let da;

function zk() {
    da = void 0
}
const We = {
        now: () => (da === void 0 && We.set(je.isProcessing || vn.useManualTiming ? je.timestamp : performance.now()), da),
        set: e => {
            da = e, queueMicrotask(zk)
        }
    },
    Gx = e => t => typeof t == "string" && t.startsWith(e),
    Yx = Gx("--"),
    $k = Gx("var(--"),
    Of = e => $k(e) ? Bk.test(e.split("/*")[0].trim()) : !1,
    Bk = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;

function hm(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const qs = {
        test: e => typeof e == "number",
        parse: parseFloat,
        transform: e => e
    },
    to = { ...qs,
        transform: e => tn(0, 1, e)
    },
    Go = { ...qs,
        default: 1
    },
    Ai = e => Math.round(e * 1e5) / 1e5,
    If = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

function Uk(e) {
    return e == null
}
const Wk = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
    Vf = (e, t) => n => !!(typeof n == "string" && Wk.test(n) && n.startsWith(e) || t && !Uk(n) && Object.prototype.hasOwnProperty.call(n, t)),
    Qx = (e, t, n) => r => {
        if (typeof r != "string") return r;
        const [s, i, o, a] = r.match(If);
        return {
            [e]: parseFloat(s),
            [t]: parseFloat(i),
            [n]: parseFloat(o),
            alpha: a !== void 0 ? parseFloat(a) : 1
        }
    },
    Hk = e => tn(0, 255, e),
    bu = { ...qs,
        transform: e => Math.round(Hk(e))
    },
    br = {
        test: Vf("rgb", "red"),
        parse: Qx("red", "green", "blue"),
        transform: ({
            red: e,
            green: t,
            blue: n,
            alpha: r = 1
        }) => "rgba(" + bu.transform(e) + ", " + bu.transform(t) + ", " + bu.transform(n) + ", " + Ai(to.transform(r)) + ")"
    };

function Kk(e) {
    let t = "",
        n = "",
        r = "",
        s = "";
    return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), s = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), s = e.substring(4, 5), t += t, n += n, r += r, s += s), {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: s ? parseInt(s, 16) / 255 : 1
    }
}
const Gc = {
        test: Vf("#"),
        parse: Kk,
        transform: br.transform
    },
    vo = e => ({
        test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
        parse: parseFloat,
        transform: t => `${t}${e}`
    }),
    jn = vo("deg"),
    Jt = vo("%"),
    V = vo("px"),
    Gk = vo("vh"),
    Yk = vo("vw"),
    pm = { ...Jt,
        parse: e => Jt.parse(e) / 100,
        transform: e => Jt.transform(e * 100)
    },
    ds = {
        test: Vf("hsl", "hue"),
        parse: Qx("hue", "saturation", "lightness"),
        transform: ({
            hue: e,
            saturation: t,
            lightness: n,
            alpha: r = 1
        }) => "hsla(" + Math.round(e) + ", " + Jt.transform(Ai(t)) + ", " + Jt.transform(Ai(n)) + ", " + Ai(to.transform(r)) + ")"
    },
    Se = {
        test: e => br.test(e) || Gc.test(e) || ds.test(e),
        parse: e => br.test(e) ? br.parse(e) : ds.test(e) ? ds.parse(e) : Gc.parse(e),
        transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? br.transform(e) : ds.transform(e),
        getAnimatableNone: e => {
            const t = Se.parse(e);
            return t.alpha = 0, Se.transform(t)
        }
    },
    Qk = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

function Xk(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(If)) == null ? void 0 : t.length) || 0) + (((n = e.match(Qk)) == null ? void 0 : n.length) || 0) > 0
}
const Xx = "number",
    qx = "color",
    qk = "var",
    Zk = "var(",
    mm = "${}",
    Jk = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

function no(e) {
    const t = e.toString(),
        n = [],
        r = {
            color: [],
            number: [],
            var: []
        },
        s = [];
    let i = 0;
    const a = t.replace(Jk, l => (Se.test(l) ? (r.color.push(i), s.push(qx), n.push(Se.parse(l))) : l.startsWith(Zk) ? (r.var.push(i), s.push(qk), n.push(l)) : (r.number.push(i), s.push(Xx), n.push(parseFloat(l))), ++i, mm)).split(mm);
    return {
        values: n,
        split: a,
        indexes: r,
        types: s
    }
}

function Zx(e) {
    return no(e).values
}

function Jx(e) {
    const {
        split: t,
        types: n
    } = no(e), r = t.length;
    return s => {
        let i = "";
        for (let o = 0; o < r; o++)
            if (i += t[o], s[o] !== void 0) {
                const a = n[o];
                a === Xx ? i += Ai(s[o]) : a === qx ? i += Se.transform(s[o]) : i += s[o]
            }
        return i
    }
}
const e5 = e => typeof e == "number" ? 0 : Se.test(e) ? Se.getAnimatableNone(e) : e;

function t5(e) {
    const t = Zx(e);
    return Jx(e)(t.map(e5))
}
const or = {
    test: Xk,
    parse: Zx,
    createTransformer: Jx,
    getAnimatableNone: t5
};

function Cu(e, t, n) {
    return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}

function n5({
    hue: e,
    saturation: t,
    lightness: n,
    alpha: r
}) {
    e /= 360, t /= 100, n /= 100;
    let s = 0,
        i = 0,
        o = 0;
    if (!t) s = i = o = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t,
            l = 2 * n - a;
        s = Cu(l, a, e + 1 / 3), i = Cu(l, a, e), o = Cu(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(s * 255),
        green: Math.round(i * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}

function Qa(e, t) {
    return n => n > 0 ? t : e
}
const he = (e, t, n) => e + (t - e) * n,
    Eu = (e, t, n) => {
        const r = e * e,
            s = n * (t * t - r) + r;
        return s < 0 ? 0 : Math.sqrt(s)
    },
    r5 = [Gc, br, ds],
    s5 = e => r5.find(t => t.test(e));

function gm(e) {
    const t = s5(e);
    if (Ml(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !t) return !1;
    let n = t.parse(e);
    return t === ds && (n = n5(n)), n
}
const ym = (e, t) => {
        const n = gm(e),
            r = gm(t);
        if (!n || !r) return Qa(e, t);
        const s = { ...n
        };
        return i => (s.red = Eu(n.red, r.red, i), s.green = Eu(n.green, r.green, i), s.blue = Eu(n.blue, r.blue, i), s.alpha = he(n.alpha, r.alpha, i), br.transform(s))
    },
    Yc = new Set(["none", "hidden"]);

function i5(e, t) {
    return Yc.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}

function o5(e, t) {
    return n => he(e, t, n)
}

function Ff(e) {
    return typeof e == "number" ? o5 : typeof e == "string" ? Of(e) ? Qa : Se.test(e) ? ym : u5 : Array.isArray(e) ? e1 : typeof e == "object" ? Se.test(e) ? ym : a5 : Qa
}

function e1(e, t) {
    const n = [...e],
        r = n.length,
        s = e.map((i, o) => Ff(i)(i, t[o]));
    return i => {
        for (let o = 0; o < r; o++) n[o] = s[o](i);
        return n
    }
}

function a5(e, t) {
    const n = { ...e,
            ...t
        },
        r = {};
    for (const s in n) e[s] !== void 0 && t[s] !== void 0 && (r[s] = Ff(e[s])(e[s], t[s]));
    return s => {
        for (const i in r) n[i] = r[i](s);
        return n
    }
}

function l5(e, t) {
    const n = [],
        r = {
            color: 0,
            var: 0,
            number: 0
        };
    for (let s = 0; s < t.values.length; s++) {
        const i = t.types[s],
            o = e.indexes[i][r[i]],
            a = e.values[o] ? ? 0;
        n[s] = a, r[i]++
    }
    return n
}
const u5 = (e, t) => {
    const n = or.createTransformer(t),
        r = no(e),
        s = no(t);
    return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? Yc.has(e) && !s.values.length || Yc.has(t) && !r.values.length ? i5(e, t) : go(e1(l5(r, s), s.values), n) : (Ml(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Qa(e, t))
};

function t1(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? he(e, t, n) : Ff(e)(e, t)
}
const c5 = e => {
        const t = ({
            timestamp: n
        }) => e(n);
        return {
            start: (n = !0) => ie.update(t, n),
            stop: () => ir(t),
            now: () => je.isProcessing ? je.timestamp : We.now()
        }
    },
    n1 = (e, t, n = 10) => {
        let r = "";
        const s = Math.max(Math.round(t / n), 2);
        for (let i = 0; i < s; i++) r += Math.round(e(i / (s - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${r.substring(0,r.length-2)})`
    },
    Xa = 2e4;

function zf(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Xa;) t += n, r = e.next(t);
    return t >= Xa ? 1 / 0 : t
}

function d5(e, t = 100, n) {
    const r = n({ ...e,
            keyframes: [0, t]
        }),
        s = Math.min(zf(r), Xa);
    return {
        type: "keyframes",
        ease: i => r.next(s * i).value / t,
        duration: yt(s)
    }
}
const f5 = 5;

function r1(e, t, n) {
    const r = Math.max(t - f5, 0);
    return Dx(n - e(r), t - r)
}
const de = {
        stiffness: 100,
        damping: 10,
        mass: 1,
        velocity: 0,
        duration: 800,
        bounce: .3,
        visualDuration: .3,
        restSpeed: {
            granular: .01,
            default: 2
        },
        restDelta: {
            granular: .005,
            default: .5
        },
        minDuration: .01,
        maxDuration: 10,
        minDamping: .05,
        maxDamping: 1
    },
    Tu = .001;

function h5({
    duration: e = de.duration,
    bounce: t = de.bounce,
    velocity: n = de.velocity,
    mass: r = de.mass
}) {
    let s, i;
    Ml(e <= wt(de.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    let o = 1 - t;
    o = tn(de.minDamping, de.maxDamping, o), e = tn(de.minDuration, de.maxDuration, yt(e)), o < 1 ? (s = u => {
        const c = u * o,
            d = c * e,
            f = c - n,
            h = Qc(u, o),
            x = Math.exp(-d);
        return Tu - f / h * x
    }, i = u => {
        const d = u * o * e,
            f = d * n + n,
            h = Math.pow(o, 2) * Math.pow(u, 2) * e,
            x = Math.exp(-d),
            y = Qc(Math.pow(u, 2), o);
        return (-s(u) + Tu > 0 ? -1 : 1) * ((f - h) * x) / y
    }) : (s = u => {
        const c = Math.exp(-u * e),
            d = (u - n) * e + 1;
        return -Tu + c * d
    }, i = u => {
        const c = Math.exp(-u * e),
            d = (n - u) * (e * e);
        return c * d
    });
    const a = 5 / e,
        l = m5(s, i, a);
    if (e = wt(e), isNaN(l)) return {
        stiffness: de.stiffness,
        damping: de.damping,
        duration: e
    }; {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: o * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const p5 = 12;

function m5(e, t, n) {
    let r = n;
    for (let s = 1; s < p5; s++) r = r - e(r) / t(r);
    return r
}

function Qc(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const g5 = ["duration", "bounce"],
    y5 = ["stiffness", "damping", "mass"];

function vm(e, t) {
    return t.some(n => e[n] !== void 0)
}

function v5(e) {
    let t = {
        velocity: de.velocity,
        stiffness: de.stiffness,
        damping: de.damping,
        mass: de.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!vm(e, y5) && vm(e, g5))
        if (e.visualDuration) {
            const n = e.visualDuration,
                r = 2 * Math.PI / (n * 1.2),
                s = r * r,
                i = 2 * tn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(s);
            t = { ...t,
                mass: de.mass,
                stiffness: s,
                damping: i
            }
        } else {
            const n = h5(e);
            t = { ...t,
                ...n,
                mass: de.mass
            }, t.isResolvedFromDuration = !0
        }
    return t
}

function qa(e = de.visualDuration, t = de.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {
        restSpeed: r,
        restDelta: s
    } = n;
    const i = n.keyframes[0],
        o = n.keyframes[n.keyframes.length - 1],
        a = {
            done: !1,
            value: i
        },
        {
            stiffness: l,
            damping: u,
            mass: c,
            duration: d,
            velocity: f,
            isResolvedFromDuration: h
        } = v5({ ...n,
            velocity: -yt(n.velocity || 0)
        }),
        x = f || 0,
        y = u / (2 * Math.sqrt(l * c)),
        w = o - i,
        m = yt(Math.sqrt(l / c)),
        g = Math.abs(w) < 5;
    r || (r = g ? de.restSpeed.granular : de.restSpeed.default), s || (s = g ? de.restDelta.granular : de.restDelta.default);
    let v;
    if (y < 1) {
        const C = Qc(m, y);
        v = E => {
            const T = Math.exp(-y * m * E);
            return o - T * ((x + y * m * w) / C * Math.sin(C * E) + w * Math.cos(C * E))
        }
    } else if (y === 1) v = C => o - Math.exp(-m * C) * (w + (x + m * w) * C);
    else {
        const C = m * Math.sqrt(y * y - 1);
        v = E => {
            const T = Math.exp(-y * m * E),
                P = Math.min(C * E, 300);
            return o - T * ((x + y * m * w) * Math.sinh(P) + C * w * Math.cosh(P)) / C
        }
    }
    const b = {
        calculatedDuration: h && d || null,
        next: C => {
            const E = v(C);
            if (h) a.done = C >= d;
            else {
                let T = C === 0 ? x : 0;
                y < 1 && (T = C === 0 ? wt(x) : r1(v, C, E));
                const P = Math.abs(T) <= r,
                    j = Math.abs(o - E) <= s;
                a.done = P && j
            }
            return a.value = a.done ? o : E, a
        },
        toString: () => {
            const C = Math.min(zf(b), Xa),
                E = n1(T => b.next(C * T).value, C, 30);
            return C + "ms " + E
        },
        toTransition: () => {}
    };
    return b
}
qa.applyToOptions = e => {
    const t = d5(e, 100, qa);
    return e.ease = t.ease, e.duration = wt(t.duration), e.type = "keyframes", e
};

function Xc({
    keyframes: e,
    velocity: t = 0,
    power: n = .8,
    timeConstant: r = 325,
    bounceDamping: s = 10,
    bounceStiffness: i = 500,
    modifyTarget: o,
    min: a,
    max: l,
    restDelta: u = .5,
    restSpeed: c
}) {
    const d = e[0],
        f = {
            done: !1,
            value: d
        },
        h = P => a !== void 0 && P < a || l !== void 0 && P > l,
        x = P => a === void 0 ? l : l === void 0 || Math.abs(a - P) < Math.abs(l - P) ? a : l;
    let y = n * t;
    const w = d + y,
        m = o === void 0 ? w : o(w);
    m !== w && (y = m - d);
    const g = P => -y * Math.exp(-P / r),
        v = P => m + g(P),
        b = P => {
            const j = g(P),
                N = v(P);
            f.done = Math.abs(j) <= u, f.value = f.done ? m : N
        };
    let C, E;
    const T = P => {
        h(f.value) && (C = P, E = qa({
            keyframes: [f.value, x(f.value)],
            velocity: r1(v, P, f.value),
            damping: s,
            stiffness: i,
            restDelta: u,
            restSpeed: c
        }))
    };
    return T(0), {
        calculatedDuration: null,
        next: P => {
            let j = !1;
            return !E && C === void 0 && (j = !0, b(P), T(P)), C !== void 0 && P >= C ? E.next(P - C) : (!j && b(P), f)
        }
    }
}

function x5(e, t, n) {
    const r = [],
        s = n || vn.mix || t1,
        i = e.length - 1;
    for (let o = 0; o < i; o++) {
        let a = s(e[o], e[o + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[o] || xt : t;
            a = go(l, a)
        }
        r.push(a)
    }
    return r
}

function w5(e, t, {
    clamp: n = !0,
    ease: r,
    mixer: s
} = {}) {
    const i = e.length;
    if (Us(i === t.length, "Both input and output ranges must be the same length", "range-length"), i === 1) return () => t[0];
    if (i === 2 && t[0] === t[1]) return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[i - 1] && (e = [...e].reverse(), t = [...t].reverse());
    const a = x5(t, r, s),
        l = a.length,
        u = c => {
            if (o && c < e[0]) return t[0];
            let d = 0;
            if (l > 1)
                for (; d < e.length - 2 && !(c < e[d + 1]); d++);
            const f = eo(e[d], e[d + 1], c);
            return a[d](f)
        };
    return n ? c => u(tn(e[0], e[i - 1], c)) : u
}

function S5(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const s = eo(0, t, r);
        e.push(he(n, 1, s))
    }
}

function b5(e) {
    const t = [0];
    return S5(t, e.length - 1), t
}

function C5(e, t) {
    return e.map(n => n * t)
}

function E5(e, t) {
    return e.map(() => t || Wx).splice(0, e.length - 1)
}

function ji({
    duration: e = 300,
    keyframes: t,
    times: n,
    ease: r = "easeInOut"
}) {
    const s = Ok(r) ? r.map(dm) : dm(r),
        i = {
            done: !1,
            value: t[0]
        },
        o = C5(n && n.length === t.length ? n : b5(t), e),
        a = w5(o, t, {
            ease: Array.isArray(s) ? s : E5(t, s)
        });
    return {
        calculatedDuration: e,
        next: l => (i.value = a(l), i.done = l >= e, i)
    }
}
const T5 = e => e !== null;

function $f(e, {
    repeat: t,
    repeatType: n = "loop"
}, r, s = 1) {
    const i = e.filter(T5),
        a = s < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !a || r === void 0 ? i[a] : r
}
const P5 = {
    decay: Xc,
    inertia: Xc,
    tween: ji,
    keyframes: ji,
    spring: qa
};

function s1(e) {
    typeof e.type == "string" && (e.type = P5[e.type])
}
class Bf {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        })
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const k5 = e => e / 100;
class Uf extends Bf {
    constructor(t) {
        super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
            var r, s;
            const {
                motionValue: n
            } = this.options;
            n && n.updatedAt !== We.now() && this.tick(We.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (s = (r = this.options).onStop) == null || s.call(r))
        }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {
            options: t
        } = this;
        s1(t);
        const {
            type: n = ji,
            repeat: r = 0,
            repeatDelay: s = 0,
            repeatType: i,
            velocity: o = 0
        } = t;
        let {
            keyframes: a
        } = t;
        const l = n || ji;
        l !== ji && typeof a[0] != "number" && (this.mixKeyframes = go(k5, t1(a[0], a[1])), a = [0, 100]);
        const u = l({ ...t,
            keyframes: a
        });
        i === "mirror" && (this.mirroredGenerator = l({ ...t,
            keyframes: [...a].reverse(),
            velocity: -o
        })), u.calculatedDuration === null && (u.calculatedDuration = zf(u));
        const {
            calculatedDuration: c
        } = u;
        this.calculatedDuration = c, this.resolvedDuration = c + s, this.totalDuration = this.resolvedDuration * (r + 1) - s, this.generator = u
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n = !1) {
        const {
            generator: r,
            totalDuration: s,
            mixKeyframes: i,
            mirroredGenerator: o,
            resolvedDuration: a,
            calculatedDuration: l
        } = this;
        if (this.startTime === null) return r.next(0);
        const {
            delay: u = 0,
            keyframes: c,
            repeat: d,
            repeatType: f,
            repeatDelay: h,
            type: x,
            onUpdate: y,
            finalKeyframe: w
        } = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - s / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
        const m = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
            g = this.playbackSpeed >= 0 ? m < 0 : m > s;
        this.currentTime = Math.max(m, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = s);
        let v = this.currentTime,
            b = r;
        if (d) {
            const P = Math.min(this.currentTime, s) / a;
            let j = Math.floor(P),
                N = P % 1;
            !N && P >= 1 && (N = 1), N === 1 && j--, j = Math.min(j, d + 1), !!(j % 2) && (f === "reverse" ? (N = 1 - N, h && (N -= h / a)) : f === "mirror" && (b = o)), v = tn(0, 1, N) * a
        }
        const C = g ? {
            done: !1,
            value: c[0]
        } : b.next(v);
        i && (C.value = i(C.value));
        let {
            done: E
        } = C;
        !g && l !== null && (E = this.playbackSpeed >= 0 ? this.currentTime >= s : this.currentTime <= 0);
        const T = this.holdTime === null && (this.state === "finished" || this.state === "running" && E);
        return T && x !== Xc && (C.value = $f(c, this.options, w, this.speed)), y && y(C.value), T && this.finish(), C
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return yt(this.calculatedDuration)
    }
    get iterationDuration() {
        const {
            delay: t = 0
        } = this.options || {};
        return this.duration + yt(t)
    }
    get time() {
        return yt(this.currentTime)
    }
    set time(t) {
        var n;
        t = wt(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), (n = this.driver) == null || n.start(!1)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        this.updateTime(We.now());
        const n = this.playbackSpeed !== t;
        this.playbackSpeed = t, n && (this.time = yt(this.currentTime))
    }
    play() {
        var s, i;
        if (this.isStopped) return;
        const {
            driver: t = c5,
            startTime: n
        } = this.options;
        this.driver || (this.driver = t(o => this.tick(o))), (i = (s = this.options).onPlay) == null || i.call(s);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ? ? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
    }
    pause() {
        this.state = "paused", this.updateTime(We.now()), this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(), this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0, this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this)
    }
}

function R5(e) {
    for (let t = 1; t < e.length; t++) e[t] ? ? (e[t] = e[t - 1])
}
const Cr = e => e * 180 / Math.PI,
    qc = e => {
        const t = Cr(Math.atan2(e[1], e[0]));
        return Zc(t)
    },
    A5 = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
        rotate: qc,
        rotateZ: qc,
        skewX: e => Cr(Math.atan(e[1])),
        skewY: e => Cr(Math.atan(e[2])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
    },
    Zc = e => (e = e % 360, e < 0 && (e += 360), e),
    xm = qc,
    wm = e => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
    Sm = e => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
    j5 = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: wm,
        scaleY: Sm,
        scale: e => (wm(e) + Sm(e)) / 2,
        rotateX: e => Zc(Cr(Math.atan2(e[6], e[5]))),
        rotateY: e => Zc(Cr(Math.atan2(-e[2], e[0]))),
        rotateZ: xm,
        rotate: xm,
        skewX: e => Cr(Math.atan(e[4])),
        skewY: e => Cr(Math.atan(e[1])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
    };

function Jc(e) {
    return e.includes("scale") ? 1 : 0
}

function ed(e, t) {
    if (!e || e === "none") return Jc(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, s;
    if (n) r = j5, s = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = A5, s = a
    }
    if (!s) return Jc(t);
    const i = r[t],
        o = s[1].split(",").map(M5);
    return typeof i == "function" ? i(o) : o[i]
}
const N5 = (e, t) => {
    const {
        transform: n = "none"
    } = getComputedStyle(e);
    return ed(n, t)
};

function M5(e) {
    return parseFloat(e.trim())
}
const Zs = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
    Js = new Set(Zs),
    bm = e => e === qs || e === V,
    _5 = new Set(["x", "y", "z"]),
    L5 = Zs.filter(e => !_5.has(e));

function D5(e) {
    const t = [];
    return L5.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0))
    }), t
}
const Wn = {
    width: ({
        x: e
    }, {
        paddingLeft: t = "0",
        paddingRight: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({
        y: e
    }, {
        paddingTop: t = "0",
        paddingBottom: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {
        top: t
    }) => parseFloat(t),
    left: (e, {
        left: t
    }) => parseFloat(t),
    bottom: ({
        y: e
    }, {
        top: t
    }) => parseFloat(t) + (e.max - e.min),
    right: ({
        x: e
    }, {
        left: t
    }) => parseFloat(t) + (e.max - e.min),
    x: (e, {
        transform: t
    }) => ed(t, "x"),
    y: (e, {
        transform: t
    }) => ed(t, "y")
};
Wn.translateX = Wn.x;
Wn.translateY = Wn.y;
const Mr = new Set;
let td = !1,
    nd = !1,
    rd = !1;

function i1() {
    if (nd) {
        const e = Array.from(Mr).filter(r => r.needsMeasurement),
            t = new Set(e.map(r => r.element)),
            n = new Map;
        t.forEach(r => {
            const s = D5(r);
            s.length && (n.set(r, s), r.render())
        }), e.forEach(r => r.measureInitialState()), t.forEach(r => {
            r.render();
            const s = n.get(r);
            s && s.forEach(([i, o]) => {
                var a;
                (a = r.getValue(i)) == null || a.set(o)
            })
        }), e.forEach(r => r.measureEndState()), e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        })
    }
    nd = !1, td = !1, Mr.forEach(e => e.complete(rd)), Mr.clear()
}

function o1() {
    Mr.forEach(e => {
        e.readKeyframes(), e.needsMeasurement && (nd = !0)
    })
}

function O5() {
    rd = !0, o1(), i1(), rd = !1
}
class Wf {
    constructor(t, n, r, s, i, o = !1) {
        this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = r, this.motionValue = s, this.element = i, this.isAsync = o
    }
    scheduleResolve() {
        this.state = "scheduled", this.isAsync ? (Mr.add(this), td || (td = !0, ie.read(o1), ie.resolveKeyframes(i1))) : (this.readKeyframes(), this.complete())
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: n,
            element: r,
            motionValue: s
        } = this;
        if (t[0] === null) {
            const i = s == null ? void 0 : s.get(),
                o = t[t.length - 1];
            if (i !== void 0) t[0] = i;
            else if (r && n) {
                const a = r.readValue(n, o);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = o), s && i === void 0 && s.set(t[0])
        }
        R5(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t = !1) {
        this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), Mr.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Mr.delete(this), this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const I5 = e => e.startsWith("--");

function V5(e, t, n) {
    I5(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const F5 = Mf(() => window.ScrollTimeline !== void 0),
    z5 = {};

function $5(e, t) {
    const n = Mf(e);
    return () => z5[t] ? ? n()
}
const a1 = $5(() => {
        try {
            document.createElement("div").animate({
                opacity: 0
            }, {
                easing: "linear(0, 1)"
            })
        } catch {
            return !1
        }
        return !0
    }, "linearEasing"),
    vi = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
    Cm = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: vi([0, .65, .55, 1]),
        circOut: vi([.55, 0, 1, .45]),
        backIn: vi([.31, .01, .66, -.59]),
        backOut: vi([.33, 1.53, .69, .99])
    };

function l1(e, t) {
    if (e) return typeof e == "function" ? a1() ? n1(e, t) : "ease-out" : Hx(e) ? vi(e) : Array.isArray(e) ? e.map(n => l1(n, t) || Cm.easeOut) : Cm[e]
}

function B5(e, t, n, {
    delay: r = 0,
    duration: s = 300,
    repeat: i = 0,
    repeatType: o = "loop",
    ease: a = "easeOut",
    times: l
} = {}, u = void 0) {
    const c = {
        [t]: n
    };
    l && (c.offset = l);
    const d = l1(a, s);
    Array.isArray(d) && (c.easing = d);
    const f = {
        delay: r,
        duration: s,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: i + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    };
    return u && (f.pseudoElement = u), e.animate(c, f)
}

function u1(e) {
    return typeof e == "function" && "applyToOptions" in e
}

function U5({
    type: e,
    ...t
}) {
    return u1(e) && a1() ? e.applyToOptions(t) : (t.duration ? ? (t.duration = 300), t.ease ? ? (t.ease = "easeOut"), t)
}
class c1 extends Bf {
    constructor(t) {
        if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t) return;
        const {
            element: n,
            name: r,
            keyframes: s,
            pseudoElement: i,
            allowFlatten: o = !1,
            finalKeyframe: a,
            onComplete: l
        } = t;
        this.isPseudoElement = !!i, this.allowFlatten = o, this.options = t, Us(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
        const u = U5(t);
        this.animation = B5(n, r, s, u, i), u.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
            if (this.finishedTime = this.time, !i) {
                const c = $f(s, this.options, a, this.speed);
                this.updateMotionValue ? this.updateMotionValue(c) : V5(n, r, c), this.animation.cancel()
            }
            l == null || l(), this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        const {
            state: t
        } = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var n, r, s;
        const t = (n = this.options) == null ? void 0 : n.element;
        !this.isPseudoElement && (t != null && t.isConnected) && ((s = (r = this.animation).commitStyles) == null || s.call(r))
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return yt(Number(t))
    }
    get iterationDuration() {
        const {
            delay: t = 0
        } = this.options || {};
        return this.duration + yt(t)
    }
    get time() {
        return yt(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = wt(t)
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null), this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ? ? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({
        timeline: t,
        observe: n
    }) {
        var r;
        return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({
            easing: "linear"
        })), this.animation.onfinish = null, t && F5() ? (this.animation.timeline = t, xt) : n(this)
    }
}
const d1 = {
    anticipate: $x,
    backInOut: zx,
    circInOut: Ux
};

function W5(e) {
    return e in d1
}

function H5(e) {
    typeof e.ease == "string" && W5(e.ease) && (e.ease = d1[e.ease])
}
const Pu = 10;
class K5 extends c1 {
    constructor(t) {
        H5(t), s1(t), super(t), t.startTime !== void 0 && (this.startTime = t.startTime), this.options = t
    }
    updateMotionValue(t) {
        const {
            motionValue: n,
            onUpdate: r,
            onComplete: s,
            element: i,
            ...o
        } = this.options;
        if (!n) return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new Uf({ ...o,
                autoplay: !1
            }),
            l = Math.max(Pu, We.now() - this.startTime),
            u = tn(0, Pu, l - Pu);
        n.setWithVelocity(a.sample(Math.max(0, l - u)).value, a.sample(l).value, u), a.stop()
    }
}
const Em = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (or.test(e) || e === "0") && !e.startsWith("url("));

function G5(e) {
    const t = e[0];
    if (e.length === 1) return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t) return !0
}

function Y5(e, t, n, r) {
    const s = e[0];
    if (s === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    const i = e[e.length - 1],
        o = Em(s, t),
        a = Em(i, t);
    return Ml(o === a, `You are trying to animate ${t} from "${s}" to "${i}". "${o?i:s}" is not an animatable value.`, "value-not-animatable"), !o || !a ? !1 : G5(e) || (n === "spring" || u1(n)) && r
}

function sd(e) {
    e.duration = 0, e.type = "keyframes"
}
const Q5 = new Set(["opacity", "clipPath", "filter", "transform"]),
    X5 = Mf(() => Object.hasOwnProperty.call(Element.prototype, "animate"));

function q5(e) {
    var c;
    const {
        motionValue: t,
        name: n,
        repeatDelay: r,
        repeatType: s,
        damping: i,
        type: o
    } = e;
    if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current) instanceof HTMLElement)) return !1;
    const {
        onUpdate: l,
        transformTemplate: u
    } = t.owner.getProps();
    return X5() && n && Q5.has(n) && (n !== "transform" || !u) && !l && !r && s !== "mirror" && i !== 0 && o !== "inertia"
}
const Z5 = 40;
class J5 extends Bf {
    constructor({
        autoplay: t = !0,
        delay: n = 0,
        type: r = "keyframes",
        repeat: s = 0,
        repeatDelay: i = 0,
        repeatType: o = "loop",
        keyframes: a,
        name: l,
        motionValue: u,
        element: c,
        ...d
    }) {
        var x;
        super(), this.stop = () => {
            var y, w;
            this._animation && (this._animation.stop(), (y = this.stopTimeline) == null || y.call(this)), (w = this.keyframeResolver) == null || w.cancel()
        }, this.createdAt = We.now();
        const f = {
                autoplay: t,
                delay: n,
                type: r,
                repeat: s,
                repeatDelay: i,
                repeatType: o,
                name: l,
                motionValue: u,
                element: c,
                ...d
            },
            h = (c == null ? void 0 : c.KeyframeResolver) || Wf;
        this.keyframeResolver = new h(a, (y, w, m) => this.onKeyframesResolved(y, w, f, !m), l, u, c), (x = this.keyframeResolver) == null || x.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, s) {
        var w, m;
        this.keyframeResolver = void 0;
        const {
            name: i,
            type: o,
            velocity: a,
            delay: l,
            isHandoff: u,
            onUpdate: c
        } = r;
        this.resolvedAt = We.now(), Y5(t, i, o, a) || ((vn.instantAnimations || !l) && (c == null || c($f(t, r, n))), t[0] = t[t.length - 1], sd(r), r.repeat = 0);
        const f = {
                startTime: s ? this.resolvedAt ? this.resolvedAt - this.createdAt > Z5 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
                finalKeyframe: n,
                ...r,
                keyframes: t
            },
            h = !u && q5(f),
            x = (m = (w = f.motionValue) == null ? void 0 : w.owner) == null ? void 0 : m.current,
            y = h ? new K5({ ...f,
                element: x
            }) : new Uf(f);
        y.finished.then(() => {
            this.notifyFinished()
        }).catch(xt), this.pendingTimeline && (this.stopTimeline = y.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = y
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then(() => {})
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(), O5()), this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(), (t = this.keyframeResolver) == null || t.cancel()
    }
}

function f1(e, t, n, r = 0, s = 1) {
    const i = Array.from(e).sort((u, c) => u.sortNodePosition(c)).indexOf(t),
        o = e.size,
        a = (o - 1) * r;
    return typeof n == "function" ? n(i, o) : s === 1 ? i * r : a - i * r
}
const eR = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;

function tR(e) {
    const t = eR.exec(e);
    if (!t) return [, ];
    const [, n, r, s] = t;
    return [`--${n??r}`, s]
}
const nR = 4;

function h1(e, t, n = 1) {
    Us(n <= nR, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [r, s] = tR(e);
    if (!r) return;
    const i = window.getComputedStyle(t).getPropertyValue(r);
    if (i) {
        const o = i.trim();
        return Mx(o) ? parseFloat(o) : o
    }
    return Of(s) ? h1(s, t, n + 1) : s
}
const rR = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
    },
    sR = e => ({
        type: "spring",
        stiffness: 550,
        damping: e === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    }),
    iR = {
        type: "keyframes",
        duration: .8
    },
    oR = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
    },
    aR = (e, {
        keyframes: t
    }) => t.length > 2 ? iR : Js.has(e) ? e.startsWith("scale") ? sR(t[1]) : rR : oR,
    lR = e => e !== null;

function uR(e, {
    repeat: t,
    repeatType: n = "loop"
}, r) {
    const s = e.filter(lR),
        i = t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
    return !i || r === void 0 ? s[i] : r
}

function p1(e, t) {
    if (e != null && e.inherit && t) {
        const {
            inherit: n,
            ...r
        } = e;
        return { ...t,
            ...r
        }
    }
    return e
}

function Hf(e, t) {
    const n = (e == null ? void 0 : e[t]) ? ? (e == null ? void 0 : e.default) ? ? e;
    return n !== e ? p1(n, e) : n
}

function cR({
    when: e,
    delay: t,
    delayChildren: n,
    staggerChildren: r,
    staggerDirection: s,
    repeat: i,
    repeatType: o,
    repeatDelay: a,
    from: l,
    elapsed: u,
    ...c
}) {
    return !!Object.keys(c).length
}
const Kf = (e, t, n, r = {}, s, i) => o => {
    const a = Hf(r, e) || {},
        l = a.delay || r.delay || 0;
    let {
        elapsed: u = 0
    } = r;
    u = u - wt(l);
    const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: f => {
            t.set(f), a.onUpdate && a.onUpdate(f)
        },
        onComplete: () => {
            o(), a.onComplete && a.onComplete()
        },
        name: e,
        motionValue: t,
        element: i ? void 0 : s
    };
    cR(a) || Object.assign(c, aR(e, c)), c.duration && (c.duration = wt(c.duration)), c.repeatDelay && (c.repeatDelay = wt(c.repeatDelay)), c.from !== void 0 && (c.keyframes[0] = c.from);
    let d = !1;
    if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (sd(c), c.delay === 0 && (d = !0)), (vn.instantAnimations || vn.skipAnimations || s != null && s.shouldSkipAnimations) && (d = !0, sd(c), c.delay = 0), c.allowFlatten = !a.type && !a.ease, d && !i && t.get() !== void 0) {
        const f = uR(c.keyframes, a);
        if (f !== void 0) {
            ie.update(() => {
                c.onUpdate(f), c.onComplete()
            });
            return
        }
    }
    return a.isSync ? new Uf(c) : new J5(c)
};

function Tm(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach((n, r) => {
        t[0][r] = n.get(), t[1][r] = n.getVelocity()
    }), t
}

function Gf(e, t, n, r) {
    if (typeof t == "function") {
        const [s, i] = Tm(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
        const [s, i] = Tm(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    return t
}

function Ts(e, t, n) {
    const r = e.getProps();
    return Gf(r, t, n !== void 0 ? n : r.custom, e)
}
const m1 = new Set(["width", "height", "top", "left", "right", "bottom", ...Zs]),
    Pm = 30,
    dR = e => !isNaN(parseFloat(e));
class fR {
    constructor(t, n = {}) {
        this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = r => {
            var i;
            const s = We.now();
            if (this.updatedAt !== s && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && ((i = this.events.change) == null || i.notify(this.current), this.dependents))
                for (const o of this.dependents) o.dirty()
        }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t, this.updatedAt = We.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = dR(this.current))
    }
    setPrevFrameValue(t = this.current) {
        this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new _f);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(), ie.read(() => {
                this.events.change.getSize() || this.stop()
            })
        } : r
    }
    clearListeners() {
        for (const t in this.events) this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t, this.stopPassiveEffect = n
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, n, r) {
        this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n = !0) {
        this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set), this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = We.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Pm) return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, Pm);
        return Dx(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(), new Promise(n => {
            this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify()
        }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
        })
    }
    stop() {
        this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
}

function Ws(e, t) {
    return new fR(e, t)
}
const id = e => Array.isArray(e);

function hR(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Ws(n))
}

function pR(e) {
    return id(e) ? e[e.length - 1] || 0 : e
}

function mR(e, t) {
    const n = Ts(e, t);
    let {
        transitionEnd: r = {},
        transition: s = {},
        ...i
    } = n || {};
    i = { ...i,
        ...r
    };
    for (const o in i) {
        const a = pR(i[o]);
        hR(e, o, a)
    }
}
const Fe = e => !!(e && e.getVelocity);

function gR(e) {
    return !!(Fe(e) && e.add)
}

function od(e, t) {
    const n = e.getValue("willChange");
    if (gR(n)) return n.add(t);
    if (!n && vn.WillChange) {
        const r = new vn.WillChange("auto");
        e.addValue("willChange", r), r.add(t)
    }
}

function Yf(e) {
    return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const yR = "framerAppearId",
    g1 = "data-" + Yf(yR);

function y1(e) {
    return e.props[g1]
}

function vR({
    protectedKeys: e,
    needsAnimating: t
}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1, r
}

function v1(e, t, {
    delay: n = 0,
    transitionOverride: r,
    type: s
} = {}) {
    let {
        transition: i,
        transitionEnd: o,
        ...a
    } = t;
    const l = e.getDefaultTransition();
    i = i ? p1(i, l) : l;
    const u = i == null ? void 0 : i.reduceMotion;
    r && (i = r);
    const c = [],
        d = s && e.animationState && e.animationState.getState()[s];
    for (const f in a) {
        const h = e.getValue(f, e.latestValues[f] ? ? null),
            x = a[f];
        if (x === void 0 || d && vR(d, f)) continue;
        const y = {
                delay: n,
                ...Hf(i || {}, f)
            },
            w = h.get();
        if (w !== void 0 && !h.isAnimating && !Array.isArray(x) && x === w && !y.velocity) continue;
        let m = !1;
        if (window.MotionHandoffAnimation) {
            const b = y1(e);
            if (b) {
                const C = window.MotionHandoffAnimation(b, f, ie);
                C !== null && (y.startTime = C, m = !0)
            }
        }
        od(e, f);
        const g = u ? ? e.shouldReduceMotion;
        h.start(Kf(f, h, x, g && m1.has(f) ? {
            type: !1
        } : y, e, m));
        const v = h.animation;
        v && c.push(v)
    }
    if (o) {
        const f = () => ie.update(() => {
            o && mR(e, o)
        });
        c.length ? Promise.all(c).then(f) : f()
    }
    return c
}

function ad(e, t, n = {}) {
    var l;
    const r = Ts(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
    let {
        transition: s = e.getDefaultTransition() || {}
    } = r || {};
    n.transitionOverride && (s = n.transitionOverride);
    const i = r ? () => Promise.all(v1(e, r, n)) : () => Promise.resolve(),
        o = e.variantChildren && e.variantChildren.size ? (u = 0) => {
            const {
                delayChildren: c = 0,
                staggerChildren: d,
                staggerDirection: f
            } = s;
            return xR(e, t, u, c, d, f, n)
        } : () => Promise.resolve(),
        {
            when: a
        } = s;
    if (a) {
        const [u, c] = a === "beforeChildren" ? [i, o] : [o, i];
        return u().then(() => c())
    } else return Promise.all([i(), o(n.delay)])
}

function xR(e, t, n = 0, r = 0, s = 0, i = 1, o) {
    const a = [];
    for (const l of e.variantChildren) l.notify("AnimationStart", t), a.push(ad(l, t, { ...o,
        delay: n + (typeof r == "function" ? 0 : r) + f1(e.variantChildren, l, r, s, i)
    }).then(() => l.notify("AnimationComplete", t)));
    return Promise.all(a)
}

function wR(e, t, n = {}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const s = t.map(i => ad(e, i, n));
        r = Promise.all(s)
    } else if (typeof t == "string") r = ad(e, t, n);
    else {
        const s = typeof t == "function" ? Ts(e, t, n.custom) : t;
        r = Promise.all(v1(e, s, n))
    }
    return r.then(() => {
        e.notify("AnimationComplete", t)
    })
}
const SR = {
        test: e => e === "auto",
        parse: e => e
    },
    x1 = e => t => t.test(e),
    w1 = [qs, V, Jt, jn, Yk, Gk, SR],
    km = e => w1.find(x1(e));

function bR(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Lx(e) : !0
}
const CR = new Set(["brightness", "contrast", "saturate", "opacity"]);

function ER(e) {
    const [t, n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    const [r] = n.match(If) || [];
    if (!r) return e;
    const s = n.replace(r, "");
    let i = CR.has(t) ? 1 : 0;
    return r !== n && (i *= 100), t + "(" + i + s + ")"
}
const TR = /\b([a-z-]*)\(.*?\)/gu,
    ld = { ...or,
        getAnimatableNone: e => {
            const t = e.match(TR);
            return t ? t.map(ER).join(" ") : e
        }
    },
    Rm = { ...qs,
        transform: Math.round
    },
    PR = {
        rotate: jn,
        rotateX: jn,
        rotateY: jn,
        rotateZ: jn,
        scale: Go,
        scaleX: Go,
        scaleY: Go,
        scaleZ: Go,
        skew: jn,
        skewX: jn,
        skewY: jn,
        distance: V,
        translateX: V,
        translateY: V,
        translateZ: V,
        x: V,
        y: V,
        z: V,
        perspective: V,
        transformPerspective: V,
        opacity: to,
        originX: pm,
        originY: pm,
        originZ: V
    },
    Qf = {
        borderWidth: V,
        borderTopWidth: V,
        borderRightWidth: V,
        borderBottomWidth: V,
        borderLeftWidth: V,
        borderRadius: V,
        borderTopLeftRadius: V,
        borderTopRightRadius: V,
        borderBottomRightRadius: V,
        borderBottomLeftRadius: V,
        width: V,
        maxWidth: V,
        height: V,
        maxHeight: V,
        top: V,
        right: V,
        bottom: V,
        left: V,
        inset: V,
        insetBlock: V,
        insetBlockStart: V,
        insetBlockEnd: V,
        insetInline: V,
        insetInlineStart: V,
        insetInlineEnd: V,
        padding: V,
        paddingTop: V,
        paddingRight: V,
        paddingBottom: V,
        paddingLeft: V,
        paddingBlock: V,
        paddingBlockStart: V,
        paddingBlockEnd: V,
        paddingInline: V,
        paddingInlineStart: V,
        paddingInlineEnd: V,
        margin: V,
        marginTop: V,
        marginRight: V,
        marginBottom: V,
        marginLeft: V,
        marginBlock: V,
        marginBlockStart: V,
        marginBlockEnd: V,
        marginInline: V,
        marginInlineStart: V,
        marginInlineEnd: V,
        fontSize: V,
        backgroundPositionX: V,
        backgroundPositionY: V,
        ...PR,
        zIndex: Rm,
        fillOpacity: to,
        strokeOpacity: to,
        numOctaves: Rm
    },
    kR = { ...Qf,
        color: Se,
        backgroundColor: Se,
        outlineColor: Se,
        fill: Se,
        stroke: Se,
        borderColor: Se,
        borderTopColor: Se,
        borderRightColor: Se,
        borderBottomColor: Se,
        borderLeftColor: Se,
        filter: ld,
        WebkitFilter: ld
    },
    S1 = e => kR[e];

function b1(e, t) {
    let n = S1(e);
    return n !== ld && (n = or), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const RR = new Set(["auto", "none", "0"]);

function AR(e, t, n) {
    let r = 0,
        s;
    for (; r < e.length && !s;) {
        const i = e[r];
        typeof i == "string" && !RR.has(i) && no(i).values.length && (s = e[r]), r++
    }
    if (s && n)
        for (const i of t) e[i] = b1(n, s)
}
class jR extends Wf {
    constructor(t, n, r, s, i) {
        super(t, n, r, s, i, !0)
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            element: n,
            name: r
        } = this;
        if (!n || !n.current) return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let d = t[c];
            if (typeof d == "string" && (d = d.trim(), Of(d))) {
                const f = h1(d, n.current);
                f !== void 0 && (t[c] = f), c === t.length - 1 && (this.finalKeyframe = d)
            }
        }
        if (this.resolveNoneKeyframes(), !m1.has(r) || t.length !== 2) return;
        const [s, i] = t, o = km(s), a = km(i), l = hm(s), u = hm(i);
        if (l !== u && Wn[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (o !== a)
            if (bm(o) && bm(a))
                for (let c = 0; c < t.length; c++) {
                    const d = t[c];
                    typeof d == "string" && (t[c] = parseFloat(d))
                } else Wn[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: n
        } = this, r = [];
        for (let s = 0; s < t.length; s++)(t[s] === null || bR(t[s])) && r.push(s);
        r.length && AR(t, r, n)
    }
    measureInitialState() {
        const {
            element: t,
            unresolvedKeyframes: n,
            name: r
        } = this;
        if (!t || !t.current) return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Wn[r](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
        const s = n[n.length - 1];
        s !== void 0 && t.getValue(r, s).jump(s, !1)
    }
    measureEndState() {
        var a;
        const {
            element: t,
            name: n,
            unresolvedKeyframes: r
        } = this;
        if (!t || !t.current) return;
        const s = t.getValue(n);
        s && s.jump(this.measuredOrigin, !1);
        const i = r.length - 1,
            o = r[i];
        r[i] = Wn[n](t.measureViewportBox(), window.getComputedStyle(t.current)), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach(([l, u]) => {
            t.getValue(l).set(u)
        }), this.resolveNoneKeyframes()
    }
}
const NR = new Set(["opacity", "clipPath", "filter", "transform"]);

function C1(e, t, n) {
    if (e == null) return [];
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
        const s = document.querySelectorAll(e);
        return s ? Array.from(s) : []
    }
    return Array.from(e).filter(r => r != null)
}
const E1 = (e, t) => t && typeof e == "number" ? t.transform(e) : e;

function ud(e) {
    return _x(e) && "offsetHeight" in e
}
const {
    schedule: Xf,
    cancel: L4
} = Kx(queueMicrotask, !1), At = {
    x: !1,
    y: !1
};

function T1() {
    return At.x || At.y
}

function MR(e) {
    return e === "x" || e === "y" ? At[e] ? null : (At[e] = !0, () => {
        At[e] = !1
    }) : At.x || At.y ? null : (At.x = At.y = !0, () => {
        At.x = At.y = !1
    })
}

function P1(e, t) {
    const n = C1(e),
        r = new AbortController,
        s = {
            passive: !0,
            ...t,
            signal: r.signal
        };
    return [n, s, () => r.abort()]
}

function _R(e) {
    return !(e.pointerType === "touch" || T1())
}

function LR(e, t, n = {}) {
    const [r, s, i] = P1(e, n);
    return r.forEach(o => {
        let a = !1,
            l = !1,
            u;
        const c = () => {
                o.removeEventListener("pointerleave", x)
            },
            d = w => {
                u && (u(w), u = void 0), c()
            },
            f = w => {
                a = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), l && (l = !1, d(w))
            },
            h = () => {
                a = !0, window.addEventListener("pointerup", f, s), window.addEventListener("pointercancel", f, s)
            },
            x = w => {
                if (w.pointerType !== "touch") {
                    if (a) {
                        l = !0;
                        return
                    }
                    d(w)
                }
            },
            y = w => {
                if (!_R(w)) return;
                l = !1;
                const m = t(o, w);
                typeof m == "function" && (u = m, o.addEventListener("pointerleave", x, s))
            };
        o.addEventListener("pointerenter", y, s), o.addEventListener("pointerdown", h, s)
    }), i
}
const k1 = (e, t) => t ? e === t ? !0 : k1(e, t.parentElement) : !1,
    qf = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1,
    DR = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);

function OR(e) {
    return DR.has(e.tagName) || e.isContentEditable === !0
}
const IR = new Set(["INPUT", "SELECT", "TEXTAREA"]);

function VR(e) {
    return IR.has(e.tagName) || e.isContentEditable === !0
}
const fa = new WeakSet;

function Am(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}

function ku(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t, {
        isPrimary: !0,
        bubbles: !0
    }))
}
const FR = (e, t) => {
    const n = e.currentTarget;
    if (!n) return;
    const r = Am(() => {
        if (fa.has(n)) return;
        ku(n, "down");
        const s = Am(() => {
                ku(n, "up")
            }),
            i = () => ku(n, "cancel");
        n.addEventListener("keyup", s, t), n.addEventListener("blur", i, t)
    });
    n.addEventListener("keydown", r, t), n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
};

function jm(e) {
    return qf(e) && !T1()
}
const Nm = new WeakSet;

function zR(e, t, n = {}) {
    const [r, s, i] = P1(e, n), o = a => {
        const l = a.currentTarget;
        if (!jm(a) || Nm.has(a)) return;
        fa.add(l), n.stopPropagation && Nm.add(a);
        const u = t(l, a),
            c = (h, x) => {
                window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", f), fa.has(l) && fa.delete(l), jm(h) && typeof u == "function" && u(h, {
                    success: x
                })
            },
            d = h => {
                c(h, l === window || l === document || n.useGlobalTarget || k1(l, h.target))
            },
            f = h => {
                c(h, !1)
            };
        window.addEventListener("pointerup", d, s), window.addEventListener("pointercancel", f, s)
    };
    return r.forEach(a => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, s), ud(a) && (a.addEventListener("focus", u => FR(u, s)), !OR(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0))
    }), i
}

function Zf(e) {
    return _x(e) && "ownerSVGElement" in e
}
const ha = new WeakMap;
let Nn;
const R1 = (e, t, n) => (r, s) => s && s[0] ? s[0][e + "Size"] : Zf(r) && "getBBox" in r ? r.getBBox()[t] : r[n],
    $R = R1("inline", "width", "offsetWidth"),
    BR = R1("block", "height", "offsetHeight");

function UR({
    target: e,
    borderBoxSize: t
}) {
    var n;
    (n = ha.get(e)) == null || n.forEach(r => {
        r(e, {
            get width() {
                return $R(e, t)
            },
            get height() {
                return BR(e, t)
            }
        })
    })
}

function WR(e) {
    e.forEach(UR)
}

function HR() {
    typeof ResizeObserver > "u" || (Nn = new ResizeObserver(WR))
}

function KR(e, t) {
    Nn || HR();
    const n = C1(e);
    return n.forEach(r => {
        let s = ha.get(r);
        s || (s = new Set, ha.set(r, s)), s.add(t), Nn == null || Nn.observe(r)
    }), () => {
        n.forEach(r => {
            const s = ha.get(r);
            s == null || s.delete(t), s != null && s.size || Nn == null || Nn.unobserve(r)
        })
    }
}
const pa = new Set;
let fs;

function GR() {
    fs = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        pa.forEach(t => t(e))
    }, window.addEventListener("resize", fs)
}

function YR(e) {
    return pa.add(e), fs || GR(), () => {
        pa.delete(e), !pa.size && typeof fs == "function" && (window.removeEventListener("resize", fs), fs = void 0)
    }
}

function Mm(e, t) {
    return typeof e == "function" ? YR(e) : KR(e, t)
}

function QR(e) {
    return Zf(e) && e.tagName === "svg"
}
const XR = [...w1, Se, or],
    qR = e => XR.find(x1(e)),
    _m = () => ({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    }),
    hs = () => ({
        x: _m(),
        y: _m()
    }),
    Lm = () => ({
        min: 0,
        max: 0
    }),
    Ce = () => ({
        x: Lm(),
        y: Lm()
    }),
    ZR = new WeakMap;

function _l(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}

function ro(e) {
    return typeof e == "string" || Array.isArray(e)
}
const Jf = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
    eh = ["initial", ...Jf];

function Ll(e) {
    return _l(e.animate) || eh.some(t => ro(e[t]))
}

function A1(e) {
    return !!(Ll(e) || e.variants)
}

function JR(e, t, n) {
    for (const r in t) {
        const s = t[r],
            i = n[r];
        if (Fe(s)) e.addValue(r, s);
        else if (Fe(i)) e.addValue(r, Ws(s, {
            owner: e
        }));
        else if (i !== s)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(s) : o.hasAnimated || o.set(s)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, Ws(o !== void 0 ? o : s, {
                    owner: e
                }))
            }
    }
    for (const r in n) t[r] === void 0 && e.removeValue(r);
    return t
}
const cd = {
        current: null
    },
    j1 = {
        current: !1
    },
    eA = typeof window < "u";

function tA() {
    if (j1.current = !0, !!eA)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)"),
                t = () => cd.current = e.matches;
            e.addEventListener("change", t), t()
        } else cd.current = !1
}
const Dm = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let Za = {};

function N1(e) {
    Za = e
}

function nA() {
    return Za
}
class rA {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({
        parent: t,
        props: n,
        presenceContext: r,
        reducedMotionConfig: s,
        skipAnimations: i,
        blockInitialAnimation: o,
        visualState: a
    }, l = {}) {
        this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = new Map, this.KeyframeResolver = Wf, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }, this.renderScheduledAt = 0, this.scheduleRender = () => {
            const h = We.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h, ie.render(this.render, !1, !0))
        };
        const {
            latestValues: u,
            renderState: c
        } = a;
        this.latestValues = u, this.baseTarget = { ...u
        }, this.initialValues = n.initial ? { ...u
        } : {}, this.renderState = c, this.parent = t, this.props = n, this.presenceContext = r, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = s, this.skipAnimationsConfig = i, this.options = l, this.blockInitialAnimation = !!o, this.isControllingVariants = Ll(n), this.isVariantNode = A1(n), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
        const {
            willChange: d,
            ...f
        } = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const h in f) {
            const x = f[h];
            u[h] !== void 0 && Fe(x) && x.set(u[h])
        }
    }
    mount(t) {
        var n, r;
        if (this.hasBeenMounted)
            for (const s in this.initialValues)(n = this.values.get(s)) == null || n.jump(this.initialValues[s]), this.latestValues[s] = this.initialValues[s];
        this.current = t, ZR.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, i) => this.bindToMotionValue(i, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (j1.current || tA(), this.shouldReduceMotion = cd.current), this.shouldSkipAnimations = this.skipAnimationsConfig ? ? !1, (r = this.parent) == null || r.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(), ir(this.notifyUpdate), ir(this.render), this.valueSubscriptions.forEach(n => n()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (t = this.parent) == null || t.removeChild(this);
        for (const n in this.events) this.events[n].clear();
        for (const n in this.features) {
            const r = this.features[n];
            r && (r.unmount(), r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t), this.enteringChildren ? ? (this.enteringChildren = new Set), this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, n) {
        if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), n.accelerate && NR.has(t) && this.current instanceof HTMLElement) {
            const {
                factory: o,
                keyframes: a,
                times: l,
                ease: u,
                duration: c
            } = n.accelerate, d = new c1({
                element: this.current,
                name: t,
                keyframes: a,
                times: l,
                ease: u,
                duration: wt(c)
            }), f = o(d);
            this.valueSubscriptions.set(t, () => {
                f(), d.cancel()
            });
            return
        }
        const r = Js.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const s = n.on("change", o => {
            this.latestValues[t] = o, this.props.onUpdate && ie.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
        });
        let i;
        typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
            s(), i && i(), n.owner && n.stop()
        })
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Za) {
            const n = Za[t];
            if (!n) continue;
            const {
                isEnabled: r,
                Feature: s
            } = n;
            if (!this.features[t] && s && r(this.props) && (this.features[t] = new s(this)), this.features[t]) {
                const i = this.features[t];
                i.isMounted ? i.update() : (i.mount(), i.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ce()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
        for (let r = 0; r < Dm.length; r++) {
            const s = Dm[r];
            this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](), delete this.propEventSubscriptions[s]);
            const i = "on" + s,
                o = t[i];
            o && (this.propEventSubscriptions[s] = this.on(s, o))
        }
        this.prevMotionValues = JR(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n) return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t]) return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = Ws(n === null ? void 0 : n, {
            owner: this
        }), this.addValue(t, r)), r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ? ? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (Mx(r) || Lx(r)) ? r = parseFloat(r) : !qR(r) && or.test(n) && (r = b1(t, n)), this.setBaseTarget(t, Fe(r) ? r.get() : r)), Fe(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var i;
        const {
            initial: n
        } = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const o = Gf(this.props, n, (i = this.presenceContext) == null ? void 0 : i.custom);
            o && (r = o[t])
        }
        if (n && r !== void 0) return r;
        const s = this.getBaseTargetFromProps(this.props, t);
        return s !== void 0 && !Fe(s) ? s : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new _f), this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        Xf.render(this.render)
    }
}
class M1 extends rA {
    constructor() {
        super(...arguments), this.KeyframeResolver = jR
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        const r = t.style;
        return r ? r[n] : void 0
    }
    removeValueFromRenderState(t, {
        vars: n,
        style: r
    }) {
        delete n[t], delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(), delete this.childSubscription);
        const {
            children: t
        } = this.props;
        Fe(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }))
    }
}
class cr {
    constructor(t) {
        this.isMounted = !1, this.node = t
    }
    update() {}
}

function _1({
    top: e,
    left: t,
    right: n,
    bottom: r
}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}

function sA({
    x: e,
    y: t
}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}

function iA(e, t) {
    if (!t) return e;
    const n = t({
            x: e.left,
            y: e.top
        }),
        r = t({
            x: e.right,
            y: e.bottom
        });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}

function Ru(e) {
    return e === void 0 || e === 1
}

function dd({
    scale: e,
    scaleX: t,
    scaleY: n
}) {
    return !Ru(e) || !Ru(t) || !Ru(n)
}

function vr(e) {
    return dd(e) || L1(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}

function L1(e) {
    return Om(e.x) || Om(e.y)
}

function Om(e) {
    return e && e !== "0%"
}

function Ja(e, t, n) {
    const r = e - n,
        s = t * r;
    return n + s
}

function Im(e, t, n, r, s) {
    return s !== void 0 && (e = Ja(e, s, r)), Ja(e, n, r) + t
}

function fd(e, t = 0, n = 1, r, s) {
    e.min = Im(e.min, t, n, r, s), e.max = Im(e.max, t, n, r, s)
}

function D1(e, {
    x: t,
    y: n
}) {
    fd(e.x, t.translate, t.scale, t.originPoint), fd(e.y, n.translate, n.scale, n.originPoint)
}
const Vm = .999999999999,
    Fm = 1.0000000000001;

function oA(e, t, n, r = !1) {
    const s = n.length;
    if (!s) return;
    t.x = t.y = 1;
    let i, o;
    for (let a = 0; a < s; a++) {
        i = n[a], o = i.projectionDelta;
        const {
            visualElement: l
        } = i.options;
        l && l.props.style && l.props.style.display === "contents" || (r && i.options.layoutScroll && i.scroll && i !== i.root && ms(e, {
            x: -i.scroll.offset.x,
            y: -i.scroll.offset.y
        }), o && (t.x *= o.x.scale, t.y *= o.y.scale, D1(e, o)), r && vr(i.latestValues) && ms(e, i.latestValues))
    }
    t.x < Fm && t.x > Vm && (t.x = 1), t.y < Fm && t.y > Vm && (t.y = 1)
}

function ps(e, t) {
    e.min = e.min + t, e.max = e.max + t
}

function zm(e, t, n, r, s = .5) {
    const i = he(e.min, e.max, s);
    fd(e, t, n, i, r)
}

function ms(e, t) {
    zm(e.x, t.x, t.scaleX, t.scale, t.originX), zm(e.y, t.y, t.scaleY, t.scale, t.originY)
}

function O1(e, t) {
    return _1(iA(e.getBoundingClientRect(), t))
}

function aA(e, t, n) {
    const r = O1(e, n),
        {
            scroll: s
        } = t;
    return s && (ps(r.x, s.offset.x), ps(r.y, s.offset.y)), r
}
const lA = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
    },
    uA = Zs.length;

function cA(e, t, n) {
    let r = "",
        s = !0;
    for (let i = 0; i < uA; i++) {
        const o = Zs[i],
            a = e[o];
        if (a === void 0) continue;
        let l = !0;
        if (typeof a == "number") l = a === (o.startsWith("scale") ? 1 : 0);
        else {
            const u = parseFloat(a);
            l = o.startsWith("scale") ? u === 1 : u === 0
        }
        if (!l || n) {
            const u = E1(a, Qf[o]);
            if (!l) {
                s = !1;
                const c = lA[o] || o;
                r += `${c}(${u}) `
            }
            n && (t[o] = u)
        }
    }
    return r = r.trim(), n ? r = n(t, s ? "" : r) : s && (r = "none"), r
}

function th(e, t, n) {
    const {
        style: r,
        vars: s,
        transformOrigin: i
    } = e;
    let o = !1,
        a = !1;
    for (const l in t) {
        const u = t[l];
        if (Js.has(l)) {
            o = !0;
            continue
        } else if (Yx(l)) {
            s[l] = u;
            continue
        } else {
            const c = E1(u, Qf[l]);
            l.startsWith("origin") ? (a = !0, i[l] = c) : r[l] = c
        }
    }
    if (t.transform || (o || n ? r.transform = cA(t, e.transform, n) : r.transform && (r.transform = "none")), a) {
        const {
            originX: l = "50%",
            originY: u = "50%",
            originZ: c = 0
        } = i;
        r.transformOrigin = `${l} ${u} ${c}`
    }
}

function I1(e, {
    style: t,
    vars: n
}, r, s) {
    const i = e.style;
    let o;
    for (o in t) i[o] = t[o];
    s == null || s.applyProjectionStyles(i, r);
    for (o in n) i.setProperty(o, n[o])
}

function $m(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const fi = {
        correct: (e, t) => {
            if (!t.target) return e;
            if (typeof e == "string")
                if (V.test(e)) e = parseFloat(e);
                else return e;
            const n = $m(e, t.target.x),
                r = $m(e, t.target.y);
            return `${n}% ${r}%`
        }
    },
    dA = {
        correct: (e, {
            treeScale: t,
            projectionDelta: n
        }) => {
            const r = e,
                s = or.parse(e);
            if (s.length > 5) return r;
            const i = or.createTransformer(e),
                o = typeof s[0] != "number" ? 1 : 0,
                a = n.x.scale * t.x,
                l = n.y.scale * t.y;
            s[0 + o] /= a, s[1 + o] /= l;
            const u = he(a, l, .5);
            return typeof s[2 + o] == "number" && (s[2 + o] /= u), typeof s[3 + o] == "number" && (s[3 + o] /= u), i(s)
        }
    },
    hd = {
        borderRadius: { ...fi,
            applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
        },
        borderTopLeftRadius: fi,
        borderTopRightRadius: fi,
        borderBottomLeftRadius: fi,
        borderBottomRightRadius: fi,
        boxShadow: dA
    };

function V1(e, {
    layout: t,
    layoutId: n
}) {
    return Js.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!hd[e] || e === "opacity")
}

function nh(e, t, n) {
    var o;
    const r = e.style,
        s = t == null ? void 0 : t.style,
        i = {};
    if (!r) return i;
    for (const a in r)(Fe(r[a]) || s && Fe(s[a]) || V1(a, e) || ((o = n == null ? void 0 : n.getValue(a)) == null ? void 0 : o.liveStyle) !== void 0) && (i[a] = r[a]);
    return i
}

function fA(e) {
    return window.getComputedStyle(e)
}
class hA extends M1 {
    constructor() {
        super(...arguments), this.type = "html", this.renderInstance = I1
    }
    readValueFromInstance(t, n) {
        var r;
        if (Js.has(n)) return (r = this.projection) != null && r.isProjecting ? Jc(n) : N5(t, n); {
            const s = fA(t),
                i = (Yx(n) ? s.getPropertyValue(n) : s[n]) || 0;
            return typeof i == "string" ? i.trim() : i
        }
    }
    measureInstanceViewportBox(t, {
        transformPagePoint: n
    }) {
        return O1(t, n)
    }
    build(t, n, r) {
        th(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return nh(t, n, r)
    }
}
const pA = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
    },
    mA = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
    };

function gA(e, t, n = 1, r = 0, s = !0) {
    e.pathLength = 1;
    const i = s ? pA : mA;
    e[i.offset] = `${-r}`, e[i.array] = `${t} ${n}`
}
const yA = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];

function F1(e, {
    attrX: t,
    attrY: n,
    attrScale: r,
    pathLength: s,
    pathSpacing: i = 1,
    pathOffset: o = 0,
    ...a
}, l, u, c) {
    if (th(e, a, u), l) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style, e.style = {};
    const {
        attrs: d,
        style: f
    } = e;
    d.transform && (f.transform = d.transform, delete d.transform), (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ? ? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ? ? "fill-box", delete d.transformBox);
    for (const h of yA) d[h] !== void 0 && (f[h] = d[h], delete d[h]);
    t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), s !== void 0 && gA(d, s, i, o, !1)
}
const z1 = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
    $1 = e => typeof e == "string" && e.toLowerCase() === "svg";

function vA(e, t, n, r) {
    I1(e, t, void 0, r);
    for (const s in t.attrs) e.setAttribute(z1.has(s) ? s : Yf(s), t.attrs[s])
}

function B1(e, t, n) {
    const r = nh(e, t, n);
    for (const s in e)
        if (Fe(e[s]) || Fe(t[s])) {
            const i = Zs.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
            r[i] = e[s]
        }
    return r
}
class xA extends M1 {
    constructor() {
        super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Ce
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Js.has(n)) {
            const r = S1(n);
            return r && r.default || 0
        }
        return n = z1.has(n) ? n : Yf(n), t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return B1(t, n, r)
    }
    build(t, n, r) {
        F1(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, s) {
        vA(t, n, r, s)
    }
    mount(t) {
        this.isSVGTag = $1(t.tagName), super.mount(t)
    }
}
const wA = eh.length;

function U1(e) {
    if (!e) return;
    if (!e.isControllingVariants) {
        const n = e.parent ? U1(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial), n
    }
    const t = {};
    for (let n = 0; n < wA; n++) {
        const r = eh[n],
            s = e.props[r];
        (ro(s) || s === !1) && (t[r] = s)
    }
    return t
}

function W1(e, t) {
    if (!Array.isArray(t)) return !1;
    const n = t.length;
    if (n !== e.length) return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r]) return !1;
    return !0
}
const SA = [...Jf].reverse(),
    bA = Jf.length;

function CA(e) {
    return t => Promise.all(t.map(({
        animation: n,
        options: r
    }) => wR(e, n, r)))
}

function EA(e) {
    let t = CA(e),
        n = Bm(),
        r = !0;
    const s = l => (u, c) => {
        var f;
        const d = Ts(e, c, l === "exit" ? (f = e.presenceContext) == null ? void 0 : f.custom : void 0);
        if (d) {
            const {
                transition: h,
                transitionEnd: x,
                ...y
            } = d;
            u = { ...u,
                ...y,
                ...x
            }
        }
        return u
    };

    function i(l) {
        t = l(e)
    }

    function o(l) {
        const {
            props: u
        } = e, c = U1(e.parent) || {}, d = [], f = new Set;
        let h = {},
            x = 1 / 0;
        for (let w = 0; w < bA; w++) {
            const m = SA[w],
                g = n[m],
                v = u[m] !== void 0 ? u[m] : c[m],
                b = ro(v),
                C = m === l ? g.isActive : null;
            C === !1 && (x = w);
            let E = v === c[m] && v !== u[m] && b;
            if (E && r && e.manuallyAnimateOnMount && (E = !1), g.protectedKeys = { ...h
                }, !g.isActive && C === null || !v && !g.prevProp || _l(v) || typeof v == "boolean") continue;
            if (m === "exit" && g.isActive && C !== !0) {
                g.prevResolvedValues && (h = { ...h,
                    ...g.prevResolvedValues
                });
                continue
            }
            const T = TA(g.prevProp, v);
            let P = T || m === l && g.isActive && !E && b || w > x && b,
                j = !1;
            const N = Array.isArray(v) ? v : [v];
            let z = N.reduce(s(m), {});
            C === !1 && (z = {});
            const {
                prevResolvedValues: O = {}
            } = g, G = { ...O,
                ...z
            }, L = F => {
                P = !0, f.has(F) && (j = !0, f.delete(F)), g.needsAnimating[F] = !0;
                const k = e.getValue(F);
                k && (k.liveStyle = !1)
            };
            for (const F in G) {
                const k = z[F],
                    A = O[F];
                if (h.hasOwnProperty(F)) continue;
                let D = !1;
                id(k) && id(A) ? D = !W1(k, A) : D = k !== A, D ? k != null ? L(F) : f.add(F) : k !== void 0 && f.has(F) ? L(F) : g.protectedKeys[F] = !0
            }
            g.prevProp = v, g.prevResolvedValues = z, g.isActive && (h = { ...h,
                ...z
            }), r && e.blockInitialAnimation && (P = !1);
            const Q = E && T;
            P && (!Q || j) && d.push(...N.map(F => {
                const k = {
                    type: m
                };
                if (typeof F == "string" && r && !Q && e.manuallyAnimateOnMount && e.parent) {
                    const {
                        parent: A
                    } = e, D = Ts(A, F);
                    if (A.enteringChildren && D) {
                        const {
                            delayChildren: W
                        } = D.transition || {};
                        k.delay = f1(A.enteringChildren, e, W)
                    }
                }
                return {
                    animation: F,
                    options: k
                }
            }))
        }
        if (f.size) {
            const w = {};
            if (typeof u.initial != "boolean") {
                const m = Ts(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
                m && m.transition && (w.transition = m.transition)
            }
            f.forEach(m => {
                const g = e.getBaseTarget(m),
                    v = e.getValue(m);
                v && (v.liveStyle = !0), w[m] = g ? ? null
            }), d.push({
                animation: w
            })
        }
        let y = !!d.length;
        return r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (y = !1), r = !1, y ? t(d) : Promise.resolve()
    }

    function a(l, u) {
        var d;
        if (n[l].isActive === u) return Promise.resolve();
        (d = e.variantChildren) == null || d.forEach(f => {
            var h;
            return (h = f.animationState) == null ? void 0 : h.setActive(l, u)
        }), n[l].isActive = u;
        const c = o(l);
        for (const f in n) n[f].protectedKeys = {};
        return c
    }
    return {
        animateChanges: o,
        setActive: a,
        setAnimateFunction: i,
        getState: () => n,
        reset: () => {
            n = Bm()
        }
    }
}

function TA(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !W1(t, e) : !1
}

function mr(e = !1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}

function Bm() {
    return {
        animate: mr(!0),
        whileInView: mr(),
        whileHover: mr(),
        whileTap: mr(),
        whileDrag: mr(),
        whileFocus: mr(),
        exit: mr()
    }
}

function Um(e, t) {
    e.min = t.min, e.max = t.max
}

function Rt(e, t) {
    Um(e.x, t.x), Um(e.y, t.y)
}

function Wm(e, t) {
    e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin
}
const H1 = 1e-4,
    PA = 1 - H1,
    kA = 1 + H1,
    K1 = .01,
    RA = 0 - K1,
    AA = 0 + K1;

function He(e) {
    return e.max - e.min
}

function jA(e, t, n) {
    return Math.abs(e - t) <= n
}

function Hm(e, t, n, r = .5) {
    e.origin = r, e.originPoint = he(t.min, t.max, e.origin), e.scale = He(n) / He(t), e.translate = he(n.min, n.max, e.origin) - e.originPoint, (e.scale >= PA && e.scale <= kA || isNaN(e.scale)) && (e.scale = 1), (e.translate >= RA && e.translate <= AA || isNaN(e.translate)) && (e.translate = 0)
}

function Ni(e, t, n, r) {
    Hm(e.x, t.x, n.x, r ? r.originX : void 0), Hm(e.y, t.y, n.y, r ? r.originY : void 0)
}

function Km(e, t, n) {
    e.min = n.min + t.min, e.max = e.min + He(t)
}

function NA(e, t, n) {
    Km(e.x, t.x, n.x), Km(e.y, t.y, n.y)
}

function Gm(e, t, n) {
    e.min = t.min - n.min, e.max = e.min + He(t)
}

function el(e, t, n) {
    Gm(e.x, t.x, n.x), Gm(e.y, t.y, n.y)
}

function Ym(e, t, n, r, s) {
    return e -= t, e = Ja(e, 1 / n, r), s !== void 0 && (e = Ja(e, 1 / s, r)), e
}

function MA(e, t = 0, n = 1, r = .5, s, i = e, o = e) {
    if (Jt.test(t) && (t = parseFloat(t), t = he(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
    let a = he(i.min, i.max, r);
    e === i && (a -= t), e.min = Ym(e.min, t, n, a, s), e.max = Ym(e.max, t, n, a, s)
}

function Qm(e, t, [n, r, s], i, o) {
    MA(e, t[n], t[r], t[s], t.scale, i, o)
}
const _A = ["x", "scaleX", "originX"],
    LA = ["y", "scaleY", "originY"];

function Xm(e, t, n, r) {
    Qm(e.x, t, _A, n ? n.x : void 0, r ? r.x : void 0), Qm(e.y, t, LA, n ? n.y : void 0, r ? r.y : void 0)
}

function qm(e) {
    return e.translate === 0 && e.scale === 1
}

function G1(e) {
    return qm(e.x) && qm(e.y)
}

function Zm(e, t) {
    return e.min === t.min && e.max === t.max
}

function DA(e, t) {
    return Zm(e.x, t.x) && Zm(e.y, t.y)
}

function Jm(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}

function Y1(e, t) {
    return Jm(e.x, t.x) && Jm(e.y, t.y)
}

function eg(e) {
    return He(e.x) / He(e.y)
}

function tg(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}

function Wt(e) {
    return [e("x"), e("y")]
}

function OA(e, t, n) {
    let r = "";
    const s = e.x.translate / t.x,
        i = e.y.translate / t.y,
        o = (n == null ? void 0 : n.z) || 0;
    if ((s || i || o) && (r = `translate3d(${s}px, ${i}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1/t.x}, ${1/t.y}) `), n) {
        const {
            transformPerspective: u,
            rotate: c,
            rotateX: d,
            rotateY: f,
            skewX: h,
            skewY: x
        } = n;
        u && (r = `perspective(${u}px) ${r}`), c && (r += `rotate(${c}deg) `), d && (r += `rotateX(${d}deg) `), f && (r += `rotateY(${f}deg) `), h && (r += `skewX(${h}deg) `), x && (r += `skewY(${x}deg) `)
    }
    const a = e.x.scale * t.x,
        l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`), r || "none"
}
const Q1 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
    IA = Q1.length,
    ng = e => typeof e == "string" ? parseFloat(e) : e,
    rg = e => typeof e == "number" || V.test(e);

function VA(e, t, n, r, s, i) {
    s ? (e.opacity = he(0, n.opacity ? ? 1, FA(r)), e.opacityExit = he(t.opacity ? ? 1, 0, zA(r))) : i && (e.opacity = he(t.opacity ? ? 1, n.opacity ? ? 1, r));
    for (let o = 0; o < IA; o++) {
        const a = `border${Q1[o]}Radius`;
        let l = sg(t, a),
            u = sg(n, a);
        if (l === void 0 && u === void 0) continue;
        l || (l = 0), u || (u = 0), l === 0 || u === 0 || rg(l) === rg(u) ? (e[a] = Math.max(he(ng(l), ng(u), r), 0), (Jt.test(u) || Jt.test(l)) && (e[a] += "%")) : e[a] = u
    }(t.rotate || n.rotate) && (e.rotate = he(t.rotate || 0, n.rotate || 0, r))
}

function sg(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const FA = X1(0, .5, Bx),
    zA = X1(.5, .95, xt);

function X1(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(eo(e, t, r))
}

function $A(e, t, n) {
    const r = Fe(e) ? e : Ws(e);
    return r.start(Kf("", r, t, n)), r.animation
}

function so(e, t, n, r = {
    passive: !0
}) {
    return e.addEventListener(t, n, r), () => e.removeEventListener(t, n)
}
const BA = (e, t) => e.depth - t.depth;
class UA {
    constructor() {
        this.children = [], this.isDirty = !1
    }
    add(t) {
        Nf(this.children, t), this.isDirty = !0
    }
    remove(t) {
        Ya(this.children, t), this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(BA), this.isDirty = !1, this.children.forEach(t)
    }
}

function WA(e, t) {
    const n = We.now(),
        r = ({
            timestamp: s
        }) => {
            const i = s - n;
            i >= t && (ir(r), e(i - t))
        };
    return ie.setup(r, !0), () => ir(r)
}

function ma(e) {
    return Fe(e) ? e.get() : e
}
class HA {
    constructor() {
        this.members = []
    }
    add(t) {
        Nf(this.members, t);
        for (let n = this.members.length - 1; n >= 0; n--) {
            const r = this.members[n];
            if (r === t || r === this.lead || r === this.prevLead) continue;
            const s = r.instance;
            s && s.isConnected === !1 && r.isPresent !== !1 && !r.snapshot && Ya(this.members, r)
        }
        t.scheduleRender()
    }
    remove(t) {
        if (Ya(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        const n = this.members.findIndex(s => t === s);
        if (n === 0) return !1;
        let r;
        for (let s = n; s >= 0; s--) {
            const i = this.members[s],
                o = i.instance;
            if (i.isPresent !== !1 && (!o || o.isConnected !== !1)) {
                r = i;
                break
            }
        }
        return r ? (this.promote(r), !0) : !1
    }
    promote(t, n) {
        const r = this.lead;
        if (t !== r && (this.prevLead = r, this.lead = t, t.show(), r)) {
            r.instance && r.scheduleRender(), t.scheduleRender();
            const s = r.options.layoutDependency,
                i = t.options.layoutDependency;
            if (!(s !== void 0 && i !== void 0 && s === i)) {
                const l = r.instance;
                l && l.isConnected === !1 && !r.snapshot || (t.resumeFrom = r, n && (t.resumeFrom.preserveOpacity = !0), r.snapshot && (t.snapshot = r.snapshot, t.snapshot.latestValues = r.animationValues || r.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0))
            }
            const {
                crossfade: a
            } = t.options;
            a === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            const {
                options: n,
                resumingFrom: r
            } = t;
            n.onExitComplete && n.onExitComplete(), r && r.options.onExitComplete && r.options.onExitComplete()
        })
    }
    scheduleRender() {
        this.members.forEach(t => {
            t.instance && t.scheduleRender(!1)
        })
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
const ga = {
        hasAnimatedSinceResize: !0,
        hasEverUpdated: !1
    },
    Au = ["", "X", "Y", "Z"],
    KA = 1e3;
let GA = 0;

function ju(e, t, n, r) {
    const {
        latestValues: s
    } = t;
    s[e] && (n[e] = s[e], t.setStaticValue(e, 0), r && (r[e] = 0))
}

function q1(e) {
    if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
    const {
        visualElement: t
    } = e.options;
    if (!t) return;
    const n = y1(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {
            layout: s,
            layoutId: i
        } = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", ie, !(s || i))
    }
    const {
        parent: r
    } = e;
    r && !r.hasCheckedOptimisedAppear && q1(r)
}

function Z1({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: n,
    checkIsScrollRoot: r,
    resetTransform: s
}) {
    return class {
        constructor(o = {}, a = t == null ? void 0 : t()) {
            this.id = GA++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                x: 1,
                y: 1
            }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
            }, this.updateProjection = () => {
                this.projectionUpdateScheduled = !1, this.nodes.forEach(XA), this.nodes.forEach(ej), this.nodes.forEach(tj), this.nodes.forEach(qA)
            }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = o, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++) this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new UA)
        }
        addEventListener(o, a) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new _f), this.eventHandlers.get(o).add(a)
        }
        notifyListeners(o, ...a) {
            const l = this.eventHandlers.get(o);
            l && l.notify(...a)
        }
        hasListeners(o) {
            return this.eventHandlers.has(o)
        }
        mount(o) {
            if (this.instance) return;
            this.isSVG = Zf(o) && !QR(o), this.instance = o;
            const {
                layoutId: a,
                layout: l,
                visualElement: u
            } = this.options;
            if (u && !u.current && u.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), e) {
                let c, d = 0;
                const f = () => this.root.updateBlockedByResize = !1;
                ie.read(() => {
                    d = window.innerWidth
                }), e(o, () => {
                    const h = window.innerWidth;
                    h !== d && (d = h, this.root.updateBlockedByResize = !0, c && c(), c = WA(f, 250), ga.hasAnimatedSinceResize && (ga.hasAnimatedSinceResize = !1, this.nodes.forEach(ag)))
                })
            }
            a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({
                delta: c,
                hasLayoutChanged: d,
                hasRelativeLayoutChanged: f,
                layout: h
            }) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0, this.relativeTarget = void 0;
                    return
                }
                const x = this.options.transition || u.getDefaultTransition() || oj,
                    {
                        onLayoutAnimationStart: y,
                        onLayoutAnimationComplete: w
                    } = u.getProps(),
                    m = !this.targetLayout || !Y1(this.targetLayout, h),
                    g = !d && f;
                if (this.options.layoutRoot || this.resumeFrom || g || d && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                    const v = { ...Hf(x, "layout"),
                        onPlay: y,
                        onComplete: w
                    };
                    (u.shouldReduceMotion || this.options.layoutRoot) && (v.delay = 0, v.type = !1), this.startAnimation(v), this.setAnimationOrigin(c, g)
                } else d || ag(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = h
            })
        }
        unmount() {
            this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
            const o = this.getStack();
            o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), ir(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(nj), this.animationId++)
        }
        getTransformTemplate() {
            const {
                visualElement: o
            } = this.options;
            return o && o.getProps().transformTemplate
        }
        willUpdate(o = !0) {
            if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && q1(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                d.shouldResetTransform = !0, d.updateScroll("snapshot"), d.options.layoutRoot && d.willUpdate(!1)
            }
            const {
                layoutId: a,
                layout: l
            } = this.options;
            if (a === void 0 && !l) return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(ig);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(og);
                return
            }
            this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(JA), this.nodes.forEach(YA), this.nodes.forEach(QA)) : this.nodes.forEach(og), this.clearAllSnapshots();
            const a = We.now();
            je.delta = tn(0, 1e3 / 60, a - je.timestamp), je.timestamp = a, je.isProcessing = !0, Su.update.process(je), Su.preRender.process(je), Su.render.process(je), je.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0, Xf.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(ZA), this.sharedNodes.forEach(rj)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, ie.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            ie.postRender(() => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            })
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !He(this.snapshot.measuredBox.x) && !He(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++) this.path[l].updateScroll();
            const o = this.layout;
            this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected = Ce(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
            const {
                visualElement: a
            } = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0)
        }
        updateScroll(o = "measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1), a && this.instance) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: o,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!s) return;
            const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                a = this.projectionDelta && !G1(this.projectionDelta),
                l = this.getTransformTemplate(),
                u = l ? l(this.latestValues, "") : void 0,
                c = u !== this.prevTransformTemplateValue;
            o && this.instance && (a || vr(this.latestValues) || c) && (s(this.instance, u), this.shouldResetTransform = !1, this.scheduleRender())
        }
        measure(o = !0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return o && (l = this.removeTransform(l)), aj(l), {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var u;
            const {
                visualElement: o
            } = this.options;
            if (!o) return Ce();
            const a = o.measureViewportBox();
            if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(lj))) {
                const {
                    scroll: c
                } = this.root;
                c && (ps(a.x, c.offset.x), ps(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(o) {
            var l;
            const a = Ce();
            if (Rt(a, o), (l = this.scroll) != null && l.wasRoot) return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u],
                    {
                        scroll: d,
                        options: f
                    } = c;
                c !== this.root && d && f.layoutScroll && (d.wasRoot && Rt(a, o), ps(a.x, d.offset.x), ps(a.y, d.offset.y))
            }
            return a
        }
        applyTransform(o, a = !1) {
            const l = Ce();
            Rt(l, o);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                !a && c.options.layoutScroll && c.scroll && c !== c.root && ms(l, {
                    x: -c.scroll.offset.x,
                    y: -c.scroll.offset.y
                }), vr(c.latestValues) && ms(l, c.latestValues)
            }
            return vr(this.latestValues) && ms(l, this.latestValues), l
        }
        removeTransform(o) {
            const a = Ce();
            Rt(a, o);
            for (let l = 0; l < this.path.length; l++) {
                const u = this.path[l];
                if (!u.instance || !vr(u.latestValues)) continue;
                dd(u.latestValues) && u.updateSnapshot();
                const c = Ce(),
                    d = u.measurePageBox();
                Rt(c, d), Xm(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c)
            }
            return vr(this.latestValues) && Xm(a, this.latestValues), a
        }
        setTargetDelta(o) {
            this.targetDelta = o, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
        }
        setOptions(o) {
            this.options = { ...this.options,
                ...o,
                crossfade: o.crossfade !== void 0 ? o.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== je.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(o = !1) {
            var h;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== a;
            if (!(o || l && this.isSharedProjectionDirty || this.isProjectionDirty || (h = this.parent) != null && h.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
            const {
                layout: c,
                layoutId: d
            } = this.options;
            if (!this.layout || !(c || d)) return;
            this.resolvedRelativeTargetAt = je.timestamp;
            const f = this.getClosestProjectingParent();
            f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ce(), this.targetWithTransforms = Ce()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), NA(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Rt(this.target, this.layout.layoutBox), D1(this.target, this.targetDelta)) : Rt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || dd(this.parent.latestValues) || L1(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(o, a, l) {
            this.relativeParent = o, this.linkedParentVersion = o.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ce(), this.relativeTargetOrigin = Ce(), el(this.relativeTargetOrigin, a, l), Rt(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var x;
            const o = this.getLead(),
                a = !!this.resumingFrom || this !== o;
            let l = !0;
            if ((this.isProjectionDirty || (x = this.parent) != null && x.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === je.timestamp && (l = !1), l) return;
            const {
                layout: u,
                layoutId: c
            } = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(u || c)) return;
            Rt(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x,
                f = this.treeScale.y;
            oA(this.layoutCorrected, this.treeScale, this.path, a), o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox, o.targetWithTransforms = Ce());
            const {
                target: h
            } = o;
            if (!h) {
                this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                return
            }!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Wm(this.prevProjectionDelta.x, this.projectionDelta.x), Wm(this.prevProjectionDelta.y, this.projectionDelta.y)), Ni(this.projectionDelta, this.layoutCorrected, h, this.latestValues), (this.treeScale.x !== d || this.treeScale.y !== f || !tg(this.projectionDelta.x, this.prevProjectionDelta.x) || !tg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", h))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(o = !0) {
            var a;
            if ((a = this.options.visualElement) == null || a.scheduleRender(), o) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = hs(), this.projectionDelta = hs(), this.projectionDeltaWithTransform = hs()
        }
        setAnimationOrigin(o, a = !1) {
            const l = this.snapshot,
                u = l ? l.latestValues : {},
                c = { ...this.latestValues
                },
                d = hs();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
            const f = Ce(),
                h = l ? l.source : void 0,
                x = this.layout ? this.layout.source : void 0,
                y = h !== x,
                w = this.getStack(),
                m = !w || w.members.length <= 1,
                g = !!(y && !m && this.options.crossfade === !0 && !this.path.some(ij));
            this.animationProgress = 0;
            let v;
            this.mixTargetDelta = b => {
                const C = b / 1e3;
                lg(d.x, o.x, C), lg(d.y, o.y, C), this.setTargetDelta(d), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (el(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox), sj(this.relativeTarget, this.relativeTargetOrigin, f, C), v && DA(this.relativeTarget, v) && (this.isProjectionDirty = !1), v || (v = Ce()), Rt(v, this.relativeTarget)), y && (this.animationValues = c, VA(c, u, this.latestValues, C, g, m)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = C
            }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(o) {
            var a, l, u;
            this.notifyListeners("animationStart"), (a = this.currentAnimation) == null || a.stop(), (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(), this.pendingAnimation && (ir(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ie.update(() => {
                ga.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Ws(0)), this.currentAnimation = $A(this.motionValue, [0, 1e3], { ...o,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: c => {
                        this.mixTargetDelta(c), o.onUpdate && o.onUpdate(c)
                    },
                    onStop: () => {},
                    onComplete: () => {
                        o.onComplete && o.onComplete(), this.completeAnimation()
                    }
                }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
            })
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
            const o = this.getStack();
            o && o.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(KA), this.currentAnimation.stop()), this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {
                targetWithTransforms: a,
                target: l,
                layout: u,
                latestValues: c
            } = o;
            if (!(!a || !l || !u)) {
                if (this !== o && this.layout && u && J1(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || Ce();
                    const d = He(this.layout.layoutBox.x);
                    l.x.min = o.target.x.min, l.x.max = l.x.min + d;
                    const f = He(this.layout.layoutBox.y);
                    l.y.min = o.target.y.min, l.y.max = l.y.min + f
                }
                Rt(a, l), ms(a, c), Ni(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(o, a) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new HA), this.sharedNodes.get(o).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const o = this.getStack();
            return o ? o.lead === this : !0
        }
        getLead() {
            var a;
            const {
                layoutId: o
            } = this.options;
            return o ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this
        }
        getPrevLead() {
            var a;
            const {
                layoutId: o
            } = this.options;
            return o ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0
        }
        getStack() {
            const {
                layoutId: o
            } = this.options;
            if (o) return this.root.sharedNodes.get(o)
        }
        promote({
            needsReset: o,
            transition: a,
            preserveFollowOpacity: l
        } = {}) {
            const u = this.getStack();
            u && u.promote(this, l), o && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const o = this.getStack();
            return o ? o.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {
                visualElement: o
            } = this.options;
            if (!o) return;
            let a = !1;
            const {
                latestValues: l
            } = o;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a) return;
            const u = {};
            l.z && ju("z", o, u, this.animationValues);
            for (let c = 0; c < Au.length; c++) ju(`rotate${Au[c]}`, o, u, this.animationValues), ju(`skew${Au[c]}`, o, u, this.animationValues);
            o.render();
            for (const c in u) o.setStaticValue(c, u[c]), this.animationValues && (this.animationValues[c] = u[c]);
            o.scheduleRender()
        }
        applyProjectionStyles(o, a) {
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) {
                o.visibility = "hidden";
                return
            }
            const l = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1, o.visibility = "", o.opacity = "", o.pointerEvents = ma(a == null ? void 0 : a.pointerEvents) || "", o.transform = l ? l(this.latestValues, "") : "none";
                return
            }
            const u = this.getLead();
            if (!this.projectionDelta || !this.layout || !u.target) {
                this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, o.pointerEvents = ma(a == null ? void 0 : a.pointerEvents) || ""), this.hasProjected && !vr(this.latestValues) && (o.transform = l ? l({}, "") : "none", this.hasProjected = !1);
                return
            }
            o.visibility = "";
            const c = u.animationValues || u.latestValues;
            this.applyTransformsToTarget();
            let d = OA(this.projectionDeltaWithTransform, this.treeScale, c);
            l && (d = l(c, d)), o.transform = d;
            const {
                x: f,
                y: h
            } = this.projectionDelta;
            o.transformOrigin = `${f.origin*100}% ${h.origin*100}% 0`, u.animationValues ? o.opacity = u === this ? c.opacity ? ? this.latestValues.opacity ? ? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : o.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
            for (const x in hd) {
                if (c[x] === void 0) continue;
                const {
                    correct: y,
                    applyTo: w,
                    isCSSVariable: m
                } = hd[x], g = d === "none" ? c[x] : y(c[x], u);
                if (w) {
                    const v = w.length;
                    for (let b = 0; b < v; b++) o[w[b]] = g
                } else m ? this.options.visualElement.renderState.vars[x] = g : o[x] = g
            }
            this.options.layoutId && (o.pointerEvents = u === this ? ma(a == null ? void 0 : a.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(o => {
                var a;
                return (a = o.currentAnimation) == null ? void 0 : a.stop()
            }), this.root.nodes.forEach(ig), this.root.sharedNodes.clear()
        }
    }
}

function YA(e) {
    e.updateLayout()
}

function QA(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const {
            layoutBox: r,
            measuredBox: s
        } = e.layout, {
            animationType: i
        } = e.options, o = t.source !== e.layout.source;
        i === "size" ? Wt(d => {
            const f = o ? t.measuredBox[d] : t.layoutBox[d],
                h = He(f);
            f.min = r[d].min, f.max = f.min + h
        }) : J1(i, t.layoutBox, r) && Wt(d => {
            const f = o ? t.measuredBox[d] : t.layoutBox[d],
                h = He(r[d]);
            f.max = f.min + h, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[d].max = e.relativeTarget[d].min + h)
        });
        const a = hs();
        Ni(a, r, t.layoutBox);
        const l = hs();
        o ? Ni(l, e.applyTransform(s, !0), t.measuredBox) : Ni(l, r, t.layoutBox);
        const u = !G1(a);
        let c = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {
                    snapshot: f,
                    layout: h
                } = d;
                if (f && h) {
                    const x = Ce();
                    el(x, t.layoutBox, f.layoutBox);
                    const y = Ce();
                    el(y, r, h.layoutBox), Y1(x, y) || (c = !0), d.options.layoutRoot && (e.relativeTarget = y, e.relativeTargetOrigin = x, e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: c
        })
    } else if (e.isLead()) {
        const {
            onExitComplete: r
        } = e.options;
        r && r()
    }
    e.options.transition = void 0
}

function XA(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}

function qA(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}

function ZA(e) {
    e.clearSnapshot()
}

function ig(e) {
    e.clearMeasurements()
}

function og(e) {
    e.isLayoutDirty = !1
}

function JA(e) {
    const {
        visualElement: t
    } = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform()
}

function ag(e) {
    e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0
}

function ej(e) {
    e.resolveTargetDelta()
}

function tj(e) {
    e.calcProjection()
}

function nj(e) {
    e.resetSkewAndRotation()
}

function rj(e) {
    e.removeLeadSnapshot()
}

function lg(e, t, n) {
    e.translate = he(t.translate, 0, n), e.scale = he(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint
}

function ug(e, t, n, r) {
    e.min = he(t.min, n.min, r), e.max = he(t.max, n.max, r)
}

function sj(e, t, n, r) {
    ug(e.x, t.x, n.x, r), ug(e.y, t.y, n.y, r)
}

function ij(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const oj = {
        duration: .45,
        ease: [.4, 0, .1, 1]
    },
    cg = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e),
    dg = cg("applewebkit/") && !cg("chrome/") ? Math.round : xt;

function fg(e) {
    e.min = dg(e.min), e.max = dg(e.max)
}

function aj(e) {
    fg(e.x), fg(e.y)
}

function J1(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !jA(eg(t), eg(n), .2)
}

function lj(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot)
}
const uj = Z1({
        attachResizeListener: (e, t) => so(e, "resize", t),
        measureScroll: () => {
            var e, t;
            return {
                x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
                y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
            }
        },
        checkIsScrollRoot: () => !0
    }),
    Nu = {
        current: void 0
    },
    ew = Z1({
        measureScroll: e => ({
            x: e.scrollLeft,
            y: e.scrollTop
        }),
        defaultParent: () => {
            if (!Nu.current) {
                const e = new uj({});
                e.mount(window), e.setOptions({
                    layoutScroll: !0
                }), Nu.current = e
            }
            return Nu.current
        },
        resetTransform: (e, t) => {
            e.style.transform = t !== void 0 ? t : "none"
        },
        checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
    }),
    rh = S.createContext({
        transformPagePoint: e => e,
        isStatic: !1,
        reducedMotion: "never"
    });

function hg(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t)
}

function cj(...e) {
    return t => {
        let n = !1;
        const r = e.map(s => {
            const i = hg(s, t);
            return !n && typeof i == "function" && (n = !0), i
        });
        if (n) return () => {
            for (let s = 0; s < r.length; s++) {
                const i = r[s];
                typeof i == "function" ? i() : hg(e[s], null)
            }
        }
    }
}

function dj(...e) {
    return S.useCallback(cj(...e), e)
}
class fj extends S.Component {
    getSnapshotBeforeUpdate(t) {
        const n = this.props.childRef.current;
        if (n && t.isPresent && !this.props.isPresent && this.props.pop !== !1) {
            const r = n.offsetParent,
                s = ud(r) && r.offsetWidth || 0,
                i = ud(r) && r.offsetHeight || 0,
                o = this.props.sizeRef.current;
            o.height = n.offsetHeight || 0, o.width = n.offsetWidth || 0, o.top = n.offsetTop, o.left = n.offsetLeft, o.right = s - o.width - o.left, o.bottom = i - o.height - o.top
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}

function hj({
    children: e,
    isPresent: t,
    anchorX: n,
    anchorY: r,
    root: s,
    pop: i
}) {
    var f;
    const o = S.useId(),
        a = S.useRef(null),
        l = S.useRef({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
        }),
        {
            nonce: u
        } = S.useContext(rh),
        c = ((f = e.props) == null ? void 0 : f.ref) ? ? (e == null ? void 0 : e.ref),
        d = dj(a, c);
    return S.useInsertionEffect(() => {
        const {
            width: h,
            height: x,
            top: y,
            left: w,
            right: m,
            bottom: g
        } = l.current;
        if (t || i === !1 || !a.current || !h || !x) return;
        const v = n === "left" ? `left: ${w}` : `right: ${m}`,
            b = r === "bottom" ? `bottom: ${g}` : `top: ${y}`;
        a.current.dataset.motionPopId = o;
        const C = document.createElement("style");
        u && (C.nonce = u);
        const E = s ? ? document.head;
        return E.appendChild(C), C.sheet && C.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${h}px !important;
            height: ${x}px !important;
            ${v}px !important;
            ${b}px !important;
          }
        `), () => {
            E.contains(C) && E.removeChild(C)
        }
    }, [t]), p.jsx(fj, {
        isPresent: t,
        childRef: a,
        sizeRef: l,
        pop: i,
        children: i === !1 ? e : S.cloneElement(e, {
            ref: d
        })
    })
}
const pj = ({
    children: e,
    initial: t,
    isPresent: n,
    onExitComplete: r,
    custom: s,
    presenceAffectsLayout: i,
    mode: o,
    anchorX: a,
    anchorY: l,
    root: u
}) => {
    const c = jf(mj),
        d = S.useId();
    let f = !0,
        h = S.useMemo(() => (f = !1, {
            id: d,
            initial: t,
            isPresent: n,
            custom: s,
            onExitComplete: x => {
                c.set(x, !0);
                for (const y of c.values())
                    if (!y) return;
                r && r()
            },
            register: x => (c.set(x, !1), () => c.delete(x))
        }), [n, c, r]);
    return i && f && (h = { ...h
    }), S.useMemo(() => {
        c.forEach((x, y) => c.set(y, !1))
    }, [n]), S.useEffect(() => {
        !n && !c.size && r && r()
    }, [n]), e = p.jsx(hj, {
        pop: o === "popLayout",
        isPresent: n,
        anchorX: a,
        anchorY: l,
        root: u,
        children: e
    }), p.jsx(Nl.Provider, {
        value: h,
        children: e
    })
};

function mj() {
    return new Map
}

function tw(e = !0) {
    const t = S.useContext(Nl);
    if (t === null) return [!0, null];
    const {
        isPresent: n,
        onExitComplete: r,
        register: s
    } = t, i = S.useId();
    S.useEffect(() => {
        if (e) return s(i)
    }, [e]);
    const o = S.useCallback(() => e && r && r(i), [i, r, e]);
    return !n && r ? [!1, o] : [!0]
}
const Yo = e => e.key || "";

function pg(e) {
    const t = [];
    return S.Children.forEach(e, n => {
        S.isValidElement(n) && t.push(n)
    }), t
}
const Fr = ({
        children: e,
        custom: t,
        initial: n = !0,
        onExitComplete: r,
        presenceAffectsLayout: s = !0,
        mode: i = "sync",
        propagate: o = !1,
        anchorX: a = "left",
        anchorY: l = "top",
        root: u
    }) => {
        const [c, d] = tw(o), f = S.useMemo(() => pg(e), [e]), h = o && !c ? [] : f.map(Yo), x = S.useRef(!0), y = S.useRef(f), w = jf(() => new Map), m = S.useRef(new Set), [g, v] = S.useState(f), [b, C] = S.useState(f);
        Nx(() => {
            x.current = !1, y.current = f;
            for (let P = 0; P < b.length; P++) {
                const j = Yo(b[P]);
                h.includes(j) ? (w.delete(j), m.current.delete(j)) : w.get(j) !== !0 && w.set(j, !1)
            }
        }, [b, h.length, h.join("-")]);
        const E = [];
        if (f !== g) {
            let P = [...f];
            for (let j = 0; j < b.length; j++) {
                const N = b[j],
                    z = Yo(N);
                h.includes(z) || (P.splice(j, 0, N), E.push(N))
            }
            return i === "wait" && E.length && (P = E), C(pg(P)), v(f), null
        }
        const {
            forceRender: T
        } = S.useContext(Af);
        return p.jsx(p.Fragment, {
            children: b.map(P => {
                const j = Yo(P),
                    N = o && !c ? !1 : f === b || h.includes(j),
                    z = () => {
                        if (m.current.has(j)) return;
                        if (m.current.add(j), w.has(j)) w.set(j, !0);
                        else return;
                        let O = !0;
                        w.forEach(G => {
                            G || (O = !1)
                        }), O && (T == null || T(), C(y.current), o && (d == null || d()), r && r())
                    };
                return p.jsx(pj, {
                    isPresent: N,
                    initial: !x.current || n ? void 0 : !1,
                    custom: t,
                    presenceAffectsLayout: s,
                    mode: i,
                    root: u,
                    onExitComplete: N ? void 0 : z,
                    anchorX: a,
                    anchorY: l,
                    children: P
                }, j)
            })
        })
    },
    nw = S.createContext({
        strict: !1
    }),
    mg = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
    };
let gg = !1;

function gj() {
    if (gg) return;
    const e = {};
    for (const t in mg) e[t] = {
        isEnabled: n => mg[t].some(r => !!n[r])
    };
    N1(e), gg = !0
}

function rw() {
    return gj(), nA()
}

function yj(e) {
    const t = rw();
    for (const n in e) t[n] = { ...t[n],
        ...e[n]
    };
    N1(t)
}
const vj = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);

function tl(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || vj.has(e)
}
let sw = e => !tl(e);

function xj(e) {
    typeof e == "function" && (sw = t => t.startsWith("on") ? !tl(t) : e(t))
}
try {
    xj(require("@emotion/is-prop-valid").default)
} catch {}

function wj(e, t, n) {
    const r = {};
    for (const s in e) s === "values" && typeof e.values == "object" || (sw(s) || n === !0 && tl(s) || !t && !tl(s) || e.draggable && s.startsWith("onDrag")) && (r[s] = e[s]);
    return r
}
const Dl = S.createContext({});

function Sj(e, t) {
    if (Ll(e)) {
        const {
            initial: n,
            animate: r
        } = e;
        return {
            initial: n === !1 || ro(n) ? n : void 0,
            animate: ro(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}

function bj(e) {
    const {
        initial: t,
        animate: n
    } = Sj(e, S.useContext(Dl));
    return S.useMemo(() => ({
        initial: t,
        animate: n
    }), [yg(t), yg(n)])
}

function yg(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const sh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});

function iw(e, t, n) {
    for (const r in t) !Fe(t[r]) && !V1(r, n) && (e[r] = t[r])
}

function Cj({
    transformTemplate: e
}, t) {
    return S.useMemo(() => {
        const n = sh();
        return th(n, t, e), Object.assign({}, n.vars, n.style)
    }, [t])
}

function Ej(e, t) {
    const n = e.style || {},
        r = {};
    return iw(r, n, e), Object.assign(r, Cj(e, t)), r
}

function Tj(e, t) {
    const n = {},
        r = Ej(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag==="x"?"y":"x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n
}
const ow = () => ({ ...sh(),
    attrs: {}
});

function Pj(e, t, n, r) {
    const s = S.useMemo(() => {
        const i = ow();
        return F1(i, t, $1(r), e.transformTemplate, e.style), { ...i.attrs,
            style: { ...i.style
            }
        }
    }, [t]);
    if (e.style) {
        const i = {};
        iw(i, e.style, e), s.style = { ...i,
            ...s.style
        }
    }
    return s
}
const kj = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

function ih(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(kj.indexOf(e) > -1 || /[A-Z]/u.test(e))
}

function Rj(e, t, n, {
    latestValues: r
}, s, i = !1, o) {
    const l = (o ? ? ih(e) ? Pj : Tj)(t, r, s, e),
        u = wj(t, typeof e == "string", i),
        c = e !== S.Fragment ? { ...u,
            ...l,
            ref: n
        } : {},
        {
            children: d
        } = t,
        f = S.useMemo(() => Fe(d) ? d.get() : d, [d]);
    return S.createElement(e, { ...c,
        children: f
    })
}

function Aj({
    scrapeMotionValuesFromProps: e,
    createRenderState: t
}, n, r, s) {
    return {
        latestValues: jj(n, r, s, e),
        renderState: t()
    }
}

function jj(e, t, n, r) {
    const s = {},
        i = r(e, {});
    for (const f in i) s[f] = ma(i[f]);
    let {
        initial: o,
        animate: a
    } = e;
    const l = Ll(e),
        u = A1(e);
    t && u && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial), a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || o === !1;
    const d = c ? a : o;
    if (d && typeof d != "boolean" && !_l(d)) {
        const f = Array.isArray(d) ? d : [d];
        for (let h = 0; h < f.length; h++) {
            const x = Gf(e, f[h]);
            if (x) {
                const {
                    transitionEnd: y,
                    transition: w,
                    ...m
                } = x;
                for (const g in m) {
                    let v = m[g];
                    if (Array.isArray(v)) {
                        const b = c ? v.length - 1 : 0;
                        v = v[b]
                    }
                    v !== null && (s[g] = v)
                }
                for (const g in y) s[g] = y[g]
            }
        }
    }
    return s
}
const aw = e => (t, n) => {
        const r = S.useContext(Dl),
            s = S.useContext(Nl),
            i = () => Aj(e, t, r, s);
        return n ? i() : jf(i)
    },
    Nj = aw({
        scrapeMotionValuesFromProps: nh,
        createRenderState: sh
    }),
    Mj = aw({
        scrapeMotionValuesFromProps: B1,
        createRenderState: ow
    }),
    _j = Symbol.for("motionComponentSymbol");

function Lj(e, t, n) {
    const r = S.useRef(n);
    S.useInsertionEffect(() => {
        r.current = n
    });
    const s = S.useRef(null);
    return S.useCallback(i => {
        var a;
        i && ((a = e.onMount) == null || a.call(e, i)), t && (i ? t.mount(i) : t.unmount());
        const o = r.current;
        if (typeof o == "function")
            if (i) {
                const l = o(i);
                typeof l == "function" && (s.current = l)
            } else s.current ? (s.current(), s.current = null) : o(i);
        else o && (o.current = i)
    }, [t])
}
const lw = S.createContext({});

function Zr(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}

function Dj(e, t, n, r, s, i) {
    var v, b;
    const {
        visualElement: o
    } = S.useContext(Dl), a = S.useContext(nw), l = S.useContext(Nl), u = S.useContext(rh), c = u.reducedMotion, d = u.skipAnimations, f = S.useRef(null), h = S.useRef(!1);
    r = r || a.renderer, !f.current && r && (f.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: c,
        skipAnimations: d,
        isSVG: i
    }), h.current && f.current && (f.current.manuallyAnimateOnMount = !0));
    const x = f.current,
        y = S.useContext(lw);
    x && !x.projection && s && (x.type === "html" || x.type === "svg") && Oj(f.current, n, s, y);
    const w = S.useRef(!1);
    S.useInsertionEffect(() => {
        x && w.current && x.update(n, l)
    });
    const m = n[g1],
        g = S.useRef(!!m && !((v = window.MotionHandoffIsComplete) != null && v.call(window, m)) && ((b = window.MotionHasOptimisedAnimation) == null ? void 0 : b.call(window, m)));
    return Nx(() => {
        h.current = !0, x && (w.current = !0, window.MotionIsMounted = !0, x.updateFeatures(), x.scheduleRenderMicrotask(), g.current && x.animationState && x.animationState.animateChanges())
    }), S.useEffect(() => {
        x && (!g.current && x.animationState && x.animationState.animateChanges(), g.current && (queueMicrotask(() => {
            var C;
            (C = window.MotionHandoffMarkAsComplete) == null || C.call(window, m)
        }), g.current = !1), x.enteringChildren = void 0)
    }), x
}

function Oj(e, t, n, r) {
    const {
        layoutId: s,
        layout: i,
        drag: o,
        dragConstraints: a,
        layoutScroll: l,
        layoutRoot: u,
        layoutCrossfade: c
    } = t;
    e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : uw(e.parent)), e.projection.setOptions({
        layoutId: s,
        layout: i,
        alwaysMeasureLayout: !!o || a && Zr(a),
        visualElement: e,
        animationType: typeof i == "string" ? i : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u
    })
}

function uw(e) {
    if (e) return e.options.allowProjection !== !1 ? e.projection : uw(e.parent)
}

function Mu(e, {
    forwardMotionProps: t = !1,
    type: n
} = {}, r, s) {
    r && yj(r);
    const i = n ? n === "svg" : ih(e),
        o = i ? Mj : Nj;

    function a(u, c) {
        let d;
        const f = { ...S.useContext(rh),
                ...u,
                layoutId: Ij(u)
            },
            {
                isStatic: h
            } = f,
            x = bj(u),
            y = o(u, h);
        if (!h && jx) {
            Vj();
            const w = Fj(f);
            d = w.MeasureLayout, x.visualElement = Dj(e, y, f, s, w.ProjectionNode, i)
        }
        return p.jsxs(Dl.Provider, {
            value: x,
            children: [d && x.visualElement ? p.jsx(d, {
                visualElement: x.visualElement,
                ...f
            }) : null, Rj(e, u, Lj(y, x.visualElement, c), y, h, t, i)]
        })
    }
    a.displayName = `motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;
    const l = S.forwardRef(a);
    return l[_j] = e, l
}

function Ij({
    layoutId: e
}) {
    const t = S.useContext(Af).id;
    return t && e !== void 0 ? t + "-" + e : e
}

function Vj(e, t) {
    S.useContext(nw).strict
}

function Fj(e) {
    const t = rw(),
        {
            drag: n,
            layout: r
        } = t;
    if (!n && !r) return {};
    const s = { ...n,
        ...r
    };
    return {
        MeasureLayout: n != null && n.isEnabled(e) || r != null && r.isEnabled(e) ? s.MeasureLayout : void 0,
        ProjectionNode: s.ProjectionNode
    }
}

function zj(e, t) {
    if (typeof Proxy > "u") return Mu;
    const n = new Map,
        r = (i, o) => Mu(i, o, e, t),
        s = (i, o) => r(i, o);
    return new Proxy(s, {
        get: (i, o) => o === "create" ? r : (n.has(o) || n.set(o, Mu(o, void 0, e, t)), n.get(o))
    })
}
const $j = (e, t) => t.isSVG ? ? ih(e) ? new xA(t) : new hA(t, {
    allowProjection: e !== S.Fragment
});
class Bj extends cr {
    constructor(t) {
        super(t), t.animationState || (t.animationState = EA(t))
    }
    updateAnimationControlsSubscription() {
        const {
            animate: t
        } = this.node.getProps();
        _l(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {
            animate: t
        } = this.node.getProps(), {
            animate: n
        } = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(), (t = this.unmountControls) == null || t.call(this)
    }
}
let Uj = 0;
class Wj extends cr {
    constructor() {
        super(...arguments), this.id = Uj++
    }
    update() {
        if (!this.node.presenceContext) return;
        const {
            isPresent: t,
            onExitComplete: n
        } = this.node.presenceContext, {
            isPresent: r
        } = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r) return;
        const s = this.node.animationState.setActive("exit", !t);
        n && !t && s.then(() => {
            n(this.id)
        })
    }
    mount() {
        const {
            register: t,
            onExitComplete: n
        } = this.node.presenceContext || {};
        n && n(this.id), t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const Hj = {
    animation: {
        Feature: Bj
    },
    exit: {
        Feature: Wj
    }
};

function xo(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const Kj = e => t => qf(t) && e(t, xo(t));

function Mi(e, t, n, r) {
    return so(e, t, Kj(n), r)
}
const cw = ({
        current: e
    }) => e ? e.ownerDocument.defaultView : null,
    vg = (e, t) => Math.abs(e - t);

function Gj(e, t) {
    const n = vg(e.x, t.x),
        r = vg(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
const xg = new Set(["auto", "scroll"]);
class dw {
    constructor(t, n, {
        transformPagePoint: r,
        contextWindow: s = window,
        dragSnapToOrigin: i = !1,
        distanceThreshold: o = 3,
        element: a
    } = {}) {
        if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = new Map, this.removeScrollListeners = null, this.onElementScroll = h => {
                this.handleScroll(h.target)
            }, this.onWindowScroll = () => {
                this.handleScroll(window)
            }, this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const h = Lu(this.lastMoveEventInfo, this.history),
                    x = this.startEvent !== null,
                    y = Gj(h.offset, {
                        x: 0,
                        y: 0
                    }) >= this.distanceThreshold;
                if (!x && !y) return;
                const {
                    point: w
                } = h, {
                    timestamp: m
                } = je;
                this.history.push({ ...w,
                    timestamp: m
                });
                const {
                    onStart: g,
                    onMove: v
                } = this.handlers;
                x || (g && g(this.lastMoveEvent, h), this.startEvent = this.lastMoveEvent), v && v(this.lastMoveEvent, h)
            }, this.handlePointerMove = (h, x) => {
                this.lastMoveEvent = h, this.lastMoveEventInfo = _u(x, this.transformPagePoint), ie.update(this.updatePoint, !0)
            }, this.handlePointerUp = (h, x) => {
                this.end();
                const {
                    onEnd: y,
                    onSessionEnd: w,
                    resumeAnimation: m
                } = this.handlers;
                if ((this.dragSnapToOrigin || !this.startEvent) && m && m(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const g = Lu(h.type === "pointercancel" ? this.lastMoveEventInfo : _u(x, this.transformPagePoint), this.history);
                this.startEvent && y && y(h, g), w && w(h, g)
            }, !qf(t)) return;
        this.dragSnapToOrigin = i, this.handlers = n, this.transformPagePoint = r, this.distanceThreshold = o, this.contextWindow = s || window;
        const l = xo(t),
            u = _u(l, this.transformPagePoint),
            {
                point: c
            } = u,
            {
                timestamp: d
            } = je;
        this.history = [{ ...c,
            timestamp: d
        }];
        const {
            onSessionStart: f
        } = n;
        f && f(t, Lu(u, this.history)), this.removeListeners = go(Mi(this.contextWindow, "pointermove", this.handlePointerMove), Mi(this.contextWindow, "pointerup", this.handlePointerUp), Mi(this.contextWindow, "pointercancel", this.handlePointerUp)), a && this.startScrollTracking(a)
    }
    startScrollTracking(t) {
        let n = t.parentElement;
        for (; n;) {
            const r = getComputedStyle(n);
            (xg.has(r.overflowX) || xg.has(r.overflowY)) && this.scrollPositions.set(n, {
                x: n.scrollLeft,
                y: n.scrollTop
            }), n = n.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }), window.addEventListener("scroll", this.onElementScroll, {
            capture: !0,
            passive: !0
        }), window.addEventListener("scroll", this.onWindowScroll, {
            passive: !0
        }), this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }), window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const n = this.scrollPositions.get(t);
        if (!n) return;
        const r = t === window,
            s = r ? {
                x: window.scrollX,
                y: window.scrollY
            } : {
                x: t.scrollLeft,
                y: t.scrollTop
            },
            i = {
                x: s.x - n.x,
                y: s.y - n.y
            };
        i.x === 0 && i.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(t, s), ie.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), ir(this.updatePoint)
    }
}

function _u(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}

function wg(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}

function Lu({
    point: e
}, t) {
    return {
        point: e,
        delta: wg(e, fw(t)),
        offset: wg(e, Yj(t)),
        velocity: Qj(t, .1)
    }
}

function Yj(e) {
    return e[0]
}

function fw(e) {
    return e[e.length - 1]
}

function Qj(e, t) {
    if (e.length < 2) return {
        x: 0,
        y: 0
    };
    let n = e.length - 1,
        r = null;
    const s = fw(e);
    for (; n >= 0 && (r = e[n], !(s.timestamp - r.timestamp > wt(t)));) n--;
    if (!r) return {
        x: 0,
        y: 0
    };
    r === e[0] && e.length > 2 && s.timestamp - r.timestamp > wt(t) * 2 && (r = e[1]);
    const i = yt(s.timestamp - r.timestamp);
    if (i === 0) return {
        x: 0,
        y: 0
    };
    const o = {
        x: (s.x - r.x) / i,
        y: (s.y - r.y) / i
    };
    return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o
}

function Xj(e, {
    min: t,
    max: n
}, r) {
    return t !== void 0 && e < t ? e = r ? he(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? he(n, e, r.max) : Math.min(e, n)), e
}

function Sg(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}

function qj(e, {
    top: t,
    left: n,
    bottom: r,
    right: s
}) {
    return {
        x: Sg(e.x, n, s),
        y: Sg(e.y, t, r)
    }
}

function bg(e, t) {
    let n = t.min - e.min,
        r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
        min: n,
        max: r
    }
}

function Zj(e, t) {
    return {
        x: bg(e.x, t.x),
        y: bg(e.y, t.y)
    }
}

function Jj(e, t) {
    let n = .5;
    const r = He(e),
        s = He(t);
    return s > r ? n = eo(t.min, t.max - r, e.min) : r > s && (n = eo(e.min, e.max - s, t.min)), tn(0, 1, n)
}

function eN(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n
}
const pd = .35;

function tN(e = pd) {
    return e === !1 ? e = 0 : e === !0 && (e = pd), {
        x: Cg(e, "left", "right"),
        y: Cg(e, "top", "bottom")
    }
}

function Cg(e, t, n) {
    return {
        min: Eg(e, t),
        max: Eg(e, n)
    }
}

function Eg(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const nN = new WeakMap;
class rN {
    constructor(t) {
        this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
            x: 0,
            y: 0
        }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Ce(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t
    }
    start(t, {
        snapToCursor: n = !1,
        distanceThreshold: r
    } = {}) {
        const {
            presenceContext: s
        } = this.visualElement;
        if (s && s.isPresent === !1) return;
        const i = d => {
                n && this.snapToCursor(xo(d).point), this.stopAnimation()
            },
            o = (d, f) => {
                const {
                    drag: h,
                    dragPropagation: x,
                    onDragStart: y
                } = this.getProps();
                if (h && !x && (this.openDragLock && this.openDragLock(), this.openDragLock = MR(h), !this.openDragLock)) return;
                this.latestPointerEvent = d, this.latestPanInfo = f, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Wt(m => {
                    let g = this.getAxisMotionValue(m).get() || 0;
                    if (Jt.test(g)) {
                        const {
                            projection: v
                        } = this.visualElement;
                        if (v && v.layout) {
                            const b = v.layout.layoutBox[m];
                            b && (g = He(b) * (parseFloat(g) / 100))
                        }
                    }
                    this.originPoint[m] = g
                }), y && ie.update(() => y(d, f), !1, !0), od(this.visualElement, "transform");
                const {
                    animationState: w
                } = this.visualElement;
                w && w.setActive("whileDrag", !0)
            },
            a = (d, f) => {
                this.latestPointerEvent = d, this.latestPanInfo = f;
                const {
                    dragPropagation: h,
                    dragDirectionLock: x,
                    onDirectionLock: y,
                    onDrag: w
                } = this.getProps();
                if (!h && !this.openDragLock) return;
                const {
                    offset: m
                } = f;
                if (x && this.currentDirection === null) {
                    this.currentDirection = iN(m), this.currentDirection !== null && y && y(this.currentDirection);
                    return
                }
                this.updateAxis("x", f.point, m), this.updateAxis("y", f.point, m), this.visualElement.render(), w && ie.update(() => w(d, f), !1, !0)
            },
            l = (d, f) => {
                this.latestPointerEvent = d, this.latestPanInfo = f, this.stop(d, f), this.latestPointerEvent = null, this.latestPanInfo = null
            },
            u = () => {
                const {
                    dragSnapToOrigin: d
                } = this.getProps();
                (d || this.constraints) && this.startAnimation({
                    x: 0,
                    y: 0
                })
            },
            {
                dragSnapToOrigin: c
            } = this.getProps();
        this.panSession = new dw(t, {
            onSessionStart: i,
            onStart: o,
            onMove: a,
            onSessionEnd: l,
            resumeAnimation: u
        }, {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: cw(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, n) {
        const r = t || this.latestPointerEvent,
            s = n || this.latestPanInfo,
            i = this.isDragging;
        if (this.cancel(), !i || !s || !r) return;
        const {
            velocity: o
        } = s;
        this.startAnimation(o);
        const {
            onDragEnd: a
        } = this.getProps();
        a && ie.postRender(() => a(r, s))
    }
    cancel() {
        this.isDragging = !1;
        const {
            projection: t,
            animationState: n
        } = this.visualElement;
        t && (t.isAnimationBlocked = !1), this.endPanSession();
        const {
            dragPropagation: r
        } = this.getProps();
        !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(), this.panSession = void 0
    }
    updateAxis(t, n, r) {
        const {
            drag: s
        } = this.getProps();
        if (!r || !Qo(t, s, this.currentDirection)) return;
        const i = this.getAxisMotionValue(t);
        let o = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (o = Xj(o, this.constraints[t], this.elastic[t])), i.set(o)
    }
    resolveConstraints() {
        var i;
        const {
            dragConstraints: t,
            dragElastic: n
        } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (i = this.visualElement.projection) == null ? void 0 : i.layout, s = this.constraints;
        t && Zr(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = qj(r.layoutBox, t) : this.constraints = !1, this.elastic = tN(n), s !== this.constraints && !Zr(t) && r && this.constraints && !this.hasMutatedConstraints && Wt(o => {
            this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = eN(r.layoutBox[o], this.constraints[o]))
        })
    }
    resolveRefConstraints() {
        const {
            dragConstraints: t,
            onMeasureDragConstraints: n
        } = this.getProps();
        if (!t || !Zr(t)) return !1;
        const r = t.current;
        Us(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
        const {
            projection: s
        } = this.visualElement;
        if (!s || !s.layout) return !1;
        const i = aA(r, s.root, this.visualElement.getTransformPagePoint());
        let o = Zj(s.layout.layoutBox, i);
        if (n) {
            const a = n(sA(o));
            this.hasMutatedConstraints = !!a, a && (o = _1(a))
        }
        return o
    }
    startAnimation(t) {
        const {
            drag: n,
            dragMomentum: r,
            dragElastic: s,
            dragTransition: i,
            dragSnapToOrigin: o,
            onDragTransitionEnd: a
        } = this.getProps(), l = this.constraints || {}, u = Wt(c => {
            if (!Qo(c, n, this.currentDirection)) return;
            let d = l && l[c] || {};
            o && (d = {
                min: 0,
                max: 0
            });
            const f = s ? 200 : 1e6,
                h = s ? 40 : 1e7,
                x = {
                    type: "inertia",
                    velocity: r ? t[c] : 0,
                    bounceStiffness: f,
                    bounceDamping: h,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...i,
                    ...d
                };
            return this.startAxisValueAnimation(c, x)
        });
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return od(this.visualElement, t), r.start(Kf(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        Wt(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`,
            r = this.visualElement.getProps(),
            s = r[n];
        return s || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        Wt(n => {
            const {
                drag: r
            } = this.getProps();
            if (!Qo(n, r, this.currentDirection)) return;
            const {
                projection: s
            } = this.visualElement, i = this.getAxisMotionValue(n);
            if (s && s.layout) {
                const {
                    min: o,
                    max: a
                } = s.layout.layoutBox[n], l = i.get() || 0;
                i.set(t[n] - he(o, a, .5) + l)
            }
        })
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        const {
            drag: t,
            dragConstraints: n
        } = this.getProps(), {
            projection: r
        } = this.visualElement;
        if (!Zr(n) || !r || !this.constraints) return;
        this.stopAnimation();
        const s = {
            x: 0,
            y: 0
        };
        Wt(o => {
            const a = this.getAxisMotionValue(o);
            if (a && this.constraints !== !1) {
                const l = a.get();
                s[o] = Jj({
                    min: l,
                    max: l
                }, this.constraints[o])
            }
        });
        const {
            transformTemplate: i
        } = this.visualElement.getProps();
        this.visualElement.current.style.transform = i ? i({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.constraints = !1, this.resolveConstraints(), Wt(o => {
            if (!Qo(o, t, null)) return;
            const a = this.getAxisMotionValue(o),
                {
                    min: l,
                    max: u
                } = this.constraints[o];
            a.set(he(l, u, s[o]))
        }), this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current) return;
        nN.set(this.visualElement, this);
        const t = this.visualElement.current,
            n = Mi(t, "pointerdown", u => {
                const {
                    drag: c,
                    dragListener: d = !0
                } = this.getProps(), f = u.target, h = f !== t && VR(f);
                c && d && !h && this.start(u)
            });
        let r;
        const s = () => {
                const {
                    dragConstraints: u
                } = this.getProps();
                Zr(u) && u.current && (this.constraints = this.resolveRefConstraints(), r || (r = sN(t, u.current, () => this.scalePositionWithinConstraints())))
            },
            {
                projection: i
            } = this.visualElement,
            o = i.addEventListener("measure", s);
        i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), ie.read(s);
        const a = so(window, "resize", () => this.scalePositionWithinConstraints()),
            l = i.addEventListener("didUpdate", ({
                delta: u,
                hasLayoutChanged: c
            }) => {
                this.isDragging && c && (Wt(d => {
                    const f = this.getAxisMotionValue(d);
                    f && (this.originPoint[d] += u[d].translate, f.set(f.get() + u[d].translate))
                }), this.visualElement.render())
            });
        return () => {
            a(), n(), o(), l && l(), r && r()
        }
    }
    getProps() {
        const t = this.visualElement.getProps(),
            {
                drag: n = !1,
                dragDirectionLock: r = !1,
                dragPropagation: s = !1,
                dragConstraints: i = !1,
                dragElastic: o = pd,
                dragMomentum: a = !0
            } = t;
        return { ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: s,
            dragConstraints: i,
            dragElastic: o,
            dragMomentum: a
        }
    }
}

function Tg(e) {
    let t = !0;
    return () => {
        if (t) {
            t = !1;
            return
        }
        e()
    }
}

function sN(e, t, n) {
    const r = Mm(e, Tg(n)),
        s = Mm(t, Tg(n));
    return () => {
        r(), s()
    }
}

function Qo(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}

function iN(e, t = 10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n
}
class oN extends cr {
    constructor(t) {
        super(t), this.removeGroupControls = xt, this.removeListeners = xt, this.controls = new rN(t)
    }
    mount() {
        const {
            dragControls: t
        } = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || xt
    }
    update() {
        const {
            dragControls: t
        } = this.node.getProps(), {
            dragControls: n
        } = this.node.prevProps || {};
        t !== n && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession()
    }
}
const Du = e => (t, n) => {
    e && ie.update(() => e(t, n), !1, !0)
};
class aN extends cr {
    constructor() {
        super(...arguments), this.removePointerDownListener = xt
    }
    onPointerDown(t) {
        this.session = new dw(t, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: cw(this.node)
        })
    }
    createPanHandlers() {
        const {
            onPanSessionStart: t,
            onPanStart: n,
            onPan: r,
            onPanEnd: s
        } = this.node.getProps();
        return {
            onSessionStart: Du(t),
            onStart: Du(n),
            onMove: Du(r),
            onEnd: (i, o) => {
                delete this.session, s && ie.postRender(() => s(i, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Mi(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(), this.session && this.session.end()
    }
}
let Ou = !1;
class lN extends S.Component {
    componentDidMount() {
        const {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r,
            layoutId: s
        } = this.props, {
            projection: i
        } = t;
        i && (n.group && n.group.add(i), r && r.register && s && r.register(i), Ou && i.root.didUpdate(), i.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }), i.setOptions({ ...i.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })), ga.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {
            layoutDependency: n,
            visualElement: r,
            drag: s,
            isPresent: i
        } = this.props, {
            projection: o
        } = r;
        return o && (o.isPresent = i, t.layoutDependency !== n && o.setOptions({ ...o.options,
            layoutDependency: n
        }), Ou = !0, s || t.layoutDependency !== n || n === void 0 || t.isPresent !== i ? o.willUpdate() : this.safeToRemove(), t.isPresent !== i && (i ? o.promote() : o.relegate() || ie.postRender(() => {
            const a = o.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }))), null
    }
    componentDidUpdate() {
        const {
            projection: t
        } = this.props.visualElement;
        t && (t.root.didUpdate(), Xf.postRender(() => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }))
    }
    componentWillUnmount() {
        const {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r
        } = this.props, {
            projection: s
        } = t;
        Ou = !0, s && (s.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(s), r && r.deregister && r.deregister(s))
    }
    safeToRemove() {
        const {
            safeToRemove: t
        } = this.props;
        t && t()
    }
    render() {
        return null
    }
}

function hw(e) {
    const [t, n] = tw(), r = S.useContext(Af);
    return p.jsx(lN, { ...e,
        layoutGroup: r,
        switchLayoutGroup: S.useContext(lw),
        isPresent: t,
        safeToRemove: n
    })
}
const uN = {
    pan: {
        Feature: aN
    },
    drag: {
        Feature: oN,
        ProjectionNode: ew,
        MeasureLayout: hw
    }
};

function Pg(e, t, n) {
    const {
        props: r
    } = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const s = "onHover" + n,
        i = r[s];
    i && ie.postRender(() => i(t, xo(t)))
}
class cN extends cr {
    mount() {
        const {
            current: t
        } = this.node;
        t && (this.unmount = LR(t, (n, r) => (Pg(this.node, r, "Start"), s => Pg(this.node, s, "End"))))
    }
    unmount() {}
}
class dN extends cr {
    constructor() {
        super(...arguments), this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }!t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
    }
    mount() {
        this.unmount = go(so(this.node.current, "focus", () => this.onFocus()), so(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}

function kg(e, t, n) {
    const {
        props: r
    } = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const s = "onTap" + (n === "End" ? "" : n),
        i = r[s];
    i && ie.postRender(() => i(t, xo(t)))
}
class fN extends cr {
    mount() {
        const {
            current: t
        } = this.node;
        if (!t) return;
        const {
            globalTapTarget: n,
            propagate: r
        } = this.node.props;
        this.unmount = zR(t, (s, i) => (kg(this.node, i, "Start"), (o, {
            success: a
        }) => kg(this.node, o, a ? "End" : "Cancel")), {
            useGlobalTarget: n,
            stopPropagation: (r == null ? void 0 : r.tap) === !1
        })
    }
    unmount() {}
}
const md = new WeakMap,
    Iu = new WeakMap,
    hN = e => {
        const t = md.get(e.target);
        t && t(e)
    },
    pN = e => {
        e.forEach(hN)
    };

function mN({
    root: e,
    ...t
}) {
    const n = e || document;
    Iu.has(n) || Iu.set(n, {});
    const r = Iu.get(n),
        s = JSON.stringify(t);
    return r[s] || (r[s] = new IntersectionObserver(pN, {
        root: e,
        ...t
    })), r[s]
}

function gN(e, t, n) {
    const r = mN(t);
    return md.set(e, n), r.observe(e), () => {
        md.delete(e), r.unobserve(e)
    }
}
const yN = {
    some: 0,
    all: 1
};
class vN extends cr {
    constructor() {
        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {
            viewport: t = {}
        } = this.node.getProps(), {
            root: n,
            margin: r,
            amount: s = "some",
            once: i
        } = t, o = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof s == "number" ? s : yN[s]
        }, a = l => {
            const {
                isIntersecting: u
            } = l;
            if (this.isInView === u || (this.isInView = u, i && !u && this.hasEnteredView)) return;
            u && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {
                onViewportEnter: c,
                onViewportLeave: d
            } = this.node.getProps(), f = u ? c : d;
            f && f(l)
        };
        return gN(this.node.current, o, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u") return;
        const {
            props: t,
            prevProps: n
        } = this.node;
        ["amount", "margin", "root"].some(xN(t, n)) && this.startObserver()
    }
    unmount() {}
}

function xN({
    viewport: e = {}
}, {
    viewport: t = {}
} = {}) {
    return n => e[n] !== t[n]
}
const wN = {
        inView: {
            Feature: vN
        },
        tap: {
            Feature: fN
        },
        focus: {
            Feature: dN
        },
        hover: {
            Feature: cN
        }
    },
    SN = {
        layout: {
            ProjectionNode: ew,
            MeasureLayout: hw
        }
    },
    bN = { ...Hj,
        ...wN,
        ...uN,
        ...SN
    },
    $ = zj(bN, $j),
    CN = 1,
    EN = "e60ae8d7-4fb5-4fa1-9acf-26bfca5fc1e6",
    TN = "7c1de2c8-7b76-4cb4-92f4-ec25f4209146",
    PN = "/__l5e/assets-v1/e60ae8d7-4fb5-4fa1-9acf-26bfca5fc1e6/song.mp3",
    kN = "a/v1/7c1de2c8-7b76-4cb4-92f4-ec25f4209146/e60ae8d7-4fb5-4fa1-9acf-26bfca5fc1e6/song.mp3",
    RN = "song.mp3",
    AN = 2773930,
    jN = "audio/mpeg",
    NN = "2026-06-20T19:09:37Z",
    pw = {
        version: CN,
        asset_id: EN,
        project_id: TN,
        url: PN,
        r2_key: kN,
        original_filename: RN,
        size: AN,
        content_type: jN,
        created_at: NN
    },
    MN = ({
        onDark: e = !1
    }) => {
        const [t, n] = S.useState(!0), r = .55, [s, i] = S.useState(!0), o = S.useRef(null), a = S.useRef(null);
        S.useEffect(() => {
            const d = new Audio(pw.url);
            d.loop = !0, d.volume = 0, d.preload = "auto", o.current = d;
            const f = setTimeout(() => i(!1), 7e3);
            return () => {
                clearTimeout(f), a.current && cancelAnimationFrame(a.current), d.pause(), d.src = ""
            }
        }, []);
        const l = S.useCallback((d, f = 400) => {
                const h = o.current;
                if (!h) return;
                a.current && cancelAnimationFrame(a.current);
                const x = h.volume,
                    y = performance.now(),
                    w = m => {
                        const g = m - y,
                            v = Math.min(g / f, 1),
                            b = 1 - Math.pow(1 - v, 3);
                        h.volume = Math.max(0, Math.min(1, x + (d - x) * b)), v < 1 && (a.current = requestAnimationFrame(w))
                    };
                a.current = requestAnimationFrame(w)
            }, []),
            u = () => {
                o.current && (t ? (o.current.volume = 0, o.current.play().catch(() => {}), l(r, 800), n(!1), i(!1)) : (l(0, 400), setTimeout(() => {
                    var d;
                    return (d = o.current) == null ? void 0 : d.pause()
                }, 420), n(!0)))
            },
            c = () => {
                o.current && (o.current.volume = 0, o.current.play().catch(() => {}), l(r, 1e3), n(!1), i(!1))
            };
        return p.jsxs(p.Fragment, {
            children: [p.jsx(Fr, {
                children: s && p.jsxs($.button, {
                    initial: {
                        opacity: 0,
                        y: -8,
                        scale: .94
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        y: -8,
                        scale: .94
                    },
                    transition: {
                        duration: .6,
                        ease: [.22, 1, .36, 1]
                    },
                    onClick: c,
                    className: `fixed z-[59] flex max-w-[78vw] sm:max-w-xs items-center gap-2 rounded-2xl px-3.5 py-2.5 text-left
              top-[calc(max(1rem,env(safe-area-inset-top))+3.5rem)] sm:top-[calc(max(1rem,env(safe-area-inset-top))+3.75rem)]
              right-[max(1rem,env(safe-area-inset-right))]
              ${e?"glass-dark text-moonlight":"glass text-foreground/85"}`,
                    style: {
                        filter: "drop-shadow(0 12px 30px hsl(345 60% 40% / 0.25))"
                    },
                    children: [p.jsx("span", {
                        "aria-hidden": !0,
                        className: `absolute -top-[6px] right-5 h-3 w-3 rotate-45 rounded-[3px] border ${e?"bg-[hsl(250_40%_25%/0.7)] border-white/15":"bg-white/70 border-white/60"}`
                    }), p.jsx($.span, {
                        animate: {
                            rotate: [0, 14, -14, 0]
                        },
                        transition: {
                            duration: 2.2,
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        className: "text-base shrink-0",
                        children: "🎵"
                    }), p.jsx("span", {
                        className: "font-serif text-[12.5px] sm:text-[13.5px] italic leading-snug tracking-wide",
                        children: "Tap the music note for the full experience"
                    })]
                })
            }), p.jsxs($.button, {
                onClick: u,
                whileHover: {
                    scale: 1.08
                },
                whileTap: {
                    scale: .92
                },
                transition: {
                    type: "spring",
                    stiffness: 380,
                    damping: 18
                },
                "aria-label": t ? "Unmute music" : "Mute music",
                className: `fixed z-[60] flex items-center justify-center rounded-full
          top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))]
          h-11 w-11 sm:h-12 sm:w-12 ${e?"glass-dark text-moonlight":"glass text-foreground/80"}`,
                children: [p.jsx($.span, {
                    initial: {
                        scale: .6,
                        opacity: 0,
                        rotate: -15
                    },
                    animate: {
                        scale: 1,
                        opacity: 1,
                        rotate: 0
                    },
                    transition: {
                        duration: .35,
                        ease: [.22, 1, .36, 1]
                    },
                    children: t ? p.jsxs("svg", {
                        viewBox: "0 0 24 24",
                        className: "h-5 w-5",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [p.jsx("polygon", {
                            points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                        }), p.jsx("line", {
                            x1: "23",
                            y1: "9",
                            x2: "17",
                            y2: "15"
                        }), p.jsx("line", {
                            x1: "17",
                            y1: "9",
                            x2: "23",
                            y2: "15"
                        })]
                    }) : p.jsxs("svg", {
                        viewBox: "0 0 24 24",
                        className: "h-5 w-5",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [p.jsx("polygon", {
                            points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                        }), p.jsx("path", {
                            d: "M15.54 8.46a5 5 0 0 1 0 7.07"
                        }), p.jsx("path", {
                            d: "M19.07 4.93a10 10 0 0 1 0 14.14"
                        })]
                    })
                }, t ? "mute" : "unmute"), !t && p.jsx($.span, {
                    className: "pointer-events-none absolute inset-0 rounded-full",
                    initial: {
                        opacity: .6,
                        scale: 1
                    },
                    animate: {
                        opacity: 0,
                        scale: 1.7
                    },
                    transition: {
                        duration: 1.8,
                        repeat: 1 / 0,
                        ease: "easeOut"
                    },
                    style: {
                        boxShadow: "0 0 0 2px hsl(var(--rose) / 0.55)"
                    }
                })]
            })]
        })
    },
    _N = 1,
    LN = "fb28793c-3c90-4311-af92-60bfab3d5f7f",
    DN = "7c1de2c8-7b76-4cb4-92f4-ec25f4209146",
    ON = "/__l5e/assets-v1/fb28793c-3c90-4311-af92-60bfab3d5f7f/ahmii-logo.png",
    IN = "a/v1/7c1de2c8-7b76-4cb4-92f4-ec25f4209146/fb28793c-3c90-4311-af92-60bfab3d5f7f/ahmii-logo.png",
    VN = "ahmii-logo.png",
    FN = 12327,
    zN = "image/png",
    $N = "2026-06-22T11:54:33Z",
    BN = {
        version: _N,
        asset_id: LN,
        project_id: DN,
        url: ON,
        r2_key: IN,
        original_filename: VN,
        size: FN,
        content_type: zN,
        created_at: $N
    },
    UN = [{
        label: "Website",
        href: "https://ahmiicodes.site/products",
        icon: p.jsxs("svg", {
            viewBox: "0 0 24 24",
            className: "h-5 w-5",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [p.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "10"
            }), p.jsx("path", {
                d: "M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"
            })]
        })
    }, {
        label: "Instagram",
        href: "https://www.instagram.com/ahmiicodes/",
        icon: p.jsxs("svg", {
            viewBox: "0 0 24 24",
            className: "h-5 w-5",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [p.jsx("rect", {
                x: "3",
                y: "3",
                width: "18",
                height: "18",
                rx: "5"
            }), p.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "4"
            }), p.jsx("circle", {
                cx: "17.5",
                cy: "6.5",
                r: "1",
                fill: "currentColor"
            })]
        })
    }, {
        label: "WhatsApp",
        href: "https://wa.me/923263820112",
        icon: p.jsx("svg", {
            viewBox: "0 0 24 24",
            className: "h-5 w-5",
            fill: "currentColor",
            children: p.jsx("path", {
                d: "M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2c-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.5-.3M12 22a10 10 0 0 1-5-1.4L2 22l1.4-4.9A10 10 0 1 1 12 22m0-18a8 8 0 0 0-6.8 12.3l.2.3-.8 3 3-.8.3.2A8 8 0 1 0 12 4"
            })
        })
    }],
    WN = () => {
        const [e, t] = S.useState(!1), n = S.useRef(null);
        return S.useEffect(() => {
            if (!e) return;
            const r = s => {
                n.current && !n.current.contains(s.target) && t(!1)
            };
            return document.addEventListener("mousedown", r), () => document.removeEventListener("mousedown", r)
        }, [e]), p.jsxs("div", {
            ref: n,
            className: "fixed z-[60] bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] flex flex-col items-end gap-2",
            children: [p.jsx(Fr, {
                children: e && p.jsx($.div, {
                    initial: {
                        opacity: 0,
                        y: 8,
                        scale: .95
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        y: 8,
                        scale: .95
                    },
                    transition: {
                        duration: .22,
                        ease: [.22, 1, .36, 1]
                    },
                    className: "rounded-2xl p-2 shadow-xl backdrop-blur-md",
                    style: {
                        background: "linear-gradient(135deg, hsl(240 10% 10% / 0.92), hsl(240 8% 16% / 0.92))",
                        border: "1px solid hsl(35 30% 92% / 0.12)",
                        color: "hsl(var(--offwhite))"
                    },
                    children: p.jsx("div", {
                        className: "flex items-center gap-1",
                        children: UN.map(r => p.jsx("a", {
                            href: r.href,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "aria-label": r.label,
                            title: r.label,
                            className: "grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-white/10",
                            style: {
                                color: "hsl(var(--offwhite))"
                            },
                            children: r.icon
                        }, r.label))
                    })
                })
            }), p.jsx("button", {
                type: "button",
                "aria-label": "Ahmii Codes",
                onClick: () => t(r => !r),
                className: "grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-full transition-transform hover:scale-105 active:scale-95",
                style: {
                    background: "hsl(240 10% 10%)",
                    border: "1px solid hsl(35 30% 92% / 0.18)",
                    boxShadow: "0 10px 28px -10px hsl(240 30% 4% / 0.7)"
                },
                children: p.jsx("img", {
                    src: BN.url,
                    alt: "Ahmii Codes",
                    loading: "lazy",
                    className: "h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover"
                })
            })]
        })
    },
    HN = ({
        onClick: e,
        onDark: t = !1
    }) => p.jsx($.button, {
        initial: {
            opacity: 0,
            x: -10
        },
        animate: {
            opacity: 1,
            x: 0
        },
        transition: {
            delay: .4,
            duration: .6,
            ease: [.22, 1, .36, 1]
        },
        onClick: e,
        "aria-label": "Go back",
        className: `fixed z-50 flex items-center justify-center rounded-full transition-all duration-300
      top-[max(1rem,env(safe-area-inset-top))] left-[max(1rem,env(safe-area-inset-left))]
      h-11 w-11 sm:h-12 sm:w-12 ${t?"glass-dark text-moonlight":"glass text-foreground/80"}`,
        whileHover: {
            scale: 1.08
        },
        whileTap: {
            scale: .92
        },
        children: p.jsx("svg", {
            width: "18",
            height: "18",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: p.jsx("path", {
                d: "M19 12H5M12 19l-7-7 7-7"
            })
        })
    }),
    dr = ({
        children: e,
        onBack: t,
        dark: n = !1,
        background: r,
        className: s = ""
    }) => p.jsxs("section", {
        className: `relative min-h-screen w-full overflow-hidden scene-pad text-foreground ${s}`,
        style: {
            background: "transparent"
        },
        children: [r, t && p.jsx(HN, {
            onClick: t,
            onDark: n
        }), p.jsx($.div, {
            initial: {
                opacity: 0,
                y: 18
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: 1,
                ease: [.22, 1, .36, 1]
            },
            className: "relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-12",
            children: e
        })]
    }),
    KN = {
        heart: ["♡", "❤︎", "♥"],
        petal: ["✿", "❀", "❁", "✾"],
        sparkle: ["✦", "✧", "✨", "·"],
        firefly: ["•"],
        ribbon: ["⌒", "～"],
        butterfly: ["✦"],
        star: ["★", "✦", "✧"]
    },
    Xr = (e, t) => Math.random() * (t - e) + e,
    ve = ({
        kind: e = "heart",
        count: t = 18,
        className: n = "",
        colorClass: r = "text-rose/70",
        sizeRange: s = [.9, 1.8],
        speedRange: i = [12, 22],
        drift: o = !0
    }) => {
        const a = S.useMemo(() => Array.from({
            length: t
        }).map((l, u) => {
            const c = KN[e];
            return {
                id: u,
                char: c[Math.floor(Math.random() * c.length)],
                left: Xr(0, 100),
                size: Xr(s[0], s[1]),
                delay: Xr(0, 12),
                duration: Xr(i[0], i[1]),
                xDrift: o ? Xr(-40, 40) : 0,
                rotate: Xr(-30, 30)
            }
        }), [t, e, s, i, o]);
        return p.jsx("div", {
            className: `pointer-events-none absolute inset-0 overflow-hidden ${n}`,
            "aria-hidden": !0,
            children: a.map(l => p.jsx($.span, {
                className: `absolute select-none ${r}`,
                style: {
                    left: `${l.left}%`,
                    bottom: "-10%",
                    fontSize: `${l.size}rem`,
                    filter: "drop-shadow(0 4px 14px hsl(345 70% 70% / 0.35))"
                },
                initial: {
                    y: 0,
                    opacity: 0,
                    rotate: 0,
                    x: 0
                },
                animate: {
                    y: "-120vh",
                    opacity: [0, 1, 1, 0],
                    x: [0, l.xDrift, -l.xDrift, 0],
                    rotate: [0, l.rotate, -l.rotate, l.rotate]
                },
                transition: {
                    duration: l.duration,
                    delay: l.delay,
                    repeat: 1 / 0,
                    ease: "linear"
                },
                children: l.char
            }, l.id))
        })
    },
    oh = "/assets/bubu-hug-BKj848Az.gif",
    GN = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: oh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    YN = "zineb,  nty kolchi 7yati . nty li5ltni n3rf chno howa hoob ha9i9I nty hiya bsh hoob hi rasso fik kolchi  inchallah nb9a m3ak daimn . 💗",
    QN = (e, t = 10, n = 450) => {
        const [r, s] = S.useState("");
        return S.useEffect(() => {
            s("");
            let i = 0;
            const o = setTimeout(() => {
                const a = setInterval(() => {
                    i++, s(e.slice(0, i)), i >= e.length && clearInterval(a)
                }, t);
                return () => clearInterval(a)
            }, n);
            return () => clearTimeout(o)
        }, [e, t, n]), r
    },
    XN = ({
        onContinue: e
    }) => {
        const t = QN(YN);
        return p.jsx(dr, {
            background: p.jsxs(p.Fragment, {
                children: [p.jsx("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                        background: "var(--gradient-blush)"
                    }
                }), p.jsx("div", {
                    className: "pointer-events-none absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full",
                    style: {
                        background: "var(--gradient-glow)"
                    }
                }), p.jsx("div", {
                    className: "pointer-events-none absolute -bottom-40 -right-32 h-[560px] w-[560px] rounded-full",
                    style: {
                        background: "var(--gradient-glow)"
                    }
                }), p.jsx(ve, {
                    kind: "petal",
                    count: 10,
                    colorClass: "text-rose/50",
                    sizeRange: [1, 2],
                    speedRange: [34, 52]
                }), p.jsx(ve, {
                    kind: "heart",
                    count: 7,
                    colorClass: "text-rose/60",
                    sizeRange: [.9, 1.5],
                    speedRange: [38, 58]
                }), p.jsx(ve, {
                    kind: "sparkle",
                    count: 14,
                    colorClass: "text-rose-gold/60",
                    sizeRange: [.5, 1],
                    speedRange: [28, 46]
                })]
            }),
            children: p.jsxs("div", {
                className: "flex min-h-[calc(100vh-9rem)] flex-col items-center justify-center gap-10 py-16 text-center",
                children: [p.jsx($.div, {
                    initial: {
                        opacity: 0,
                        y: -20,
                        scale: .9
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    transition: {
                        duration: 1.1,
                        delay: .1,
                        ease: [.22, 1, .36, 1]
                    },
                    className: "flex items-center justify-center",
                    children: p.jsx($.img, {
                        src: oh,
                        alt: "Bubu & Dudu hug",
                        animate: {
                            y: [0, -10, 0],
                            rotate: [-2, 2, -2]
                        },
                        transition: {
                            duration: 6,
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        className: "h-44 w-44 sm:h-56 sm:w-56 object-contain drop-shadow-[0_18px_30px_hsl(345_70%_25%_/_0.45)]"
                    })
                }), p.jsxs($.h1, {
                    initial: {
                        opacity: 0,
                        y: 14
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 1,
                        delay: .3
                    },
                    className: "font-serif text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-tight text-foreground/90",
                    children: [p.jsx("span", {
                        className: "italic",
                        children: "For my "
                    }), p.jsx("span", {
                        className: "font-script text-rose text-glow",
                        children: "Kinza"
                    })]
                }), p.jsx($.p, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        duration: 1,
                        delay: .5
                    },
                    className: "font-sans text-[11px] uppercase tracking-[0.42em] text-foreground/55",
                    children: "A little something from me to you"
                }), p.jsx($.div, {
                    initial: {
                        opacity: 0,
                        y: 18,
                        scale: .98
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    transition: {
                        duration: 1,
                        delay: .6,
                        ease: [.22, 1, .36, 1]
                    },
                    className: "glass relative w-full max-w-3xl rounded-[2rem] px-6 py-8 sm:px-12 sm:py-12",
                    children: p.jsxs("p", {
                        className: "font-body text-[1.1rem] sm:text-[1.25rem] leading-[1.85] text-foreground/90 whitespace-pre-wrap break-words [text-wrap:pretty]",
                        children: [t, p.jsx($.span, {
                            animate: {
                                opacity: [1, 0, 1]
                            },
                            transition: {
                                duration: .9,
                                repeat: 1 / 0
                            },
                            className: "ml-1 inline-block h-[1.1em] w-[2px] -translate-y-1 bg-rose/80 align-middle"
                        })]
                    })
                }), p.jsxs($.button, {
                    initial: {
                        opacity: 0,
                        y: 14
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .9,
                        delay: 1.2
                    },
                    onClick: e,
                    whileHover: {
                        scale: 1.04,
                        y: -2
                    },
                    whileTap: {
                        scale: .97
                    },
                    className: "btn-deep group relative mt-2 inline-flex items-center gap-3 rounded-full px-8 py-4 font-serif italic text-[1.1rem] sm:text-[1.2rem]",
                    children: [p.jsx($.span, {
                        animate: {
                            y: [0, -2, 0]
                        },
                        transition: {
                            duration: 2.4,
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        children: "NEXT HOOB "
                    }), p.jsx("span", {
                        children: "💗"
                    })]
                })]
            })
        })
    },
    Ol = "/assets/kitten-bouquet-D7qfKecV.png",
    qN = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Ol
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    mw = 1,
    gw = "805ba85a-2d7c-417b-bf0b-827e3d4ad0ac",
    yw = "7c1de2c8-7b76-4cb4-92f4-ec25f4209146",
    vw = "/__l5e/assets-v1/805ba85a-2d7c-417b-bf0b-827e3d4ad0ac/bubu-kiss-new.png",
    xw = "a/v1/7c1de2c8-7b76-4cb4-92f4-ec25f4209146/805ba85a-2d7c-417b-bf0b-827e3d4ad0ac/bubu-kiss-new.png",
    ww = "bubu-kiss-new.png",
    Sw = 151937,
    bw = "image/png",
    Cw = "2026-06-22T11:54:31Z",
    Ew = {
        version: mw,
        asset_id: gw,
        project_id: yw,
        url: vw,
        r2_key: xw,
        original_filename: ww,
        size: Sw,
        content_type: bw,
        created_at: Cw
    },
    ZN = Object.freeze(Object.defineProperty({
        __proto__: null,
        asset_id: gw,
        content_type: bw,
        created_at: Cw,
        default: Ew,
        original_filename: ww,
        project_id: yw,
        r2_key: xw,
        size: Sw,
        url: vw,
        version: mw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ah = "/assets/cute-cat-CaRCl2Uu.png",
    JN = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ah
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Tw = "/assets/bear-sad-BXkJrXQw.png",
    e4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Tw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    lh = "/assets/bears-hug-BZpdFC2u.png",
    t4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: lh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    n4 = Ew.url,
    r4 = [{
        title: " sawtk benty ",
        img: Ol,
        body: "swtk ki5ali 9lbi rta7, zineb, sawtk howa mnb3 hdo2 dyli Roo7 dili ."
    }, {
        title: " 7nank bb ",
        img: ah,
        body: "hnan dylk bb mkynch fhalo fi hade 3alam, zineb, nty hiya hnan bi raso knbghiik."
    }, {
        title: "ihtimam dylk bb",
        img: n4,
        body: "3ndk bb mola7ada kt5li 3al9tna mzyana , Zineb  — hada howa hoob, baghin nkmlo zwj bb."
    }, {
        title: "9albk hob",
        img: Tw,
        body: "9lbek n9i, byd w mfich 7e9d. Kat7ssi b kolchi mn 9lbek ya Zineb, w hada howa kikhlik ahsen mrty 3alam ."
    }, {
        title: "nty ",
        img: lh,
        body: "ch7al ma ktbt lik 3mr klimat 3bro 3lk , zinzb bb — nty hiya hoob abadi ."
    }],
    s4 = ({
        onBack: e,
        onContinue: t
    }) => {
        const [n, r] = S.useState(null);
        return p.jsx(dr, {
            dark: !0,
            onBack: e,
            background: p.jsxs(p.Fragment, {
                children: [p.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        scale: .7,
                        y: -30
                    },
                    animate: {
                        opacity: 1,
                        scale: 1,
                        y: 0
                    },
                    transition: {
                        duration: 2,
                        ease: [.22, 1, .36, 1]
                    },
                    className: "pointer-events-none absolute right-6 top-8 sm:right-16 sm:top-14",
                    children: [p.jsx("div", {
                        className: "absolute inset-0 -m-32 rounded-full",
                        style: {
                    : "radial-gradient(circle, hsl(45 95% 88% / 0.55), hsl(45 90% 80% / 0.25) 35%, transparent 70%)",
                            animation: "breathe 7s ease-in-out infinite"
                        }
                    }), p.jsxs("div", {
                        className: "relative h-40 w-40 sm:h-56 sm:w-56 rounded-full",
                        style: {
                            background: "radial-gradient(circle at 32% 28%, #fffbe6 0%, #f9efc4 25%, #e9d28a 55%, #b8945a 85%, #6d4a26 100%)",
                            boxShadow: "0 0 60px hsl(45 95% 88% / 0.65), 0 0 140px hsl(45 90% 80% / 0.55), 0 0 260px hsl(40 85% 75% / 0.35), inset -22px -28px 60px hsl(28 45% 28% / 0.55), inset 12px 16px 30px hsl(45 100% 96% / 0.45)",
                            animation: "moon-glow 7s ease-in-out infinite"
                        },
                        children: [p.jsx("span", {
                            className: "absolute left-[22%] top-[30%] h-3 w-3 sm:h-4 sm:w-4 rounded-full",
                            style: {
                                background: "radial-gradient(circle at 30% 30%, hsl(35 30% 55% / 0.6), hsl(28 35% 35% / 0.5))",
                                boxShadow: "inset -1px -1px 2px hsl(28 40% 20% / 0.6)"
                            }
                        }), p.jsx("span", {
                            className: "absolute left-[55%] top-[20%] h-2 w-2 sm:h-3 sm:w-3 rounded-full",
                            style: {
                                background: "radial-gradient(circle at 30% 30%, hsl(35 30% 60% / 0.55), hsl(28 35% 38% / 0.45))"
                            }
                        }), p.jsx("span", {
                            className: "absolute left-[40%] top-[55%] h-5 w-5 sm:h-7 sm:w-7 rounded-full",
                            style: {
                                background: "radial-gradient(circle at 30% 30%, hsl(35 30% 50% / 0.55), hsl(28 35% 30% / 0.55))",
                                boxShadow: "inset -2px -2px 3px hsl(28 40% 18% / 0.55)"
                            }
                        }), p.jsx("span", {
                            className: "absolute left-[68%] top-[60%] h-3 w-3 sm:h-4 sm:w-4 rounded-full",
                            style: {
                                background: "radial-gradient(circle at 30% 30%, hsl(35 30% 55% / 0.55), hsl(28 35% 35% / 0.5))"
                            }
                        }), p.jsx("span", {
                            className: "absolute left-[30%] top-[72%] h-2 w-2 sm:h-3 sm:w-3 rounded-full",
                            style: {
                                background: "radial-gradient(circle at 30% 30%, hsl(35 30% 60% / 0.5), hsl(28 35% 38% / 0.45))"
                            }
                        }), p.jsx("div", {
                            className: "absolute inset-0 rounded-full",
                            style: {
                                background: "radial-gradient(circle at 75% 75%, hsl(28 40% 14% / 0.45), transparent 55%)"
                            }
                        })]
                    })]
                }), p.jsx("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                        background: "var(--gradient-moon)"
                    }
                }), p.jsx("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                        background: "radial-gradient(80% 60% at 50% 100%, transparent, hsl(250 55% 8% / 0.65))"
                    }
                }), p.jsx(ve, {
                    kind: "star",
                    count: 40,
                    colorClass: "text-moon-glow/70",
                    sizeRange: [.3, .9],
                    speedRange: [20, 35]
                }), p.jsx(ve, {
                    kind: "sparkle",
                    count: 18,
                    colorClass: "text-moon-glow/80",
                    sizeRange: [.4, 1],
                    speedRange: [12, 22]
                })]
            }),
            children: p.jsxs("div", {
                className: "flex flex-col items-center gap-8 sm:gap-12 py-10 sm:py-16",
                children: [p.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        y: 18
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 1,
                        delay: .4
                    },
                    className: "max-w-3xl text-center",
                    children: [p.jsx("p", {
                        className: "font-sans text-[11px] uppercase tracking-[0.45em] text-moon-glow/70",
                        children: "Chapter II — My Moon"
                    }), p.jsx("h2", {
                        className: "mt-5 font-display text-[clamp(2.4rem,6.5vw,4.4rem)] italic leading-[1.05] tracking-tight text-glow-moon",
                        children: "zineb is my 9amr"
                    }), p.jsx("p", {
                        className: "mx-auto mt-8 max-w-2xl font-body text-[1.15rem] sm:text-[1.3rem] leading-[1.7] text-moonlight/90",
                        children: "nty  l9amar dyali, ,nty ddo lhaty li kanrja3 lih f kol lila mdlma."
                    })]
                }), p.jsx("div", {
                    className: "grid w-full grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3",
                    children: r4.map((s, i) => {
                        const o = n === i;
                        return p.jsx($.div, {
                            initial: {
                                opacity: 0,
                                y: 24
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: .7,
                                delay: .6 + i * .1,
                                ease: [.22, 1, .36, 1]
                            },
                            className: "perspective w-full",
                            style: {
                                minHeight: void 0
                            },
                            children: p.jsxs($.button, {
                                onClick: () => r(o ? null : i),
                                animate: {
                                    rotateY: o ? 180 : 0
                                },
                                transition: {
                                    duration: .95,
                                    ease: [.22, 1, .36, 1]
                                },
                                whileHover: o ? void 0 : {
                                    y: -4
                                },
                                className: "preserve-3d relative block w-full text-left",
                                style: {
                                    minHeight: "22rem"
                                },
                                "aria-label": `${s.title} — flip card`,
                                children: [p.jsxs("div", {
                                    className: "backface-hidden absolute inset-0 rounded-[1.75rem] overflow-hidden p-7 flex flex-col items-center justify-center text-center",
                                    style: {
                                        background: "linear-gradient(160deg, hsl(345 55% 22% / 0.78), hsl(320 50% 16% / 0.82))",
                                        border: "1px solid hsl(340 70% 80% / 0.22)",
                                        boxShadow: "0 30px 70px -20px hsl(345 80% 6% / 0.55), inset 0 1px 0 hsl(35 60% 95% / 0.12)",
                                        backdropFilter: "blur(16px)"
                                    },
                                    children: [p.jsx("img", {
                                        src: s.img,
                                        alt: s.title,
                                        className: "h-32 w-32 sm:h-40 sm:w-40 object-contain",
                                        style: {
                                            filter: "drop-shadow(0 8px 22px hsl(340 70% 30% / 0.6)) drop-shadow(0 0 32px hsl(45 90% 80% / 0.2))"
                                        }
                                    }), p.jsx("h3", {
                                        className: "mt-6 font-display italic text-[1.45rem] sm:text-[1.6rem] leading-tight",
                                        style: {
                                            color: "hsl(35 70% 96%)"
                                        },
                                        children: s.title
                                    }), p.jsx("span", {
                                        className: "mt-5 font-sans text-[10px] uppercase tracking-[0.4em] text-moon-glow/75",
                                        children: "tap to read"
                                    })]
                                }), p.jsxs("div", {
                                    className: "backface-hidden rotate-y-180 absolute inset-0 rounded-[1.75rem] overflow-hidden p-6 flex flex-col",
                                    style: {
                                        background: "linear-gradient(160deg, hsl(345 55% 22% / 0.85), hsl(280 50% 18% / 0.85))",
                                        border: "1px solid hsl(45 80% 85% / 0.18)",
                                        boxShadow: "0 30px 80px -20px hsl(0 0% 0% / 0.55), inset 0 1px 0 hsl(0 0% 100% / 0.08)",
                                        backdropFilter: "blur(14px)"
                                    },
                                    children: [p.jsxs("div", {
                                        className: "flex items-center justify-between gap-3 pb-3 border-b border-moonlight/15",
                                        children: [p.jsx("h4", {
                                            className: "font-display italic text-[1.1rem] leading-tight text-moonlight",
                                            children: s.title
                                        }), p.jsx("img", {
                                            src: s.img,
                                            alt: "",
                                            className: "h-9 w-9 object-contain rounded-full"
                                        })]
                                    }), p.jsx("p", {
                                        className: "mt-3 font-body text-[0.98rem] sm:text-[1.02rem] leading-[1.7] text-moonlight/90 whitespace-pre-line overflow-y-auto hide-scrollbar",
                                        children: s.body
                                    }), p.jsx("div", {
                                        className: "mt-3 font-sans text-[10px] uppercase tracking-[0.35em] text-rose/80",
                                        children: "tap to flip back"
                                    })]
                                })]
                            })
                        }, s.title)
                    })
                }), p.jsxs($.button, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        delay: 1.4
                    },
                    onClick: t,
                    whileHover: {
                        scale: 1.04
                    },
                    whileTap: {
                        scale: .97
                    },
                    className: "btn-deep mt-2 inline-flex items-center gap-3 rounded-full px-8 py-4 font-serif italic",
                    children: ["Continue ", p.jsx("span", {
                        children: "💗"
                    })]
                })]
            })
        })
    },
    i4 = ({
        onBack: e,
        onContinue: t
    }) => p.jsx(dr, {
        onBack: e,
        background: p.jsxs(p.Fragment, {
            children: [p.jsx("div", {
                className: "pointer-events-none absolute inset-0",
                style: {
                    background: "var(--gradient-blush)"
                }
            }), p.jsx("div", {
                className: "pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full",
                style: {
                    background: "var(--gradient-glow)"
                }
            }), p.jsx(ve, {
                kind: "sparkle",
                count: 18,
                colorClass: "text-rose-gold/70",
                sizeRange: [.4, 1]
            }), p.jsx(ve, {
                kind: "heart",
                count: 6,
                colorClass: "text-rose/55",
                sizeRange: [.9, 1.6]
            })]
        }),
        children: p.jsxs("div", {
            className: "flex min-h-[calc(100vh-9rem)] flex-col items-center justify-center gap-6 py-8 text-center",
            children: [p.jsxs("div", {
                children: [p.jsx("p", {
                    className: "font-sans text-[11px] uppercase tracking-[0.45em] text-foreground/55",
                    children: "Chapter III"
                }), p.jsxs("h2", {
                    className: "mt-3 font-serif italic text-[clamp(1.6rem,4.2vw,2.6rem)] leading-tight text-foreground/90",
                    children: ["A risala lik  ", p.jsx("span", {
                        className: "text-rose",
                        children: "for zineb benty "
                    })]
                })]
            }), p.jsxs("article", {
                className: "glass relative w-full max-w-2xl rounded-[1.75rem] p-6 sm:p-9 text-left",
                children: [p.jsx("div", {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute -top-4 -right-4 h-20 w-20 rounded-full opacity-70 blur-2xl",
                    style: {
                        background: "var(--gradient-rose)"
                    }
                }), p.jsxs("p", {
                    className: "font-body text-[1rem] sm:text-[1.1rem] leading-[1.75] text-foreground/85",
                    children: ["benty zineb ,", p.jsx("br", {}), p.jsx("br", {}), "Ila kan 3ndi alf kelma, ghadi nerja3 dima l'lklimat lbsita — kanbghik, ya zineb . bdon cho3or nty kolchi, ou yrbu khlik liya mrty ..", p.jsx("br", {}), p.jsx("br", {}), "Nti ahsan 7aja katjini fasbah, w ahsan blasa kanlja2 liha flil, w kolchi haja ba9a m3aya daimn.", p.jsx("br", {}), p.jsx("br", {}), "nty ktrdi liya ayami khybin zwin nty nor 3yni bghit 9olk nty 3rft m3ak hoob 9dr lah hfd tfr9o wlkin 3mrni nsak knti m3aya bnt nass sm7liya 2aditk bzff — .", p.jsx("br", {}), p.jsx("br", {}), "kn7ass bli dfnt hoob dylk liya 9dr mrj3och ou hta a7asis 7ii nty bnt ktkoni 5a rdt f3l dyl tasrofat dyli kn7ass bli mb9yitich snad lik kima lowl kima ki9olo ana fachil m9drtch 7fd 3lak bnt nass smhliya bzfff inchallah Rj3o kima kana 5a 7awli bb tstjbi macha3ir dyli t3tini w9tk.", p.jsx("br", {}), p.jsx("br", {}), "akhir haja nty 2amira hade 3alam biya wla bla bih, zineb, nb9a bghik daimn wakha ,mnkonch m3ak knbghiiik 7ta dfno 9lbi m3aya."]
                }), p.jsx("div", {
                    className: "mt-6 flex flex-col items-end gap-1",
                    children: p.jsx("span", {
                        className: "font-script text-2xl text-rose",
                        children: "— knbghiiik daimn, zineb benty"
                    })
                })]
            }), p.jsxs("button", {
                onClick: t,
                className: "btn-deep inline-flex items-center gap-3 rounded-full px-8 py-4 font-serif italic transition hover:scale-[1.04] active:scale-[0.97]",
                children: ["Continue ", p.jsx("span", {
                    children: "💗"
                })]
            })]
        })
    }),
    uh = "/assets/mochi-hug-9Fv-nEVe.png",
    o4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: uh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    a4 = [{
        glyph: "❀",
        title: "I'll always listen",
        body: "Before I react, I listen. Before I judge, I ask."
    }, {
        glyph: "☾",
        title: "I'll always be gentle",
        body: "With your heart, your words, and the quiet parts of you."
    }, {
        glyph: "✦",
        title: "You'll never lose me",
        body: "Not in distance, not in silence. I'm yours through every season."
    }, {
        glyph: "∞",
        title: "I'm choosing us",
        body: "Every plan, every small step — they all point to the same place: together."
    }, {
        glyph: "♡",
        title: "I'm your safe place",
        body: "Whatever the world brings, you can always come home to me."
    }, {
        glyph: "✿",
        title: "I won't change on you",
        body: "The way I love you today is the way I'll love you always — only deeper."
    }],
    l4 = ({
        onBack: e,
        onContinue: t
    }) => {
        const [n, r] = S.useState(!1), [s, i] = S.useState(null);
        return p.jsx(dr, {
            onBack: e,
            background: p.jsxs(p.Fragment, {
                children: [p.jsx("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                        background: "var(--gradient-dawn)"
                    }
                }), p.jsx(ve, {
                    kind: "heart",
                    count: 16,
                    colorClass: "text-rose/60"
                }), p.jsx(ve, {
                    kind: "sparkle",
                    count: 22,
                    colorClass: "text-rose-gold/60",
                    sizeRange: [.4, .9]
                })]
            }),
            children: p.jsxs("div", {
                className: "flex flex-col items-center gap-8 sm:gap-12 py-10 sm:py-16",
                children: [p.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        y: 18
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 1
                    },
                    className: "relative text-center max-w-3xl",
                    children: [p.jsx("p", {
                        className: "font-sans text-[11px] uppercase tracking-[0.5em] text-rose-gold/80",
                        children: "Chapter IV"
                    }), p.jsx("div", {
                        "aria-hidden": !0,
                        className: "mx-auto mt-4 h-px w-24",
                        style: {
                            background: "linear-gradient(90deg, transparent, hsl(22 60% 70% / 0.9), transparent)"
                        }
                    }), p.jsxs("h2", {
                        className: "mt-6 font-display text-[clamp(2rem,6vw,4rem)] italic leading-[1.1] tracking-tight",
                        children: ["A few promises", p.jsx("span", {
                            className: "block mt-2 font-script text-[clamp(2.6rem,7vw,5rem)] text-rose leading-none",
                            children: "for my Kinza"
                        })]
                    }), p.jsxs("div", {
                        className: "mt-5 flex items-center justify-center gap-3 text-rose-gold/85",
                        children: [p.jsx("span", {
                            className: "text-lg",
                            children: "🎀"
                        }), p.jsx("span", {
                            className: "text-2xl",
                            children: "♡"
                        }), p.jsx("span", {
                            className: "text-lg",
                            children: "💗"
                        })]
                    }), p.jsx("p", {
                        className: "mx-auto mt-6 max-w-md font-body italic text-[1rem] sm:text-[1.1rem] leading-relaxed text-foreground/75",
                        children: "Six small promises — kept in my heart, for you, Kinza."
                    })]
                }), p.jsx($.div, {
                    initial: {
                        opacity: 0,
                        scale: .9
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    transition: {
                        duration: .9,
                        delay: .3
                    },
                    className: "relative grid place-items-center",
                    children: p.jsx(Fr, {
                        mode: "wait",
                        children: n ? p.jsxs($.div, {
                            initial: {
                                opacity: 0,
                                scale: .7
                            },
                            animate: {
                                opacity: 1,
                                scale: 1
                            },
                            transition: {
                                duration: .9,
                                ease: [.22, 1, .36, 1]
                            },
                            className: "relative flex flex-col items-center gap-5",
                            children: [p.jsx($.div, {
                                animate: {
                                    scale: [1, 1.08, 1]
                                },
                                transition: {
                                    duration: 2.4,
                                    repeat: 1 / 0,
                                    ease: "easeInOut"
                                },
                                className: "grid h-56 w-56 sm:h-64 sm:w-64 place-items-center",
                                children: p.jsx("img", {
                                    src: uh,
                                    alt: "hug",
                                    className: "h-52 w-52 sm:h-60 sm:w-60 object-contain drop-shadow-[0_20px_32px_hsl(345_70%_20%_/_0.5)]"
                                })
                            }), p.jsx("p", {
                                className: "font-serif italic text-foreground/85 text-center max-w-md text-lg",
                                children: "Held close, Kinza. 🤍"
                            })]
                        }, "hug") : p.jsxs($.button, {
                            exit: {
                                opacity: 0,
                                scale: .9
                            },
                            onClick: () => r(!0),
                            whileHover: {
                                scale: 1.05
                            },
                            whileTap: {
                                scale: .96
                            },
                            className: "relative grid h-48 w-48 sm:h-60 sm:w-60 place-items-center text-center animate-breathe",
                            children: [p.jsx("img", {
                                src: Ol,
                                alt: "tap for hug",
                                className: "h-44 w-44 sm:h-56 sm:w-56 object-contain drop-shadow-[0_16px_28px_hsl(345_70%_25%_/_0.45)]"
                            }), p.jsx("span", {
                                className: "absolute -bottom-2 font-serif italic text-foreground/80 text-sm sm:text-base",
                                children: "tap for a hug"
                            })]
                        }, "ask")
                    })
                }), p.jsxs("div", {
                    className: "relative w-full max-w-3xl",
                    children: [p.jsx("div", {
                        "aria-hidden": !0,
                        className: "pointer-events-none absolute top-0 bottom-0 left-1/2 hidden sm:block w-px -translate-x-1/2",
                        style: {
                            background: "linear-gradient(180deg, transparent, hsl(22 60% 55% / 0.55), hsl(345 70% 55% / 0.55), transparent)"
                        }
                    }), p.jsx("div", {
                        "aria-hidden": !0,
                        className: "pointer-events-none absolute top-0 bottom-0 left-5 sm:hidden w-px",
                        style: {
                            background: "linear-gradient(180deg, transparent, hsl(22 60% 55% / 0.55), hsl(345 70% 55% / 0.55), transparent)"
                        }
                    }), p.jsx("div", {
                        className: "flex flex-col gap-7 sm:gap-10",
                        children: a4.map((o, a) => {
                            const l = s === a,
                                u = a % 2 === 0;
                            return p.jsxs($.div, {
                                initial: {
                                    opacity: 0,
                                    y: 28
                                },
                                whileInView: {
                                    opacity: 1,
                                    y: 0
                                },
                                viewport: {
                                    once: !0,
                                    margin: "-80px"
                                },
                                transition: {
                                    duration: .9,
                                    delay: a * .08,
                                    ease: [.22, 1, .36, 1]
                                },
                                className: `relative flex items-stretch pl-12 sm:pl-0 sm:w-1/2 ${u?"sm:self-start sm:pr-10":"sm:self-end sm:pl-10"}`,
                                children: [p.jsx("div", {
                                    className: `absolute z-10 grid h-10 w-10 place-items-center rounded-full top-6 left-0 sm:top-8 ${u?"sm:left-auto sm:-right-5":"sm:left-auto sm:-left-5"}`,
                                    style: {
                                        background: "var(--gradient-rose)",
                                        boxShadow: "0 10px 24px -6px hsl(345 70% 45% / 0.5), 0 0 0 6px hsl(345 70% 92% / 0.85)"
                                    },
                                    children: p.jsx("span", {
                                        className: "font-serif text-primary-foreground text-base",
                                        children: o.glyph
                                    })
                                }), p.jsxs($.button, {
                                    onClick: () => i(l ? null : a),
                                    whileHover: {
                                        y: -3
                                    },
                                    whileTap: {
                                        scale: .99
                                    },
                                    className: "glass relative w-full text-left rounded-[1.5rem] p-5 sm:p-7 overflow-hidden",
                                    style: {
                                        borderImage: "linear-gradient(135deg, hsl(22 60% 70% / 0.7), hsl(345 70% 75% / 0.5)) 1"
                                    },
                                    children: [p.jsx("span", {
                                        "aria-hidden": !0,
                                        className: "pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full blur-2xl opacity-60",
                                        style: {
                                            background: "var(--gradient-rose)"
                                        }
                                    }), p.jsxs("div", {
                                        className: "relative flex items-start gap-4",
                                        children: [p.jsxs("span", {
                                            className: "font-sans text-[10px] tracking-[0.45em] text-rose uppercase mt-1.5",
                                            children: ["Nº ", String(a + 1).padStart(2, "0")]
                                        }), p.jsx("h3", {
                                            className: "flex-1 font-display italic text-[1.3rem] sm:text-[1.55rem] leading-snug text-foreground/90",
                                            children: o.title
                                        }), p.jsx($.span, {
                                            animate: {
                                                rotate: l ? 90 : 0
                                            },
                                            transition: {
                                                duration: .4
                                            },
                                            className: "text-rose text-2xl leading-none shrink-0",
                                            children: "›"
                                        })]
                                    }), p.jsx(Fr, {
                                        initial: !1,
                                        children: l && p.jsx($.div, {
                                            initial: {
                                                height: 0,
                                                opacity: 0
                                            },
                                            animate: {
                                                height: "auto",
                                                opacity: 1
                                            },
                                            exit: {
                                                height: 0,
                                                opacity: 0
                                            },
                                            transition: {
                                                duration: .55,
                                                ease: [.22, 1, .36, 1]
                                            },
                                            className: "overflow-hidden",
                                            children: p.jsxs("div", {
                                                className: "mt-4 pl-0 sm:pl-[4.5rem]",
                                                children: [p.jsx("div", {
                                                    "aria-hidden": !0,
                                                    className: "mb-3 h-px w-16",
                                                    style: {
                                                        background: "linear-gradient(90deg, hsl(22 60% 55% / 0.8), transparent)"
                                                    }
                                                }), p.jsx("p", {
                                                    className: "font-body text-[1.05rem] sm:text-[1.15rem] leading-[1.75] text-foreground/80 italic",
                                                    children: o.body
                                                })]
                                            })
                                        })
                                    })]
                                })]
                            }, o.title)
                        })
                    })]
                }), p.jsxs($.button, {
                    onClick: t,
                    whileHover: {
                        scale: 1.04
                    },
                    whileTap: {
                        scale: .97
                    },
                    className: "btn-deep inline-flex items-center gap-3 rounded-full px-8 py-4 font-serif italic",
                    children: ["Continue ", p.jsx("span", {
                        children: "💗"
                    })]
                })]
            })
        })
    },
    Pw = "/assets/couple-1-2-KogXcc.jpg",
    u4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Pw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    kw = "/assets/couple-2-CtcuntPB.jpg",
    c4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: kw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Rw = "/assets/couple-3-kpMkx-zx.jpg",
    d4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Rw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Aw = "/assets/couple-4-Cxd-CwXG.jpg",
    f4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Aw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    jw = "/assets/couple-5-CCQLrXgd.jpg",
    h4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: jw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Nw = "/assets/couple-6-Dh8vdJnw.jpg",
    p4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Nw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Mw = "/assets/bear-rose-_vXmdePY.png",
    m4 = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Mw
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    g4 = [{
        src: Pw,
        caption: "With Kinza 🌸",
        locked: !1
    }, {
        src: kw,
        caption: "Strolling with Kinza ☕",
        locked: !1
    }, {
        src: Rw,
        caption: "Kinza's smile 🌅",
        locked: !1
    }, {
        src: Aw,
        caption: "Locked in Demo",
        locked: !0
    }, {
        src: jw,
        caption: "Locked in Demo",
        locked: !0
    }, {
        src: Nw,
        caption: "Locked in Demo",
        locked: !0
    }],
    y4 = ({
        onBack: e,
        onContinue: t
    }) => p.jsx(dr, {
        onBack: e,
        background: p.jsxs(p.Fragment, {
            children: [p.jsx("div", {
                className: "pointer-events-none absolute inset-0",
                style: {
                    background: "var(--gradient-blush)"
                }
            }), p.jsx(ve, {
                kind: "heart",
                count: 18,
                colorClass: "text-rose/65"
            }), p.jsx(ve, {
                kind: "petal",
                count: 16,
                colorClass: "text-rose-gold/55",
                sizeRange: [.9, 1.8]
            }), p.jsx(ve, {
                kind: "sparkle",
                count: 20,
                colorClass: "text-rose-gold/65",
                sizeRange: [.3, .9]
            })]
        }),
        children: p.jsxs("div", {
            className: "flex flex-col items-center gap-8 py-10 sm:py-16",
            children: [p.jsxs($.div, {
                initial: {
                    opacity: 0,
                    y: 14
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: 1
                },
                className: "max-w-3xl text-center",
                children: [p.jsx("p", {
                    className: "font-sans text-[11px] uppercase tracking-[0.45em] text-foreground/55",
                    children: "Chapter V — Us"
                }), p.jsxs("h2", {
                    className: "mt-5 font-serif italic text-[clamp(1.8rem,4.6vw,3.4rem)] leading-tight",
                    children: ["Kinza is my ", p.jsx("span", {
                        className: "font-script text-rose",
                        children: "favourite"
                    }), " place"]
                }), p.jsx("p", {
                    className: "mx-auto mt-6 max-w-2xl font-body text-[1.1rem] sm:text-[1.25rem] leading-relaxed text-foreground/80",
                    children: "Made with love, in every little detail."
                })]
            }), p.jsx("div", {
                className: "relative flex w-full items-end justify-center gap-3 sm:gap-5 flex-wrap",
                children: [Ol, ah, uh, Mw, oh].map((n, r) => p.jsx($.div, {
                    animate: {
                        y: [0, -12 - r * 2, 0],
                        rotate: [-4 + r, 4 - r, -4 + r]
                    },
                    transition: {
                        duration: 5 + r * .4,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                        delay: r * .2
                    },
                    className: "grid h-20 w-20 sm:h-24 sm:w-24 place-items-center",
                    children: p.jsx("img", {
                        src: n,
                        alt: "",
                        className: "h-full w-full object-contain drop-shadow-[0_10px_22px_hsl(345_60%_25%_/_0.45)]"
                    })
                }, r))
            }), p.jsx("div", {
                className: "grid w-full grid-cols-2 gap-4 sm:grid-cols-3",
                children: g4.map((n, r) => p.jsx($.div, {
                    initial: {
                        opacity: 0,
                        y: 30,
                        scale: .96
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    viewport: {
                        once: !0,
                        margin: "-60px"
                    },
                    transition: {
                        duration: .8,
                        delay: r * .07,
                        ease: [.22, 1, .36, 1]
                    },
                    whileHover: n.locked ? void 0 : {
                        y: -6,
                        rotate: r % 2 ? 1 : -1
                    },
                    className: `glass relative overflow-hidden rounded-[1.5rem] p-3 ${r===1?"sm:col-span-2 sm:row-span-2":""}`,
                    children: p.jsxs("div", {
                        className: "relative aspect-[4/5] w-full overflow-hidden rounded-[1.1rem]",
                        children: [p.jsx("img", {
                            src: n.src,
                            alt: n.caption,
                            loading: "lazy",
                            className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105",
                            style: {
                                filter: n.locked ? "blur(14px) brightness(0.5) grayscale(0.2)" : "saturate(1.05) contrast(1.05)"
                            }
                        }), p.jsx("div", {
                            className: "absolute inset-0",
                            style: {
                                background: n.locked ? "rgba(0,0,0,0.4)" : "linear-gradient(180deg, transparent 55%, hsl(340 50% 12% / 0.75))"
                            }
                        }), n.locked ? p.jsxs("div", {
                            className: "absolute inset-0 flex flex-col items-center justify-center p-3 text-center",
                            children: [p.jsx("div", {
                                className: "rounded-full bg-rose/25 p-2.5 backdrop-blur-sm border border-rose/30 mb-2",
                                children: p.jsxs("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    className: "h-5 w-5 text-rose-gold animate-pulse",
                                    fill: "none",
                                    viewBox: "0 0 24 24",
                                    stroke: "currentColor",
                                    strokeWidth: 2.5,
                                    children: [p.jsx("rect", {
                                        x: "3",
                                        y: "11",
                                        width: "18",
                                        height: "11",
                                        rx: "2",
                                        ry: "2"
                                    }), p.jsx("path", {
                                        d: "M7 11V7a5 5 0 0 1 10 0v4"
                                    })]
                                })
                            }), p.jsx("span", {
                                className: "font-serif italic text-xs tracking-wider text-rose-gold",
                                children: "Locked in Demo"
                            }), p.jsx("span", {
                                className: "text-[9px] text-white/60 mt-1 uppercase tracking-widest",
                                children: "Upgrade to view"
                            })]
                        }) : p.jsxs("div", {
                            className: "absolute inset-x-0 bottom-0 p-3 sm:p-4",
                            children: [p.jsx("div", {
                                className: "font-script text-rose-gold/95 text-lg sm:text-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]",
                                children: n.caption
                            }), p.jsxs("div", {
                                className: "mt-1 font-sans text-[10px] uppercase tracking-[0.3em] text-moonlight/80",
                                children: ["memory · ", String(r + 1).padStart(2, "0")]
                            })]
                        })]
                    })
                }, r))
            }), p.jsx("div", {
                className: "flex flex-col items-center gap-3 text-center",
                children: p.jsx("p", {
                    className: "font-script text-3xl sm:text-4xl text-rose text-glow",
                    children: "Yours, always."
                })
            }), p.jsxs($.button, {
                onClick: t,
                whileHover: {
                    scale: 1.04
                },
                whileTap: {
                    scale: .97
                },
                className: "btn-deep inline-flex items-center gap-3 rounded-full px-8 py-4 font-serif italic",
                children: ["Continue ", p.jsx("span", {
                    children: "✨"
                })]
            })]
        })
    }),
    hi = [{
        x: 18,
        y: 22,
        label: "Our Home",
        body: "A safe, warm place for me and Kinza."
    }, {
        x: 72,
        y: 18,
        label: "Every Day",
        body: "Quiet mornings, slow evenings — just being with Kinza."
    }, {
        x: 28,
        y: 50,
        label: "Looking After You",
        body: "Always close to Kinza, always here in the big and small things."
    }, {
        x: 82,
        y: 55,
        label: "Through It All",
        body: "No distance, no silence — Kinza and I always find our way back."
    }, {
        x: 38,
        y: 80,
        label: "Growing Old",
        body: "Growing old with Kinza — grey hair, slow walks, still us."
    }, {
        x: 70,
        y: 78,
        label: "Same Moon",
        body: "Wherever we are, the same sky watches over both Kinza and me."
    }],
    v4 = ({
        onBack: e,
        onContinue: t
    }) => {
        const [n, r] = S.useState(null);
        return p.jsx(dr, {
            dark: !0,
            onBack: e,
            background: p.jsxs(p.Fragment, {
                children: [p.jsx("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                        background: "radial-gradient(120% 80% at 50% 100%, hsl(280 50% 30% / 0.55), transparent 60%)"
                    }
                }), p.jsx(ve, {
                    kind: "star",
                    count: 70,
                    colorClass: "text-moon-glow/60",
                    sizeRange: [.25, .7],
                    speedRange: [30, 60],
                    drift: !1
                }), p.jsx(ve, {
                    kind: "firefly",
                    count: 30,
                    colorClass: "text-moon-glow/80",
                    sizeRange: [.35, .85],
                    speedRange: [14, 26]
                })]
            }),
            children: p.jsxs("div", {
                className: "flex flex-col items-center gap-7 sm:gap-9 py-10 sm:py-14",
                children: [p.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        y: 18
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 1
                    },
                    className: "text-center",
                    children: [p.jsx("p", {
                        className: "font-sans text-[10px] uppercase tracking-[0.45em] text-moon-glow/70",
                        children: "Chapter VI — Our Forever"
                    }), p.jsx("h2", {
                        className: "mt-3 font-serif italic text-[clamp(1.7rem,4.2vw,2.8rem)] leading-tight text-glow-moon",
                        children: "Kinza & Me — A constellation of our dreams"
                    }), p.jsx("p", {
                        className: "mx-auto mt-3 max-w-xl font-body text-[0.95rem] sm:text-[1.02rem] leading-relaxed text-moonlight/80",
                        children: "Tap each star — a quiet wish for the life I want with you."
                    })]
                }), p.jsxs("div", {
                    className: "relative aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-[1.75rem] glass-dark min-h-[14rem] sm:min-h-[16rem]",
                    children: [p.jsx("div", {
                        className: "absolute inset-0",
                        style: {
                            background: "radial-gradient(60% 60% at 50% 100%, hsl(280 50% 28% / 0.7), transparent 70%), radial-gradient(40% 40% at 20% 20%, hsl(45 80% 85% / 0.15), transparent 60%)"
                        }
                    }), p.jsx("svg", {
                        className: "absolute inset-0 h-full w-full",
                        preserveAspectRatio: "none",
                        viewBox: "0 0 100 100",
                        children: hi.slice(0, -1).map((s, i) => {
                            const o = hi[i + 1];
                            return p.jsx("line", {
                                x1: s.x,
                                y1: s.y,
                                x2: o.x,
                                y2: o.y,
                                stroke: "hsl(45 90% 85% / 0.22)",
                                strokeWidth: "0.15",
                                strokeDasharray: "0.6 0.8"
                            }, i)
                        })
                    }), p.jsx("svg", {
                        className: "absolute bottom-0 left-0 w-full",
                        viewBox: "0 0 1200 200",
                        preserveAspectRatio: "none",
                        children: p.jsx("path", {
                            d: "M0,200 L0,160 L120,150 L160,120 L200,150 L320,150 L360,110 L420,150 L540,150 L580,90 L640,150 L780,150 L820,120 L860,150 L980,150 L1020,130 L1080,150 L1200,150 L1200,200 Z",
                            fill: "hsl(250 45% 12%)",
                            opacity: "0.85"
                        })
                    }), hi.map((s, i) => p.jsx($.button, {
                        onClick: () => r(n === i ? null : i),
                        initial: {
                            opacity: 0,
                            scale: 0
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        transition: {
                            duration: .8,
                            delay: .3 + i * .12
                        },
                        whileHover: {
                            scale: 1.25
                        },
                        whileTap: {
                            scale: .92
                        },
                        className: "absolute -translate-x-1/2 -translate-y-1/2 group",
                        style: {
                            left: `${s.x}%`,
                            top: `${s.y}%`
                        },
                        "aria-label": s.label,
                        children: p.jsxs("span", {
                            className: "relative block",
                            style: {
                                animation: `star-pulse ${3+i*.4}s ease-in-out infinite`
                            },
                            children: [p.jsx("span", {
                                className: "absolute -inset-4 rounded-full blur-md opacity-70",
                                style: {
                                    background: "radial-gradient(circle, hsl(45 95% 88% / 0.55), transparent 70%)"
                                }
                            }), p.jsxs("svg", {
                                viewBox: "0 0 24 24",
                                className: "relative h-7 w-7 sm:h-8 sm:w-8",
                                "aria-hidden": !0,
                                style: {
                                    animation: `twinkle ${2.4+i*.35}s ease-in-out infinite`
                                },
                                children: [p.jsx("defs", {
                                    children: p.jsxs("radialGradient", {
                                        id: `sg-${i}`,
                                        cx: "50%",
                                        cy: "50%",
                                        r: "50%",
                                        children: [p.jsx("stop", {
                                            offset: "0%",
                                            stopColor: "#fffceb"
                                        }), p.jsx("stop", {
                                            offset: "55%",
                                            stopColor: "hsl(45 95% 85%)"
                                        }), p.jsx("stop", {
                                            offset: "100%",
                                            stopColor: "hsl(38 80% 70%)"
                                        })]
                                    })
                                }), p.jsx("polygon", {
                                    points: "12,1 14.6,8.5 22.5,8.8 16.2,13.6 18.4,21.3 12,16.8 5.6,21.3 7.8,13.6 1.5,8.8 9.4,8.5",
                                    fill: `url(#sg-${i})`,
                                    stroke: "hsl(45 95% 75% / 0.7)",
                                    strokeWidth: "0.4"
                                })]
                            }), p.jsx("span", {
                                className: "pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[hsl(250_50%_12%/0.75)] px-2.5 py-1 text-[10px] uppercase tracking-[0.25em] text-moon-glow opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                                children: s.label
                            })]
                        })
                    }, s.label))]
                }), p.jsx("div", {
                    className: "min-h-[5rem] w-full max-w-2xl",
                    children: p.jsx(Fr, {
                        mode: "wait",
                        children: n !== null ? p.jsxs($.div, {
                            initial: {
                                opacity: 0,
                                y: 16,
                                filter: "blur(8px)"
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                filter: "blur(0px)"
                            },
                            exit: {
                                opacity: 0,
                                y: -8,
                                filter: "blur(8px)"
                            },
                            transition: {
                                duration: .6,
                                ease: [.22, 1, .36, 1]
                            },
                            className: "glass-dark rounded-[1.25rem] p-4 sm:p-5 text-center",
                            children: [p.jsx("h3", {
                                className: "font-serif italic text-[1.2rem] sm:text-[1.35rem] text-moonlight",
                                children: hi[n].label
                            }), p.jsx("p", {
                                className: "mt-2 font-body text-[0.98rem] leading-relaxed text-moonlight/80",
                                children: hi[n].body
                            })]
                        }, n) : p.jsx($.p, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            className: "text-center font-serif italic text-moonlight/60",
                            children: "tap a star..."
                        }, "hint")
                    })
                }), p.jsxs($.button, {
                    onClick: t,
                    whileHover: {
                        scale: 1.04
                    },
                    whileTap: {
                        scale: .97
                    },
                    className: "btn-deep inline-flex items-center gap-3 rounded-full px-8 py-4 font-serif italic",
                    children: ["Continue ", p.jsx("span", {
                        children: "🕊"
                    })]
                })]
            })
        })
    },
    x4 = [{
        t: "❤️ I'll always listen",
        b: "To you, Kinza — the loud things, the quiet things, I want to hear all of it."
    }, {
        t: "❤️ I'll always understand",
        b: "I'll try to see the world through your eyes first, Kinza."
    }, {
        t: "❤️ I'll always support you",
        b: "Every dream, every step, Kinza — I'm right behind you."
    }, {
        t: "❤️ I'll always protect you",
        b: "Protecting Kinza's smile and softness from anything."
    }, {
        t: "❤️ I'll stand beside you",
        b: "Beside Kinza — same place, same hand, same heart, always."
    }, {
        t: "❤️ I'll always be proud of you",
        b: "I'm so proud of you, Kinza, of who you are and who you're becoming."
    }],
    w4 = ({
        onBack: e,
        onContinue: t
    }) => {
        const [n, r] = S.useState(0);
        return p.jsx(dr, {
            onBack: e,
            background: p.jsxs(p.Fragment, {
                children: [p.jsx("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                        background: "linear-gradient(180deg, hsl(345 55% 18% / 0.55), hsl(345 60% 12% / 0.65) 60%, hsl(280 45% 14% / 0.6))"
                    }
                }), p.jsx(ve, {
                    kind: "butterfly",
                    count: 10,
                    colorClass: "text-rose/60",
                    sizeRange: [1, 1.8],
                    speedRange: [18, 30]
                }), p.jsx(ve, {
                    kind: "petal",
                    count: 14,
                    colorClass: "text-rose-gold/55",
                    sizeRange: [.9, 1.6]
                }), p.jsx(ve, {
                    kind: "sparkle",
                    count: 20,
                    colorClass: "text-rose/45",
                    sizeRange: [.3, .8]
                })]
            }),
            children: p.jsxs("div", {
                className: "flex flex-col items-center gap-14 py-16 sm:py-24",
                children: [p.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        y: 18
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 1
                    },
                    className: "max-w-3xl text-center",
                    children: [p.jsx("p", {
                        className: "font-sans text-[11px] uppercase tracking-[0.45em] text-foreground/55",
                        children: "Chapter VII — Safe Place"
                    }), p.jsxs("h2", {
                        className: "mt-5 font-serif italic text-[clamp(2.2rem,6vw,4.2rem)] leading-tight",
                        children: ["No matter what happens —", p.jsx("br", {}), p.jsx("span", {
                            className: "font-script text-rose text-glow",
                            children: "I'm right here."
                        })]
                    })]
                }), p.jsxs("div", {
                    className: "relative grid place-items-center",
                    children: [p.jsx($.div, {
                        animate: {
                            scale: [1, 1.12, 1],
                            opacity: [.6, .95, .6]
                        },
                        transition: {
                            duration: 4.2,
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        className: "absolute h-56 w-56 sm:h-72 sm:w-72 rounded-full",
                        style: {
                            background: "var(--gradient-glow)"
                        }
                    }), p.jsx($.div, {
                        animate: {
                            scale: [1, 1.06, 1]
                        },
                        transition: {
                            duration: 3.2,
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        className: "relative grid h-44 w-44 sm:h-56 sm:w-56 place-items-center",
                        children: p.jsx("img", {
                            src: lh,
                            alt: "bears hug",
                            className: "h-40 w-40 sm:h-52 sm:w-52 object-contain drop-shadow-[0_18px_30px_hsl(345_70%_25%_/_0.5)]"
                        })
                    }), p.jsx("p", {
                        className: "mt-6 font-serif italic text-foreground/70",
                        children: "— breathe with me —"
                    })]
                }), p.jsx("div", {
                    className: "grid w-full grid-cols-1 gap-4 sm:grid-cols-2",
                    children: x4.map((s, i) => {
                        const o = n === i;
                        return p.jsxs($.button, {
                            onClick: () => r(o ? null : i),
                            whileHover: {
                                y: -3
                            },
                            initial: {
                                opacity: 0,
                                y: 24
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: !0
                            },
                            transition: {
                                duration: .7,
                                delay: i * .08
                            },
                            className: "glass overflow-hidden rounded-[1.5rem] p-6 text-left",
                            children: [p.jsx("h3", {
                                className: "font-serif italic text-[1.25rem] sm:text-[1.4rem] text-foreground/90",
                                children: s.t
                            }), p.jsx(Fr, {
                                initial: !1,
                                children: o && p.jsx($.p, {
                                    initial: {
                                        height: 0,
                                        opacity: 0
                                    },
                                    animate: {
                                        height: "auto",
                                        opacity: 1
                                    },
                                    exit: {
                                        height: 0,
                                        opacity: 0
                                    },
                                    transition: {
                                        duration: .5
                                    },
                                    className: "overflow-hidden font-body text-[1.05rem] leading-relaxed text-foreground/75",
                                    children: p.jsx("span", {
                                        className: "block pt-3",
                                        children: s.b
                                    })
                                })
                            })]
                        }, s.t)
                    })
                }), p.jsxs($.button, {
                    onClick: t,
                    whileHover: {
                        scale: 1.04
                    },
                    whileTap: {
                        scale: .97
                    },
                    className: "btn-deep inline-flex items-center gap-3 rounded-full px-8 py-4 font-serif italic",
                    children: ["Continue ", p.jsx("span", {
                        children: "❤️"
                    })]
                })]
            })
        })
    },
    qr = ["I'm always proud of you, Kinza.", "I'm always with you, Kinza.", "Kinza, you are my forever.", "Home is wherever Kinza is. 💗"],
    S4 = ({
        onBack: e
    }) => {
        const [t, n] = S.useState(0);
        return S.useEffect(() => {
            const r = setInterval(() => n(s => s < qr.length ? s + 1 : s), 1400);
            return () => clearInterval(r)
        }, []), p.jsx(dr, {
            dark: !0,
            onBack: e,
            background: p.jsxs(p.Fragment, {
                children: [p.jsx($.div, {
                    initial: {
                        opacity: 0,
                        scale: .7
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    transition: {
                        duration: 2
                    },
                    className: "pointer-events-none absolute right-10 top-10 h-32 w-32 sm:h-40 sm:w-40 rounded-full",
                    style: {
                        background: "radial-gradient(circle at 35% 30%, #fff7e0, #f5e4b3 55%, #d9b97a)",
                        boxShadow: "0 0 90px hsl(45 90% 85% / 0.7), 0 0 180px hsl(45 90% 80% / 0.4)"
                    }
                }), p.jsx("div", {
                    className: "pointer-events-none absolute inset-0",
                    style: {
                        background: "radial-gradient(120% 80% at 50% 100%, hsl(345 60% 35% / 0.55), transparent 65%)"
                    }
                }), [0, 1, 2, 3, 4].map(r => p.jsx($.div, {
                    className: "pointer-events-none absolute h-2 w-2 rounded-full",
                    style: {
                        left: `${15+r*18}%`,
                        top: `${25+r%2*20}%`,
                        background: "white"
                    },
                    animate: {
                        scale: [0, 18, 0],
                        opacity: [1, .3, 0]
                    },
                    transition: {
                        duration: 3.5,
                        repeat: 1 / 0,
                        delay: r * .7,
                        ease: "easeOut"
                    }
                }, r)), p.jsx(ve, {
                    kind: "firefly",
                    count: 36,
                    colorClass: "text-moon-glow/80",
                    sizeRange: [.4, .9],
                    speedRange: [16, 28]
                }), p.jsx(ve, {
                    kind: "petal",
                    count: 20,
                    colorClass: "text-rose/60",
                    sizeRange: [1, 2]
                }), p.jsx(ve, {
                    kind: "sparkle",
                    count: 30,
                    colorClass: "text-rose-gold/70",
                    sizeRange: [.3, .9]
                }), p.jsx(ve, {
                    kind: "heart",
                    count: 14,
                    colorClass: "text-rose/70",
                    sizeRange: [.9, 1.6]
                }), p.jsx(ve, {
                    kind: "star",
                    count: 40,
                    colorClass: "text-moon-glow/60",
                    sizeRange: [.25, .6],
                    speedRange: [28, 48],
                    drift: !1
                })]
            }),
            children: p.jsxs("div", {
                className: "flex min-h-[calc(100vh-9rem)] flex-col items-center justify-center gap-10 py-20 text-center",
                children: [p.jsx($.p, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        duration: 1.5
                    },
                    className: "font-sans text-[11px] uppercase tracking-[0.5em] text-moon-glow/70",
                    children: "The Forever Promise"
                }), p.jsx("div", {
                    className: "flex max-w-3xl flex-col gap-4",
                    children: qr.map((r, s) => p.jsx($.p, {
                        initial: {
                            opacity: 0,
                            y: 20,
                            filter: "blur(12px)"
                        },
                        animate: s < t ? {
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)"
                        } : {
                            opacity: 0,
                            y: 20,
                            filter: "blur(12px)"
                        },
                        transition: {
                            duration: 1.1,
                            ease: [.22, 1, .36, 1]
                        },
                        className: `font-serif italic leading-tight text-glow-moon ${s===qr.length-1?"text-[clamp(1.7rem,4.2vw,2.8rem)]":"text-[clamp(1.4rem,3.4vw,2.2rem)] text-moonlight/95"}`,
                        style: s === qr.length - 1 ? {
                            color: "hsl(340 95% 78%)",
                            textShadow: "0 0 18px hsl(340 100% 75% / 0.7), 0 0 38px hsl(340 95% 70% / 0.45)"
                        } : void 0,
                        children: r
                    }, s))
                }), p.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        scale: .9
                    },
                    animate: {
                        opacity: t >= qr.length ? 1 : 0,
                        scale: t >= qr.length ? 1 : .9
                    },
                    transition: {
                        duration: 1.2
                    },
                    className: "mt-6 flex flex-col items-center gap-4",
                    children: [p.jsx("p", {
                        className: "font-script text-4xl sm:text-5xl text-rose text-glow",
                        children: "— always yours, Kinza,"
                    }), p.jsx("p", {
                        className: "font-serif italic text-moonlight/85",
                        children: "forever & ever."
                    }), p.jsxs("a", {
                        href: "https://wa.me/923263820112",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "btn-deep mt-4 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-105",
                        children: [p.jsx("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            className: "h-5 w-5",
                            fill: "currentColor",
                            viewBox: "0 0 24 24",
                            children: p.jsx("path", {
                                d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                            })
                        }), "Message on WhatsApp"]
                    })]
                })]
            })
        })
    },
    b4 = [() => Qe(() => Promise.resolve().then(() => GN), void 0), () => Qe(() => Promise.resolve().then(() => ZN), void 0), () => Qe(() => Promise.resolve().then(() => JN), void 0), () => Qe(() => Promise.resolve().then(() => e4), void 0), () => Qe(() => Promise.resolve().then(() => t4), void 0), () => Qe(() => Promise.resolve().then(() => qN), void 0), () => Qe(() => Promise.resolve().then(() => o4), void 0), () => Qe(() => Promise.resolve().then(() => m4), void 0), () => Qe(() => Promise.resolve().then(() => u4), void 0), () => Qe(() => Promise.resolve().then(() => c4), void 0), () => Qe(() => Promise.resolve().then(() => d4), void 0), () => Qe(() => Promise.resolve().then(() => f4), void 0), () => Qe(() => Promise.resolve().then(() => h4), void 0), () => Qe(() => Promise.resolve().then(() => p4), void 0)],
    Rg = ["intro", "moon", "letter", "promises", "baby", "forever", "safe", "finale"],
    C4 = new Set(["moon", "forever", "finale"]),
    E4 = () => {
        const [e, t] = S.useState("intro");
        S.useEffect(() => {
            const o = new Audio(pw.url);
            o.preload = "auto", b4.forEach(a => {
                a().then(l => {
                    var c;
                    const u = typeof l.default == "string" ? l.default : (c = l.default) == null ? void 0 : c.url;
                    if (u) {
                        const d = new Image;
                        d.src = u
                    }
                }).catch(() => {})
            })
        }, []);
        const n = C4.has(e),
            r = S.useCallback(() => {
                const o = Rg.indexOf(e);
                o > 0 && t(Rg[o - 1])
            }, [e]),
            s = S.useCallback(o => {
                t(o), typeof window < "u" && window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                })
            }, []),
            i = S.useMemo(() => ({
                onBack: r
            }), [r]);
        return p.jsxs("main", {
            className: "relative min-h-screen overflow-hidden",
            children: [p.jsx(Fr, {
                mode: "wait",
                children: p.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        filter: "blur(14px)"
                    },
                    animate: {
                        opacity: 1,
                        filter: "blur(0px)"
                    },
                    exit: {
                        opacity: 0,
                        filter: "blur(14px)"
                    },
                    transition: {
                        duration: .9,
                        ease: [.22, 1, .36, 1]
                    },
                    className: "relative",
                    children: [e === "intro" && p.jsx(XN, {
                        onContinue: () => s("moon")
                    }), e === "moon" && p.jsx(s4, { ...i,
                        onContinue: () => s("letter")
                    }), e === "letter" && p.jsx(i4, { ...i,
                        onContinue: () => s("promises")
                    }), e === "promises" && p.jsx(l4, { ...i,
                        onContinue: () => s("baby")
                    }), e === "baby" && p.jsx(y4, { ...i,
                        onContinue: () => s("forever")
                    }), e === "forever" && p.jsx(v4, { ...i,
                        onContinue: () => s("safe")
                    }), e === "safe" && p.jsx(w4, { ...i,
                        onContinue: () => s("finale")
                    }), e === "finale" && p.jsx(S4, { ...i
                    })]
                }, e)
            }), p.jsx(MN, {
                onDark: n
            }), p.jsx(WN, {})]
        })
    },
    T4 = () => {
        const e = Ax();
        return S.useEffect(() => {
            console.error("404 Error: User attempted to access non-existent route:", e.pathname)
        }, [e.pathname]), p.jsx("div", {
            className: "flex min-h-screen items-center justify-center bg-muted",
            children: p.jsxs("div", {
                className: "text-center",
                children: [p.jsx("h1", {
                    className: "mb-4 text-4xl font-bold",
                    children: "404"
                }), p.jsx("p", {
                    className: "mb-4 text-xl text-muted-foreground",
                    children: "Oops! Page not found"
                }), p.jsx("a", {
                    href: "/",
                    className: "text-primary underline hover:text-primary/90",
                    children: "Return to Home"
                })]
            })
        })
    },
    P4 = new zP,
    k4 = () => p.jsx(BP, {
        client: P4,
        children: p.jsxs(gP, {
            children: [p.jsx(JC, {}), p.jsx(NE, {}), p.jsx(kk, {
                children: p.jsxs(Ek, {
                    children: [p.jsx(Hc, {
                        path: "/",
                        element: p.jsx(E4, {})
                    }), p.jsx(Hc, {
                        path: "*",
                        element: p.jsx(T4, {})
                    })]
                })
            })]
        })
    });
Z0(document.getElementById("root")).render(p.jsx(k4, {}));