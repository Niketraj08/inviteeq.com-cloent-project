;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "f4806788-dcc7-d8b7-8e03-5d9fddca5ae3")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 437097, e => {
    "use strict";
    let t = (0, e.i(74580).f)("TriangleAlert", [
        ["path", {
            d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
            key: "wmoenq"
        }],
        ["path", {
            d: "M12 9v4",
            key: "juzpu7"
        }],
        ["path", {
            d: "M12 17h.01",
            key: "p32p05"
        }]
    ]);
    e.s(["f", 0, t])
}, 38570, e => {
    "use strict";
    var t = e.i(437097);
    e.s(["f", () => t.f])
}, 266187, e => {
    "use strict";
    var t = e.i(729176),
        i = e.i(117841);
    e.s(["default", 0, function(e) {
        let {
            error: n,
            reset: r
        } = e;
        return (0, t.jsx)(i.f, {
            error: n,
            reset: r
        })
    }])
}, 117841, e => {
    "use strict";
    var t = e.i(729176),
        i = e.i(746251),
        n = e.i(244835),
        r = e.i(301187),
        s = e.i(38570),
        o = e.i(520133),
        c = e.i(519455),
        l = e.i(973292);
    e.s(["f", 0, function(e) {
        let {
            error: d,
            reset: a,
            body: u,
            showHome: f = !0
        } = e, v = (0, r.r)("states");
        return (0, n.useEffect)(() => {
            !d || (0, l.notifyIfNewVersion)(d) || (console.error(d), i.y(d))
        }, [d]), (0, t.jsxs)("div", {
            className: "flex min-h-[50vh] flex-col items-center justify-center px-6 py-16 text-center",
            children: [(0, t.jsx)("span", {
                className: "flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive",
                children: (0, t.jsx)(s.f, {
                    className: "h-7 w-7"
                })
            }), (0, t.jsx)("h1", {
                className: "mt-4 text-xl font-semibold",
                children: v("errorTitle")
            }), (0, t.jsx)("p", {
                className: "mt-2 max-w-md text-sm text-muted-foreground",
                children: u ? ? v("errorBody")
            }), (0, t.jsxs)("div", {
                className: "mt-6 flex flex-wrap items-center justify-center gap-3",
                children: [a ? (0, t.jsx)(c.K, {
                    onClick: a,
                    children: v("retry")
                }) : null, f ? (0, t.jsx)(c.K, {
                    asChild: !0,
                    variant: "outline",
                    children: (0, t.jsx)(o.L, {
                        href: "/",
                        children: v("goHome")
                    })
                }) : null]
            })]
        })
    }])
}, 973292, e => {
    "use strict";
    e.i(724670);
    var t = e.i(96987),
        i = e.i(301187),
        n = e.i(244835),
        r = e.i(800872);
    let s = "inviteeq:new-version";

    function o() {
        window.dispatchEvent(new Event(s))
    }

    function c(e) {
        return !!(0, t.unstable_isUnrecognizedActionError)(e) && (o(), !0)
    }
    e.s(["NewVersionPrompt", 0, function() {
        let e = (0, i.r)("common.newVersion");
        return (0, n.useEffect)(() => {
            let t = () => (0, r.c)(e("title"), {
                    id: s,
                    description: e("description"),
                    duration: 1 / 0,
                    action: {
                        label: e("reload"),
                        onClick: () => window.location.reload()
                    }
                }),
                i = e => c(e.reason);
            return window.addEventListener(s, t), window.addEventListener("unhandledrejection", i), () => {
                window.removeEventListener(s, t), window.removeEventListener("unhandledrejection", i)
            }
        }, [e]), (0, n.useEffect)(() => {
            let e = !1,
                t = async () => {
                    if (!e && "visible" === document.visibilityState) try {
                        let t = await fetch(`/api/version?r=${encodeURIComponent("8acdcd60741d4d58239951e096b06a5a041f6d88")}`, {
                            cache: "no-store"
                        });
                        if (!t.ok) return;
                        let {
                            current: i
                        } = await t.json();
                        !1 === i && (e = !0, o())
                    } catch {}
                },
                i = window.setInterval(t, 3e5);
            return document.addEventListener("visibilitychange", t), window.addEventListener("focus", t), () => {
                window.clearInterval(i), document.removeEventListener("visibilitychange", t), window.removeEventListener("focus", t)
            }
        }, []), null
    }, "notifyIfNewVersion", 0, c, "notifyNewVersion", 0, o])
}]);

//# debugId=f4806788-dcc7-d8b7-8e03-5d9fddca5ae3