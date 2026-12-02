;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "3a847d84-96c8-1616-a8db-e1300d721f42")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 266285, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(800872),
        i = e.i(559112),
        s = e.i(281622),
        a = e.i(109716),
        o = e.i(655363),
        l = e.i(707225),
        c = e.i(580791);
    let d = (0, e.i(74580).f)("User", [
        ["path", {
            d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
            key: "975kel"
        }],
        ["circle", {
            cx: "12",
            cy: "7",
            r: "4",
            key: "17ys0d"
        }]
    ]);
    var u = e.i(301187),
        f = e.i(160750),
        x = e.i(520133),
        m = e.i(975157),
        h = e.i(502251),
        g = e.i(928146),
        p = e.i(755146);

    function v(e) {
        let {
            options: a,
            current: o
        } = e, l = (0, x.U)(), [c, d] = (0, n.useState)(o), [u, f] = (0, n.useTransition)(), v = e => {
            d(e), f(async () => {
                let t = await (0, h.f)(e);
                if (!t.ok) {
                    r.c.error(t.error ? ? "Could not change the country"), d(c);
                    return
                }
                window.dispatchEvent(new Event(g.VIEW_COUNTRY_EVENT)), l.refresh()
            })
        };
        return (0, t.jsxs)(p.V, {
            children: [(0, t.jsxs)(p.f, {
                disabled: u,
                children: [(0, t.jsx)(s.f, {
                    className: "h-4 w-4"
                }), "View site as", c ? `: ${c}` : ""]
            }), (0, t.jsxs)(p.d, {
                children: [(0, t.jsxs)(p.r, {
                    onSelect: () => v(null),
                    children: [(0, t.jsx)(i.f, {
                        className: (0, m.c)("h-4 w-4", null !== c && "invisible")
                    }), "My real country"]
                }), a.map(e => (0, t.jsxs)(p.r, {
                    onSelect: () => v(e.country),
                    children: [(0, t.jsx)(i.f, {
                        className: (0, m.c)("h-4 w-4", c !== e.country && "invisible")
                    }), e.country, " (", e.marketCode, ")"]
                }, e.country))]
            })]
        })
    }
    e.s(["HeaderUserMenu", 0, function(e) {
        let {
            name: r,
            email: i,
            role: s,
            labels: m,
            viewCountry: h
        } = e, g = (0, u.r)("marketingExtra.shared"), b = (r || i || "?").charAt(0).toUpperCase(), [j, w] = (0, n.useState)(!1);
        return (0, t.jsxs)(p.G, {
            children: [(0, t.jsx)(p.X, {
                asChild: !0,
                children: (0, t.jsx)("button", {
                    className: "flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm ring-1 ring-inset ring-primary/25 font-semibold text-primary outline-none ring-offset-background transition hover:bg-primary/20 focus-visible:ring-2 focus-visible:ring-ring",
                    "aria-label": g("accountMenu"),
                    children: b
                })
            }), (0, t.jsxs)(p.L, {
                align: "end",
                children: [(0, t.jsxs)(p.B, {
                    className: "flex items-center gap-2",
                    children: [(0, t.jsx)(d, {
                        className: "h-4 w-4 text-muted-foreground"
                    }), (0, t.jsxs)("div", {
                        className: "ph-mask min-w-0",
                        children: [(0, t.jsx)("div", {
                            className: "truncate text-sm",
                            children: r
                        }), (0, t.jsx)("div", {
                            className: "truncate text-xs font-normal text-muted-foreground",
                            children: i
                        })]
                    })]
                }), (0, t.jsx)(p.U, {}), (0, t.jsx)(p.r, {
                    asChild: !0,
                    children: (0, t.jsxs)(x.L, {
                        href: "/dashboard",
                        children: [(0, t.jsx)(a.f, {
                            className: "h-4 w-4"
                        }), m.dashboard]
                    })
                }), "ADMIN" === s && (0, t.jsx)(p.r, {
                    asChild: !0,
                    children: (0, t.jsxs)(x.L, {
                        href: "/admin",
                        children: [(0, t.jsx)(o.f, {
                            className: "h-4 w-4"
                        }), m.admin]
                    })
                }), "ADMIN" === s && h && (0, t.jsx)(v, { ...h
                }, h.current ? ? "real"), (0, t.jsx)(p.U, {}), (0, t.jsxs)(p.r, {
                    disabled: j,
                    onSelect: e => {
                        e.preventDefault(), w(!0), (0, f.f)()
                    },
                    children: [j ? (0, t.jsx)(c.f, {
                        className: "h-4 w-4 animate-spin"
                    }) : (0, t.jsx)(l.f, {
                        className: "h-4 w-4"
                    }), m.signOut]
                })]
            })]
        })
    }], 266285)
}, 159034, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(288664),
        i = e.i(63152),
        s = e.i(975157);
    e.s(["SiteHeaderBar", 0, function(e) {
        let {
            children: a,
            className: o
        } = e, {
            scrollY: l
        } = (0, i.f)(), [c, d] = (0, n.useState)(!1);
        return (0, r.f)(l, "change", e => d(e > 8)), (0, t.jsx)("header", {
            "data-scrolled": c,
            className: (0, s.c)("glass-chrome group/header sticky top-0 z-40 w-full border-b border-border transition-shadow duration-300", c && "shadow-[0_8px_30px_-18px_hsl(var(--primary)/0.35)]", o),
            children: a
        })
    }])
}, 671235, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(309531),
        i = e.i(340910),
        s = e.i(123475),
        a = e.i(736642),
        o = e.i(235368),
        l = e.i(109716),
        c = e.i(580791),
        d = e.i(707225),
        u = e.i(636467),
        f = e.i(603316),
        x = e.i(655363);
    let m = (0, e.i(74580).f)("Wrench", [
        ["path", {
            d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
            key: "cbrjhi"
        }]
    ]);
    var h = e.i(230715),
        g = e.i(301187),
        p = e.i(911581),
        v = e.i(817070),
        b = e.i(827938),
        j = e.i(922982),
        w = e.i(67917),
        y = e.i(519455),
        N = e.i(520133),
        k = e.i(222646),
        C = e.i(154626),
        E = e.i(160750),
        R = e.i(975157);
    let M = (e, t) => (0, k.H)("nav_clicked", {
        item: e,
        group: t,
        surface: "phone"
    });

    function T(e) {
        let {
            group: n,
            children: a
        } = e, o = n.feature.images;
        return (0, t.jsxs)("section", {
            "aria-labelledby": `sheet-${n.key}`,
            className: "grid gap-0.5",
            children: [(0, t.jsx)("h2", {
                id: `sheet-${n.key}`,
                className: "px-1 pb-1.5 text-2xs font-semibold uppercase tracking-wider text-muted-foreground",
                children: n.label
            }), n.items.map(e => (0, t.jsx)(L, {
                href: e.href,
                onClick: () => M(e.key, n.key),
                icon: (0, t.jsx)(w.f, {
                    name: e.icon
                }),
                title: e.title,
                badge: e.badge,
                description: e.description
            }, e.key)), a, o ? (0, t.jsxs)("div", {
                className: "mt-2 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]",
                children: [o.map(e => (0, t.jsx)(i.K, {
                    asChild: !0,
                    children: (0, t.jsx)(N.L, {
                        href: n.feature.href,
                        tabIndex: -1,
                        "aria-hidden": "true",
                        onClick: () => M(`${n.key}_feature`, n.key),
                        className: "shrink-0",
                        children: (0, t.jsx)(r.default, {
                            src: e,
                            alt: "",
                            width: 84,
                            height: 150,
                            sizes: "84px",
                            className: "aspect-[9/16] w-[84px] rounded-xl object-cover shadow-soft"
                        })
                    })
                }, e)), (0, t.jsx)(i.K, {
                    asChild: !0,
                    children: (0, t.jsxs)(N.L, {
                        href: n.feature.href,
                        onClick: () => M(`${n.key}_feature`, n.key),
                        className: "flex aspect-[9/16] w-[84px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-primary/30 bg-primary-soft/60 p-2 text-center text-xs font-semibold text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        children: [n.feature.cta, (0, t.jsx)(s.f, {
                            "aria-hidden": "true",
                            className: "h-3.5 w-3.5"
                        })]
                    })
                })]
            }) : null]
        })
    }

    function L(e) {
        let {
            href: n,
            onClick: r,
            icon: s,
            title: o,
            badge: l,
            description: c
        } = e;
        return (0, t.jsx)(i.K, {
            asChild: !0,
            children: (0, t.jsxs)(N.L, {
                href: n,
                onClick: r,
                className: "flex min-h-[3.25rem] items-center gap-3 rounded-xl px-1 py-2 outline-none transition-colors active:bg-secondary focus-visible:ring-2 focus-visible:ring-ring",
                children: [s, (0, t.jsxs)("span", {
                    className: "min-w-0 flex-1",
                    children: [(0, t.jsxs)("span", {
                        className: "flex flex-wrap items-center gap-1.5 text-sm font-semibold text-foreground",
                        children: [o, l ? (0, t.jsx)(j.NavBadge, {
                            children: l
                        }) : null]
                    }), c ? (0, t.jsx)("span", {
                        className: "block text-xs leading-snug text-muted-foreground",
                        children: c
                    }) : null]
                }), (0, t.jsx)(a.f, {
                    "aria-hidden": "true",
                    className: "h-4 w-4 shrink-0 text-muted-foreground"
                })]
            })
        })
    }

    function S(e) {
        let {
            href: n,
            icon: r,
            children: s
        } = e;
        return (0, t.jsx)(i.K, {
            asChild: !0,
            children: (0, t.jsxs)(N.L, {
                href: n,
                className: "flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-foreground outline-none transition-colors active:bg-secondary focus-visible:ring-2 focus-visible:ring-ring",
                children: [(0, t.jsx)("span", {
                    className: "text-muted-foreground",
                    children: r
                }), s]
            })
        })
    }
    e.s(["SiteMobileHeader", 0, function(e) {
        var r;
        let {
            user: a,
            nav: j,
            labels: w,
            className: k
        } = e, _ = (0, g.r)("marketingExtra.shared"), P = (0, g.r)("dashboard.theme"), [I, K] = (0, n.useState)(!1), [D, F] = (0, n.useState)(!1), A = (0, R.c)("site-mobile-pill fixed top-[calc(0.5rem+env(safe-area-inset-top,0px))] z-30", "glass-chrome flex h-11 items-center rounded-full border border-border shadow-soft"), V = (0, t.jsxs)(N.L, {
            href: "/",
            className: "flex items-center gap-1.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            children: [(0, t.jsx)("span", {
                className: "flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft text-primary ring-1 ring-inset ring-primary/15",
                children: (0, t.jsx)(o.f, {
                    className: "h-3 w-3 fill-current motion-safe:hover:animate-heartbeat"
                })
            }), (0, t.jsx)(p.f, {
                className: "text-lg"
            })]
        }), O = null == (r = j.groups.find(e => "plan" === e.key)) ? void 0 : r.links.find(e => "tools" === e.key), z = "relative after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-['']";
        return (0, t.jsx)("header", {
            className: (0, R.c)("relative z-30 md:hidden", k),
            children: (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    className: (0, R.c)(A, "left-3 pl-2.5 pr-3.5"),
                    children: V
                }), (0, t.jsxs)("div", {
                    className: (0, R.c)(A, "right-3 gap-1.5 px-1.5"),
                    children: [a ? (0, t.jsx)(y.K, {
                        asChild: !0,
                        size: "sm",
                        className: (0, R.c)("h-8 rounded-full px-3 text-xs font-medium", z),
                        children: (0, t.jsxs)(N.L, {
                            href: "/dashboard",
                            className: "flex items-center gap-1",
                            children: [(0, t.jsx)("span", {
                                children: w.dashboard
                            }), (0, t.jsx)(s.f, {
                                "aria-hidden": "true",
                                className: "h-3 w-3"
                            })]
                        })
                    }) : (0, t.jsx)(y.K, {
                        asChild: !0,
                        size: "sm",
                        className: (0, R.c)("h-8 rounded-full px-3 text-xs shadow-soft", z),
                        children: (0, t.jsx)(N.L, {
                            href: "/auth/sign-up",
                            onClick: () => M("create", "account"),
                            children: w.createFreeShort
                        })
                    }), (0, t.jsxs)(i.F, {
                        open: I,
                        onOpenChange: K,
                        children: [(0, t.jsx)(i.d, {
                            asChild: !0,
                            children: (0, t.jsx)("button", {
                                type: "button",
                                "aria-label": w.open,
                                className: (0, R.c)("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-foreground/[0.08]", z, "after:-inset-x-1.5"),
                                children: (0, t.jsx)(u.f, {
                                    className: "h-4 w-4"
                                })
                            })
                        }), (0, t.jsx)(i.z, {
                            children: (0, t.jsxs)(i.c, {
                                "aria-describedby": void 0,
                                className: "fixed inset-0 z-50 flex flex-col bg-background data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-2 md:hidden",
                                children: [(0, t.jsx)(i.Z, {
                                    className: "sr-only",
                                    children: C.o
                                }), (0, t.jsxs)("div", {
                                    className: "flex shrink-0 items-center justify-between px-3 pb-2 pt-[calc(0.5rem+env(safe-area-inset-top,0px))]",
                                    children: [(0, t.jsx)("div", {
                                        className: "flex h-11 items-center pl-2.5",
                                        children: (0, t.jsx)(i.K, {
                                            asChild: !0,
                                            children: V
                                        })
                                    }), (0, t.jsx)(i.K, {
                                        asChild: !0,
                                        children: (0, t.jsx)("button", {
                                            type: "button",
                                            "aria-label": w.close,
                                            className: "mr-1.5 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                            children: (0, t.jsx)(h.X, {
                                                className: "h-5 w-5"
                                            })
                                        })
                                    })]
                                }), (0, t.jsxs)("div", {
                                    className: "flex-1 overflow-y-auto overscroll-contain px-4 pb-6",
                                    children: [(0, t.jsx)("nav", {
                                        className: "mb-5 flex flex-wrap gap-2",
                                        children: j.links.map(e => (0, t.jsx)(i.K, {
                                            asChild: !0,
                                            children: (0, t.jsxs)(N.L, {
                                                href: e.href,
                                                onClick: () => M(e.key, "top"),
                                                className: (0, R.c)("inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-sm font-medium text-foreground outline-none transition-colors active:bg-secondary focus-visible:ring-2 focus-visible:ring-ring", z),
                                                children: [e.title, e.chip ? (0, t.jsx)("span", {
                                                    className: "rounded-full bg-primary px-1.5 py-0.5 text-2xs font-bold leading-none text-primary-foreground",
                                                    children: e.chip
                                                }) : null]
                                            })
                                        }, e.key))
                                    }), a ? (0, t.jsxs)("section", {
                                        className: "mb-5 rounded-xl border border-border bg-card p-3",
                                        children: [(0, t.jsxs)("div", {
                                            className: "ph-mask px-1 pb-2",
                                            children: [(0, t.jsx)("p", {
                                                className: "text-sm font-semibold text-foreground",
                                                children: a.name || _("account")
                                            }), a.email ? (0, t.jsx)("p", {
                                                className: "truncate text-xs text-muted-foreground",
                                                children: a.email
                                            }) : null]
                                        }), (0, t.jsxs)("div", {
                                            className: "grid gap-0.5",
                                            children: [(0, t.jsx)(S, {
                                                href: "/dashboard",
                                                icon: (0, t.jsx)(l.f, {
                                                    className: "h-4 w-4"
                                                }),
                                                children: w.dashboard
                                            }), "ADMIN" === a.role ? (0, t.jsx)(S, {
                                                href: "/admin",
                                                icon: (0, t.jsx)(x.f, {
                                                    className: "h-4 w-4"
                                                }),
                                                children: w.admin
                                            }) : null, (0, t.jsx)(S, {
                                                href: "/dashboard/settings",
                                                icon: (0, t.jsx)(f.f, {
                                                    className: "h-4 w-4"
                                                }),
                                                children: _("accountSettings")
                                            }), (0, t.jsxs)("button", {
                                                type: "button",
                                                disabled: D,
                                                onClick: () => {
                                                    F(!0), (0, E.f)()
                                                },
                                                className: "flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-destructive outline-none transition-colors hover:bg-destructive/5 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60",
                                                children: [D ? (0, t.jsx)(c.f, {
                                                    className: "h-4 w-4 animate-spin"
                                                }) : (0, t.jsx)(d.f, {
                                                    className: "h-4 w-4"
                                                }), w.signOut]
                                            })]
                                        })]
                                    }) : null, (0, t.jsx)("div", {
                                        className: "grid gap-6",
                                        children: j.groups.map(e => (0, t.jsx)(T, {
                                            group: e,
                                            children: "plan" === e.key && O ? (0, t.jsx)(L, {
                                                href: O.href,
                                                onClick: () => M(O.key, e.key),
                                                icon: (0, t.jsx)("span", {
                                                    "aria-hidden": "true",
                                                    className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary ring-1 ring-inset ring-primary/10",
                                                    children: (0, t.jsx)(m, {
                                                        className: "h-[18px] w-[18px]"
                                                    })
                                                }),
                                                title: O.title
                                            }) : null
                                        }, e.key))
                                    })]
                                }), (0, t.jsxs)("div", {
                                    className: "shrink-0 border-t border-border bg-card px-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-3",
                                    children: [(0, t.jsxs)("div", {
                                        className: "flex items-center justify-between gap-3",
                                        children: [(0, t.jsx)(v.LanguageSwitcher, {
                                            align: "start",
                                            alwaysShowLabel: !0
                                        }), (0, t.jsxs)("div", {
                                            className: "flex items-center gap-2",
                                            children: [(0, t.jsx)("span", {
                                                className: "text-xs text-muted-foreground",
                                                children: P("label")
                                            }), (0, t.jsx)(b.ThemeToggle, {
                                                includeSystem: !1
                                            })]
                                        })]
                                    }), a ? null : (0, t.jsxs)("div", {
                                        className: "mt-3 grid grid-cols-[auto_1fr] gap-2",
                                        children: [(0, t.jsx)(y.K, {
                                            asChild: !0,
                                            variant: "outline",
                                            className: "h-11 rounded-full px-5 text-sm",
                                            children: (0, t.jsx)(i.K, {
                                                asChild: !0,
                                                children: (0, t.jsx)(N.L, {
                                                    href: "/auth/sign-in",
                                                    onClick: () => M("sign_in", "account"),
                                                    children: w.signIn
                                                })
                                            })
                                        }), (0, t.jsx)(y.K, {
                                            asChild: !0,
                                            className: "h-11 rounded-full text-sm shadow-soft",
                                            children: (0, t.jsx)(i.K, {
                                                asChild: !0,
                                                children: (0, t.jsx)(N.L, {
                                                    href: "/auth/sign-up",
                                                    onClick: () => M("create", "account"),
                                                    children: w.createFree
                                                })
                                            })
                                        })]
                                    })]
                                })]
                            })
                        })]
                    })]
                })]
            })
        })
    }], 671235)
}, 922982, 67917, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(309531);
    e.i(316616);
    var i = e.i(470061),
        s = e.i(317607),
        a = e.i(628686),
        o = e.i(506913),
        l = e.i(70659),
        c = e.i(288566),
        d = e.i(83580),
        u = e.i(933463),
        f = e.i(7100),
        x = e.i(819149),
        m = e.i(111362);

    function h(e) {
        let t = n.useRef({
            value: e,
            previous: e
        });
        return n.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e])
    }(0, Object.defineProperty)(h, "name", {
        value: "usePrevious",
        configurable: !0
    });
    var g = e.i(50339),
        p = e.i(252733),
        v = e.i(331599),
        b = Object.defineProperty,
        j = (e, t) => b(e, "name", {
            value: t,
            configurable: !0
        }),
        w = "automatic",
        y = "NavigationMenu",
        [N, k, C] = (0, x.f)(y),
        [E, R, M] = (0, x.f)(y),
        [T, L] = (0, i.f)(y, [C, M]),
        [S, _] = T(y),
        [P, I] = T(y),
        K = n.forwardRef(j(function(e, r) {
            let {
                __scopeNavigationMenu: i,
                value: s,
                onValueChange: d,
                defaultValue: u,
                delayDuration: f = 200,
                skipDelayDuration: x = 300,
                orientation: m = "horizontal",
                dir: h,
                activationMode: g = w,
                ...p
            } = e, [v, b] = n.useState(null), N = (0, l.f)(r, b), k = (0, c.f)(h), C = n.useRef(0), E = n.useRef(0), R = n.useRef(0), [M, T] = n.useState(!0), [L, S] = (0, o.f)({
                prop: s,
                onChange: j(e => {
                    let t = x > 0;
                    "" !== e ? (window.clearTimeout(R.current), t && T(!1)) : (window.clearTimeout(R.current), R.current = window.setTimeout(() => T(!0), x)), null == d || d(e)
                }, "onChange"),
                defaultProp: u ? ? "",
                caller: y
            }), _ = n.useCallback(() => {
                window.clearTimeout(E.current), E.current = window.setTimeout(() => S(""), 150)
            }, [S]), P = n.useCallback(e => {
                window.clearTimeout(E.current), S(e)
            }, [S]), I = n.useCallback(e => {
                L === e ? window.clearTimeout(E.current) : C.current = window.setTimeout(() => {
                    window.clearTimeout(E.current), S(e)
                }, f)
            }, [L, S, f]);
            return n.useEffect(() => () => {
                window.clearTimeout(C.current), window.clearTimeout(E.current), window.clearTimeout(R.current)
            }, []), (0, t.jsx)(D, {
                scope: i,
                isRootMenu: !0,
                value: L,
                dir: k,
                orientation: m,
                activationMode: g,
                rootNavigationMenu: v,
                onTriggerEnter: e => {
                    g === w && (window.clearTimeout(C.current), M ? I(e) : P(e))
                },
                onTriggerLeave: () => {
                    g === w && (window.clearTimeout(C.current), _())
                },
                onContentEnter: () => {
                    g === w && window.clearTimeout(E.current)
                },
                onContentLeave: () => {
                    g === w && _()
                },
                onItemSelect: e => {
                    S(t => t === e ? "" : e)
                },
                onItemDismiss: () => S(""),
                children: (0, t.jsx)(a.V.nav, {
                    "aria-label": "Main",
                    "data-orientation": m,
                    dir: k,
                    ...p,
                    ref: N
                })
            })
        }, "NavigationMenu")),
        D = j(e => {
            let {
                scope: r,
                isRootMenu: i,
                rootNavigationMenu: s,
                dir: a,
                orientation: o,
                activationMode: l,
                children: c,
                value: d,
                onItemSelect: u,
                onItemDismiss: x,
                onTriggerEnter: m,
                onTriggerLeave: g,
                onContentEnter: v,
                onContentLeave: b
            } = e, [j, w] = n.useState(null), [y, k] = n.useState(new Map), [C, E] = n.useState(null);
            return (0, t.jsx)(S, {
                scope: r,
                isRootMenu: i,
                rootNavigationMenu: s,
                value: d,
                previousValue: h(d),
                baseId: (0, f.f)(),
                dir: a,
                orientation: o,
                activationMode: l,
                viewport: j,
                onViewportChange: w,
                indicatorTrack: C,
                onIndicatorTrackChange: E,
                onTriggerEnter: (0, p.f)(m),
                onTriggerLeave: (0, p.f)(g),
                onContentEnter: (0, p.f)(v),
                onContentLeave: (0, p.f)(b),
                onItemSelect: (0, p.f)(u),
                onItemDismiss: (0, p.f)(x),
                onViewportContentChange: n.useCallback((e, t) => {
                    k(n => (n.set(e, t), new Map(n)))
                }, []),
                onViewportContentRemove: n.useCallback(e => {
                    k(t => t.has(e) ? (t.delete(e), new Map(t)) : t)
                }, []),
                children: (0, t.jsx)(N.Provider, {
                    scope: r,
                    children: (0, t.jsx)(P, {
                        scope: r,
                        items: y,
                        children: c
                    })
                })
            })
        }, "NavigationMenuProvider"),
        F = n.forwardRef(j(function(e, n) {
            let {
                __scopeNavigationMenu: r,
                ...i
            } = e, s = _("NavigationMenuList", r), o = (0, t.jsx)(a.V.ul, {
                "data-orientation": s.orientation,
                ...i,
                ref: n
            });
            return (0, t.jsx)(a.V.div, {
                style: {
                    position: "relative"
                },
                ref: s.onIndicatorTrackChange,
                children: (0, t.jsx)(N.Slot, {
                    scope: r,
                    children: s.isRootMenu ? (0, t.jsx)(et, {
                        asChild: !0,
                        children: o
                    }) : o
                })
            })
        }, "NavigationMenuList")),
        [A, V] = T("NavigationMenuItem"),
        O = n.forwardRef(j(function(e, r) {
            let {
                __scopeNavigationMenu: i,
                value: s,
                ...o
            } = e, l = (0, f.f)(), c = n.useRef(null), d = n.useRef(null), u = n.useRef(null), x = n.useRef(() => {}), m = n.useRef(!1), h = n.useCallback(function() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "start";
                if (c.current) {
                    x.current();
                    let t = ei(c.current);
                    t.length && es("start" === e ? t : t.reverse())
                }
            }, []), g = n.useCallback(() => {
                if (c.current) {
                    let e = ei(c.current);
                    e.length && (x.current = ea(e))
                }
            }, []);
            return (0, t.jsx)(A, {
                scope: i,
                value: s || l || "LEGACY_REACT_AUTO_VALUE",
                triggerRef: d,
                contentRef: c,
                focusProxyRef: u,
                wasEscapeCloseRef: m,
                onEntryKeyDown: h,
                onFocusProxyEnter: h,
                onRootContentClose: g,
                onContentFocusOutside: g,
                children: (0, t.jsx)(a.V.li, { ...o,
                    ref: r
                })
            })
        }, "NavigationMenuItem")),
        z = "NavigationMenuTrigger",
        U = n.forwardRef(j(function(e, r) {
            let {
                __scopeNavigationMenu: i,
                disabled: o,
                ...c
            } = e, d = _(z, e.__scopeNavigationMenu), u = V(z, e.__scopeNavigationMenu), f = n.useRef(null), x = (0, l.f)(f, u.triggerRef, r), m = ec(d.baseId, u.value), h = ed(d.baseId, u.value), g = n.useRef(!1), p = n.useRef(!1), b = u.value === d.value;
            return (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(N.ItemSlot, {
                    scope: i,
                    value: u.value,
                    children: (0, t.jsx)(er, {
                        asChild: !0,
                        children: (0, t.jsx)(a.V.button, {
                            id: m,
                            disabled: o,
                            "data-disabled": o ? "" : void 0,
                            "data-state": el(b),
                            "aria-expanded": b,
                            "aria-controls": b ? h : void 0,
                            ...c,
                            ref: x,
                            onPointerEnter: (0, s.f)(e.onPointerEnter, () => {
                                p.current = !1, u.wasEscapeCloseRef.current = !1
                            }),
                            onPointerMove: (0, s.f)(e.onPointerMove, eu(() => {
                                o || p.current || u.wasEscapeCloseRef.current || g.current || (d.onTriggerEnter(u.value), g.current = !0)
                            })),
                            onPointerLeave: (0, s.f)(e.onPointerLeave, eu(() => {
                                o || (d.onTriggerLeave(), g.current = !1)
                            })),
                            onClick: (0, s.f)(e.onClick, () => {
                                d.onItemSelect(u.value), p.current = b
                            }),
                            onKeyDown: (0, s.f)(e.onKeyDown, e => {
                                let t = {
                                    horizontal: "ArrowDown",
                                    vertical: "rtl" === d.dir ? "ArrowLeft" : "ArrowRight"
                                }[d.orientation];
                                b && e.key === t && (u.onEntryKeyDown(), e.preventDefault())
                            })
                        })
                    })
                }), b && (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)(v.F, {
                        "aria-hidden": !0,
                        tabIndex: 0,
                        ref: u.focusProxyRef,
                        onFocus: e => {
                            let t = u.contentRef.current,
                                n = e.relatedTarget,
                                r = n === f.current,
                                i = null == t ? void 0 : t.contains(n);
                            (r || !i) && u.onFocusProxyEnter(r ? "start" : "end")
                        }
                    }), d.viewport && (0, t.jsx)("span", {
                        "aria-owns": h
                    })]
                })]
            })
        }, "NavigationMenuTrigger")),
        $ = "navigationMenu.linkSelect",
        H = n.forwardRef(j(function(e, n) {
            let {
                __scopeNavigationMenu: r,
                active: i,
                onSelect: o,
                ...l
            } = e;
            return (0, t.jsx)(er, {
                asChild: !0,
                children: (0, t.jsx)(a.V.a, {
                    "data-active": i ? "" : void 0,
                    "aria-current": i ? "page" : void 0,
                    ...l,
                    ref: n,
                    onClick: (0, s.f)(e.onClick, e => {
                        let t = e.target,
                            n = new CustomEvent($, {
                                bubbles: !0,
                                cancelable: !0
                            });
                        if (t.addEventListener($, e => null == o ? void 0 : o(e), {
                                once: !0
                            }), (0, a.u)(t, n), !n.defaultPrevented && !e.metaKey) {
                            let e = new CustomEvent(X, {
                                bubbles: !0,
                                cancelable: !0
                            });
                            (0, a.u)(t, e)
                        }
                    }, {
                        checkForDefaultPrevented: !1
                    })
                })
            })
        }, "NavigationMenuLink")),
        B = "NavigationMenuContent",
        G = n.forwardRef(j(function(e, n) {
            let {
                forceMount: r,
                ...i
            } = e, a = _(B, e.__scopeNavigationMenu), o = V(B, e.__scopeNavigationMenu), c = (0, l.f)(o.contentRef, n), u = o.value === a.value, f = el(u), x = {
                value: o.value,
                triggerRef: o.triggerRef,
                focusProxyRef: o.focusProxyRef,
                wasEscapeCloseRef: o.wasEscapeCloseRef,
                onContentFocusOutside: o.onContentFocusOutside,
                onRootContentClose: o.onRootContentClose,
                ...i
            };
            return a.viewport ? (0, t.jsx)(W, {
                "data-state": f,
                forceMount: r,
                ...x,
                ref: c
            }) : (0, t.jsx)(d.f, {
                present: r || u,
                children: (0, t.jsx)(q, {
                    "data-state": f,
                    ...x,
                    ref: c,
                    onPointerEnter: (0, s.f)(e.onPointerEnter, a.onContentEnter),
                    onPointerLeave: (0, s.f)(e.onPointerLeave, eu(a.onContentLeave)),
                    style: {
                        pointerEvents: !u && a.isRootMenu ? "none" : void 0,
                        ...x.style
                    }
                })
            })
        }, "NavigationMenuContent")),
        W = n.forwardRef(j(function(e, t) {
            let {
                onViewportContentChange: n,
                onViewportContentRemove: r
            } = _(B, e.__scopeNavigationMenu);
            return (0, g.f)(() => {
                n(e.value, {
                    ref: t,
                    ...e
                })
            }, [e, t, n]), (0, g.f)(() => () => r(e.value), [e.value, r]), null
        }, "ViewportContentMounter")),
        X = "navigationMenu.rootContentDismiss",
        q = n.forwardRef(j(function(e, r) {
            let {
                __scopeNavigationMenu: i,
                value: a,
                triggerRef: o,
                focusProxyRef: c,
                wasEscapeCloseRef: d,
                onRootContentClose: u,
                onContentFocusOutside: f,
                ...x
            } = e, h = _(B, i), g = n.useRef(null), p = (0, l.f)(g, r), v = ec(h.baseId, a), b = ed(h.baseId, a), w = k(i), y = n.useRef(null), {
                onItemDismiss: N
            } = h;
            n.useEffect(() => {
                let e = g.current;
                if (h.isRootMenu && e) {
                    let t = j(() => {
                        var t;
                        N(), u(), e.contains(document.activeElement) && (null == (t = o.current) || t.focus())
                    }, "handleClose");
                    return e.addEventListener(X, t), () => e.removeEventListener(X, t)
                }
            }, [h.isRootMenu, e.value, o, N, u]);
            let C = n.useMemo(() => {
                let e = w().map(e => e.value);
                "rtl" === h.dir && e.reverse();
                let t = e.indexOf(h.value),
                    n = e.indexOf(h.previousValue),
                    r = a === h.value,
                    i = n === e.indexOf(a);
                if (!r && !i) return y.current;
                let s = (() => {
                    if (t !== n) {
                        if (r && -1 !== n) return t > n ? "from-end" : "from-start";
                        if (i && -1 !== t) return t > n ? "to-start" : "to-end"
                    }
                    return null
                })();
                return y.current = s, s
            }, [h.previousValue, h.value, h.dir, w, a]);
            return (0, t.jsx)(et, {
                asChild: !0,
                children: (0, t.jsx)(m.V, {
                    id: b,
                    "aria-labelledby": v,
                    "data-motion": C,
                    "data-orientation": h.orientation,
                    ...x,
                    ref: p,
                    disableOutsidePointerEvents: !1,
                    onDismiss: () => {
                        var e;
                        let t = new Event(X, {
                            bubbles: !0,
                            cancelable: !0
                        });
                        null == (e = g.current) || e.dispatchEvent(t)
                    },
                    onFocusOutside: (0, s.f)(e.onFocusOutside, e => {
                        var t, n;
                        f();
                        let r = e.target,
                            i = e.detail.originalEvent.relatedTarget,
                            s = null == (t = h.rootNavigationMenu) ? void 0 : t.contains(r),
                            a = null == (n = h.rootNavigationMenu) ? void 0 : n.contains(i);
                        (s || !a) && e.preventDefault()
                    }),
                    onPointerDownOutside: (0, s.f)(e.onPointerDownOutside, e => {
                        var t;
                        let n = e.target,
                            r = w().some(e => {
                                var t;
                                return null == (t = e.ref.current) ? void 0 : t.contains(n)
                            }),
                            i = h.isRootMenu && (null == (t = h.viewport) ? void 0 : t.contains(n));
                        (r || i || !h.isRootMenu) && e.preventDefault()
                    }),
                    onKeyDown: (0, s.f)(e.onKeyDown, e => {
                        let t = e.altKey || e.ctrlKey || e.metaKey;
                        if ("Tab" === e.key && !t) {
                            let t = ei(e.currentTarget),
                                r = document.activeElement,
                                i = t.findIndex(e => e === r);
                            if (es(e.shiftKey ? t.slice(0, i).reverse() : t.slice(i + 1, t.length))) e.preventDefault();
                            else {
                                var n;
                                null == (n = c.current) || n.focus()
                            }
                        }
                    }),
                    onEscapeKeyDown: (0, s.f)(e.onEscapeKeyDown, e => {
                        d.current = !0
                    })
                })
            })
        }, "NavigationMenuContentImpl")),
        Y = "NavigationMenuViewport",
        Z = (0, u.S)(Y),
        J = n.forwardRef(j(function(e, n) {
            let {
                forceMount: r,
                ...i
            } = e, s = !!_(Y, e.__scopeNavigationMenu).value;
            return (0, t.jsx)(d.f, {
                present: r || s,
                children: (0, t.jsx)(Q, { ...i,
                    ref: n
                })
            })
        }, "NavigationMenuViewport")),
        Q = n.forwardRef(j(function(e, r) {
            let {
                __scopeNavigationMenu: i,
                children: o,
                ...c
            } = e, u = _(Y, i), f = (0, l.f)(r, u.onViewportChange), x = I(B, e.__scopeNavigationMenu), [m, h] = n.useState(null), [g, p] = n.useState(null), v = m ? (null == m ? void 0 : m.width) + "px" : void 0, b = m ? (null == m ? void 0 : m.height) + "px" : void 0, w = !!u.value, y = w ? u.value : u.previousValue, N = j(() => {
                g && h({
                    width: g.offsetWidth,
                    height: g.offsetHeight
                })
            }, "handleSizeChange");
            return eo(g, N), (0, t.jsxs)(a.V.div, {
                "data-state": el(w),
                "data-orientation": u.orientation,
                ...c,
                ref: f,
                style: {
                    pointerEvents: !w && u.isRootMenu ? "none" : void 0,
                    "--radix-navigation-menu-viewport-width": v,
                    "--radix-navigation-menu-viewport-height": b,
                    ...c.style
                },
                onPointerEnter: (0, s.f)(e.onPointerEnter, u.onContentEnter),
                onPointerLeave: (0, s.f)(e.onPointerLeave, eu(u.onContentLeave)),
                children: [(0, t.jsx)(Z, {
                    children: o
                }), Array.from(x.items).map(e => {
                    let [n, {
                        ref: r,
                        forceMount: i,
                        ...s
                    }] = e, a = y === n;
                    return (0, t.jsx)(d.f, {
                        present: i || a,
                        children: (0, t.jsx)(ee, { ...s,
                            contentRef: r,
                            isActive: a,
                            onActiveContentChange: p
                        })
                    }, n)
                })]
            })
        }, "NavigationMenuViewportImpl")),
        ee = j(e => {
            let {
                contentRef: r,
                isActive: i,
                onActiveContentChange: s,
                ...a
            } = e, o = n.useCallback(e => {
                i && e && s(e)
            }, [i, s]), c = (0, l.f)(r, o);
            return (0, t.jsx)(q, { ...a,
                ref: c
            })
        }, "NavigationMenuViewportItem"),
        et = n.forwardRef(j(function(e, n) {
            let {
                __scopeNavigationMenu: r,
                ...i
            } = e, s = _("FocusGroup", r);
            return (0, t.jsx)(E.Provider, {
                scope: r,
                children: (0, t.jsx)(E.Slot, {
                    scope: r,
                    children: (0, t.jsx)(a.V.div, {
                        dir: s.dir,
                        ...i,
                        ref: n
                    })
                })
            })
        }, "FocusGroup")),
        en = ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"],
        er = n.forwardRef(j(function(e, n) {
            let {
                __scopeNavigationMenu: r,
                ...i
            } = e, o = R(r), l = _("FocusGroupItem", r);
            return (0, t.jsx)(E.ItemSlot, {
                scope: r,
                children: (0, t.jsx)(a.V.button, { ...i,
                    ref: n,
                    onKeyDown: (0, s.f)(e.onKeyDown, e => {
                        if (["Home", "End", ...en].includes(e.key)) {
                            let t = o().map(e => e.ref.current);
                            if (["rtl" === l.dir ? "ArrowRight" : "ArrowLeft", "ArrowUp", "End"].includes(e.key) && t.reverse(), en.includes(e.key)) {
                                let n = t.indexOf(e.currentTarget);
                                t = t.slice(n + 1)
                            }
                            setTimeout(() => es(t)), e.preventDefault()
                        }
                    })
                })
            })
        }, "FocusGroupItem"));

    function ei(e) {
        let t = [],
            n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
                acceptNode: j(e => {
                    let t = "INPUT" === e.tagName && "hidden" === e.type;
                    return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
                }, "acceptNode")
            });
        for (; n.nextNode();) t.push(n.currentNode);
        return t
    }

    function es(e) {
        let t = document.activeElement;
        return e.some(e => e === t || (e.focus(), document.activeElement !== t))
    }

    function ea(e) {
        return e.forEach(e => {
            e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1")
        }), () => {
            e.forEach(e => {
                let t = e.dataset.tabindex;
                e.setAttribute("tabindex", t)
            })
        }
    }

    function eo(e, t) {
        let n = (0, p.f)(t);
        (0, g.f)(() => {
            let t = 0;
            if (e) {
                let r = new ResizeObserver(() => {
                    cancelAnimationFrame(t), t = window.requestAnimationFrame(n)
                });
                return r.observe(e), () => {
                    window.cancelAnimationFrame(t), r.unobserve(e)
                }
            }
        }, [e, n])
    }

    function el(e) {
        return e ? "open" : "closed"
    }

    function ec(e, t) {
        return `${e}-trigger-${t}`
    }

    function ed(e, t) {
        return `${e}-content-${t}`
    }

    function eu(e) {
        return t => "mouse" === t.pointerType ? e(t) : void 0
    }
    j(ei, "getTabbableCandidates"), j(es, "focusFirst"), j(ea, "removeFromTabOrder"), j(eo, "useResizeObserver"), j(el, "getOpenState"), j(ec, "makeTriggerId"), j(ed, "makeContentId"), j(eu, "whenMouse");
    var ef = e.i(123475),
        ex = e.i(372299),
        em = e.i(736642),
        eh = e.i(520133),
        eg = e.i(222646),
        ep = e.i(975157),
        ev = e.i(529139),
        eb = e.i(471317),
        ej = e.i(354215),
        ew = e.i(216918),
        ey = e.i(281622),
        eN = e.i(772624),
        ek = e.i(994442);
    let eC = {
        invitation: eN.f,
        saveTheDate: ej.f,
        video: ew.f,
        website: ey.f,
        guests: ek.f,
        reminders: eb.f,
        seating: ev.f
    };

    function eE(e) {
        let {
            name: n,
            className: r
        } = e;
        if (!n) return null;
        let i = eC[n];
        return (0, t.jsx)("span", {
            "aria-hidden": "true",
            className: (0, ep.c)("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary ring-1 ring-inset ring-primary/10", r),
            children: (0, t.jsx)(i, {
                className: "h-[18px] w-[18px]"
            })
        })
    }
    e.s(["f", 0, eE], 67917);
    let eR = () => () => {},
        eM = "flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-medium text-muted-foreground outline-none transition-colors duration-200 hover:bg-background hover:text-foreground hover:shadow-sm hover:ring-1 hover:ring-border/60 focus-visible:ring-2 focus-visible:ring-ring lg:px-4";

    function eT(e) {
        let {
            group: n,
            current: i
        } = e, s = e => (0, eg.H)("nav_clicked", {
            item: e.key,
            group: n.key,
            surface: "desktop"
        });
        return (0, t.jsxs)("div", {
            className: "grid grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_15rem]",
            children: [(0, t.jsxs)("div", {
                className: "grid content-start gap-0.5 p-4",
                children: [(0, t.jsx)("p", {
                    className: "px-2.5 pb-1.5 text-2xs font-semibold uppercase tracking-wider text-muted-foreground",
                    children: n.itemsLabel
                }), n.items.map(e => (0, t.jsx)(H, {
                    asChild: !0,
                    active: i(e.href),
                    children: (0, t.jsxs)(eh.L, {
                        href: e.href,
                        onClick: () => s(e),
                        className: "flex items-start gap-3 rounded-xl p-2.5 outline-none transition-colors hover:bg-secondary/70 focus-visible:bg-secondary/70 focus-visible:ring-2 focus-visible:ring-ring",
                        children: [(0, t.jsx)(eE, {
                            name: e.icon
                        }), (0, t.jsxs)("span", {
                            className: "min-w-0",
                            children: [(0, t.jsxs)("span", {
                                className: "flex flex-wrap items-center gap-1.5 text-sm font-semibold text-foreground",
                                children: [e.title, e.badge ? (0, t.jsx)(eL, {
                                    children: e.badge
                                }) : null]
                            }), e.description ? (0, t.jsx)("span", {
                                className: "mt-0.5 block text-xs leading-snug text-muted-foreground",
                                children: e.description
                            }) : null]
                        })]
                    })
                }, e.key))]
            }), (0, t.jsxs)("div", {
                className: "grid content-start gap-0.5 p-4 pl-0",
                children: [(0, t.jsx)("p", {
                    className: "px-2.5 pb-1.5 text-2xs font-semibold uppercase tracking-wider text-muted-foreground",
                    children: n.linksLabel
                }), n.links.map(e => {
                    let n = "tools" === e.key;
                    return (0, t.jsx)(H, {
                        asChild: !0,
                        active: i(e.href),
                        children: (0, t.jsxs)(eh.L, {
                            href: e.href,
                            onClick: () => s(e),
                            className: (0, ep.c)("group/link flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm outline-none transition-colors hover:bg-secondary/70 focus-visible:bg-secondary/70 focus-visible:ring-2 focus-visible:ring-ring", n ? "mt-1 justify-start gap-1.5 font-semibold text-primary" : "font-medium text-foreground"),
                            children: [e.title, n ? (0, t.jsx)(ef.f, {
                                "aria-hidden": "true",
                                className: "h-3.5 w-3.5 transition-transform motion-safe:group-hover/link:translate-x-0.5"
                            }) : (0, t.jsx)(em.f, {
                                "aria-hidden": "true",
                                className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform motion-safe:group-hover/link:translate-x-0.5"
                            })]
                        })
                    }, e.key)
                })]
            }), (0, t.jsxs)("div", {
                className: "flex flex-col gap-3 border-l border-border bg-secondary/50 p-4",
                children: [n.feature.images ? (0, t.jsx)("div", {
                    className: "grid grid-cols-3 gap-1.5",
                    "aria-hidden": "true",
                    children: n.feature.images.map(e => (0, t.jsx)(r.default, {
                        src: e,
                        alt: "",
                        width: 72,
                        height: 128,
                        sizes: "72px",
                        className: "aspect-[9/16] w-full rounded-lg object-cover shadow-soft"
                    }, e))
                }) : null, (0, t.jsxs)("div", {
                    children: [(0, t.jsx)("p", {
                        className: "text-sm font-semibold text-foreground",
                        children: n.feature.title
                    }), (0, t.jsx)("p", {
                        className: "mt-1 text-xs leading-snug text-muted-foreground",
                        children: n.feature.description
                    })]
                }), (0, t.jsx)(H, {
                    asChild: !0,
                    children: (0, t.jsxs)(eh.L, {
                        href: n.feature.href,
                        onClick: () => s({
                            key: `${n.key}_feature`,
                            href: n.feature.href,
                            title: ""
                        }),
                        className: "group/cta mt-auto inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        children: [n.feature.cta, (0, t.jsx)(ef.f, {
                            "aria-hidden": "true",
                            className: "h-3.5 w-3.5 transition-transform motion-safe:group-hover/cta:translate-x-0.5"
                        })]
                    })
                })]
            })]
        })
    }

    function eL(e) {
        let {
            children: n
        } = e;
        return (0, t.jsx)("span", {
            className: "rounded-full bg-primary-soft px-1.5 py-0.5 text-2xs font-semibold leading-none text-primary ring-1 ring-inset ring-primary/15",
            children: n
        })
    }
    e.s(["NavBadge", 0, eL, "SiteNavMenu", 0, function(e) {
        let {
            nav: r
        } = e, i = (0, eh.x)() ? ? "", s = (0, n.useSyncExternalStore)(eR, () => !0, () => !1), a = e => {
            let t;
            return s && "/" !== (t = e.split("#")[0]) && (i === t || i.startsWith(`${t}/`))
        };
        return (0, t.jsxs)(K, {
            className: "relative hidden md:flex",
            children: [(0, t.jsxs)(F, {
                className: "flex items-center gap-0.5 lg:gap-1",
                children: [r.groups.map(e => {
                    let n = [...e.items, ...e.links].some(e => a(e.href));
                    return (0, t.jsxs)(O, {
                        value: e.key,
                        children: [(0, t.jsxs)(U, {
                            onClick: e => {
                                "mouse" === e.nativeEvent.pointerType && "open" === e.currentTarget.dataset.state && e.preventDefault()
                            },
                            className: (0, ep.c)(eM, "group data-[state=open]:bg-background data-[state=open]:text-foreground data-[state=open]:shadow-sm data-[state=open]:ring-1 data-[state=open]:ring-border/60", n && "text-foreground"),
                            children: [e.label, (0, t.jsx)(ex.f, {
                                "aria-hidden": "true",
                                className: "h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                            })]
                        }), (0, t.jsx)(G, {
                            className: "w-[min(46rem,calc(100vw-2rem))] data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in-0 data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out-0",
                            children: (0, t.jsx)(eT, {
                                group: e,
                                current: a
                            })
                        })]
                    }, e.key)
                }), r.links.map(e => (0, t.jsx)(O, {
                    className: "blog" === e.key ? "hidden lg:block" : void 0,
                    children: (0, t.jsx)(H, {
                        asChild: !0,
                        active: a(e.href),
                        children: (0, t.jsxs)(eh.L, {
                            href: e.href,
                            "aria-current": a(e.href) ? "page" : void 0,
                            onClick: () => (0, eg.H)("nav_clicked", {
                                item: e.key,
                                group: "top",
                                surface: "desktop"
                            }),
                            className: (0, ep.c)(eM, a(e.href) && "text-foreground"),
                            children: [e.title, e.chip ? (0, t.jsx)("span", {
                                className: "ml-1 hidden whitespace-nowrap rounded-full bg-primary px-1.5 py-0.5 text-2xs font-bold leading-none text-primary-foreground lg:inline",
                                children: e.chip
                            }) : null]
                        })
                    })
                }, e.key))]
            }), (0, t.jsx)("div", {
                className: "absolute left-1/2 top-full -translate-x-1/2 pt-3",
                children: (0, t.jsx)(J, {
                    className: "relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-28px_hsl(var(--primary)/0.45)] transition-[width,height] duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98] motion-reduce:transition-none"
                })
            })]
        })
    }], 922982)
}, 281009, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(96987),
        i = e.i(559112),
        s = e.i(281622),
        a = e.i(301187),
        o = e.i(677121),
        l = e.i(520133),
        c = e.i(744705),
        d = e.i(755146);
    e.s(["SitePreferencesMenu", 0, function() {
        let e = (0, a.r)("language"),
            u = e("label"),
            f = (0, l.U)(),
            x = (0, l.x)(),
            m = (0, r.useSearchParams)(),
            h = (0, r.useParams)(),
            [g, p] = (0, n.useTransition)(),
            v = "string" == typeof h.locale ? h.locale : "en";
        return (0, t.jsxs)(d.G, {
            children: [(0, t.jsx)(d.X, {
                asChild: !0,
                children: (0, t.jsxs)("button", {
                    type: "button",
                    disabled: g,
                    "aria-label": u,
                    title: u,
                    className: "inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground outline-none transition-colors hover:bg-secondary/70 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60",
                    children: [(0, t.jsx)(s.f, {
                        className: "h-4 w-4",
                        "aria-hidden": "true"
                    }), v]
                })
            }), (0, t.jsxs)(d.L, {
                align: "end",
                className: "min-w-[12rem]",
                children: [(0, t.jsx)(d.B, {
                    className: "text-2xs font-medium uppercase tracking-wider text-muted-foreground",
                    children: e("label")
                }), (0, t.jsx)(o.y, {
                    value: v,
                    onValueChange: e => {
                        if (e === v) return;
                        let t = Object.fromEntries(m.entries());
                        p(() => {
                            f.replace({
                                pathname: x,
                                query: t
                            }, {
                                locale: e
                            })
                        })
                    },
                    "aria-label": u,
                    children: c.Z.map(e => (0, t.jsxs)(o.X, {
                        value: e.code,
                        lang: e.code,
                        onSelect: e => e.preventDefault(),
                        className: "flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm outline-none transition-colors focus:bg-accent/45 focus:text-accent-foreground",
                        children: [(0, t.jsx)("span", {
                            className: "flex-1",
                            children: e.nativeLabel
                        }), (0, t.jsx)(o.j, {
                            children: (0, t.jsx)(i.f, {
                                className: "h-4 w-4 text-primary",
                                "aria-hidden": "true"
                            })
                        })]
                    }, e.code))
                })]
            })]
        })
    }])
}, 112587, e => {
    "use strict";
    var t = e.i(729176),
        n = e.i(244835),
        r = e.i(230715),
        i = e.i(301187);
    e.s(["SitePromotionStrip", 0, function(e) {
        let {
            code: s,
            label: a,
            children: o
        } = e, l = (0, i.r)("common"), [c, d] = (0, n.useState)(!1);
        if (c) return null;

        function u() {
            let e = "https:" === window.location.protocol ? "; secure" : "";
            document.cookie = `wcm_promo_dismissed=${encodeURIComponent(s)}; path=/; max-age=2592000; samesite=lax${e}`, d(!0);
            let t = document.querySelector("main");
            t && (t.hasAttribute("tabindex") || (t.tabIndex = -1), t.focus({
                preventScroll: !0
            }))
        }
        return (0, t.jsxs)("aside", {
            "aria-label": a,
            "data-promo-strip": "",
            className: "relative h-9 w-full shrink-0 border-b border-primary/15 bg-[hsl(var(--primary-soft)/0.6)] shadow-[var(--glass-highlight)] [-webkit-backdrop-filter:var(--glass-filter-chrome)] [backdrop-filter:var(--glass-filter-chrome)]",
            onKeyDown: e => {
                "Escape" === e.key && (e.stopPropagation(), u())
            },
            children: [(0, t.jsx)("div", {
                className: "container flex h-full items-center justify-center pl-3 pr-11 md:px-12",
                children: o
            }), (0, t.jsx)("button", {
                type: "button",
                "aria-label": l("close"),
                onClick: u,
                className: "absolute right-1 top-0 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:right-3",
                children: (0, t.jsx)(r.X, {
                    "aria-hidden": "true",
                    className: "size-4"
                })
            })]
        })
    }], 112587)
}]);

//# debugId=3a847d84-96c8-1616-a8db-e1300d721f42