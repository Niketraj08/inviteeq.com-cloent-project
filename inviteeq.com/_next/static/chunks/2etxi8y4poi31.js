;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "013dd671-53e7-cafd-28f6-581b517105ac")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 317607, 470061, e => {
    "use strict";
    var t = Object.defineProperty,
        n = (e, n) => t(e, "name", {
            value: n,
            configurable: !0
        }),
        r = !!("u" > typeof window && window.document && window.document.createElement);

    function o(e, t) {
        let {
            checkForDefaultPrevented: r = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return n(function(n) {
            if (null == e || e(n), !1 === r || !n || !n.defaultPrevented) return null == t ? void 0 : t(n)
        }, "handleEvent")
    }

    function i(e) {
        if (!r) throw Error("Cannot access document outside of the DOM");
        return (null == e ? void 0 : e.ownerDocument) ? ? document
    }

    function l(e) {
        return "IFRAME" === e.tagName
    }
    n(o, "composeEventHandlers"), n(function(e) {
        var t;
        if (!r) throw Error("Cannot access window outside of the DOM");
        return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) ? ? window
    }, "getOwnerWindow"), n(i, "getOwnerDocument"), n(function e(t) {
        let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            {
                activeElement: r
            } = i(t);
        if (!(null == r ? void 0 : r.nodeName)) return null;
        if (l(r) && r.contentDocument) return e(r.contentDocument.body, n);
        if (n) {
            let e = r.getAttribute("aria-activedescendant");
            if (e) {
                let t = i(r).getElementById(e);
                if (t) return t
            }
        }
        return r
    }, "getActiveElement"), n(l, "isFrame"), e.s(["f", 0, o], 317607);
    var a = e.i(244835),
        s = e.i(729176),
        u = Object.defineProperty,
        c = (e, t) => u(e, "name", {
            value: t,
            configurable: !0
        });

    function d(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
            n = [];

        function r(t, r) {
            let o = a.createContext(r);
            o.displayName = t + "Context";
            let i = n.length;
            n = [...n, r];
            let l = c(t => {
                var n;
                let {
                    scope: r,
                    children: l,
                    ...u
                } = t, c = (null == r || null == (n = r[e]) ? void 0 : n[i]) || o, d = a.useMemo(() => u, Object.values(u));
                return (0, s.jsx)(c.Provider, {
                    value: d,
                    children: l
                })
            }, "Provider");

            function u(n, l) {
                var s;
                let u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    {
                        optional: c = !1
                    } = u,
                    d = (null == l || null == (s = l[e]) ? void 0 : s[i]) || o,
                    f = a.useContext(d);
                if (f) return f;
                if (void 0 !== r) return r;
                if (!c) throw Error(`\`${n}\` must be used within \`${t}\``)
            }
            return l.displayName = t + "Provider", c(u, "useContext"), [l, u]
        }
        c(r, "createContext");
        let o = c(() => {
            let t = n.map(e => a.createContext(e));
            return c(function(n) {
                let r = (null == n ? void 0 : n[e]) || t;
                return a.useMemo(() => ({
                    [`__scope${e}`]: { ...n,
                        [e]: r
                    }
                }), [n, r])
            }, "useScope")
        }, "createScope");
        return o.scopeName = e, [r, f(o, ...t)]
    }

    function f() {
        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
        let r = t[0];
        if (1 === t.length) return r;
        let o = c(() => {
            let e = t.map(e => ({
                useScope: e(),
                scopeName: e.scopeName
            }));
            return c(function(t) {
                let n = e.reduce((e, n) => {
                    let {
                        useScope: r,
                        scopeName: o
                    } = n, i = r(t)[`__scope${o}`];
                    return { ...e,
                        ...i
                    }
                }, {});
                return a.useMemo(() => ({
                    [`__scope${r.scopeName}`]: n
                }), [n])
            }, "useComposedScopes")
        }, "createScope");
        return o.scopeName = r.scopeName, o
    }
    c(function(e, t) {
        let n = a.createContext(t);
        n.displayName = e + "Context";
        let r = c(e => {
            let {
                children: t,
                ...r
            } = e, o = a.useMemo(() => r, Object.values(r));
            return (0, s.jsx)(n.Provider, {
                value: o,
                children: t
            })
        }, "Provider");

        function o(r) {
            let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                {
                    optional: i = !1
                } = o,
                l = a.useContext(n);
            if (l) return l;
            if (void 0 !== t) return t;
            if (!i) throw Error(`\`${r}\` must be used within \`${e}\``)
        }
        return r.displayName = e + "Provider", c(o, "useContext"), [r, o]
    }, "createContext"), c(d, "createContextScope"), c(f, "composeContextScopes"), e.s(["f", 0, d], 470061)
}, 319573, e => {
    "use strict";
    e.s(["f", 0, !1])
}, 340910, e => {
    "use strict";
    var t = e.i(244835),
        n = e.i(317607),
        r = e.i(70659),
        o = e.i(470061),
        i = e.i(7100),
        l = e.i(506913),
        a = e.i(111362),
        s = e.i(136614),
        u = e.i(331524),
        c = e.i(83580),
        d = e.i(628686),
        f = e.i(829255),
        p = e.i(50339),
        h = e.i(813579),
        g = e.i(73772),
        m = e.i(933463),
        v = e.i(729176),
        y = Object.defineProperty,
        w = (e, t) => y(e, "name", {
            value: t,
            configurable: !0
        }),
        b = "Dialog",
        [x, _] = (0, o.f)(b),
        [k, S] = x(b),
        j = w(e => {
            let {
                __scopeDialog: n,
                children: r,
                open: o,
                defaultOpen: a,
                onOpenChange: u,
                modal: c = !0
            } = e, d = t.useRef(null), f = t.useRef(null), {
                nodes: p,
                registry: h
            } = (0, s.D)(), [g, m] = (0, l.f)({
                prop: o,
                defaultProp: a ? ? !1,
                onChange: u,
                caller: b
            }), [y, w] = t.useState(0), [x, _] = t.useState(0);
            return (0, v.jsx)(k, {
                scope: n,
                triggerRef: d,
                contentRef: f,
                contentId: (0, i.f)(),
                titleId: (0, i.f)(),
                descriptionId: (0, i.f)(),
                titlePresent: y > 0,
                descriptionPresent: x > 0,
                setTitleCount: w,
                setDescriptionCount: _,
                open: g,
                onOpenChange: m,
                onOpenToggle: t.useCallback(() => m(e => !e), [m]),
                modal: c,
                branchNodes: p,
                branchRegistry: h,
                children: r
            })
        }, "Dialog"),
        E = t.forwardRef(w(function(e, t) {
            let {
                __scopeDialog: o,
                ...i
            } = e, l = S("DialogTrigger", o), a = (0, r.f)(t, l.triggerRef);
            return (0, v.jsx)(d.V.button, {
                type: "button",
                "aria-haspopup": "dialog",
                "aria-expanded": l.open,
                "aria-controls": l.open ? l.contentId : void 0,
                "data-state": V(l.open),
                ...i,
                ref: a,
                onClick: (0, n.f)(e.onClick, l.onOpenToggle)
            })
        }, "DialogTrigger")),
        C = "DialogPortal",
        [R, O] = x(C, {
            forceMount: void 0
        }),
        P = w(e => {
            let {
                __scopeDialog: n,
                forceMount: r,
                children: o,
                container: i
            } = e, l = S(C, n);
            return (0, v.jsx)(R, {
                scope: n,
                forceMount: r,
                children: t.Children.map(o, e => (0, v.jsx)(c.f, {
                    present: r || l.open,
                    children: (0, v.jsx)(u.f, {
                        asChild: !0,
                        container: i,
                        children: e
                    })
                }))
            })
        }, "DialogPortal"),
        A = "DialogOverlay",
        D = t.forwardRef(w(function(e, t) {
            let n = O(A, e.__scopeDialog),
                {
                    forceMount: r = n.forceMount,
                    ...o
                } = e,
                i = S(A, e.__scopeDialog);
            return i.modal ? (0, v.jsx)(c.f, {
                present: r || i.open,
                children: (0, v.jsx)(L, { ...o,
                    ref: t
                })
            }) : null
        }, "DialogOverlay")),
        N = (0, m.B)("DialogOverlay.RemoveScroll"),
        L = t.forwardRef(w(function(e, n) {
            let {
                __scopeDialog: o,
                ...i
            } = e, l = S(A, o), s = (0, a.y)(), u = (0, r.f)(n, s);
            return (0, v.jsx)(h.f, {
                as: N,
                allowPinchZoom: !0,
                shards: t.useMemo(() => [l.contentRef, ...l.branchNodes.map(e => ({
                    current: e
                }))], [l.contentRef, l.branchNodes]),
                children: (0, v.jsx)(d.V.div, {
                    "data-state": V(l.open),
                    ...i,
                    ref: u,
                    style: {
                        pointerEvents: "auto",
                        ...i.style
                    }
                })
            })
        }, "DialogOverlayImpl")),
        M = "DialogContent",
        I = t.forwardRef(w(function(e, t) {
            let n = O(M, e.__scopeDialog),
                {
                    forceMount: r = n.forceMount,
                    ...o
                } = e,
                i = S(M, e.__scopeDialog);
            return (0, v.jsx)(c.f, {
                present: r || i.open,
                children: i.modal ? (0, v.jsx)($, { ...o,
                    ref: t
                }) : (0, v.jsx)(T, { ...o,
                    ref: t
                })
            })
        }, "DialogContent")),
        $ = t.forwardRef(w(function(e, o) {
            let i = S(M, e.__scopeDialog),
                l = t.useRef(null),
                a = (0, r.f)(o, i.contentRef, l);
            return t.useEffect(() => {
                let e = l.current;
                if (e) return (0, g.f)(e)
            }, []), (0, v.jsx)(U, { ...e,
                ref: a,
                trapFocus: i.open,
                disableOutsidePointerEvents: i.open,
                onCloseAutoFocus: (0, n.f)(e.onCloseAutoFocus, e => {
                    var t;
                    e.preventDefault(), null == (t = i.triggerRef.current) || t.focus()
                }),
                onPointerDownOutside: (0, n.f)(e.onPointerDownOutside, e => {
                    let t = e.detail.originalEvent,
                        n = 0 === t.button && !0 === t.ctrlKey;
                    (2 === t.button || n) && e.preventDefault()
                }),
                onFocusOutside: (0, n.f)(e.onFocusOutside, e => e.preventDefault())
            })
        }, "DialogContentModal")),
        T = t.forwardRef(w(function(e, n) {
            let r = S(M, e.__scopeDialog),
                o = t.useRef(!1),
                i = t.useRef(!1);
            return (0, v.jsx)(U, { ...e,
                ref: n,
                trapFocus: !1,
                disableOutsidePointerEvents: !1,
                onCloseAutoFocus: t => {
                    var n, l;
                    null == (n = e.onCloseAutoFocus) || n.call(e, t), t.defaultPrevented || (o.current || null == (l = r.triggerRef.current) || l.focus(), t.preventDefault()), o.current = !1, i.current = !1
                },
                onInteractOutside: t => {
                    var n, l;
                    null == (n = e.onInteractOutside) || n.call(e, t), t.defaultPrevented || (o.current = !0, "pointerdown" === t.detail.originalEvent.type && (i.current = !0));
                    let a = t.target;
                    (null == (l = r.triggerRef.current) ? void 0 : l.contains(a)) && t.preventDefault(), "focusin" === t.detail.originalEvent.type && i.current && t.preventDefault()
                }
            })
        }, "DialogContentNonModal")),
        U = t.forwardRef(w(function(e, t) {
            let {
                __scopeDialog: n,
                trapFocus: r,
                onOpenAutoFocus: o,
                onCloseAutoFocus: i,
                "aria-describedby": l,
                children: u,
                ...c
            } = e, d = S(M, n);
            return (0, f.f)(), (0, v.jsx)(s.l, {
                registry: d.branchRegistry,
                children: (0, v.jsx)(s.v, {
                    asChild: !0,
                    loop: !0,
                    trapped: r,
                    branches: d.branchNodes,
                    onMountAutoFocus: o,
                    onUnmountAutoFocus: i,
                    children: (0, v.jsx)(a.V, {
                        role: "dialog",
                        id: d.contentId,
                        "aria-labelledby": d.titlePresent ? d.titleId : void 0,
                        "aria-describedby": d.descriptionPresent ? B(l, d.descriptionId) : l,
                        "data-state": V(d.open),
                        ...c,
                        ref: t,
                        deferPointerDownOutside: !0,
                        onDismiss: () => d.onOpenChange(!1),
                        children: u
                    })
                })
            })
        }, "DialogContentImpl")),
        F = t.forwardRef(w(function(e, t) {
            let {
                __scopeDialog: n,
                ...r
            } = e, o = S("DialogTitle", n), {
                setTitleCount: i
            } = o;
            return (0, p.f)(() => (i(e => e + 1), () => i(e => e - 1)), [i]), (0, v.jsx)(d.V.h2, {
                id: o.titleId,
                ...r,
                ref: t
            })
        }, "DialogTitle")),
        H = t.forwardRef(w(function(e, t) {
            let {
                __scopeDialog: n,
                ...r
            } = e, o = S("DialogDescription", n), {
                setDescriptionCount: i
            } = o;
            return (0, p.f)(() => (i(e => e + 1), () => i(e => e - 1)), [i]), (0, v.jsx)(d.V.p, {
                id: o.descriptionId,
                ...r,
                ref: t
            })
        }, "DialogDescription")),
        z = t.forwardRef(w(function(e, t) {
            let {
                __scopeDialog: r,
                ...o
            } = e, i = S("DialogClose", r);
            return (0, v.jsx)(d.V.button, {
                type: "button",
                ...o,
                ref: t,
                onClick: (0, n.f)(e.onClick, () => i.onOpenChange(!1))
            })
        }, "DialogClose"));

    function B() {
        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
        let r = new Set;
        for (let e of t)
            if ("string" == typeof e)
                for (let t of String(e).trim().split(/\s+/)) t && r.add(t);
        return r.size > 0 ? Array.from(r).join(" ") : void 0
    }

    function V(e) {
        return e ? "open" : "closed"
    }
    w(B, "concatAriaDescribedby"), w(V, "getState"), e.s(["K", 0, z, "c", 0, I, "u", 0, H, "k", 0, D, "z", 0, P, "F", 0, j, "Z", 0, F, "d", 0, E])
}, 628686, e => {
    "use strict";
    var t = e.i(244835),
        n = e.i(316616),
        r = e.i(933463),
        o = e.i(729176),
        i = Object.defineProperty,
        l = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, n) => {
            let i = (0, r.B)(`Primitive.${n}`),
                l = t.forwardRef((e, t) => {
                    let {
                        asChild: r,
                        ...l
                    } = e;
                    return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, o.jsx)(r ? i : n, { ...l,
                        ref: t
                    })
                });
            return l.displayName = `Primitive.${n}`, { ...e,
                [n]: l
            }
        }, {});

    function a(e, t) {
        e && n.flushSync(() => e.dispatchEvent(t))
    }
    i(a, "name", {
        value: "dispatchDiscreteCustomEvent",
        configurable: !0
    }), e.s(["V", 0, l, "u", 0, a])
}, 506913, e => {
    "use strict";
    var t = e.i(244835),
        n = e.i(319573),
        r = e.i(50339),
        o = Object.defineProperty,
        i = t[" useEffectEvent ".trim().toString()],
        l = t[" useInsertionEffect ".trim().toString()];

    function a(e) {
        if ("function" == typeof i) return i(e);
        let n = t.useRef(() => {
            throw Error("Cannot call an event handler while rendering.")
        });
        return "function" == typeof l ? l(() => {
            n.current = e
        }) : (0, r.f)(() => {
            n.current = e
        }), t.useMemo(() => function() {
            for (var e, t = arguments.length, r = Array(t), o = 0; o < t; o++) r[o] = arguments[o];
            return null == (e = n.current) ? void 0 : e.call(n, ...r)
        }, [])
    }
    o(a, "name", {
        value: "useEffectEvent",
        configurable: !0
    });
    var s = Object.defineProperty,
        u = (e, t) => s(e, "name", {
            value: t,
            configurable: !0
        }),
        c = t[" useInsertionEffect ".trim().toString()] || r.f;

    function d(e) {
        let {
            prop: r,
            defaultProp: o,
            onChange: i = u(() => {}, "onChange"),
            caller: l
        } = e, [a, s, c] = f({
            defaultProp: o,
            onChange: i
        }), d = void 0 !== r, h = d ? r : a;
        if (n.f) {
            let e = t.useRef(void 0 !== r);
            t.useEffect(() => {
                let t = e.current;
                if (t !== d) {
                    let e = d ? "controlled" : "uncontrolled";
                    console.warn(`${l} is changing from ${t?"controlled":"uncontrolled"} to ${e}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`)
                }
                e.current = d
            }, [d, l])
        }
        return [h, t.useCallback(e => {
            if (d) {
                let n = p(e) ? e(r) : e;
                if (n !== r) {
                    var t;
                    null == (t = c.current) || t.call(c, n)
                }
            } else s(e)
        }, [d, r, s, c])]
    }

    function f(e) {
        let {
            defaultProp: n,
            onChange: r
        } = e, [o, i] = t.useState(n), l = t.useRef(o), a = t.useRef(r);
        return c(() => {
            a.current = r
        }, [r]), t.useEffect(() => {
            if (l.current !== o) {
                var e;
                null == (e = a.current) || e.call(a, o), l.current = o
            }
        }, [o, l]), [o, i, a]
    }

    function p(e) {
        return "function" == typeof e
    }
    u(d, "useControllableState"), u(f, "useUncontrolledState"), u(p, "isFunction");
    var h = Symbol("RADIX:SYNC_STATE");
    u(function(e, r, o, i) {
        let {
            prop: l,
            defaultProp: s,
            onChange: u,
            caller: c
        } = r, d = void 0 !== l, f = a(u);
        if (n.f) {
            let e = t.useRef(void 0 !== l);
            t.useEffect(() => {
                let t = e.current;
                if (t !== d) {
                    let e = d ? "controlled" : "uncontrolled";
                    console.warn(`${c} is changing from ${t?"controlled":"uncontrolled"} to ${e}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`)
                }
                e.current = d
            }, [d, c])
        }
        let p = [{ ...o,
            state: s
        }];
        i && p.push(i);
        let [g, m] = t.useReducer((t, n) => {
            if (n.type === h) return { ...t,
                state: n.state
            };
            let r = e(t, n);
            return d && !Object.is(r.state, t.state) && f(r.state), r
        }, ...p), v = g.state, y = t.useRef(v);
        t.useEffect(() => {
            y.current !== v && (y.current = v, d || f(v))
        }, [v, y, d]);
        let w = t.useMemo(() => void 0 !== l ? { ...g,
            state: l
        } : g, [g, l]);
        return t.useEffect(() => {
            d && !Object.is(l, g.state) && m({
                type: h,
                state: l
            })
        }, [l, g.state, d]), [w, m]
    }, "useControllableStateReducer"), e.s(["f", 0, d], 506913)
}, 50339, e => {
    "use strict";
    var t, n = e.i(244835),
        r = (null == (t = globalThis) ? void 0 : t.document) ? n.useLayoutEffect : () => {};
    e.s(["f", 0, r])
}, 587287, e => {
    "use strict";
    var t = e.i(244835),
        n = e.i(50339);

    function r(e) {
        let [r, o] = t.useState(void 0);
        return (0, n.f)(() => {
            if (e) {
                o({
                    width: e.offsetWidth,
                    height: e.offsetHeight
                });
                let t = 0,
                    n = new ResizeObserver(n => {
                        if (!Array.isArray(n) || !n.length) return;
                        let r = n[0];
                        window.cancelAnimationFrame(t), t = window.requestAnimationFrame(() => {
                            let t, n;
                            if ("borderBoxSize" in r) {
                                let e = r.borderBoxSize,
                                    o = Array.isArray(e) ? e[0] : e;
                                t = o.inlineSize, n = o.blockSize
                            } else t = e.offsetWidth, n = e.offsetHeight;
                            o({
                                width: t,
                                height: n
                            })
                        })
                    });
                return n.observe(e, {
                    box: "border-box"
                }), () => {
                    window.cancelAnimationFrame(t), n.unobserve(e)
                }
            }
            o(void 0)
        }, [e]), r
    }(0, Object.defineProperty)(r, "name", {
        value: "useSize",
        configurable: !0
    }), e.s(["f", 0, r])
}, 331599, e => {
    "use strict";
    var t = e.i(244835),
        n = e.i(628686),
        r = e.i(729176),
        o = Object.defineProperty,
        i = Object.freeze({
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
        l = t.forwardRef(o(function(e, t) {
            return (0, r.jsx)(n.V.span, { ...e,
                ref: t,
                style: { ...i,
                    ...e.style
                }
            })
        }, "name", {
            value: "VisuallyHidden",
            configurable: !0
        }));
    e.s(["F", 0, l, "u", 0, i])
}, 529139, e => {
    "use strict";
    let t = (0, e.i(74580).f)("Armchair", [
        ["path", {
            d: "M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",
            key: "irtipd"
        }],
        ["path", {
            d: "M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",
            key: "1qyhux"
        }],
        ["path", {
            d: "M5 18v2",
            key: "ppbyun"
        }],
        ["path", {
            d: "M19 18v2",
            key: "gy7782"
        }]
    ]);
    e.s(["f", 0, t], 529139)
}, 123475, e => {
    "use strict";
    let t = (0, e.i(74580).f)("ArrowRight", [
        ["path", {
            d: "M5 12h14",
            key: "1ays0h"
        }],
        ["path", {
            d: "m12 5 7 7-7 7",
            key: "xquz4c"
        }]
    ]);
    e.s(["f", 0, t], 123475)
}, 471317, e => {
    "use strict";
    let t = (0, e.i(74580).f)("BellRing", [
        ["path", {
            d: "M10.268 21a2 2 0 0 0 3.464 0",
            key: "vwvbt9"
        }],
        ["path", {
            d: "M22 8c0-2.3-.8-4.3-2-6",
            key: "5bb3ad"
        }],
        ["path", {
            d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
            key: "11g9vi"
        }],
        ["path", {
            d: "M4 2C2.8 3.7 2 5.7 2 8",
            key: "tap9e0"
        }]
    ]);
    e.s(["f", 0, t], 471317)
}, 216918, e => {
    "use strict";
    let t = (0, e.i(74580).f)("Clapperboard", [
        ["path", {
            d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z",
            key: "1tn4o7"
        }],
        ["path", {
            d: "m6.2 5.3 3.1 3.9",
            key: "iuk76l"
        }],
        ["path", {
            d: "m12.4 3.4 3.1 4",
            key: "6hsd6n"
        }],
        ["path", {
            d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
            key: "ltgou9"
        }]
    ]);
    e.s(["f", 0, t], 216918)
}, 109716, 707225, 160750, e => {
    "use strict";
    var t = e.i(74580);
    let n = (0, t.f)("LayoutDashboard", [
        ["rect", {
            width: "7",
            height: "9",
            x: "3",
            y: "3",
            rx: "1",
            key: "10lvy0"
        }],
        ["rect", {
            width: "7",
            height: "5",
            x: "14",
            y: "3",
            rx: "1",
            key: "16une8"
        }],
        ["rect", {
            width: "7",
            height: "9",
            x: "14",
            y: "12",
            rx: "1",
            key: "1hutg5"
        }],
        ["rect", {
            width: "7",
            height: "5",
            x: "3",
            y: "16",
            rx: "1",
            key: "ldoo1y"
        }]
    ]);
    e.s(["f", 0, n], 109716);
    let r = (0, t.f)("LogOut", [
        ["path", {
            d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
            key: "1uf3rs"
        }],
        ["polyline", {
            points: "16 17 21 12 16 7",
            key: "1gabdz"
        }],
        ["line", {
            x1: "21",
            x2: "9",
            y1: "12",
            y2: "12",
            key: "1uyos4"
        }]
    ]);
    e.s(["f", 0, r], 707225);
    var o = e.i(777654),
        i = e.i(222646);
    async function l() {
        (0, i.O)();
        try {
            await (0, o._)({
                redirect: !1
            })
        } catch {}
        window.location.assign("/")
    }
    e.s(["f", 0, l], 160750)
}, 636467, e => {
    "use strict";
    let t = (0, e.i(74580).f)("Menu", [
        ["line", {
            x1: "4",
            x2: "20",
            y1: "12",
            y2: "12",
            key: "1e0a9i"
        }],
        ["line", {
            x1: "4",
            x2: "20",
            y1: "6",
            y2: "6",
            key: "1owob3"
        }],
        ["line", {
            x1: "4",
            x2: "20",
            y1: "18",
            y2: "18",
            key: "yk5zj1"
        }]
    ]);
    e.s(["f", 0, t], 636467)
}, 603316, e => {
    "use strict";
    let t = (0, e.i(74580).f)("Settings", [
        ["path", {
            d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
            key: "1qme2f"
        }],
        ["circle", {
            cx: "12",
            cy: "12",
            r: "3",
            key: "1v7zrd"
        }]
    ]);
    e.s(["f", 0, t], 603316)
}, 655363, e => {
    "use strict";
    let t = (0, e.i(74580).f)("Shield", [
        ["path", {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y"
        }]
    ]);
    e.s(["f", 0, t], 655363)
}, 777654, e => {
    "use strict";
    var t, n = e.i(724670);
    e.i(729176);
    var r = e.i(244835);
    class o extends Error {
        constructor(e, t) {
            var n, r;
            e instanceof Error ? super(void 0, {
                cause: {
                    err: e,
                    ...e.cause,
                    ...t
                }
            }) : "string" == typeof e ? (t instanceof Error && (t = {
                err: t,
                ...t.cause
            }), super(e, t)) : super(void 0, e), this.name = this.constructor.name, this.type = this.constructor.type ? ? "AuthError", this.kind = this.constructor.kind ? ? "error", null == (n = (r = Error).captureStackTrace) || n.call(r, this, this.constructor);
            let o = `https://errors.authjs.dev#${this.type.toLowerCase()}`;
            this.message += `${this.message?". ":""}Read more at ${o}`
        }
    }
    class i extends o {}
    async function l(e, t, n) {
        let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            o = `${a(t)}/${e}`;
        try {
            var l;
            let e = {
                headers: {
                    "Content-Type": "application/json",
                    ...(null == r || null == (l = r.headers) ? void 0 : l.cookie) ? {
                        cookie: r.headers.cookie
                    } : {}
                }
            };
            (null == r ? void 0 : r.body) && (e.body = JSON.stringify(r.body), e.method = "POST");
            let t = await fetch(o, e),
                n = await t.json();
            if (!t.ok) throw n;
            return n
        } catch (e) {
            return n.error(new i(e.message, e)), null
        }
    }

    function a(e) {
        return "u" < typeof window ? `${e.baseUrlServer}${e.basePathServer}` : e.basePath
    }

    function s(e) {
        let t = new URL("http://localhost:3000/api/auth");
        e && !e.startsWith("http") && (e = `https://${e}`);
        let n = new URL(e || t),
            r = ("/" === n.pathname ? t.pathname : n.pathname).replace(/\/$/, ""),
            o = `${n.origin}${r}`;
        return {
            origin: n.origin,
            host: n.host,
            path: r,
            base: o,
            toString: () => o
        }
    }
    let u = {
            baseUrl: s(n.default.env.NEXTAUTH_URL ? ? n.default.env.VERCEL_URL).origin,
            basePath: s(n.default.env.NEXTAUTH_URL).path,
            baseUrlServer: s(n.default.env.NEXTAUTH_URL_INTERNAL ? ? n.default.env.NEXTAUTH_URL ? ? n.default.env.VERCEL_URL).origin,
            basePathServer: s(n.default.env.NEXTAUTH_URL_INTERNAL ? ? n.default.env.NEXTAUTH_URL).path,
            _lastSync: 0,
            _session: void 0,
            _getSession: () => {}
        },
        c = null,
        d = {
            debug: console.debug,
            error: console.error,
            warn: console.warn
        };
    async function f() {
        let e = await l("csrf", u, d);
        return (null == e ? void 0 : e.csrfToken) ? ? ""
    }
    async function p() {
        return l("providers", u, d)
    }
    async function h(e, t, n) {
        let {
            callbackUrl: r,
            ...o
        } = t ? ? {}, {
            redirect: i = !0,
            redirectTo: l = r ? ? window.location.href,
            ...s
        } = o, c = a(u), d = await p();
        if (!d) {
            let e = `${c}/error`;
            window.location.href = e;
            return
        }
        if (!e || !d[e]) {
            let e = `${c}/signin?${new URLSearchParams({callbackUrl:l})}`;
            window.location.href = e;
            return
        }
        let h = d[e].type;
        if ("webauthn" === h) throw TypeError(`Provider id "${e}" refers to a WebAuthn provider.
Please use \`import { signIn } from "next-auth/webauthn"\` instead.`);
        let g = `${c}/${"credentials"===h?"callback":"signin"}/${e}`,
            m = await f(),
            v = await fetch(`${g}?${new URLSearchParams(n)}`, {
                method: "post",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    "X-Auth-Return-Redirect": "1"
                },
                body: new URLSearchParams({ ...s,
                    csrfToken: m,
                    callbackUrl: l
                })
            }),
            y = await v.json();
        if (i) {
            let e = y.url ? ? l;
            window.location.href = e, e.includes("#") && window.location.reload();
            return
        }
        let w = new URL(y.url).searchParams.get("error") ? ? void 0,
            b = new URL(y.url).searchParams.get("code") ? ? void 0;
        return v.ok && await u._getSession({
            event: "storage"
        }), {
            error: w,
            code: b,
            status: v.status,
            ok: v.ok,
            url: w ? null : y.url
        }
    }
    async function g(e) {
        let {
            redirect: t = !0,
            redirectTo: n = (null == e ? void 0 : e.callbackUrl) ? ? window.location.href
        } = e ? ? {}, r = a(u), o = await f(), i = await fetch(`${r}/signout`, {
            method: "post",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "X-Auth-Return-Redirect": "1"
            },
            body: new URLSearchParams({
                csrfToken: o,
                callbackUrl: n
            })
        }), l = await i.json();
        if ((null === c && (c = "u" < typeof BroadcastChannel ? {
                postMessage: () => {},
                addEventListener: () => {},
                removeEventListener: () => {},
                name: "next-auth",
                onmessage: null,
                onmessageerror: null,
                close: () => {},
                dispatchEvent: () => !1
            } : new BroadcastChannel("next-auth")), c).postMessage({
                event: "session",
                data: {
                    trigger: "signout"
                }
            }), t) {
            let e = l.url ? ? n;
            window.location.href = e, e.includes("#") && window.location.reload();
            return
        }
        return await u._getSession({
            event: "storage"
        }), l
    }
    null == (t = r.createContext) || t.call(r, void 0), e.s(["O", 0, h, "_", 0, g], 777654)
}, 515086, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var r = {
        cancelIdleCallback: function() {
            return l
        },
        requestIdleCallback: function() {
            return i
        }
    };
    for (var o in r) Object.defineProperty(n, o, {
        enumerable: !0,
        get: r[o]
    });
    let i = "u" > typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(e) {
            let t = Date.now();
            return self.setTimeout(function() {
                e({
                    didTimeout: !1,
                    timeRemaining: function() {
                        return Math.max(0, 50 - (Date.now() - t))
                    }
                })
            }, 1)
        },
        l = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e) {
            return clearTimeout(e)
        };
    ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }), Object.assign(n.default, n), t.exports = n.default)
}, 802239, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var r = {
        default: function() {
            return b
        },
        handleClientScriptLoad: function() {
            return v
        },
        initScriptLoader: function() {
            return y
        }
    };
    for (var o in r) Object.defineProperty(n, o, {
        enumerable: !0,
        get: r[o]
    });
    let i = e.r(836437),
        l = e.r(56421),
        a = e.r(729176),
        s = i._(e.r(316616)),
        u = l._(e.r(244835)),
        c = e.r(564854),
        d = e.r(186198),
        f = e.r(515086),
        p = e.r(923640),
        h = new Map,
        g = new Set,
        m = e => {
            let {
                src: t,
                id: n,
                onLoad: r = () => {},
                onReady: o = null,
                dangerouslySetInnerHTML: i,
                children: l = "",
                strategy: a = "afterInteractive",
                onError: u,
                stylesheets: c
            } = e, f = n || t;
            if (f && g.has(f)) return;
            if (h.has(t)) {
                g.add(f), h.get(t).then(r, u);
                return
            }
            let p = () => {
                    o && o(), g.add(f)
                },
                m = document.createElement("script"),
                v = new Promise((e, t) => {
                    m.addEventListener("load", function(t) {
                        e(), r && r.call(this, t), p()
                    }), m.addEventListener("error", function(e) {
                        t(e)
                    })
                }).catch(function(e) {
                    u && u(e)
                });
            i ? (m.innerHTML = i.__html || "", p()) : l ? (m.textContent = "string" == typeof l ? l : Array.isArray(l) ? l.join("") : "", p()) : t && (m.src = t, h.set(t, v)), (0, d.setAttributesFromProps)(m, e), "worker" === a && m.setAttribute("type", "text/partytown"), m.setAttribute("data-nscript", a), c && (e => {
                if (s.default.preinit) return e.forEach(e => {
                    s.default.preinit(e, {
                        as: "style"
                    })
                });
                if ("u" > typeof window) {
                    let t = document.head;
                    e.forEach(e => {
                        let n = document.createElement("link");
                        n.type = "text/css", n.rel = "stylesheet", n.href = e, t.appendChild(n)
                    })
                }
            })(c), document.body.appendChild(m)
        };

    function v(e) {
        let {
            strategy: t = "afterInteractive"
        } = e;
        "lazyOnload" === t ? window.addEventListener("load", () => {
            (0, f.requestIdleCallback)(() => m(e))
        }) : m(e)
    }

    function y(e) {
        e.forEach(v), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(e => {
            let t = e.id || e.getAttribute("src");
            g.add(t)
        })
    }

    function w(e) {
        let {
            id: t,
            src: n = "",
            onLoad: r = () => {},
            onReady: o = null,
            strategy: i = "afterInteractive",
            onError: l,
            stylesheets: d,
            ...h
        } = e, {
            updateScripts: v,
            scripts: y,
            getIsSsr: w,
            appDir: b,
            nonce: x
        } = (0, u.useContext)(c.HeadManagerContext);
        x = h.nonce || x;
        let _ = (0, u.useRef)(!1);
        (0, u.useEffect)(() => {
            let e = t || n;
            _.current || (o && e && g.has(e) && o(), _.current = !0)
        }, [o, t, n]);
        let k = (0, u.useRef)(!1);
        if ((0, u.useEffect)(() => {
                if (!k.current) {
                    if ("afterInteractive" === i) m(e);
                    else "lazyOnload" === i && ("complete" === document.readyState ? (0, f.requestIdleCallback)(() => m(e)) : window.addEventListener("load", () => {
                        (0, f.requestIdleCallback)(() => m(e))
                    }));
                    k.current = !0
                }
            }, [e, i]), ("beforeInteractive" === i || "worker" === i) && (v ? (y[i] = (y[i] || []).concat([{
                id: t,
                src: n,
                onLoad: r,
                onReady: o,
                onError: l,
                ...h,
                nonce: x
            }]), v(y)) : w && w() ? g.add(t || n) : w && !w() && m({ ...e,
                nonce: x
            })), b) {
            if (d && d.forEach(e => {
                    s.default.preinit(e, {
                        as: "style"
                    })
                }), "beforeInteractive" === i)
                if (!n) return h.dangerouslySetInnerHTML && (h.children = h.dangerouslySetInnerHTML.__html, delete h.dangerouslySetInnerHTML), (0, a.jsx)("script", {
                    nonce: x,
                    dangerouslySetInnerHTML: {
                        __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([0,{...h,id:t}]))})`
                    }
                });
                else return s.default.preload(n, h.integrity ? {
                    as: "script",
                    integrity: h.integrity,
                    nonce: x,
                    crossOrigin: h.crossOrigin
                } : {
                    as: "script",
                    nonce: x,
                    crossOrigin: h.crossOrigin
                }), (0, a.jsx)("script", {
                    nonce: x,
                    dangerouslySetInnerHTML: {
                        __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([n,{...h,id:t}]))})`
                    }
                });
            "afterInteractive" === i && n && s.default.preload(n, h.integrity ? {
                as: "script",
                integrity: h.integrity,
                nonce: x,
                crossOrigin: h.crossOrigin
            } : {
                as: "script",
                nonce: x,
                crossOrigin: h.crossOrigin
            })
        }
        return null
    }
    Object.defineProperty(w, "__nextScript", {
        value: !0
    });
    let b = w;
    ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }), Object.assign(n.default, n), t.exports = n.default)
}, 923640, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var r = {
        ESCAPE_REGEX: function() {
            return l
        },
        htmlEscapeAttributeString: function() {
            return c
        },
        htmlEscapeJsonString: function() {
            return u
        }
    };
    for (var o in r) Object.defineProperty(n, o, {
        enumerable: !0,
        get: r[o]
    });
    let i = {
            "&": "\\u0026",
            ">": "\\u003e",
            "<": "\\u003c",
            "\u2028": "\\u2028",
            "\u2029": "\\u2029"
        },
        l = /[&><\u2028\u2029]/g,
        a = {
            "&": "&amp;",
            '"': "&quot;",
            "'": "&#39;",
            "<": "&lt;",
            ">": "&gt;"
        },
        s = /[&"'<>]/g;

    function u(e) {
        return e.replace(l, e => i[e])
    }

    function c(e) {
        return e.replace(s, e => a[e])
    }
}, 741829, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(96987),
        o = e.i(746251),
        i = e.i(843160),
        l = e.i(222646),
        a = e.i(66312),
        s = e.i(301187),
        u = e.i(520133),
        c = e.i(519455);

    function d() {
        let e = (0, s.r)("legal.analyticsConsent");
        return (0, t.jsxs)("div", {
            role: "region",
            "aria-label": e("label"),
            "data-consent-banner": !0,
            className: "fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] left-1/2 z-50 w-[min(88vw,26rem)] -translate-x-1/2 rounded-md border bg-card p-4 text-card-foreground shadow-lg sm:left-auto sm:right-4 sm:translate-x-0",
            children: [(0, t.jsxs)("p", {
                className: "text-sm leading-relaxed text-muted-foreground",
                children: [e("body"), " ", (0, t.jsx)(u.L, {
                    href: "/cookies",
                    className: "underline underline-offset-2 hover:text-foreground",
                    children: e("learnMore")
                })]
            }), (0, t.jsxs)("div", {
                className: "mt-3 flex justify-end gap-2",
                children: [(0, t.jsx)(c.K, {
                    variant: "outline",
                    size: "sm",
                    className: "h-11",
                    onClick: () => (0, i.w)("denied"),
                    children: e("decline")
                }), (0, t.jsx)(c.K, {
                    variant: "outline",
                    size: "sm",
                    className: "h-11",
                    onClick: () => (0, i.w)("granted"),
                    children: e("accept")
                })]
            })]
        })
    }
    let f = () => () => {},
        p = null,
        h = null;

    function g() {
        if (h) return h;
        try {
            let e = window.localStorage.getItem(a.U);
            return "1" === e || "url" === e ? e : null
        } catch {
            return null
        }
    }

    function m() {
        return null !== g()
    }

    function v() {
        h = null;
        try {
            window.localStorage.removeItem(a.U)
        } catch {}
    }

    function y() {
        return (0, i.Y)((0, i.t)()) && !m()
    }

    function w(e, t) {
        if ((0, i.o)(t)) {
            "granted" !== e.get_explicit_consent_status() && e.opt_in_capturing({
                captureEventName: !1
            });
            return
        }
        e.set_config({
            opt_out_capturing_by_default: !0
        }), "$posthog_cookieless" !== e.get_distinct_id() && (e.stopSessionRecording(), e.opt_out_capturing(), b())
    }

    function b() {
        try {
            for (let e of Object.keys(window.localStorage))(e.startsWith("ph_") || e.startsWith("__ph")) && window.localStorage.removeItem(e)
        } catch {}
        for (let e of document.cookie.split("; ")) {
            let t = e.split("=")[0];
            (t.startsWith("ph_") || t.startsWith("__ph")) && (document.cookie = `${t}=; Max-Age=0; Path=/`)
        }
    }
    async function x(t, n) {
        let {
            default: r
        } = await e.A(580171);
        return m() ? null : (r.init(t, {
            api_host: a.B,
            ui_host: "https://eu.posthog.com",
            defaults: "2026-08-29",
            person_profiles: "identified_only",
            cookieless_mode: "on_reject",
            opt_out_capturing_by_default: !(0, i.o)((0, i.t)()),
            cross_subdomain_cookie: !1,
            disable_surveys: !0,
            mask_all_text: !0,
            mask_all_element_attributes: !0,
            disable_session_recording: !n,
            enable_recording_console_log: !1,
            session_recording: {
                maskAllInputs: !0,
                maskTextSelector: ".ph-mask",
                blockSelector: ".ph-mask img, img.ph-mask, .ph-mask video, .ph-mask [style*='url(']",
                maskAttributeFn: (e, t) => (0, a.Q)(e, t),
                recordHeaders: !1,
                recordBody: !1,
                maskCapturedNetworkRequestFn: e => ({ ...e,
                    name: (0, a.D)(e.name),
                    requestBody: null,
                    responseBody: null
                })
            },
            before_send: e => {
                var t;
                if (!e || m()) return null;
                let n = (null == (t = e.properties) ? void 0 : t.$cookieless_mode) === !0;
                if (!n && !((0, i.o)((0, i.t)()) && !m()) || "$snapshot" === e.event && (n || !y())) return r.sessionRecordingStarted() && r.stopSessionRecording(), null;
                let o = window.location.pathname;
                return (!(0, a.s)(o) && r.sessionRecordingStarted() && r.stopSessionRecording(), (0, a.A)(e.event, o)) ? ((0, a.j)(e.properties), (0, a.j)(e.$set), (0, a.j)(e.$set_once), e) : null
            }
        }), r)
    }

    function _(e) {
        let {
            apiKey: s,
            person: u
        } = e, c = (0, r.usePathname)(), _ = (0, r.useSearchParams)().get("analytics_internal"), k = (0, n.useSyncExternalStore)(i.X, i.t, i.E), S = (0, n.useSyncExternalStore)(f, () => !0, () => !1), j = (null == u ? void 0 : u.role) === "ADMIN" || !!(null == u ? void 0 : u.isInternal), E = !!u, [C, R] = (0, n.useState)(() => null !== (0, l.B)()), [O, P] = (0, n.useState)(m);
        (0, n.useEffect)(() => {
            if (j || "1" === _) {
                let e;
                ! function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "1",
                        t = "url" === g() ? "url" : e;
                    h = t;
                    try {
                        window.localStorage.setItem(a.U, t)
                    } catch {}
                }("1" === _ ? "url" : "1"), (e = (0, l.B)()) && (e.stopSessionRecording(), (0, l.s)(null)), p = null, R(!1)
            } else "0" === _ ? v() : E && "1" === g() && v();
            P(m())
        }, [_, j, E]), (0, n.useEffect)(() => {
            let e = j || m();
            o.z("is_internal", e ? "true" : "false"), (null == u ? void 0 : u.id) && o.N({
                id: u.id
            })
        }, [j, O, _, null == u ? void 0 : u.id]), (0, n.useEffect)(() => {
            if (!s || j || m()) return;
            let e = (0, l.B)();
            e ? w(e, k) : (0, a.g)(window.location.pathname) && ((0, i.o)(k) || b(), p ? ? (p = x(s, (0, i.Y)(k) && (0, a.s)(window.location.pathname))), p.then(e => {
                if (!e) {
                    p = null;
                    return
                }
                m() || (w(e, (0, i.t)()), (0, l.s)(e), R(!0))
            }).catch(() => {
                p = null
            }))
        }, [s, k, j, O, _]);
        let A = null == u ? void 0 : u.id,
            D = null == u ? void 0 : u.plan,
            N = null == u ? void 0 : u.isPaid,
            L = null == u ? void 0 : u.locale;
        return ((0, n.useEffect)(() => {
            let e = (0, l.B)();
            C && e && A && !j && (0, i.o)(k) && e.identify(A, {
                plan: D,
                is_paid: N,
                locale: L
            })
        }, [C, A, D, N, L, j, k]), (0, n.useEffect)(() => {
            let e = (0, l.B)();
            if (!C || !e) return;
            let t = !j && y() && (0, a.s)(c);
            t && !e.sessionRecordingStarted() && e.startSessionRecording(), !t && e.sessionRecordingStarted() && e.stopSessionRecording()
        }, [C, c, k, j]), !S || !s || j || null !== k || m()) ? null : (0, t.jsx)(d, {})
    }
    e.s(["ProductAnalytics", 0, function(e) {
        return (0, t.jsx)(n.Suspense, {
            fallback: null,
            children: (0, t.jsx)(_, { ...e
            })
        })
    }], 741829)
}, 911581, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(154626),
        r = e.i(975157);
    let o = n.o.toLowerCase().indexOf("ee");
    e.s(["f", 0, function(e) {
        let {
            className: i
        } = e;
        return (0, t.jsxs)("span", {
            className: (0, r.c)("whitespace-nowrap font-sans font-extrabold leading-none tracking-[-0.03em]", i),
            children: [n.o.slice(0, o), (0, t.jsx)("span", {
                className: "text-primary",
                children: n.o.slice(o, o + 2)
            }), n.o.slice(o + 2)]
        })
    }])
}, 817070, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(96987),
        o = e.i(281622),
        i = e.i(559112),
        l = e.i(301187),
        a = e.i(520133),
        s = e.i(744705),
        u = e.i(975157),
        c = e.i(755146);
    e.s(["LanguageSwitcher", 0, function(e) {
        var d;
        let {
            align: f = "end",
            className: p,
            iconOnly: h = !1,
            compact: g = !1,
            alwaysShowLabel: m = !1
        } = e, v = (0, l.r)("language"), y = (0, a.U)(), w = (0, a.x)(), b = (0, r.useSearchParams)(), x = (0, r.useParams)(), [_, k] = (0, n.useTransition)(), S = "string" == typeof x.locale ? x.locale : "en", j = (null == (d = s.Z.find(e => e.code === S)) ? void 0 : d.nativeLabel) ? ? "English";
        return (0, t.jsxs)(c.G, {
            children: [(0, t.jsx)(c.X, {
                asChild: !0,
                children: (0, t.jsxs)("button", {
                    type: "button",
                    disabled: _,
                    "aria-label": v("change"),
                    className: (0, u.c)("inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-background/70 px-2.5 py-1.5 text-sm font-medium text-muted-foreground outline-none transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60", g && "h-9 rounded-full border-transparent bg-transparent px-3 py-0 text-xs tracking-wide hover:bg-secondary/70", p),
                    children: [(0, t.jsx)(o.f, {
                        className: h ? "h-3.5 w-3.5" : "h-4 w-4"
                    }), h ? null : g ? (0, t.jsx)("span", {
                        className: "uppercase",
                        children: S
                    }) : (0, t.jsx)("span", {
                        className: m ? void 0 : "hidden sm:inline",
                        children: j
                    })]
                })
            }), (0, t.jsx)(c.L, {
                align: f,
                children: s.Z.map(e => (0, t.jsxs)(c.r, {
                    onSelect: t => {
                        t.preventDefault(), (e => {
                            if (e === S) return;
                            let t = Object.fromEntries(b.entries());
                            k(() => {
                                y.replace({
                                    pathname: w,
                                    query: t
                                }, {
                                    locale: e
                                })
                            })
                        })(e.code)
                    },
                    className: "flex items-center justify-between gap-4",
                    children: [(0, t.jsxs)("span", {
                        className: "flex flex-col",
                        children: [(0, t.jsx)("span", {
                            children: e.nativeLabel
                        }), e.nativeLabel !== e.label && (0, t.jsx)("span", {
                            className: "text-xs text-muted-foreground",
                            children: e.label
                        })]
                    }), e.code === S && (0, t.jsx)(i.f, {
                        className: "h-4 w-4"
                    })]
                }, e.code))
            })]
        })
    }])
}, 827938, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(343757),
        o = e.i(587216),
        i = e.i(681848),
        l = e.i(111114),
        a = e.i(301187),
        s = e.i(975157);
    let u = ["light", "dark", "system"],
        c = {
            light: i.f,
            dark: o.f,
            system: r.f
        };

    function d() {
        let {
            theme: e,
            setTheme: t
        } = (0, l.i)(), [r, o] = (0, n.useState)(!1);
        return (0, n.useEffect)(() => o(!0), []), {
            current: r && u.includes(e ? ? "") ? e : "system",
            choose: e => {
                var n;
                let r;
                return n = () => t(e), void((r = document.documentElement).classList.add("theme-switching"), n(), r.offsetHeight, requestAnimationFrame(() => {
                    requestAnimationFrame(() => r.classList.remove("theme-switching"))
                }))
            },
            mounted: r
        }
    }
    e.s(["ThemeToggle", 0, function(e) {
        let {
            className: n,
            includeSystem: r = !0
        } = e, o = (0, a.r)("dashboard.theme"), {
            current: i,
            choose: f,
            mounted: p
        } = d(), {
            resolvedTheme: h
        } = (0, l.i)(), g = r ? u : ["light", "dark"], m = r || "system" !== i ? i : "dark" === h ? "dark" : "light";
        return (0, t.jsx)("div", {
            role: "radiogroup",
            "aria-label": o("label"),
            className: (0, s.c)("inline-flex items-center gap-0.5 rounded-full bg-tile p-0.5", n),
            children: g.map(e => {
                let n = c[e],
                    r = p && m === e;
                return (0, t.jsx)("button", {
                    type: "button",
                    role: "radio",
                    "aria-checked": r,
                    "aria-label": o(e),
                    title: o(e),
                    tabIndex: r ? 0 : -1,
                    onClick: () => f(e),
                    onKeyDown: e => {
                        let t = "ArrowRight" === e.key || "ArrowDown" === e.key ? 1 : "ArrowLeft" === e.key || "ArrowUp" === e.key ? -1 : 0;
                        t && (e.preventDefault(), f(g[(g.indexOf(m) + t + g.length) % g.length]))
                    },
                    className: (0, s.c)("flex h-[22px] w-[22px] items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", r ? "bg-card text-foreground shadow-soft" : "text-muted-foreground hover:text-foreground"),
                    children: (0, t.jsx)(n, {
                        className: "h-3 w-3",
                        "aria-hidden": !0
                    })
                }, e)
            })
        })
    }, "ThemeToggleCompact", 0, function(e) {
        let {
            className: n
        } = e, r = (0, a.r)("dashboard.theme"), {
            current: u,
            choose: f,
            mounted: p
        } = d(), {
            resolvedTheme: h
        } = (0, l.i)(), g = "system" === u ? "dark" === h ? "dark" : "light" : u, m = c[g];
        return (0, t.jsx)("button", {
            type: "button",
            onClick: () => f("dark" === g ? "light" : "dark"),
            title: r(p ? g : "label"),
            "aria-label": p ? r("cycle", {
                current: r(g)
            }) : r("label"),
            className: (0, s.c)("flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-tile hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", n),
            children: p && "system" !== u ? (0, t.jsx)(m, {
                className: "h-3.5 w-3.5",
                "aria-hidden": !0
            }) : (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(i.f, {
                    className: "h-3.5 w-3.5 dark:hidden",
                    "aria-hidden": !0
                }), (0, t.jsx)(o.f, {
                    className: "h-3.5 w-3.5 hidden dark:block",
                    "aria-hidden": !0
                })]
            })
        })
    }])
}, 222646, e => {
    "use strict";
    let t = null;
    e.s(["B", 0, function() {
        return t
    }, "O", 0, function() {
        null == t || t.reset()
    }, "s", 0, function(e) {
        t = e
    }, "H", 0, function(e, n) {
        null == t || t.capture(e, n)
    }])
}, 843160, e => {
    "use strict";
    var t = e.i(66312);
    let n = "wcm-analytics-consent-change";

    function r(e) {
        var t;
        return null == (t = document.cookie.match(RegExp(`(?:^|; )${e}=([^;]*)`))) ? void 0 : t[1]
    }

    function o() {
        if ("u" < typeof document) return null;
        let e = r(t.$);
        return "granted" === e || "denied" === e ? e : null
    }

    function i() {
        return "u" < typeof BroadcastChannel ? null : new BroadcastChannel("wcm-analytics-consent")
    }
    e.s(["o", 0, function(e) {
        return "granted" === e || "default" === e || "default-no-replay" === e
    }, "Y", 0, function(e) {
        return "granted" === e || "default" === e
    }, "_", 0, o, "t", 0, function() {
        let e = o();
        if (e || "u" < typeof document) return e;
        let t = r("wcm_consent_region");
        return "ask" !== t && "allow" !== t && "allow-no-replay" !== t || "ask" === t ? null : !0 === navigator.globalPrivacyControl ? "denied" : "allow" === t ? "default" : "default-no-replay"
    }, "E", 0, function() {
        return null
    }, "X", 0, function(e) {
        let t = i(),
            r = () => {
                "visible" === document.visibilityState && e()
            };
        return window.addEventListener(n, e), window.addEventListener("focus", e), document.addEventListener("visibilitychange", r), null == t || t.addEventListener("message", e), () => {
            window.removeEventListener(n, e), window.removeEventListener("focus", e), document.removeEventListener("visibilitychange", r), null == t || t.close()
        }
    }, "w", 0, function(e) {
        let r = "https:" === window.location.protocol ? "; Secure" : "";
        document.cookie = `${t.$}=${e}; Max-Age=${t.S}; Path=/; SameSite=Lax${r}`, window.dispatchEvent(new Event(n));
        let o = i();
        null == o || o.postMessage(e), null == o || o.close()
    }], 843160)
}]);

//# debugId=013dd671-53e7-cafd-28f6-581b517105ac