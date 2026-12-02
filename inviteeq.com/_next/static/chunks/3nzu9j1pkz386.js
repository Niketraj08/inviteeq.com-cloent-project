;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "254bfe3e-8637-9c9d-14d2-0f5cc3669f78")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 221555, e => {
    "use strict";
    var t = e.i(729176),
        a = e.i(244835),
        s = e.i(301187),
        r = e.i(853078),
        l = e.i(519455);
    let i = () => void e.A(613907).catch(() => {}),
        n = "fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-4 z-40 size-12 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1EBE5D] [body:has([data-consent-banner])_&]:hidden",
        d = "inviteeq:support-chat-auto-opened";
    e.s(["WhatsAppChatWidget", 0, function(c) {
        let {
            whatsAppNumber: o,
            autoOpenAfterMs: m
        } = c, u = (0, s.r)("dashboardX.feedback.chat"), [h, p] = (0, a.useState)(!1), [x, f] = (0, a.useState)(!1), [g, y] = (0, a.useState)(!1), [v, j] = (0, a.useState)(null), [b, w] = (0, a.useState)(!1), N = (0, a.useRef)(null), k = (0, a.useRef)(null), _ = (0, a.useRef)(!1);
        return ((0, a.useEffect)(() => {
            let e;
            if (!(!m || function() {
                    try {
                        return "1" === window.localStorage.getItem(d)
                    } catch {
                        return !1
                    }
                }())) return e = window.setTimeout(function t() {
                if (!_.current) {
                    if (document.querySelector("[data-consent-banner]")) {
                        e = window.setTimeout(t, 5e3);
                        return
                    }
                    try {
                        window.localStorage.setItem(d, "1")
                    } catch {}
                    f(!0), y(!0), p(!0)
                }
            }, m), () => window.clearTimeout(e)
        }, [m]), (0, a.useEffect)(() => {
            if (!g) return;
            let t = !1;
            return e.A(613907).then(e => {
                t || j(() => e.SupportChatPanel)
            }, () => {
                t || w(!0)
            }), () => {
                t = !0
            }
        }, [g]), (0, a.useEffect)(() => {
            var e;
            b && !x && (null == (e = k.current) || e.focus())
        }, [b, x]), b) ? (0, t.jsx)(l.K, {
            asChild: !0,
            size: "icon",
            className: n,
            children: (0, t.jsx)("a", {
                ref: k,
                href: `https://wa.me/${o}`,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": u("send"),
                children: (0, t.jsx)(r.f, {
                    className: "!size-6"
                })
            })
        }) : (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(l.K, {
                ref: N,
                type: "button",
                size: "icon",
                "aria-label": u("title"),
                "aria-expanded": h,
                onPointerEnter: i,
                onPointerDown: i,
                onFocus: i,
                onClick: () => {
                    _.current = !0, f(!1), y(!0), p(e => !e)
                },
                className: n,
                children: (0, t.jsx)(r.f, {
                    className: "!size-6"
                })
            }), v ? (0, t.jsx)(v, {
                open: h,
                onOpenChange: e => {
                    e || (_.current = !0), p(e)
                },
                anchorRef: N,
                whatsAppNumber: o,
                focusOnOpen: !x
            }) : null]
        })
    }])
}, 322994, e => {
    "use strict";
    var t = e.i(729176),
        a = e.i(244835),
        s = e.i(686459),
        r = e.i(123475),
        l = e.i(735388),
        i = e.i(736642),
        n = e.i(301187),
        d = e.i(520133),
        c = e.i(519455),
        o = e.i(853388),
        m = e.i(922277),
        u = e.i(217550);

    function h(e) {
        let {
            item: a,
            viewLabel: s,
            startLabels: r,
            accessLabels: l,
            live: i,
            onVisibleChange: n
        } = e, h = (0, d.U)(), x = `/demos/${a.slug}`;
        return (0, t.jsxs)("div", {
            className: "group flex h-full flex-col items-center text-center",
            children: [(0, t.jsx)(d.L, {
                href: x,
                target: "_blank",
                rel: "noopener noreferrer",
                onClick: e => {
                    0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || window.matchMedia("(max-width: 767px)").matches && (e.preventDefault(), h.push(x))
                },
                className: "block w-full",
                "aria-label": `${s}: ${a.name}`,
                children: (0, t.jsxs)(p, {
                    children: [(0, t.jsx)(o.o, {
                        item: a,
                        live: i,
                        onVisibleChange: n
                    }), (0, t.jsx)("div", {
                        className: "absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                        children: (0, t.jsx)("span", {
                            className: "mb-5 rounded-full bg-background/95 px-4 py-1.5 text-xs font-medium shadow-sm",
                            children: s
                        })
                    })]
                })
            }), (0, t.jsxs)("div", {
                className: "mt-6 flex w-full flex-1 flex-col",
                children: [(0, t.jsx)(m.f, {
                    access: a.access,
                    labels: l,
                    className: "mb-2 self-center"
                }), (0, t.jsxs)("p", {
                    className: "line-clamp-3 text-sm leading-relaxed",
                    children: [(0, t.jsxs)("span", {
                        className: "font-semibold text-foreground",
                        children: [a.name, "."]
                    }), " ", (0, t.jsx)("span", {
                        className: "text-muted-foreground",
                        children: a.description
                    })]
                }), (0, t.jsx)("div", {
                    className: "mt-auto pt-4",
                    children: (0, t.jsx)(c.K, {
                        asChild: !0,
                        size: "sm",
                        variant: "outline",
                        className: "w-full",
                        children: (0, t.jsx)(u.TemplateStartLink, {
                            slug: a.slug,
                            labels: r
                        })
                    })
                })]
            })]
        })
    }

    function p(e) {
        let {
            children: a
        } = e;
        return (0, t.jsx)("div", {
            className: "relative mx-auto w-full max-w-[240px] transition-transform duration-300 group-hover:-translate-y-1.5",
            children: (0, t.jsxs)("div", {
                className: "relative overflow-hidden rounded-[2.5rem] border-[8px] border-neutral-900 bg-neutral-900 shadow-xl transition-shadow duration-300 group-hover:shadow-2xl",
                children: [(0, t.jsxs)("div", {
                    className: "absolute left-1/2 top-[6px] z-20 flex h-[19px] w-[64px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-2 shadow-sm pointer-events-none",
                    children: [(0, t.jsx)("div", {
                        className: "h-[6px] w-[6px] rounded-full bg-neutral-900 border border-neutral-800/80"
                    }), (0, t.jsx)("div", {
                        className: "h-[5px] w-[5px] rounded-full bg-neutral-900/60"
                    })]
                }), (0, t.jsx)("div", {
                    className: "aspect-[9/19] overflow-hidden rounded-[2rem] bg-white",
                    children: a
                })]
            })
        })
    }
    e.s(["ExamplesShowcase", 0, function(e) {
        let {
            title: m,
            subtitle: u,
            items: p,
            labels: x
        } = e, f = (0, n.r)("marketingExtra.examplesShowcase"), g = (0, s.f)(), y = (0, a.useRef)(null), {
            live: v,
            onVisibleChange: j
        } = (0, o.Q)(p.map(e => e.slug), 6), b = e => {
            let t = y.current;
            if (!t) return;
            let a = t.firstElementChild,
                s = a ? a.offsetWidth + 32 : 312;
            t.scrollBy({
                left: e * s,
                behavior: g ? "auto" : "smooth"
            })
        };
        return (0, t.jsx)("section", {
            className: "relative isolate overflow-hidden bg-secondary/30 py-20 md:py-28",
            children: (0, t.jsxs)("div", {
                className: "container",
                children: [(0, t.jsxs)("div", {
                    className: "mx-auto max-w-2xl text-center",
                    children: [(0, t.jsxs)("div", {
                        className: "flex items-center justify-center gap-2",
                        children: [(0, t.jsx)("span", {
                            className: "h-px w-6 bg-gold-bright/50"
                        }), (0, t.jsx)("span", {
                            className: "text-xs font-semibold uppercase tracking-[0.18em] text-gold",
                            children: x.eyebrow
                        }), (0, t.jsx)("span", {
                            className: "h-px w-6 bg-gold-bright/50"
                        })]
                    }), (0, t.jsx)("h2", {
                        className: "mt-4 text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight md:text-4xl lg:text-[2.75rem]",
                        children: m
                    }), (0, t.jsx)("p", {
                        className: "mt-4 text-pretty text-base text-muted-foreground md:text-lg",
                        children: u
                    })]
                }), (0, t.jsxs)("div", {
                    className: "relative mt-14",
                    children: [(0, t.jsx)("div", {
                        ref: y,
                        className: "flex snap-x snap-proximity gap-8 overflow-x-auto px-2 py-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                        children: p.map(e => (0, t.jsx)("div", {
                            className: "w-[240px] shrink-0 snap-start sm:w-[280px]",
                            children: (0, t.jsx)(h, {
                                item: e,
                                viewLabel: x.view,
                                startLabels: {
                                    use: x.useTemplate,
                                    save: x.save
                                },
                                accessLabels: {
                                    free: x.free
                                },
                                live: v.has(e.slug),
                                onVisibleChange: j
                            })
                        }, e.slug))
                    }), (0, t.jsx)("button", {
                        type: "button",
                        onClick: () => b(-1),
                        "aria-label": f("previous"),
                        className: "absolute -left-4 top-[38%] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background text-foreground shadow-md transition-transform hover:scale-105 md:flex",
                        children: (0, t.jsx)(l.f, {
                            className: "h-5 w-5"
                        })
                    }), (0, t.jsx)("button", {
                        type: "button",
                        onClick: () => b(1),
                        "aria-label": f("next"),
                        className: "absolute -right-4 top-[38%] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background text-foreground shadow-md transition-transform hover:scale-105 md:flex",
                        children: (0, t.jsx)(i.f, {
                            className: "h-5 w-5"
                        })
                    })]
                }), (0, t.jsxs)("div", {
                    className: "mt-14 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row",
                    children: [(0, t.jsx)(c.K, {
                        asChild: !0,
                        size: "lg",
                        className: "w-full max-w-xs sm:w-auto",
                        children: (0, t.jsxs)(d.L, {
                            href: "/auth/sign-up",
                            children: [x.cta, " ", (0, t.jsx)(r.f, {
                                className: "h-4 w-4"
                            })]
                        })
                    }), (0, t.jsx)(c.K, {
                        asChild: !0,
                        size: "lg",
                        variant: "outline",
                        className: "w-full max-w-xs sm:w-auto",
                        children: (0, t.jsx)(d.L, {
                            href: "/demos",
                            children: x.viewAll
                        })
                    })]
                })]
            })
        })
    }])
}, 352743, e => {
    "use strict";
    var t = e.i(729176),
        a = e.i(309531),
        s = e.i(135416),
        r = e.i(686459),
        l = e.i(586498),
        i = e.i(301187),
        n = e.i(559112),
        d = e.i(235368),
        c = e.i(853078),
        o = e.i(213319);

    function m(e) {
        let {
            children: a,
            className: r,
            delay: l,
            drift: i,
            reduce: n
        } = e;
        return (0, t.jsx)(s.f.div, {
            className: `absolute z-20 ${r??""}`,
            initial: !n && {
                opacity: 0,
                scale: .85
            },
            animate: n ? {
                opacity: 1
            } : {
                opacity: 1,
                scale: 1,
                y: [0, i, 0]
            },
            transition: n ? void 0 : {
                opacity: {
                    duration: .5,
                    delay: l
                },
                scale: {
                    duration: .5,
                    delay: l
                },
                y: {
                    duration: 5,
                    repeat: 1 / 0,
                    ease: "easeInOut",
                    delay: l
                }
            },
            children: a
        })
    }
    e.s(["HeroShowcase", 0, function(e) {
        let {
            layoutsLabel: u,
            layoutsPlaceholder: h
        } = e, p = (0, i.r)("marketingExtra.heroShowcase"), x = (0, r.f)(), f = (0, o.V)(), g = (0, l.X)(), y = (null == f ? void 0 : f.date) ? new Date(`${f.date}T00:00:00Z`).toLocaleDateString(g, {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        }) : "12 December 2027", v = x ? {} : {
            animate: {
                y: [0, -8, 0]
            },
            transition: {
                duration: 6,
                repeat: 1 / 0,
                ease: "easeInOut"
            }
        };
        return (0, t.jsxs)("div", {
            className: "relative isolate mx-auto w-full max-w-[420px] px-4 sm:px-0",
            children: [(0, t.jsx)("div", {
                className: "pointer-events-none absolute -inset-6 -z-10 rounded-[3.5rem] bg-gradient-to-br from-gold-bright/10 via-primary/10 to-transparent blur-3xl"
            }), (0, t.jsx)(s.f.div, {
                initial: !1,
                animate: {
                    rotate: -3
                },
                className: "overflow-hidden rounded-[2.2rem] bg-white text-slate-900 shadow-2xl border border-slate-100/80 dark:border-slate-800",
                children: (0, t.jsxs)(s.f.div, { ...v,
                    children: [(0, t.jsxs)("div", {
                        className: "relative h-60 w-full overflow-hidden",
                        children: [(0, t.jsx)(a.default, {
                            src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
                            alt: p("coverAlt"),
                            fill: !0,
                            sizes: "(min-width: 640px) 420px, 100vw",
                            className: "object-cover"
                        }), (0, t.jsx)("div", {
                            className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"
                        }), (0, t.jsxs)("div", {
                            className: "absolute inset-x-0 bottom-0 p-5 text-center text-white",
                            children: [(0, t.jsx)("div", {
                                className: "text-2xs font-medium tracking-[0.2em] text-white/90 uppercase",
                                children: p("gettingMarried")
                            }), (0, t.jsxs)("div", {
                                className: "mt-1 font-serif text-3xl md:text-4xl font-normal leading-tight text-white drop-shadow-sm",
                                children: [(null == f ? void 0 : f.partnerOneName) ? ? "Aarav", " ", (0, t.jsx)("span", {
                                    className: "font-sans font-light text-pink-300",
                                    children: "&"
                                }), " ", (null == f ? void 0 : f.partnerTwoName) ? ? "Isha"]
                            }), (0, t.jsxs)("div", {
                                className: "mt-1 text-xs tracking-wide text-white/90",
                                children: [y, " · Jaipur"]
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center justify-between gap-3 p-5 bg-white",
                        children: [(0, t.jsxs)("div", {
                            className: "text-left",
                            children: [(0, t.jsx)("div", {
                                className: "text-sm font-semibold text-slate-900",
                                children: p("eventCount", {
                                    count: 3
                                })
                            }), (0, t.jsx)("div", {
                                className: "text-xs text-slate-500 mt-0.5",
                                children: "Mehndi · Sangeet · Wedding"
                            })]
                        }), (0, t.jsxs)("button", {
                            type: "button",
                            className: "inline-flex items-center gap-1.5 rounded-full bg-[#be123c] px-4 py-2 text-xs font-semibold text-white shadow-md transition-transform hover:scale-105 active:scale-95",
                            children: [(0, t.jsx)(d.f, {
                                className: "h-3.5 w-3.5 fill-current"
                            }), p("rsvp")]
                        })]
                    })]
                })
            }), (0, t.jsx)(m, {
                className: "-left-2 -top-3 sm:-left-10 sm:top-2",
                delay: .2,
                reduce: x,
                drift: -6,
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xl backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-2 md:text-sm",
                    children: [(0, t.jsx)("svg", {
                        className: "h-3.5 w-3.5 text-gold-bright sm:h-4 sm:w-4",
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        children: (0, t.jsx)("path", {
                            d: "M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                        })
                    }), (0, t.jsxs)("span", {
                        className: "inline-grid",
                        children: [(0, t.jsx)("span", {
                            "aria-hidden": "true",
                            className: "invisible [grid-area:1/1]",
                            children: h
                        }), (0, t.jsx)("span", {
                            className: "[grid-area:1/1]",
                            children: u
                        })]
                    })]
                })
            }), (0, t.jsx)(m, {
                className: "-right-2 top-14 sm:-right-10 sm:top-16",
                delay: .4,
                reduce: x,
                drift: 8,
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xl backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-2 md:text-sm",
                    children: [(0, t.jsx)(c.f, {
                        className: "h-3.5 w-3.5 text-[#25D366] sm:h-4 sm:w-4"
                    }), (0, t.jsx)("span", {
                        children: p("sharedWhatsApp")
                    })]
                })
            }), (0, t.jsx)(m, {
                className: "left-2 -bottom-5 sm:left-8 sm:-bottom-6",
                delay: .6,
                reduce: x,
                drift: -8,
                children: (0, t.jsxs)("div", {
                    className: "flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xl backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-2 md:text-sm",
                    children: [(0, t.jsx)(n.f, {
                        className: "h-3.5 w-3.5 stroke-[2.5] text-primary sm:h-4 sm:w-4"
                    }), (0, t.jsx)("span", {
                        children: p("publishedMinutes")
                    })]
                })
            })]
        })
    }])
}, 647999, e => {
    "use strict";
    var t = e.i(729176),
        a = e.i(244835),
        s = e.i(301187),
        r = e.i(480621),
        l = e.i(135416),
        i = e.i(686459),
        n = e.i(196706),
        d = e.i(490312),
        c = e.i(490643),
        o = e.i(744607),
        m = e.i(354215),
        u = e.i(882746),
        h = e.i(559112),
        p = e.i(198993),
        x = e.i(770945),
        f = e.i(235368),
        g = e.i(43307),
        y = e.i(260316),
        v = e.i(255464),
        j = e.i(848598),
        b = e.i(896566),
        w = e.i(354695),
        N = e.i(768582),
        k = e.i(348892),
        _ = e.i(636467),
        M = e.i(679543);
    let $ = (0, e.i(74580).f)("MousePointer2", [
        ["path", {
            d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
            key: "edeuup"
        }]
    ]);
    var S = e.i(593458),
        T = e.i(811641),
        E = e.i(6859),
        C = e.i(518856),
        L = e.i(310245),
        A = e.i(328177),
        I = e.i(90471),
        R = e.i(133209),
        q = e.i(339368),
        D = e.i(154626),
        P = e.i(975157);
    let z = function(e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 320;
            return `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&w=${t}&q=60`
        },
        W = "1519225421980-715cb0215aed",
        B = ["1465495976277-4387d4b0b4c6", "1460978812857-470ed1c77af0", "1511285560929-80b456fea0bc", "1519741497674-611481863552", "1606216794074-735e91aa2c92", "1522673607200-164d1b6ce486"],
        H = [{
            name: "Editorial",
            gradient: "from-stone-200 via-neutral-100 to-amber-100"
        }, {
            name: "Regalia",
            gradient: "from-rose-900 via-red-800 to-amber-700"
        }, {
            name: "Rosebloom",
            gradient: "from-rose-200 via-rose-100 to-amber-100"
        }, {
            name: "Wildflower",
            gradient: "from-pink-200 via-rose-100 to-emerald-200"
        }, {
            name: "Sun & Moon",
            gradient: "from-indigo-300 via-violet-200 to-amber-100"
        }, {
            name: "Cathedral",
            gradient: "from-sky-200 via-indigo-100 to-violet-100"
        }],
        F = [{
            name: "Royal",
            gradient: "from-rose-900 via-red-800 to-amber-700"
        }, {
            name: "Rosebloom",
            gradient: "from-rose-200 via-rose-100 to-amber-100"
        }, {
            name: "Minimal",
            gradient: "from-stone-100 to-stone-300"
        }, {
            name: "Floral",
            gradient: "from-pink-200 via-rose-100 to-emerald-200"
        }, {
            name: "Modern",
            gradient: "from-slate-200 to-slate-400"
        }, {
            name: "Luxury",
            gradient: "from-neutral-900 via-neutral-800 to-amber-600"
        }],
        G = [{
            name: "Mehndi",
            date: "10 Dec",
            venue: "The Marigold Courtyard"
        }, {
            name: "Sangeet",
            date: "11 Dec",
            venue: "Rambagh Lawns"
        }, {
            name: "The Wedding",
            date: "12 Dec",
            venue: "Jai Mahal Palace"
        }],
        O = ["All", "Hindustani", "Bollywood"],
        K = [{
            name: "Piya Milan",
            group: "Hindustani"
        }, {
            name: "Sehra",
            group: "Bollywood"
        }, {
            name: "Sitar Sunrise",
            group: "Hindustani"
        }],
        Z = ["none", "subtle", "cinematic"],
        V = "#AaravWedsIsha",
        U = ["#AaravKiIsha", "#TheGuptaShaadi"],
        X = ["hero", "countdown", "story", "events", "gallery", "hashtag", "rsvp", "footer"],
        Y = "countdown",
        J = [{
            key: "couple",
            icon: f.f,
            duration: 4200
        }, {
            key: "layout",
            icon: j.f,
            duration: 3200
        }, {
            key: "theme",
            icon: T.f,
            duration: 3e3
        }, {
            key: "events",
            icon: o.f,
            duration: 3600
        }, {
            key: "photos",
            icon: g.f,
            duration: 2800
        }, {
            key: "video",
            icon: p.f,
            duration: 3400
        }, {
            key: "music",
            icon: S.f,
            duration: 3400
        }, {
            key: "story",
            icon: c.f,
            duration: 3600
        }, {
            key: "hashtag",
            icon: x.f,
            duration: 3200
        }, {
            key: "sections",
            icon: v.f,
            duration: 3400
        }, {
            key: "motion",
            icon: R.f,
            duration: 3e3
        }, {
            key: "rsvp",
            icon: N.f,
            duration: 3800
        }, {
            key: "settings",
            icon: I.f,
            duration: 4800
        }],
        Q = e => J.findIndex(t => t.key === e),
        ee = J.map(e => e.duration);

    function et(e, t) {
        let [s, r] = (0, a.useState)(0), [l, i] = (0, a.useState)(0), n = (0, a.useRef)(0), d = e => {
            n.current = e, i(e)
        };
        return (0, a.useEffect)(() => {
            if (!t) return;
            let a = e[s],
                l = 0,
                i = 0,
                c = t => {
                    i || (i = t - n.current * a);
                    let s = Math.min(1, (t - i) / a);
                    if (d(s), s >= 1) {
                        d(0), r(t => (t + 1) % e.length);
                        return
                    }
                    l = requestAnimationFrame(c)
                };
            return l = requestAnimationFrame(c), () => cancelAnimationFrame(l)
        }, [s, t, e]), {
            step: s,
            progress: l,
            goTo: e => {
                r(e), d(0)
            }
        }
    }

    function ea(e) {
        let {
            title: a,
            subtitle: s,
            eyebrow: r
        } = e;
        return (0, t.jsxs)("div", {
            className: "mx-auto max-w-2xl text-center",
            children: [(0, t.jsxs)("div", {
                className: "mb-5 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-background px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary",
                children: [(0, t.jsx)(R.f, {
                    className: "h-3.5 w-3.5"
                }), " ", r]
            }), (0, t.jsx)("h2", {
                className: "text-balance text-3xl font-semibold leading-[1.12] tracking-tight md:text-4xl lg:text-[2.75rem]",
                children: a
            }), (0, t.jsx)("p", {
                className: "mt-4 text-pretty text-base text-muted-foreground md:text-lg",
                children: s
            })]
        })
    }

    function es(e) {
        let {
            published: a,
            highlight: r,
            reduce: l
        } = e, i = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            className: "flex items-center gap-2 border-b bg-muted/40 px-3 py-2.5 sm:px-4",
            children: [(0, t.jsx)("span", {
                className: "flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground",
                children: (0, t.jsx)(_.f, {
                    className: "h-4 w-4"
                })
            }), (0, t.jsx)("span", {
                className: "min-w-0 flex-1 truncate text-sm font-medium",
                children: "Aarav & Isha"
            }), (0, t.jsxs)("span", {
                className: "hidden items-center gap-1 rounded-full bg-success-bg px-2 py-1 text-2xs font-medium text-success sm:inline-flex",
                children: [(0, t.jsx)(h.f, {
                    className: "h-3 w-3"
                }), " ", i("saved")]
            }), (0, t.jsxs)("span", {
                className: (0, P.c)("relative inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors", a ? "bg-sage text-sage-foreground" : "bg-primary text-primary-foreground", r && !a && "ring-2 ring-primary/40 ring-offset-1 ring-offset-card"),
                children: [(0, t.jsx)(A.f, {
                    className: "h-3.5 w-3.5"
                }), i(a ? "published" : "publish"), r && !a && !l && (0, t.jsxs)("span", {
                    className: "pointer-events-none absolute -right-1 -top-1 flex h-2.5 w-2.5",
                    children: [(0, t.jsx)("span", {
                        className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60"
                    }), (0, t.jsx)("span", {
                        className: "relative inline-flex h-2.5 w-2.5 rounded-full bg-primary"
                    })]
                })]
            })]
        })
    }

    function er(e) {
        let {
            children: a,
            counter: s
        } = e;
        return (0, t.jsxs)("div", {
            className: "relative flex items-center justify-center border-b px-3 py-2",
            children: [a, s && (0, t.jsx)("span", {
                "aria-hidden": "true",
                className: "absolute right-4 top-1/2 -translate-y-1/2 text-xs tabular-nums text-muted-foreground",
                children: s
            })]
        })
    }

    function el(e) {
        let {
            mode: a,
            onChange: s,
            copy: r
        } = e;
        return (0, t.jsx)("div", {
            role: "group",
            "aria-label": r.toggleLabel,
            className: "inline-flex rounded-full border bg-card p-0.5",
            children: ["guided", "manual"].map(e => {
                let l = a === e;
                return (0, t.jsx)("button", {
                    type: "button",
                    "aria-pressed": l,
                    onClick: () => {
                        l || s(e)
                    },
                    className: (0, P.c)("h-7 rounded-full px-4 text-xs font-medium transition-colors", l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"),
                    children: "guided" === e ? r.guided : r.manual
                }, e)
            })
        })
    }

    function ei(e) {
        let {
            playing: a,
            onTogglePlaying: i,
            captionKey: n,
            lead: d,
            caption: c,
            reduce: o
        } = e, m = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            className: "flex items-center gap-4 border-t bg-muted/30 px-5 py-4",
            children: [(0, t.jsx)("button", {
                type: "button",
                onClick: i,
                className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform hover:scale-105",
                "aria-label": m(a ? "pauseTour" : "playTour"),
                children: a ? (0, t.jsx)(E.f, {
                    className: "h-4 w-4"
                }) : (0, t.jsx)(L.f, {
                    className: "h-4 w-4 translate-x-0.5"
                })
            }), (0, t.jsx)(r.f, {
                mode: "wait",
                children: (0, t.jsxs)(l.f.p, {
                    initial: !o && {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: o ? void 0 : {
                        opacity: 0
                    },
                    transition: {
                        duration: .3
                    },
                    className: "text-sm text-muted-foreground",
                    children: [(0, t.jsx)("span", {
                        className: "font-medium text-foreground",
                        children: d
                    }), " ", c]
                }, n)
            })]
        })
    }

    function en(e) {
        let a = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            className: "pointer-events-none mx-auto w-full max-w-[290px] select-none",
            children: [(0, t.jsx)(eB, { ...e
            }), (0, t.jsx)("p", {
                className: "mt-3 text-center text-xs font-medium text-muted-foreground",
                children: a("livePreview")
            })]
        })
    }
    let ed = [{
            key: "partnerOne",
            caption: "names",
            duration: 2600,
            answer: "Aarav"
        }, {
            key: "partnerTwo",
            caption: "names",
            duration: 2600,
            answer: "Isha"
        }, {
            key: "hashtag",
            caption: "hashtag",
            duration: 3e3,
            answer: V
        }, {
            key: "layout",
            caption: "layout",
            duration: 3200,
            answer: H[2].name
        }, {
            key: "eventsPick",
            caption: "events",
            duration: 3600,
            answer: "Mehndi, Sangeet, Wedding"
        }, {
            key: "eventWhen",
            caption: "events",
            duration: 3e3,
            answer: "12 December 2027"
        }, {
            key: "eventVenue",
            caption: "events",
            duration: 3200,
            answer: "Jai Mahal Palace, Jaipur"
        }, {
            key: "photos",
            caption: "photos",
            duration: 3e3,
            answer: ""
        }, {
            key: "music",
            caption: "music",
            duration: 3e3,
            answer: K[0].name
        }, {
            key: "finish",
            caption: "finish",
            duration: 5200,
            answer: ""
        }],
        ec = ed.map(e => e.duration),
        eo = ["names", "hashtag", "layout", "events", "photos", "music", "finish"],
        em = ed.length - 1,
        eu = new Set(["partnerOne", "partnerTwo", "eventWhen", "eventVenue"]),
        eh = ["Haldi", "Mehndi", "Sangeet", "Wedding", "Reception"],
        ep = [1, 2, 3],
        ex = e => Math.min(1, Math.max(0, (e - .15) / .45));

    function ef(e) {
        let {
            copy: r,
            modeToggle: l
        } = e, n = (0, s.r)("marketingExtra"), d = !!(0, i.f)(), [c, o] = (0, a.useState)(!0), {
            step: m,
            progress: u
        } = et(ec, c), h = ed[m], p = "finish" === h.key, x = !p && u >= .72, f = p && (d || u >= .45), g = e => {
            let t = ed.findIndex(t => t.key === e);
            return m > t || m === t && x
        }, y = (0, a.useRef)(null);
        (0, a.useEffect)(() => {
            let e = y.current;
            e && e.scrollTo({
                top: e.scrollHeight,
                behavior: d ? "auto" : "smooth"
            })
        }, [m, x, f, d]);
        let v = eo.indexOf(h.caption);
        return (0, t.jsxs)("div", {
            className: "mx-auto mt-14 grid max-w-5xl items-center gap-8 lg:grid-cols-[1fr_290px]",
            children: [(0, t.jsxs)("div", {
                className: "overflow-hidden rounded-md border bg-card shadow-xl",
                children: [(0, t.jsx)(es, {
                    published: f,
                    highlight: p,
                    reduce: d
                }), (0, t.jsx)(er, {
                    counter: p ? null : `${m+1}/${em}`,
                    children: l
                }), (0, t.jsx)("div", {
                    ref: y,
                    "aria-hidden": "true",
                    className: "pointer-events-none h-[340px] overflow-hidden select-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                    children: (0, t.jsxs)("div", {
                        className: "flex min-h-full flex-col justify-end space-y-3 px-4 py-5 sm:px-5",
                        children: [(0, t.jsx)(eg, {
                            reduce: d,
                            children: r.intro
                        }), ed.slice(0, m + 1).map((e, a) => {
                            let s, l;
                            if ("finish" === e.key) return null;
                            let i = a === m;
                            return (0, t.jsxs)("div", {
                                className: "space-y-3",
                                children: [(0, t.jsx)(eg, {
                                    reduce: d,
                                    avatar: a > 0,
                                    children: r.questions[e.key]
                                }), i && "layout" === e.key && (0, t.jsx)(ev, {
                                    progress: u,
                                    reduce: d
                                }), i && "photos" === e.key && (0, t.jsx)(ej, {
                                    progress: u,
                                    reduce: d
                                }), (!i || x) && (0, t.jsx)(ey, {
                                    text: (s = e.key, l = e.answer, "photos" === s ? r.photoCount : l),
                                    edit: r.edit,
                                    reduce: d
                                })]
                            }, e.key)
                        }), p && (0, t.jsx)(ew, {
                            copy: r,
                            published: f,
                            reduce: d
                        })]
                    })
                }), (0, t.jsx)("div", {
                    "aria-hidden": "true",
                    className: "pointer-events-none flex h-[4.75rem] flex-col justify-center overflow-hidden border-t px-4 sm:px-5 select-none",
                    children: !p && (0, t.jsx)(eb, {
                        beat: h.key,
                        answer: h.answer,
                        progress: u,
                        sent: x,
                        reduce: d,
                        copy: r
                    })
                }), (0, t.jsx)(ei, {
                    playing: c,
                    onTogglePlaying: () => o(e => !e),
                    captionKey: h.caption,
                    lead: n("watchDemo.stepCaption", {
                        n: v + 1,
                        label: n(`guidedDemo.steps.${h.caption}.label`)
                    }),
                    caption: n(`guidedDemo.steps.${h.caption}.caption`),
                    reduce: d
                })]
            }), (0, t.jsx)(en, {
                show: { ...eW,
                    names: g("partnerTwo"),
                    countdown: g("partnerTwo"),
                    hashtag: g("hashtag"),
                    events: g("eventsPick"),
                    photos: g("photos"),
                    music: g("music")
                },
                atTop: !g("eventsPick"),
                scrollKey: `${m}:${x}`,
                published: f,
                reduce: d
            })]
        })
    }

    function eg(e) {
        let {
            children: a,
            reduce: s,
            avatar: r = !0
        } = e;
        return (0, t.jsxs)(l.f.div, {
            initial: !s && {
                opacity: 0,
                y: 8,
                scale: .97
            },
            animate: {
                opacity: 1,
                y: 0,
                scale: 1
            },
            transition: {
                duration: .25,
                ease: [.2, .8, .2, 1]
            },
            className: "flex origin-top-left items-start gap-2",
            children: [r ? (0, t.jsx)("img", {
                src: "/icon.svg",
                alt: "",
                loading: "lazy",
                className: "mt-0.5 h-6 w-6 shrink-0 rounded-full"
            }) : (0, t.jsx)("span", {
                className: "w-6 shrink-0"
            }), (0, t.jsx)("p", {
                className: "w-fit max-w-[85%] rounded-md rounded-tl-md bg-muted px-3 py-2 text-sm leading-relaxed text-foreground",
                children: a
            })]
        })
    }

    function ey(e) {
        let {
            text: a,
            edit: s,
            reduce: r
        } = e;
        return (0, t.jsxs)(l.f.div, {
            initial: !r && {
                opacity: 0,
                y: 8,
                scale: .95
            },
            animate: {
                opacity: 1,
                y: 0,
                scale: 1
            },
            transition: {
                duration: .25,
                ease: [.2, .8, .2, 1]
            },
            className: "flex origin-bottom-right flex-col items-end gap-0.5",
            children: [(0, t.jsx)("p", {
                className: "w-fit max-w-[85%] rounded-md rounded-br-md bg-primary px-3 py-2 text-sm leading-relaxed text-primary-foreground",
                children: a
            }), (0, t.jsx)("span", {
                className: "px-1 text-2xs font-medium text-muted-foreground",
                children: s
            })]
        })
    }

    function ev(e) {
        let {
            progress: a,
            reduce: s
        } = e, r = s || a >= .45;
        return (0, t.jsx)(l.f.div, {
            initial: !s && {
                opacity: 0,
                y: 8
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: "grid grid-cols-3 gap-2 pl-8",
            children: H.slice(0, 3).map((e, a) => {
                let s = r && 2 === a;
                return (0, t.jsxs)("div", {
                    className: (0, P.c)("overflow-hidden rounded-lg border bg-background transition-shadow", s && "border-primary ring-2 ring-primary/30"),
                    children: [(0, t.jsx)("div", {
                        className: (0, P.c)("h-14 bg-gradient-to-br", e.gradient)
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center justify-between px-2 py-1.5 text-2xs font-medium",
                        children: [(0, t.jsx)("span", {
                            className: "truncate",
                            children: e.name
                        }), s && (0, t.jsx)(h.f, {
                            className: "h-3 w-3 shrink-0 text-primary"
                        })]
                    })]
                }, e.name)
            })
        })
    }

    function ej(e) {
        let {
            progress: a,
            reduce: s
        } = e, r = s ? B.length : Math.round(ex(a) * B.length);
        return (0, t.jsxs)(l.f.div, {
            initial: !s && {
                opacity: 0,
                y: 8
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: "space-y-1.5 pl-8",
            children: [(0, t.jsx)("div", {
                className: "grid grid-cols-6 gap-1.5",
                children: B.map((e, a) => (0, t.jsx)("div", {
                    className: "aspect-square overflow-hidden rounded-md bg-muted",
                    children: a < r && (0, t.jsx)(l.f.img, {
                        initial: !s && {
                            opacity: 0,
                            scale: .8
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        src: z(e, 160),
                        alt: "",
                        className: "h-full w-full object-cover"
                    })
                }, e))
            }), (0, t.jsxs)("div", {
                className: "text-2xs tabular-nums text-muted-foreground",
                children: [r, "/", B.length]
            })]
        })
    }

    function eb(e) {
        let {
            beat: a,
            answer: s,
            progress: r,
            sent: l,
            reduce: i,
            copy: n
        } = e, c = l || i ? 1 : ex(r), o = eu.has(a) ? l ? "" : s.slice(0, Math.round(c * s.length)) : "", m = o.length > 0 && o.length < s.length, u = "hashtag" === a ? [V, ...U] : "music" === a ? K.map(e => e.name) : "eventsPick" === a ? eh : null, p = e => {
            if (l) return !1;
            if ("eventsPick" === a) {
                let t = ep.indexOf(e);
                return t >= 0 && c >= (t + 1) / (ep.length + 1)
            }
            return 0 === e && c >= .7
        };
        return (0, t.jsxs)("div", {
            className: "space-y-2",
            children: [u ? (0, t.jsxs)("div", {
                className: "flex flex-wrap gap-1.5",
                children: [u.map((e, s) => (0, t.jsxs)("span", {
                    className: (0, P.c)("inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors", p(s) ? "border-primary bg-primary/10 text-primary" : "bg-background text-foreground"),
                    children: [p(s) && (0, t.jsx)(h.f, {
                        className: "h-3 w-3"
                    }), "music" === a && !p(s) && (0, t.jsx)(S.f, {
                        className: "h-3 w-3 text-muted-foreground"
                    }), e]
                }, e)), "eventsPick" === a && (0, t.jsx)("span", {
                    className: (0, P.c)("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium", !l && c >= .9 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"),
                    children: n.continue
                })]
            }) : !eu.has(a) && (0, t.jsx)("div", {
                className: "px-1 text-xs text-muted-foreground",
                children: "photos" === a ? n.continue : n.tapOne
            }), eu.has(a) && (0, t.jsxs)("div", {
                className: (0, P.c)("flex items-center gap-2 rounded-xl border bg-card py-1 pl-4 pr-1 transition-colors", m && "border-primary/50"),
                children: [(0, t.jsxs)("span", {
                    className: (0, P.c)("min-w-0 flex-1 truncate py-1.5 text-sm", !o && "text-muted-foreground"),
                    children: [o || n.typeHere, m && (0, t.jsx)("span", {
                        className: "ml-0.5 inline-block h-4 w-px animate-pulse bg-primary align-middle"
                    })]
                }), (0, t.jsx)("span", {
                    title: n.send,
                    className: (0, P.c)("flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors", o.length === s.length && o ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"),
                    children: (0, t.jsx)(d.f, {
                        className: "h-4 w-4"
                    })
                })]
            })]
        })
    }

    function ew(e) {
        let {
            copy: a,
            published: i,
            reduce: n
        } = e, d = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)(l.f.div, {
            initial: !n && {
                opacity: 0,
                y: 8
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: "ml-8 space-y-3 rounded-md border bg-background p-4",
            children: [(0, t.jsxs)("p", {
                className: "flex items-center gap-1.5 text-sm font-medium",
                children: [i && (0, t.jsx)(h.f, {
                    className: "h-4 w-4 text-success"
                }), i ? a.live : a.ready]
            }), (0, t.jsx)(r.f, {
                mode: "wait",
                children: i ? (0, t.jsxs)(l.f.div, {
                    initial: !n && {
                        opacity: 0,
                        y: 6
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    className: "space-y-2",
                    children: [(0, t.jsxs)("div", {
                        className: "truncate rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground",
                        children: [D.o, ".com/invite/aarav-weds-isha"]
                    }), (0, t.jsxs)("div", {
                        className: "flex flex-wrap gap-2",
                        children: [(0, t.jsx)(ez, {
                            icon: M.f,
                            label: "WhatsApp",
                            tone: "green"
                        }), (0, t.jsx)(ez, {
                            icon: b.f,
                            label: d("qrCode"),
                            tone: "muted"
                        })]
                    })]
                }, "live") : (0, t.jsxs)(l.f.span, {
                    exit: n ? void 0 : {
                        opacity: 0
                    },
                    className: "relative inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
                    children: [(0, t.jsx)(A.f, {
                        className: "h-3.5 w-3.5"
                    }), " ", d("publish")]
                }, "publish")
            })]
        })
    }

    function eN(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: C.f,
                title: r("steps.couple.heading")
            }), (0, t.jsxs)("div", {
                className: "space-y-3",
                children: [(0, t.jsxs)("div", {
                    className: "grid grid-cols-2 gap-3",
                    children: [(0, t.jsx)(ek, {
                        label: r("partner1"),
                        value: "Aarav",
                        reduce: a,
                        delay: 200
                    }), (0, t.jsx)(ek, {
                        label: r("partner2"),
                        value: "Isha",
                        reduce: a,
                        delay: 900
                    })]
                }), (0, t.jsx)(ek, {
                    label: r("weddingDate"),
                    value: "12 December 2027",
                    reduce: a,
                    delay: 1600
                }), (0, t.jsx)(ek, {
                    label: r("message"),
                    value: "Together with their families…",
                    reduce: a,
                    delay: 2400,
                    multiline: !0
                })]
            })]
        })
    }

    function ek(e) {
        let {
            label: a,
            value: s,
            reduce: r,
            delay: l,
            multiline: i
        } = e, n = eG(s, r, l), d = n.length > 0 && n.length < s.length;
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)("div", {
                className: "mb-1 text-2xs font-medium text-muted-foreground",
                children: a
            }), (0, t.jsxs)("div", {
                className: (0, P.c)("rounded-md border bg-background px-3 text-sm transition-colors", "py-2", d ? "border-primary ring-1 ring-primary/30" : ""),
                children: [(0, t.jsx)("span", {
                    children: n || " "
                }), d && (0, t.jsx)("span", {
                    className: "ml-0.5 inline-block h-4 w-px animate-pulse bg-primary align-middle"
                })]
            })]
        })
    }

    function e_(e) {
        let {
            reduce: i
        } = e, n = (0, s.r)("marketingExtra.watchDemo"), [d, c] = (0, a.useState)(i);
        return (0, a.useEffect)(() => {
            if (i) return;
            let e = setTimeout(() => c(!0), 950);
            return () => clearTimeout(e)
        }, [i]), (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: j.f,
                title: n("steps.layout.heading")
            }), (0, t.jsx)("div", {
                className: "grid grid-cols-3 gap-3",
                children: H.map((e, a) => {
                    let s = d && 2 === a;
                    return (0, t.jsxs)("div", {
                        className: "relative",
                        children: [(0, t.jsxs)("div", {
                            className: (0, P.c)("relative overflow-hidden rounded-lg border transition-all", s ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : d ? "opacity-60" : ""),
                            children: [(0, t.jsx)("div", {
                                className: (0, P.c)("h-16 bg-gradient-to-br sm:h-20", e.gradient)
                            }), (0, t.jsx)("div", {
                                className: "truncate bg-card px-2 py-1.5 text-center text-2xs font-medium",
                                children: e.name
                            }), (0, t.jsx)(r.f, {
                                children: s && (0, t.jsx)(l.f.div, {
                                    initial: {
                                        scale: 0
                                    },
                                    animate: {
                                        scale: 1
                                    },
                                    className: "absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow",
                                    children: (0, t.jsx)(h.f, {
                                        className: "h-3 w-3"
                                    })
                                })
                            })]
                        }), s && !i && (0, t.jsx)(l.f.div, {
                            initial: {
                                opacity: 0,
                                x: 10,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                x: 0,
                                y: 0
                            },
                            transition: {
                                delay: .1
                            },
                            className: "pointer-events-none absolute -bottom-2 -right-2 text-primary drop-shadow",
                            children: (0, t.jsx)($, {
                                className: "h-5 w-5 fill-primary"
                            })
                        })]
                    }, e.name)
                })
            }), (0, t.jsx)(r.f, {
                children: d && (0, t.jsxs)(l.f.div, {
                    initial: !i && {
                        opacity: 0,
                        y: 6
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    className: "mt-4 flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-2 text-2xs font-medium text-primary",
                    children: [(0, t.jsx)(R.f, {
                        className: "h-3.5 w-3.5"
                    }), " ", n("themeAutoMatched", {
                        name: F[1].name
                    })]
                })
            })]
        })
    }

    function eM(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: T.f,
                title: r("steps.theme.heading")
            }), (0, t.jsx)("div", {
                className: "grid grid-cols-3 gap-3",
                children: F.map((e, a) => {
                    let s = 1 === a;
                    return (0, t.jsx)("div", {
                        className: "relative",
                        children: (0, t.jsxs)("div", {
                            className: (0, P.c)("relative overflow-hidden rounded-lg border transition-all", s ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : "opacity-70"),
                            children: [(0, t.jsx)("div", {
                                className: (0, P.c)("h-16 bg-gradient-to-br sm:h-20", e.gradient)
                            }), (0, t.jsxs)("div", {
                                className: "flex items-center justify-center gap-1 truncate bg-card px-2 py-1.5 text-center text-2xs font-medium",
                                children: [e.name, s && (0, t.jsx)("span", {
                                    className: "rounded-full bg-primary/10 px-1.5 text-2xs text-primary",
                                    children: r("recommended")
                                })]
                            }), s && (0, t.jsx)("div", {
                                className: "absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow",
                                children: (0, t.jsx)(h.f, {
                                    className: "h-3 w-3"
                                })
                            })]
                        })
                    }, e.name)
                })
            }), (0, t.jsxs)("div", {
                className: "mt-4 flex items-center gap-2 text-2xs text-muted-foreground",
                children: [(0, t.jsx)("span", {
                    className: "h-4 w-4 rounded-full bg-rose-300"
                }), (0, t.jsx)("span", {
                    className: "h-4 w-4 rounded-full bg-amber-200"
                }), (0, t.jsx)("span", {
                    className: "h-4 w-4 rounded-full bg-emerald-200"
                }), (0, t.jsx)("span", {
                    className: "ml-1",
                    children: r("fineTune")
                })]
            })]
        })
    }

    function e$(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: m.f,
                title: r("steps.events.heading")
            }), (0, t.jsxs)("div", {
                className: "space-y-2.5",
                children: [G.map((e, s) => (0, t.jsxs)(l.f.div, {
                    initial: !a && {
                        opacity: 0,
                        x: -16
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    transition: {
                        delay: a ? 0 : .25 + .55 * s,
                        duration: .4
                    },
                    className: "flex items-center gap-3 rounded-lg border bg-background p-3",
                    children: [(0, t.jsx)("div", {
                        className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary",
                        children: (0, t.jsx)(m.f, {
                            className: "h-4 w-4"
                        })
                    }), (0, t.jsxs)("div", {
                        className: "min-w-0 flex-1",
                        children: [(0, t.jsx)("div", {
                            className: "text-sm font-medium",
                            children: e.name
                        }), (0, t.jsxs)("div", {
                            className: "flex items-center gap-1 text-2xs text-muted-foreground",
                            children: [(0, t.jsx)(k.f, {
                                className: "h-3 w-3"
                            }), " ", e.venue]
                        })]
                    }), (0, t.jsx)("div", {
                        className: "shrink-0 text-xs font-medium text-gold",
                        children: e.date
                    })]
                }, e.name)), (0, t.jsx)(l.f.div, {
                    initial: !a && {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        delay: 2 * !a
                    },
                    className: "rounded-lg border border-dashed p-2.5 text-center text-xs text-muted-foreground",
                    children: r("addEvent")
                })]
            })]
        })
    }

    function eS(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: u.f,
                title: r("steps.photos.heading")
            }), (0, t.jsx)("div", {
                className: "grid grid-cols-3 gap-2",
                children: B.map((e, s) => (0, t.jsx)(l.f.div, {
                    initial: !a && {
                        opacity: 0,
                        scale: .85
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    transition: {
                        delay: a ? 0 : .15 + .28 * s,
                        duration: .35
                    },
                    className: "aspect-square overflow-hidden rounded-lg border bg-muted",
                    children: (0, t.jsx)("img", {
                        src: z(e),
                        alt: "",
                        loading: "lazy",
                        className: "h-full w-full object-cover"
                    })
                }, e))
            })]
        })
    }

    function eT(e) {
        let {
            reduce: i
        } = e, n = (0, s.r)("marketingExtra.watchDemo"), [d, c] = (0, a.useState)(i);
        return (0, a.useEffect)(() => {
            if (i) return;
            let e = setTimeout(() => c(!0), 1100);
            return () => clearTimeout(e)
        }, [i]), (0, t.jsxs)("div", {
            children: [(0, t.jsxs)("div", {
                className: "mb-4 flex items-center gap-2",
                children: [(0, t.jsx)("div", {
                    className: "flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary",
                    children: (0, t.jsx)(p.f, {
                        className: "h-4 w-4"
                    })
                }), (0, t.jsx)("span", {
                    className: "text-sm font-semibold",
                    children: n("steps.video.heading")
                }), (0, t.jsx)("span", {
                    className: "rounded-full bg-gold px-2 py-0.5 text-2xs font-semibold text-gold-foreground",
                    children: n("premium")
                })]
            }), (0, t.jsxs)("div", {
                className: "mb-4 inline-flex rounded-lg border p-1 text-xs",
                children: [(0, t.jsxs)("span", {
                    className: "flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground",
                    children: [(0, t.jsx)(p.f, {
                        className: "h-3.5 w-3.5"
                    }), " ", n("videoModeUpload")]
                }), (0, t.jsxs)("span", {
                    className: "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-muted-foreground",
                    children: [(0, t.jsx)(R.f, {
                        className: "h-3.5 w-3.5"
                    }), " ", n("videoModeGenerate")]
                })]
            }), (0, t.jsx)("div", {
                className: "rounded-lg border bg-background p-3",
                children: (0, t.jsx)(r.f, {
                    mode: "wait",
                    children: d ? (0, t.jsxs)(l.f.div, {
                        initial: !i && {
                            opacity: 0,
                            scale: .96
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        className: "space-y-2",
                        children: [(0, t.jsxs)("div", {
                            className: "relative aspect-video overflow-hidden rounded-md bg-neutral-900",
                            children: [(0, t.jsx)("img", {
                                src: z(W, 480),
                                alt: "",
                                loading: "lazy",
                                className: "h-full w-full object-cover opacity-80"
                            }), (0, t.jsx)("div", {
                                className: "absolute inset-0 flex items-center justify-center",
                                children: (0, t.jsx)("span", {
                                    className: "flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg",
                                    children: (0, t.jsx)(L.f, {
                                        className: "h-5 w-5 translate-x-0.5 fill-current"
                                    })
                                })
                            })]
                        }), (0, t.jsxs)("p", {
                            className: "flex items-center gap-1.5 text-2xs text-muted-foreground",
                            children: [(0, t.jsx)(h.f, {
                                className: "h-3.5 w-3.5 text-success"
                            }), " ", n("videoReady")]
                        })]
                    }, "ready") : (0, t.jsxs)(l.f.div, {
                        exit: i ? void 0 : {
                            opacity: 0
                        },
                        className: "flex aspect-video flex-col items-center justify-center gap-2 rounded-md border border-dashed text-muted-foreground",
                        children: [(0, t.jsx)(p.f, {
                            className: "h-6 w-6"
                        }), (0, t.jsx)("span", {
                            className: "text-2xs",
                            children: n("videoUploadHint")
                        })]
                    }, "uploading")
                })
            })]
        })
    }

    function eE(e) {
        let {
            reduce: r
        } = e, l = (0, s.r)("marketingExtra.watchDemo"), [i, n] = (0, a.useState)(r);
        return (0, a.useEffect)(() => {
            if (r) return;
            let e = setTimeout(() => n(!0), 1200);
            return () => clearTimeout(e)
        }, [r]), (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: S.f,
                title: l("steps.music.heading")
            }), (0, t.jsx)("div", {
                className: "mb-3 flex flex-wrap gap-1.5",
                children: O.map((e, a) => (0, t.jsx)("span", {
                    className: (0, P.c)("rounded-full border px-2.5 py-0.5 text-2xs font-medium", 0 === a ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"),
                    children: e
                }, e))
            }), (0, t.jsx)("div", {
                className: "space-y-2",
                children: K.map((e, a) => {
                    let s = i && 0 === a;
                    return (0, t.jsxs)("div", {
                        className: (0, P.c)("flex items-center gap-2.5 rounded-lg border bg-background p-2.5 transition-colors", s ? "border-primary/60 bg-primary/5" : ""),
                        children: [(0, t.jsx)("span", {
                            className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-muted-foreground",
                            children: (0, t.jsx)(L.f, {
                                className: "h-3.5 w-3.5 fill-current"
                            })
                        }), (0, t.jsxs)("div", {
                            className: "min-w-0 flex-1",
                            children: [(0, t.jsx)("div", {
                                className: "truncate text-sm font-medium",
                                children: e.name
                            }), (0, t.jsx)("div", {
                                className: "truncate text-2xs text-muted-foreground",
                                children: e.group
                            })]
                        }), (0, t.jsx)("span", {
                            className: (0, P.c)("flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium", s ? "text-primary" : "bg-muted text-foreground"),
                            children: s ? (0, t.jsxs)(t.Fragment, {
                                children: [(0, t.jsx)(h.f, {
                                    className: "h-3.5 w-3.5"
                                }), " ", l("using")]
                            }) : l("use")
                        })]
                    }, e.name)
                })
            })]
        })
    }

    function eC(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo"), l = "We met one monsoon evening in Jaipur, over cutting chai and a shared umbrella…", i = eG(l, a, 300), n = i.length > 0 && i.length < l.length;
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: c.f,
                title: r("steps.story.heading")
            }), (0, t.jsx)("div", {
                className: "mb-1 text-2xs font-medium text-muted-foreground",
                children: r("storyLabel")
            }), (0, t.jsxs)("div", {
                className: (0, P.c)("min-h-[130px] rounded-md border bg-background px-3 py-2.5 text-sm leading-relaxed transition-colors", n ? "border-primary ring-1 ring-primary/30" : ""),
                children: [(0, t.jsx)("span", {
                    className: "font-serif italic text-foreground-soft",
                    children: i || " "
                }), n && (0, t.jsx)("span", {
                    className: "ml-0.5 inline-block h-4 w-px animate-pulse bg-primary align-middle"
                })]
            })]
        })
    }

    function eL(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo"), l = eG(V, a, 400), i = l.length > 0 && l.length < V.length;
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: x.f,
                title: r("steps.hashtag.heading")
            }), (0, t.jsx)("div", {
                className: "mb-1 text-2xs font-medium text-muted-foreground",
                children: r("hashtagLabel")
            }), (0, t.jsxs)("div", {
                className: (0, P.c)("flex items-center rounded-md border bg-background px-3 py-2.5 text-base font-semibold text-primary transition-colors", i ? "border-primary ring-1 ring-primary/30" : ""),
                children: [(0, t.jsx)("span", {
                    children: l || " "
                }), i && (0, t.jsx)("span", {
                    className: "ml-0.5 inline-block h-4 w-px animate-pulse bg-primary align-middle"
                })]
            }), (0, t.jsxs)("div", {
                className: "mt-3 flex flex-wrap items-center gap-1.5",
                children: [(0, t.jsx)("span", {
                    className: "text-2xs text-muted-foreground",
                    children: r("suggested")
                }), U.map(e => (0, t.jsx)("span", {
                    className: "rounded-full border border-dashed px-2.5 py-0.5 text-2xs font-medium text-muted-foreground",
                    children: e
                }, e))]
            })]
        })
    }

    function eA(e) {
        let {
            reduce: r
        } = e, l = (0, s.r)("marketingExtra.watchDemo"), [i, c] = (0, a.useState)(!r);
        return (0, a.useEffect)(() => {
            if (r) return;
            let e = setTimeout(() => c(!1), 1400);
            return () => clearTimeout(e)
        }, [r]), (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: v.f,
                title: l("steps.sections.heading")
            }), (0, t.jsx)("div", {
                className: "space-y-2",
                children: X.map((e, a) => {
                    let s = l(`sections.${e}`),
                        r = e !== Y || i,
                        c = e === Y;
                    return (0, t.jsxs)("div", {
                        className: (0, P.c)("flex items-center gap-2 rounded-lg border bg-background px-3 py-2", c && !r ? "border-primary/40" : ""),
                        children: [(0, t.jsx)("span", {
                            className: "min-w-0 flex-1 truncate text-sm",
                            children: s
                        }), (0, t.jsx)(d.f, {
                            className: (0, P.c)("h-4 w-4", 0 === a ? "text-muted-foreground opacity-30" : "text-muted-foreground")
                        }), (0, t.jsx)(n.f, {
                            className: (0, P.c)("h-4 w-4", a === X.length - 1 ? "text-muted-foreground opacity-30" : "text-muted-foreground")
                        }), (0, t.jsx)("span", {
                            className: (0, P.c)("relative h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors", r ? "bg-primary" : "bg-muted-foreground/30"),
                            children: (0, t.jsx)("span", {
                                className: (0, P.c)("block h-4 w-4 rounded-full bg-white shadow transition-transform", r ? "translate-x-4" : "translate-x-0")
                            })
                        })]
                    }, e)
                })
            })]
        })
    }

    function eI(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: R.f,
                title: r("steps.motion.heading")
            }), (0, t.jsx)("div", {
                className: "mb-1 text-2xs font-medium text-muted-foreground",
                children: r("motionIntensity")
            }), (0, t.jsx)("div", {
                className: "grid grid-cols-3 gap-2",
                children: Z.map((e, s) => {
                    let i = 2 === s;
                    return (0, t.jsxs)("div", {
                        className: (0, P.c)("flex flex-col items-center gap-1.5 rounded-lg border bg-background py-3 transition-all", i ? "border-primary ring-1 ring-primary/30" : "opacity-70"),
                        children: [(0, t.jsx)("div", {
                            className: "flex h-6 items-end gap-0.5",
                            children: [0, 1, 2].map(e => (0, t.jsx)(l.f.span, {
                                className: "w-1 rounded-full bg-primary",
                                style: {
                                    height: 6 + s * e * 4 + 4
                                },
                                animate: a || !i ? void 0 : {
                                    scaleY: [1, 1.6, 1]
                                },
                                transition: {
                                    repeat: 1 / 0,
                                    duration: .9,
                                    delay: .15 * e
                                }
                            }, e))
                        }), (0, t.jsx)("span", {
                            className: "text-2xs font-medium",
                            children: r(`motionLevel.${e}`)
                        })]
                    }, e)
                })
            }), (0, t.jsxs)("div", {
                className: "mt-4 flex items-center justify-between gap-4 rounded-lg border bg-background p-3",
                children: [(0, t.jsx)("span", {
                    className: "text-xs font-medium",
                    children: r("reducedMotion")
                }), (0, t.jsx)("span", {
                    className: "relative h-5 w-9 shrink-0 rounded-full bg-primary p-0.5",
                    children: (0, t.jsx)("span", {
                        className: "block h-4 w-4 translate-x-4 rounded-full bg-white shadow"
                    })
                })]
            })]
        })
    }

    function eR(e) {
        let {
            reduce: a
        } = e, r = (0, s.r)("marketingExtra.watchDemo");
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: N.f,
                title: r("steps.rsvp.heading")
            }), (0, t.jsxs)("div", {
                className: "space-y-2",
                children: [(0, t.jsx)(eq, {
                    label: r("rsvpEnable"),
                    on: !0,
                    reduce: a,
                    delay: 0,
                    strong: !0
                }), [{
                    key: "rsvpPlusOnes",
                    delay: 500
                }, {
                    key: "rsvpMeal",
                    delay: 1100
                }, {
                    key: "rsvpReminders",
                    delay: 1700
                }].map(e => (0, t.jsx)(eq, {
                    label: r(e.key),
                    on: !0,
                    reduce: a,
                    delay: e.delay
                }, e.key))]
            })]
        })
    }

    function eq(e) {
        let {
            label: s,
            on: r,
            reduce: l,
            delay: i,
            strong: n
        } = e, [d, c] = (0, a.useState)(!!l && r);
        return (0, a.useEffect)(() => {
            if (l) return;
            let e = setTimeout(() => c(r), i);
            return () => clearTimeout(e)
        }, [r, l, i]), (0, t.jsxs)("div", {
            className: (0, P.c)("flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2.5", n && "border-primary/40"),
            children: [(0, t.jsx)("span", {
                className: (0, P.c)("text-sm", n && "font-medium"),
                children: s
            }), (0, t.jsx)("span", {
                className: (0, P.c)("relative h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors", d ? "bg-primary" : "bg-muted-foreground/30"),
                children: (0, t.jsx)("span", {
                    className: (0, P.c)("block h-4 w-4 rounded-full bg-white shadow transition-transform", d ? "translate-x-4" : "translate-x-0")
                })
            })]
        })
    }
    let eD = ["visPublic", "visUnlisted", "visPassword", "visPrivate"];

    function eP(e) {
        let {
            reduce: i,
            published: n
        } = e, d = (0, s.r)("marketingExtra.watchDemo"), [c, o] = (0, a.useState)(i);
        return (0, a.useEffect)(() => {
            if (i) return;
            let e = setTimeout(() => o(!0), 900);
            return () => clearTimeout(e)
        }, [i]), (0, t.jsxs)("div", {
            children: [(0, t.jsx)(eH, {
                icon: I.f,
                title: d("steps.settings.heading")
            }), (0, t.jsxs)("div", {
                className: "space-y-4",
                children: [(0, t.jsxs)("div", {
                    children: [(0, t.jsx)("div", {
                        className: "mb-1 text-2xs font-medium text-muted-foreground",
                        children: d("customLink")
                    }), (0, t.jsxs)("div", {
                        className: (0, P.c)("flex items-center justify-between rounded-md border bg-background px-3 py-2 text-sm transition-colors", c ? "border-success/50" : ""),
                        children: [(0, t.jsxs)("span", {
                            className: "truncate",
                            children: ["weddingcard.app/", (0, t.jsx)("span", {
                                className: "font-medium",
                                children: "aarav-and-isha"
                            })]
                        }), c && (0, t.jsxs)("span", {
                            className: "flex shrink-0 items-center gap-1 text-xs font-medium text-success",
                            children: [(0, t.jsx)(h.f, {
                                className: "h-3.5 w-3.5"
                            }), " ", d("available")]
                        })]
                    })]
                }), (0, t.jsxs)("div", {
                    children: [(0, t.jsx)("div", {
                        className: "mb-1 text-2xs font-medium text-muted-foreground",
                        children: d("visibility")
                    }), (0, t.jsx)("div", {
                        className: "grid grid-cols-4 gap-1.5",
                        children: eD.map((e, a) => (0, t.jsxs)("span", {
                            className: (0, P.c)("flex items-center justify-center gap-1 rounded-md border px-1.5 py-1.5 text-2xs font-medium", 0 === a ? "border-primary bg-primary/10 text-primary" : "text-muted-foreground"),
                            children: ["visPassword" === e && (0, t.jsx)(w.f, {
                                className: "h-3 w-3"
                            }), d(e)]
                        }, e))
                    })]
                }), (0, t.jsx)(r.f, {
                    children: n && (0, t.jsxs)(l.f.div, {
                        initial: !i && {
                            opacity: 0,
                            y: 8
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        className: "flex flex-wrap items-center gap-2 rounded-md bg-success-bg px-3 py-2.5",
                        children: [(0, t.jsxs)("span", {
                            className: "flex items-center gap-1 text-xs font-medium text-success",
                            children: [(0, t.jsx)(h.f, {
                                className: "h-3.5 w-3.5"
                            }), " ", d("publishedExclaim")]
                        }), (0, t.jsx)(ez, {
                            icon: M.f,
                            label: "WhatsApp",
                            tone: "green"
                        }), (0, t.jsx)(ez, {
                            icon: y.f,
                            label: "Instagram",
                            tone: "pink"
                        }), (0, t.jsx)(ez, {
                            icon: b.f,
                            label: d("qrCode"),
                            tone: "muted"
                        })]
                    })
                })]
            })]
        })
    }

    function ez(e) {
        let {
            icon: a,
            label: s,
            tone: r
        } = e;
        return (0, t.jsxs)("span", {
            className: (0, P.c)("flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium", {
                green: "bg-success-bg text-success",
                pink: "bg-primary-soft text-primary",
                muted: "bg-muted text-muted-foreground"
            }[r]),
            children: [(0, t.jsx)(a, {
                className: "h-3.5 w-3.5"
            }), " ", s]
        })
    }
    let eW = {
        names: !1,
        countdown: !1,
        events: !1,
        photos: !1,
        video: !1,
        music: !1,
        story: !1,
        hashtag: !1,
        motion: !1,
        rsvp: !1
    };

    function eB(e) {
        let {
            show: i,
            atTop: n,
            scrollKey: d,
            published: c,
            reduce: o
        } = e, m = (0, s.r)("marketingExtra.watchDemo"), u = (0, a.useRef)(null), {
            names: p,
            events: x,
            photos: g,
            video: y,
            music: v,
            story: j,
            hashtag: b,
            countdown: w,
            motion: N,
            rsvp: k
        } = i;
        return (0, a.useEffect)(() => {
            let e = u.current;
            e && e.scrollTo({
                top: n ? 0 : e.scrollHeight,
                behavior: o ? "auto" : "smooth"
            })
        }, [d, n, o]), (0, t.jsxs)("div", {
            className: "relative aspect-[9/19] w-full rounded-[2.8rem] border-[8px] border-neutral-900 bg-neutral-900 shadow-xl",
            children: [(0, t.jsxs)("div", {
                className: "absolute left-1/2 top-[6px] z-20 flex h-[20px] w-[76px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-2 shadow-sm pointer-events-none",
                children: [(0, t.jsx)("div", {
                    className: "h-[8px] w-[8px] rounded-full bg-neutral-900 border border-neutral-800/80"
                }), (0, t.jsx)("div", {
                    className: "h-[6px] w-[6px] rounded-full bg-neutral-900/60"
                })]
            }), (0, t.jsx)(r.f, {
                children: v && (0, t.jsx)(l.f.div, {
                    initial: !o && {
                        opacity: 0,
                        scale: .6
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: "absolute right-3 top-12 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-rose-700 shadow-md",
                    children: (0, t.jsx)(q.f, {
                        className: "h-4 w-4"
                    })
                })
            }), (0, t.jsxs)("div", {
                ref: u,
                className: "pointer-events-none h-full overflow-hidden select-none rounded-[2.35rem] bg-white [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                children: [(0, t.jsxs)("div", {
                    className: "relative h-44",
                    children: [(0, t.jsx)("img", {
                        src: z(W, 640),
                        alt: "",
                        loading: "lazy",
                        className: "h-full w-full object-cover"
                    }), (0, t.jsx)("div", {
                        className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                    }), (0, t.jsx)(r.f, {
                        children: y && (0, t.jsxs)(l.f.div, {
                            initial: !o && {
                                opacity: 0,
                                scale: .8
                            },
                            animate: {
                                opacity: 1,
                                scale: 1
                            },
                            className: "absolute left-1/2 top-[38%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-2xs font-medium text-neutral-900 shadow-lg",
                            children: [(0, t.jsx)(L.f, {
                                className: "h-3.5 w-3.5 translate-x-px fill-current"
                            }), m("playVideo")]
                        })
                    }), (0, t.jsx)("div", {
                        className: "absolute inset-x-0 bottom-0 p-4 text-center text-white",
                        children: (0, t.jsx)(r.f, {
                            mode: "wait",
                            children: p ? (0, t.jsxs)(l.f.div, {
                                initial: !o && {
                                    opacity: 0,
                                    y: 8
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                children: [(0, t.jsx)("div", {
                                    className: "text-2xs uppercase tracking-widest opacity-90 font-medium",
                                    children: m("gettingMarried")
                                }), (0, t.jsxs)("div", {
                                    className: "mt-1 font-serif text-2xl leading-tight",
                                    children: ["Aarav ", (0, t.jsx)("span", {
                                        className: "text-rose-200",
                                        children: "&"
                                    }), " Isha"]
                                }), (0, t.jsx)("div", {
                                    className: "mt-1 text-xs opacity-90",
                                    children: "12 December 2027"
                                })]
                            }, "names") : (0, t.jsxs)(l.f.div, {
                                initial: !1,
                                exit: {
                                    opacity: 0
                                },
                                className: "space-y-2",
                                children: [(0, t.jsx)("div", {
                                    className: "mx-auto h-2.5 w-24 rounded bg-white/50"
                                }), (0, t.jsx)("div", {
                                    className: "mx-auto h-2 w-16 rounded bg-white/40"
                                })]
                            }, "placeholder")
                        })
                    })]
                }), (0, t.jsxs)("div", {
                    className: "relative space-y-4 p-4",
                    children: [(0, t.jsx)(r.f, {
                        children: N && !o && (0, t.jsx)(l.f.div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            className: "pointer-events-none absolute inset-0 overflow-hidden",
                            "aria-hidden": "true",
                            children: [0, 1, 2, 3].map(e => (0, t.jsx)(l.f.span, {
                                className: "absolute h-1.5 w-1.5 rounded-full bg-rose-300/70",
                                style: {
                                    left: `${12+24*e}%`,
                                    top: "-6%"
                                },
                                animate: {
                                    y: ["0%", "1200%"],
                                    opacity: [0, 1, 0]
                                },
                                transition: {
                                    repeat: 1 / 0,
                                    duration: 4 + e,
                                    delay: .7 * e,
                                    ease: "easeIn"
                                }
                            }, e))
                        })
                    }), (0, t.jsx)(r.f, {
                        children: w && (0, t.jsx)(l.f.div, {
                            initial: !o && {
                                opacity: 0,
                                height: 0
                            },
                            animate: {
                                opacity: 1,
                                height: "auto"
                            },
                            exit: {
                                opacity: 0,
                                height: 0
                            },
                            className: "overflow-hidden",
                            children: (0, t.jsx)("div", {
                                className: "flex justify-center gap-2",
                                children: ["120", "06", "32"].map((e, a) => (0, t.jsxs)("div", {
                                    className: "flex h-11 w-11 flex-col items-center justify-center rounded-lg bg-rose-50 text-rose-700",
                                    children: [(0, t.jsx)("span", {
                                        className: "text-sm font-semibold tabular-nums",
                                        children: e
                                    }), (0, t.jsx)("span", {
                                        className: "text-[8px] uppercase tracking-wide text-rose-700/60",
                                        children: ["days", "hrs", "min"][a]
                                    })]
                                }, a))
                            })
                        })
                    }), (0, t.jsx)(r.f, {
                        children: j && (0, t.jsx)(l.f.p, {
                            initial: !o && {
                                opacity: 0,
                                height: 0
                            },
                            animate: {
                                opacity: 1,
                                height: "auto"
                            },
                            exit: {
                                opacity: 0,
                                height: 0
                            },
                            className: "overflow-hidden text-center font-serif text-ui italic leading-relaxed text-neutral-600",
                            children: "We met one monsoon evening in Jaipur, over cutting chai and a shared umbrella."
                        })
                    }), (0, t.jsx)(r.f, {
                        children: x && (0, t.jsxs)(l.f.div, {
                            initial: !o && {
                                opacity: 0,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "space-y-2",
                            children: [(0, t.jsx)(eF, {
                                children: m("theCelebrations")
                            }), G.map(e => (0, t.jsxs)("div", {
                                className: "flex items-center justify-between rounded-lg border border-neutral-100 bg-rose-50/50 px-3 py-2",
                                children: [(0, t.jsxs)("div", {
                                    children: [(0, t.jsx)("div", {
                                        className: "text-xs font-medium text-neutral-800",
                                        children: e.name
                                    }), (0, t.jsx)("div", {
                                        className: "text-2xs text-neutral-500",
                                        children: e.venue
                                    })]
                                }), (0, t.jsx)("div", {
                                    className: "text-2xs font-semibold text-rose-700",
                                    children: e.date
                                })]
                            }, e.name))]
                        })
                    }), (0, t.jsx)(r.f, {
                        children: g && (0, t.jsxs)(l.f.div, {
                            initial: !o && {
                                opacity: 0,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            children: [(0, t.jsx)(eF, {
                                children: m("ourGallery")
                            }), (0, t.jsx)("div", {
                                className: "mt-2 grid grid-cols-3 gap-1.5",
                                children: B.slice(0, 6).map(e => (0, t.jsx)("img", {
                                    src: z(e, 200),
                                    alt: "",
                                    loading: "lazy",
                                    className: "aspect-square w-full rounded-md object-cover"
                                }, e))
                            })]
                        })
                    }), (0, t.jsx)(r.f, {
                        children: b && (0, t.jsx)(l.f.div, {
                            initial: !o && {
                                opacity: 0,
                                y: 8
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "flex justify-center",
                            children: (0, t.jsx)("span", {
                                className: "rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700",
                                children: V
                            })
                        })
                    }), (0, t.jsx)(r.f, {
                        children: k && (0, t.jsxs)(l.f.div, {
                            initial: !o && {
                                opacity: 0,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "space-y-2",
                            children: [(0, t.jsx)(eF, {
                                children: m("rsvpNow")
                            }), (0, t.jsxs)("button", {
                                type: "button",
                                tabIndex: -1,
                                className: "flex w-full items-center justify-center gap-1.5 rounded-lg bg-rose-700 py-2 text-xs font-medium text-white",
                                children: [(0, t.jsx)(f.f, {
                                    className: "h-3.5 w-3.5"
                                }), " ", m("rsvpNow")]
                            })]
                        })
                    }), (0, t.jsx)(r.f, {
                        children: c && (0, t.jsx)(l.f.div, {
                            initial: !o && {
                                opacity: 0,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "space-y-3 border-t border-neutral-100 pt-3",
                            children: (0, t.jsxs)("div", {
                                className: "flex items-center justify-center gap-1.5 rounded-full bg-green-100 py-1.5 text-2xs font-medium text-green-700",
                                children: [(0, t.jsx)(h.f, {
                                    className: "h-3.5 w-3.5"
                                }), " ", m("publishedLive")]
                            })
                        })
                    })]
                })]
            })]
        })
    }

    function eH(e) {
        let {
            icon: a,
            title: s
        } = e;
        return (0, t.jsxs)("div", {
            className: "mb-4 flex items-center gap-2",
            children: [(0, t.jsx)("div", {
                className: "flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary",
                children: (0, t.jsx)(a, {
                    className: "h-4 w-4"
                })
            }), (0, t.jsx)("span", {
                className: "text-sm font-semibold",
                children: s
            })]
        })
    }

    function eF(e) {
        let {
            children: a
        } = e;
        return (0, t.jsx)("div", {
            className: "text-center text-2xs font-semibold uppercase tracking-widest text-rose-700/70",
            children: a
        })
    }

    function eG(e, t, s) {
        let [r, l] = (0, a.useState)(0);
        return (0, a.useEffect)(() => {
            if (t) return void l(e.length);
            l(0);
            let a = 0,
                r = 0,
                i = setTimeout(() => {
                    r = window.setInterval(() => {
                        l(a += 1), a >= e.length && window.clearInterval(r)
                    }, 55)
                }, s);
            return () => {
                clearTimeout(i), window.clearInterval(r)
            }
        }, [e, t, s]), e.slice(0, r)
    }
    e.s(["WatchDemo", 0, function(e) {
        var n;
        let d, {
                title: c,
                subtitle: o,
                eyebrow: m,
                guided: u = null
            } = e,
            p = (0, s.r)("marketingExtra.watchDemo"),
            x = (0, i.f)(),
            [f, g] = (0, a.useState)(u ? "guided" : "manual"),
            y = J.map(e => ({ ...e,
                nav: p(`steps.${e.key}.nav`),
                label: p(`steps.${e.key}.label`),
                caption: p(`steps.${e.key}.caption`)
            })),
            [v, j] = (0, a.useState)(!0),
            {
                step: b,
                progress: w,
                goTo: N
            } = et(ee, v && "manual" === f),
            [k, _] = (0, a.useState)(!1),
            M = e => {
                g(e), j(!0), N(0)
            },
            $ = u && (0, t.jsx)(er, {
                children: (0, t.jsx)(el, {
                    mode: f,
                    onChange: M,
                    copy: u
                })
            });
        (0, a.useEffect)(() => {
            if ("settings" !== J[b].key) return void _(!1);
            if (x) return void _(!0);
            let e = setTimeout(() => _(!0), 2800);
            return () => clearTimeout(e)
        }, [b, x]);
        let S = y[b],
            T = "settings" === S.key,
            E = (0, t.jsx)(ea, {
                title: c,
                subtitle: o,
                eyebrow: m
            });
        return u && "guided" === f ? (0, t.jsx)("section", {
            id: "tour",
            className: "relative isolate scroll-mt-20 overflow-hidden bg-secondary/30 py-20 md:py-28",
            children: (0, t.jsxs)("div", {
                className: "container",
                children: [E, (0, t.jsx)(ef, {
                    copy: u,
                    modeToggle: (0, t.jsx)(el, {
                        mode: f,
                        onChange: M,
                        copy: u
                    })
                })]
            })
        }) : (0, t.jsx)("section", {
            id: "tour",
            className: "relative isolate scroll-mt-20 overflow-hidden bg-secondary/30 py-20 md:py-28",
            children: (0, t.jsxs)("div", {
                className: "container",
                children: [E, (0, t.jsxs)("div", {
                    className: "mx-auto mt-14 grid max-w-5xl items-center gap-8 lg:grid-cols-[1fr_290px]",
                    children: [(0, t.jsxs)("div", {
                        className: "overflow-hidden rounded-md border bg-card shadow-xl",
                        children: [(0, t.jsx)(es, {
                            published: k,
                            highlight: T,
                            reduce: !!x
                        }), $, (0, t.jsxs)("div", {
                            className: "flex",
                            children: [(0, t.jsx)("nav", {
                                className: "w-[4.5rem] shrink-0 space-y-1 border-r bg-muted/20 p-2 sm:w-36",
                                children: y.map((e, a) => {
                                    let s = e.icon,
                                        r = a === b,
                                        l = a < b;
                                    return (0, t.jsxs)("button", {
                                        type: "button",
                                        onClick: () => N(a),
                                        "aria-current": r,
                                        className: (0, P.c)("flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium transition-colors sm:px-3", r ? "bg-background text-foreground shadow-sm" : l ? "text-primary hover:bg-background/60" : "text-muted-foreground hover:bg-background/60"),
                                        children: [(0, t.jsx)("span", {
                                            className: "shrink-0",
                                            children: l ? (0, t.jsx)(h.f, {
                                                className: "h-4 w-4"
                                            }) : (0, t.jsx)(s, {
                                                className: "h-4 w-4"
                                            })
                                        }), (0, t.jsx)("span", {
                                            className: "hidden truncate sm:inline",
                                            children: e.nav
                                        })]
                                    }, e.key)
                                })
                            }), (0, t.jsxs)("div", {
                                className: "min-w-0 flex-1",
                                children: [(0, t.jsx)("div", {
                                    className: "h-1 w-full bg-muted",
                                    children: (0, t.jsx)("div", {
                                        className: "h-full rounded-r-full bg-primary",
                                        style: {
                                            width: `${100*w}%`,
                                            transition: "width 60ms linear"
                                        }
                                    })
                                }), (0, t.jsx)("div", {
                                    className: "pointer-events-none min-h-[320px] select-none px-4 py-5 sm:px-5 sm:py-6",
                                    children: (0, t.jsx)(r.f, {
                                        mode: "wait",
                                        children: (0, t.jsxs)(l.f.div, {
                                            initial: !x && {
                                                opacity: 0,
                                                y: 12
                                            },
                                            animate: {
                                                opacity: 1,
                                                y: 0
                                            },
                                            exit: x ? void 0 : {
                                                opacity: 0,
                                                y: -12
                                            },
                                            transition: {
                                                duration: .35,
                                                ease: [.22, 1, .36, 1]
                                            },
                                            children: ["couple" === S.key && (0, t.jsx)(eN, {
                                                reduce: !!x
                                            }), "layout" === S.key && (0, t.jsx)(e_, {
                                                reduce: !!x
                                            }), "theme" === S.key && (0, t.jsx)(eM, {
                                                reduce: !!x
                                            }), "events" === S.key && (0, t.jsx)(e$, {
                                                reduce: !!x
                                            }), "photos" === S.key && (0, t.jsx)(eS, {
                                                reduce: !!x
                                            }), "video" === S.key && (0, t.jsx)(eT, {
                                                reduce: !!x
                                            }), "music" === S.key && (0, t.jsx)(eE, {
                                                reduce: !!x
                                            }), "story" === S.key && (0, t.jsx)(eC, {
                                                reduce: !!x
                                            }), "hashtag" === S.key && (0, t.jsx)(eL, {
                                                reduce: !!x
                                            }), "sections" === S.key && (0, t.jsx)(eA, {
                                                reduce: !!x
                                            }), "motion" === S.key && (0, t.jsx)(eI, {
                                                reduce: !!x
                                            }), "rsvp" === S.key && (0, t.jsx)(eR, {
                                                reduce: !!x
                                            }), "settings" === S.key && (0, t.jsx)(eP, {
                                                reduce: !!x,
                                                published: k
                                            })]
                                        }, S.key)
                                    })
                                })]
                            })]
                        }), (0, t.jsx)(ei, {
                            playing: v,
                            onTogglePlaying: () => j(e => !e),
                            captionKey: S.key,
                            lead: p("stepCaption", {
                                n: b + 1,
                                label: S.label
                            }),
                            caption: S.caption,
                            reduce: !!x
                        })]
                    }), (0, t.jsx)(en, {
                        show: {
                            names: d = (n = b) >= Q("couple"),
                            countdown: d && n < Q("sections"),
                            events: n >= Q("events"),
                            photos: n >= Q("photos"),
                            video: n >= Q("video"),
                            music: n >= Q("music"),
                            story: n >= Q("story"),
                            hashtag: n >= Q("hashtag"),
                            motion: n >= Q("motion"),
                            rsvp: n >= Q("rsvp")
                        },
                        atTop: b <= Q("theme"),
                        scrollKey: b,
                        published: k,
                        reduce: !!x
                    })]
                })]
            })
        })
    }], 647999)
}, 329026, e => {
    "use strict";
    var t = e.i(729176),
        a = e.i(244835),
        s = e.i(74580);
    let r = (0, s.f)("CakeSlice", [
        ["circle", {
            cx: "9",
            cy: "7",
            r: "2",
            key: "1305pl"
        }],
        ["path", {
            d: "M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6",
            key: "xle13f"
        }],
        ["path", {
            d: "M16 13H3",
            key: "1wpj08"
        }],
        ["path", {
            d: "M16 17H3",
            key: "3lvfcd"
        }]
    ]);
    var l = e.i(412589),
        i = e.i(882746);
    let n = (0, s.f)("Coffee", [
        ["path", {
            d: "M10 2v2",
            key: "7u0qdc"
        }],
        ["path", {
            d: "M14 2v2",
            key: "6buw04"
        }],
        ["path", {
            d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
            key: "pwadti"
        }],
        ["path", {
            d: "M6 2v2",
            key: "colzsn"
        }]
    ]);
    var d = e.i(492069),
        c = e.i(504680);
    let o = (0, s.f)("Headphones", [
        ["path", {
            d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
            key: "1xhozi"
        }]
    ]);
    var m = e.i(235368),
        u = e.i(636210),
        h = e.i(841354),
        p = e.i(348892),
        x = e.i(679543),
        f = e.i(23204),
        g = e.i(289311),
        y = e.i(314603),
        v = e.i(6859),
        j = e.i(310245),
        b = e.i(195387),
        w = e.i(161060),
        N = e.i(815839),
        k = e.i(133209);
    let _ = (0, s.f)("Sticker", [
            ["path", {
                d: "M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z",
                key: "1wis1t"
            }],
            ["path", {
                d: "M14 3v4a2 2 0 0 0 2 2h4",
                key: "36rjfy"
            }],
            ["path", {
                d: "M8 13h.01",
                key: "1sbv64"
            }],
            ["path", {
                d: "M16 13h.01",
                key: "wip0gl"
            }],
            ["path", {
                d: "M10 16s.8 1 2 1c1.3 0 2-1 2-1",
                key: "1vvgv3"
            }]
        ]),
        M = (0, s.f)("Umbrella", [
            ["path", {
                d: "M22 12a10.06 10.06 1 0 0-20 0Z",
                key: "1teyop"
            }],
            ["path", {
                d: "M12 12v8a2 2 0 0 0 4 0",
                key: "ulpmoc"
            }],
            ["path", {
                d: "M12 2v1",
                key: "11qlp1"
            }]
        ]);
    var $ = e.i(520133),
        S = e.i(519455),
        T = e.i(918204);
    let E = {
            ramMandir: {
                dir: "ram-mandir",
                demoHref: "/demos/ram-mandir",
                url: "https://inviteeq.com/invite/kmrt/raghav-siya",
                opening: "unroll",
                closed: "roll",
                pressed: "seal",
                openTap: [50, 50],
                colors: {
                    closed: "hsl(16 75% 10%)",
                    intro: "hsl(36 45% 62%)",
                    page: "hsl(30 55% 95%)"
                },
                closedTone: "light",
                eventsScroll: .88,
                eventsEndScroll: 2.6,
                mapTap: [50, 58.7],
                reply: {
                    field: {
                        left: 12.76,
                        top: 20.82,
                        width: 74.48,
                        height: 4.2,
                        pad: 1.9
                    },
                    fieldStyle: {
                        background: "hsl(30 100% 96%)",
                        color: "hsl(20 60% 18%)",
                        font: "500 2.05cqh/1 Outfit, system-ui, sans-serif"
                    },
                    nameTap: [50, 23.1],
                    accept: [24.5, 37.7],
                    pickScroll: 0,
                    picks: [
                        [42.4, 62.2],
                        [67.2, 62.2]
                    ],
                    sendScroll: .45,
                    send: [50, 130],
                    layers: {
                        r0: ["rsvp-0"],
                        r1: ["rsvp-1"],
                        r2: ["rsvp-2"],
                        r3: ["rsvp-3", "rsvp-3b"],
                        done: ["rsvp-done"]
                    }
                },
                counts: [38, 42, 126]
            },
            aquarelle: {
                dir: "aquarelle",
                demoHref: "/demos/amalfi-promise",
                url: "https://inviteeq.com/invite/elrf/elena-rafael",
                opening: "ripple",
                closed: "gate",
                openTap: [50, 74.8],
                colors: {
                    closed: "rgb(221 196 193)",
                    intro: "rgb(236 236 234)",
                    page: "rgb(254 250 244)"
                },
                closedTone: "dark",
                eventsScroll: .88,
                eventsEndScroll: 2.6,
                mapTap: [40, 38],
                reply: {
                    field: {
                        left: 15.6,
                        top: 55.06,
                        width: 68.75,
                        height: 6.88,
                        pad: 4.7
                    },
                    fieldStyle: {
                        background: "rgb(254 250 244)",
                        color: "rgb(70 58 61)",
                        font: "450 2.19cqh/1 Mulish, system-ui, sans-serif",
                        borderRadius: "2.3cqh"
                    },
                    nameTap: [50, 58.5],
                    accept: [50, 16.5],
                    pickScroll: .35,
                    picks: [
                        [29.2, 89.4],
                        [35.5, 95.3]
                    ],
                    sendScroll: 1.05,
                    send: [50, 184.6],
                    layers: {
                        r0: ["rsvp-0"],
                        r1: ["rsvp-1", "rsvp-b"],
                        r2: ["rsvp-2", "rsvp-b"],
                        r3: ["rsvp-3", "rsvp-b"],
                        done: ["rsvp-done"]
                    }
                },
                counts: [46, 61, 58]
            }
        },
        C = {
            hi: {
                ramMandir: {
                    openTap: [50, 50],
                    eventsScroll: .88,
                    eventsEndScroll: 5.092,
                    mapTap: [50, 54],
                    reply: {
                        field: {
                            left: 13.02,
                            top: 22.33,
                            width: 73.96,
                            height: 5.47,
                            pad: 1.49
                        },
                        nameTap: [50, 25.1],
                        accept: [24.5, 44.1],
                        picks: [
                            [35.4, 75.1],
                            [54.3, 75.1]
                        ],
                        pickScroll: 0,
                        send: [50, 161.7],
                        sendScroll: .8
                    }
                }
            },
            es: {
                ramMandir: {
                    openTap: [50, 50],
                    eventsScroll: .88,
                    eventsEndScroll: 5.449,
                    mapTap: [50, 54],
                    reply: {
                        field: {
                            left: 13.02,
                            top: 22.36,
                            width: 73.96,
                            height: 5.47,
                            pad: 1.49
                        },
                        nameTap: [50, 25.1],
                        accept: [24.5, 42.9],
                        picks: [
                            [34.6, 78.6],
                            [32.1, 84.2]
                        ],
                        pickScroll: .05,
                        send: [50, 176.3],
                        sendScroll: .95
                    }
                },
                aquarelle: {
                    openTap: [50, 78.3],
                    eventsScroll: .88,
                    eventsEndScroll: 2.294,
                    mapTap: [41.2, 54],
                    reply: {
                        field: {
                            left: 15.94,
                            top: 58.97,
                            width: 68.13,
                            height: 6.56,
                            pad: 4.38
                        },
                        nameTap: [50, 62.3],
                        accept: [50, 17.7],
                        picks: [
                            [32.4, 95.5],
                            [41.3, 101.4]
                        ],
                        pickScroll: .25,
                        send: [50, 194.3],
                        sendScroll: 1.15
                    }
                }
            }
        },
        L = "/home/invite-demo",
        A = [7e3, 12600, 9200, 11400],
        I = A.length;

    function R(e, t, a, s, r) {
        let l = e => t.querySelector(`[data-demo="${e}"]`),
            i = l("screen"),
            n = l("finger"),
            d = [],
            c = (e, t) => d.push({
                at: t,
                run: e
            }),
            o = function(e) {
                for (var t = arguments.length, a = Array(t > 1 ? t - 1 : 0), s = 1; s < t; s++) a[s - 1] = arguments[s];
                return l(e).querySelectorAll("[data-layer]").forEach(e => e.classList.toggle(T.default.on, a.includes(e.dataset.layer)))
            },
            m = (e, t, a) => {
                e.style.transitionDuration = `${r?0:a}ms`, e.style.transform = `translateY(-${100*t}cqh)`
            },
            u = function(e, t) {
                let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : T.default.on;
                return l(e).classList.toggle(a, t)
            },
            h = (e, t, a) => {
                r || (c(() => {
                    n.classList.add(T.default.on), n.style.left = `${e}%`, n.style.top = `${t}%`
                }, a - 600), c(() => {
                    n.classList.remove(T.default.press), n.offsetWidth, n.classList.add(T.default.press)
                }, a))
            },
            p = e => c(() => n.classList.remove(T.default.on), e);
        if (n.classList.remove(T.default.on, T.default.press), ["sending", "link", "late"].forEach(e => u(e, !1, T.default.show)), o("open", "closed"), u("reveal", !1), u("introbar", !1), m(l("intro"), 0, 0), m(l("events"), 0, 0), m(l("form"), 0, 0), u("sheet", !1), o("reply", "r0"), u("typed", !1), l("typed").textContent = "", u("book", !1, T.default.live), l("c1").textContent = String(s.counts[1]), l("c2").textContent = String(s.counts[2]), l("who").textContent = a.book.waiting, 0 === e) c(() => u("sending", !0, T.default.show), 900), c(() => u("link", !0, T.default.show), 2e3), c(() => u("late", !0, T.default.show), 3500), c(() => {
            if (r) return;
            let e = i.getBoundingClientRect(),
                t = l("preview").getBoundingClientRect();
            e.width && (n.classList.add(T.default.on), n.style.left = `${(t.left+t.width/2-e.left)/e.width*100}%`, n.style.top = `${(t.top+.4*t.height-e.top)/e.height*100}%`)
        }, 4300), c(() => {
            r || (n.classList.remove(T.default.press), n.offsetWidth, n.classList.add(T.default.press))
        }, 4900), p(5900);
        else if (1 === e) h(s.openTap[0], 5.4 + s.openTap[1], 1100), s.pressed && c(() => o("open", "pressed"), 1200), p(1700), c(() => {
            "ripple" === s.opening ? o("open", "closed", "intro") : o("open", "intro"), u("reveal", !0)
        }, 1800), c(() => u("introbar", !0), 3600), r || (c(() => m(l("intro"), 1, 1400), 5800), c(() => m(l("intro"), 2, 1400), 8400), c(() => m(l("intro"), 3, 1400), 10800));
        else if (2 === e) c(() => m(l("events"), s.eventsScroll, 1600), 700), h(s.mapTap[0], 5.4 + s.mapTap[1], 3100), c(() => u("sheet", !0), 3350), p(3800), r || (c(() => u("sheet", !1), 5900), c(() => m(l("events"), s.eventsEndScroll, 1800), 6500));
        else {
            let e = s.reply,
                t = (e, t, a) => h(e[0], 5.4 + e[1] - 100 * t, a),
                r = Array.from(a.guestName);
            t(e.nameTap, 0, 800), c(() => u("typed", !0), 900), r.forEach((e, t) => c(() => {
                let e = l("typed");
                e.textContent = r.slice(0, t + 1).join("");
                let a = document.createElement("i");
                a.className = T.default.caret, e.appendChild(a)
            }, 1e3 + 70 * t)), t(e.accept, 0, 2700), c(() => {
                o("reply", "r1"), u("typed", !1)
            }, 2750), e.pickScroll && c(() => m(l("form"), e.pickScroll, 600), 3200), t(e.picks[0], e.pickScroll, 4100), c(() => o("reply", "r2"), 4150), t(e.picks[1], e.pickScroll, 5100), c(() => o("reply", "r3"), 5150), p(5500), c(() => m(l("form"), e.sendScroll, 800), 5700), t(e.send, e.sendScroll, 7200), c(() => {
                o("reply", "done"), m(l("form"), 0, 0)
            }, 7350), p(7700), c(() => u("book", !0, T.default.live), 7800), c(() => {
                l("c1").textContent = String(s.counts[1] + 1), l("c2").textContent = String(s.counts[2] + 1), l("who").textContent = a.book.replied
            }, 8500)
        }
        d.sort((e, t) => e.at - t.at);
        let x = 0;

        function f(e) {
            for (; x < d.length && d[x].at <= e;) d[x++].run()
        }
        return r && f(1 / 0), f
    }

    function q(e) {
        let {
            tone: a,
            className: s = "",
            demo: r,
            style: l
        } = e;
        return (0, t.jsxs)("div", {
            "data-demo": r,
            className: `${T.default.status} ${T.default[`status_${a}`]} ${s}`,
            style: l,
            "aria-hidden": "true",
            children: [(0, t.jsx)("span", {
                className: T.default.clock,
                children: "11:11"
            }), (0, t.jsx)("svg", {
                viewBox: "0 0 58 12",
                className: T.default.sys,
                children: (0, t.jsxs)("g", {
                    fill: "currentColor",
                    children: [(0, t.jsx)("rect", {
                        x: "0",
                        y: "7.2",
                        width: "2.6",
                        height: "3.8",
                        rx: "1.3"
                    }), (0, t.jsx)("rect", {
                        x: "4.2",
                        y: "5.6",
                        width: "2.6",
                        height: "5.4",
                        rx: "1.3"
                    }), (0, t.jsx)("rect", {
                        x: "8.4",
                        y: "3.6",
                        width: "2.6",
                        height: "7.4",
                        rx: "1.3"
                    }), (0, t.jsx)("rect", {
                        x: "12.6",
                        y: "1.4",
                        width: "2.6",
                        height: "9.6",
                        rx: "1.3",
                        opacity: "0.28"
                    }), (0, t.jsx)("path", {
                        d: "M20.8 4.4a8.8 8.8 0 0 1 11.4 0m-9.1 2.3a5.4 5.4 0 0 1 6.8 0",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.9",
                        strokeLinecap: "round"
                    }), (0, t.jsx)("path", {
                        d: "M24.7 9.2q1.8-1.8 3.6 0 .35.35 0 .7l-1.3 1.3q-.5.5-1 0l-1.3-1.3q-.35-.35 0-.7Z"
                    }), (0, t.jsx)("rect", {
                        x: "38.6",
                        y: "1.4",
                        width: "17.5",
                        height: "9.6",
                        rx: "3.6",
                        opacity: "0.48"
                    }), (0, t.jsx)("path", {
                        d: "M42.2 1.4h7.4V11h-7.4a3.6 3.6 0 0 1-3.6-3.6V5a3.6 3.6 0 0 1 3.6-3.6Z"
                    }), (0, t.jsx)("path", {
                        d: "M56.8 4.6v3.2a1.7 1.7 0 0 0 0-3.2Z",
                        opacity: "0.48"
                    })]
                })
            })]
        })
    }

    function D() {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 16 11",
            className: T.default.ticks,
            "aria-hidden": "true",
            children: (0, t.jsx)("path", {
                d: "M11.1 1.2 5.2 8.6 2.6 6.2l-.9 1 3.6 3.3 6.8-8.4-1-.9Zm3.4 0L8.6 8.6l-.7-.7-.9 1 1.7 1.6 6.8-8.4-1-.9Z",
                fill: "currentColor"
            })
        })
    }
    let P = [
        [b.f, 9, 9, 24, -18],
        [m.f, 44, 5, 14, 12],
        [o, 69, 5, 23, -13],
        [r, 105, 9, 25, 13],
        [f.f, 145, 8, 15, 8],
        [h.f, 40, 30, 25, -12],
        [y.f, 83, 32, 19, 13],
        [c.f, 132, 32, 23, 15],
        [n, 9, 47, 23, 8],
        [u.f, 106, 52, 26, -14],
        [g.f, 66, 60, 19, 15],
        [m.f, 39, 70, 16, -16],
        [k.f, 148, 66, 15, 8],
        [M, 12, 87, 24, -18],
        [d.f, 52, 93, 23, 10],
        [i.f, 92, 90, 27, -8],
        [x.f, 131, 94, 24, 13],
        [w.f, 27, 122, 24, -9],
        [r, 76, 119, 22, -14],
        [_, 114, 126, 21, 11],
        [c.f, 5, 143, 19, -12],
        [p.f, 52, 142, 17, 8],
        [m.f, 91, 146, 18, 12],
        [n, 141, 141, 22, -13]
    ];

    function z() {
        let e = (0, a.useId)();
        return (0, t.jsxs)("svg", {
            className: T.default.wallpaper,
            "aria-hidden": "true",
            focusable: "false",
            children: [(0, t.jsx)("defs", {
                children: (0, t.jsxs)("pattern", {
                    id: e,
                    width: "168",
                    height: "170",
                    patternUnits: "userSpaceOnUse",
                    patternTransform: "rotate(-8) scale(0.9)",
                    children: [P.map(e => {
                        let [a, s, r, l, i] = e;
                        return (0, t.jsx)(a, {
                            x: s,
                            y: r,
                            size: l,
                            strokeWidth: 1.25,
                            transform: `rotate(${i} ${s+l/2} ${r+l/2})`
                        }, `${s}-${r}`)
                    }), (0, t.jsx)("path", {
                        d: "M5 39h6m-3-3v6m26-17 4 1m25-4 2 4m32-19 2 3m37 5 3-2m21 16v6m-3-3h6m-42 8 3 2m-90 18v5m-2-2h5m-31 9 3 3m99 5h5m-2-3v6m30-4 3 2m20 4-3 3m-88 7 2-4m-28 21 4 2m87 0 3 3m-71 4-1 4m43 10 3 3m45-6 4-2m-146 7 3 2m27 16 2 3m34-6h5m-2-2v5m40 2 4-1m10-7 2 4",
                        fill: "none",
                        stroke: "currentColor",
                        strokeLinecap: "round"
                    }), (0, t.jsx)("path", {
                        d: "M6 5h.01M36 3h.01M68 36h.01M100 41h.01M124 6h.01M152 3h.01M25 39h.01M15 76h.01M46 61h.01M59 58h.01M82 83h.01M100 78h.01M135 65h.01M157 47h.01M5 106h.01M41 99h.01M45 113h.01M76 105h.01M118 86h.01M160 96h.01M86 114h.01M151 119h.01M17 127h.01M59 126h.01M98 140h.01M134 139h.01M62 165h.01M84 161h.01M130 162h.01M161 162h.01",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round"
                    })]
                })
            }), (0, t.jsx)("rect", {
                width: "100%",
                height: "100%",
                fill: `url(#${e})`
            })]
        })
    }

    function W(e) {
        let {
            from: a,
            out: s,
            time: r,
            read: l,
            children: i,
            className: n = "",
            demo: d
        } = e;
        return (0, t.jsxs)("div", {
            "data-demo": d,
            className: `${T.default.msg} ${s?T.default.out:T.default.in} ${n}`,
            children: [a ? (0, t.jsx)("span", {
                className: T.default.from,
                children: a
            }) : null, i, (0, t.jsxs)("span", {
                className: T.default.spacer,
                children: [r, l ? (0, t.jsx)(D, {}) : null]
            }), (0, t.jsxs)("span", {
                className: T.default.stamp,
                children: [r, l ? (0, t.jsx)(D, {}) : null]
            })]
        })
    }

    function B(e) {
        let {
            icon: a,
            note: s,
            at: r
        } = e;
        return (0, t.jsxs)("div", {
            className: `${T.default.chip} ${r}`,
            children: [(0, t.jsx)("span", {
                className: T.default.ic,
                children: (0, t.jsx)(a, {
                    "aria-hidden": "true",
                    strokeWidth: 1.8
                })
            }), (0, t.jsxs)("span", {
                children: [(0, t.jsx)("b", {
                    className: T.default.chipTitle,
                    children: s.title
                }), (0, t.jsx)("small", {
                    className: T.default.chipSub,
                    children: s.desc
                })]
            })]
        })
    }
    let H = e => {
            let {
                src: a
            } = e;
            return (0, t.jsx)("img", {
                className: T.default.page,
                src: `${L}/${a}.webp`,
                alt: "",
                loading: "lazy",
                decoding: "async"
            })
        },
        F = e => ({
            "--web-top": e
        });
    e.s(["InviteDemo", 0, function(e) {
        let {
            copy: s,
            template: r,
            locale: i
        } = e, n = (0, a.useMemo)(() => (function(e, t) {
            let a = E[e];
            if ("hi" !== t && "es" !== t) return a;
            let s = C[t][e];
            if (!s) return a;
            let r = t => "ramMandir" === e ? "rsvp-tail-1" : `rsvp-tail-${t}`;
            return { ...a,
                ...s,
                captureLocale: t,
                reply: { ...a.reply,
                    ...s.reply,
                    layers: {
                        r0: ["rsvp-0"],
                        r1: ["rsvp-1", r(1)],
                        r2: ["rsvp-2", r(2)],
                        r3: ["rsvp-3", r(3)],
                        done: ["rsvp-done"]
                    }
                }
            }
        })(r, i), [r, i]), d = n.captureLocale ? `${n.dir}/${n.captureLocale}` : n.dir, c = function(e) {
            let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : d;
            return (0, t.jsx)(H, {
                src: `${a}/${e}`
            }, e)
        }, [{
            step: o,
            replay: h
        }, x] = (0, a.useState)({
            step: 0,
            replay: 0
        }), [f, g] = (0, a.useState)(!0), [y, b] = (0, a.useState)(!1), [_, M] = (0, a.useState)(!0), [D, P] = (0, a.useState)(!1), [G, O] = (0, a.useState)(!1), K = (0, a.useRef)(() => {}), Z = (0, a.useRef)(null), V = (0, a.useRef)(null), U = (0, a.useRef)(null), X = (0, a.useRef)([]), Y = (0, a.useRef)([]), J = (0, a.useRef)(null);
        (0, a.useEffect)(() => {
            let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
                t = () => P(e.matches);
            return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t)
        }, []), (0, a.useEffect)(() => {
            let e = U.current;
            if (!e) return;
            let t = () => M("visible" === document.visibilityState),
                a = new IntersectionObserver(e => {
                    let [t] = e;
                    return b(t.intersectionRatio >= .35)
                }, {
                    threshold: .35
                });
            return a.observe(e), t(), document.addEventListener("visibilitychange", t), () => {
                a.disconnect(), document.removeEventListener("visibilitychange", t)
            }
        }, []), (0, a.useEffect)(() => {
            let e = Z.current,
                t = V.current;
            if (!e || !t) return;
            let a = A[o],
                r = R(o, e, s, n, D),
                l = e => {
                    X.current.forEach((t, a) => t && (t.style.width = a === o ? `${100*e}%` : "0")), Y.current.forEach((t, a) => t && (t.style.width = a < o ? "100%" : a === o ? `${100*e}%` : "0"))
                },
                i = 0,
                d = 0,
                c = 0,
                m = !1,
                u = [],
                p = () => {
                    u.forEach(e => e.play()), u = []
                },
                g = e => {
                    d = Math.min(a, d + e - c), c = e, r(d), l(d / a), d < a ? i = requestAnimationFrame(g) : f ? x({
                        step: (o + 1) % I,
                        replay: h
                    }) : O(!0)
                };
            return K.current = h => {
                if (m !== h) {
                    if (m = h, cancelAnimationFrame(i), !m) {
                        var x;
                        (u = (null == (x = t.getAnimations) ? void 0 : x.call(t, {
                            subtree: !0
                        }).filter(e => "running" === e.playState)) ? ? []).forEach(e => e.pause());
                        return
                    }
                    p(), d >= a && (d = 0, r = R(o, e, s, n, !1), l(0)), c = performance.now(), i = requestAnimationFrame(g)
                }
            }, l(+!!D), () => {
                cancelAnimationFrame(i), p(), K.current = () => {}
            }
        }, [o, h, f, D, s, n]), (0, a.useEffect)(() => {
            K.current(_ && !G && !D && (!f || y))
        }, [o, h, f, y, _, G, D, s, n]);
        let Q = e => {
                O(!1), g(!1), x(t => ({
                    step: (e % I + I) % I,
                    replay: t.replay + 1
                }))
            },
            ee = e => `${T.default.scene} ${e===o?T.default.on:""}`,
            et = e => `${T.default.chipset} ${e===o?T.default.on:""}`,
            {
                chat: ea,
                notes: es,
                book: er
            } = s;
        return (0, t.jsxs)("section", {
            ref: Z,
            id: "how-it-works",
            className: T.default.band,
            "aria-labelledby": "invite-demo-title",
            children: [(0, t.jsxs)("div", {
                className: T.default.wrap,
                children: [(0, t.jsxs)("div", {
                    className: T.default.head,
                    children: [(0, t.jsx)("h2", {
                        id: "invite-demo-title",
                        className: T.default.title,
                        children: s.title
                    }), (0, t.jsx)("p", {
                        className: T.default.lede,
                        children: s.lede
                    })]
                }), (0, t.jsx)("ol", {
                    className: T.default.steps,
                    children: s.steps.map((e, a) => (0, t.jsx)("li", {
                        className: T.default.step,
                        "aria-current": a === o ? "step" : void 0,
                        children: (0, t.jsxs)("button", {
                            type: "button",
                            className: T.default.stepBtn,
                            onClick: () => Q(a),
                            children: [(0, t.jsx)("span", {
                                className: T.default.n,
                                children: a + 1
                            }), (0, t.jsx)("span", {
                                className: T.default.t,
                                children: e.title
                            }), (0, t.jsx)("span", {
                                className: T.default.d,
                                children: e.desc
                            }), (0, t.jsx)("span", {
                                className: T.default.bar,
                                children: (0, t.jsx)("i", {
                                    ref: e => void(X.current[a] = e)
                                })
                            })]
                        })
                    }, a))
                }), (0, t.jsxs)("div", {
                    ref: V,
                    className: T.default.stage,
                    style: {
                        "--dm-art": `url(${L}/${n.dir}/garden.webp)`
                    },
                    children: [(0, t.jsx)("div", {
                        ref: U,
                        className: T.default.phone,
                        onPointerDown: e => {
                            J.current = e.clientX
                        },
                        onPointerUp: e => {
                            let t = J.current;
                            if (J.current = null, null === t) return;
                            let a = e.clientX - t;
                            if (Math.abs(a) > 30) return Q(o + (a < 0 ? 1 : -1));
                            let s = e.currentTarget.getBoundingClientRect();
                            Q(o + (e.clientX > s.left + s.width / 2 ? 1 : -1))
                        },
                        children: (0, t.jsxs)("div", {
                            "data-demo": "screen",
                            className: T.default.screen,
                            style: {
                                "--sb": "5.4cqh"
                            },
                            children: [(0, t.jsx)("span", {
                                className: T.default.island,
                                "aria-hidden": "true"
                            }), (0, t.jsx)("div", {
                                className: ee(0),
                                "aria-hidden": 0 !== o,
                                role: "img",
                                "aria-label": s.sceneAria[0],
                                children: (0, t.jsxs)("div", {
                                    className: T.default.chat,
                                    "aria-hidden": "true",
                                    children: [(0, t.jsx)(q, {
                                        tone: "chat"
                                    }), (0, t.jsxs)("div", {
                                        className: T.default.chatHead,
                                        children: [(0, t.jsx)("svg", {
                                            viewBox: "0 0 12 20",
                                            className: T.default.back,
                                            children: (0, t.jsx)("path", {
                                                d: "M10 2 2 10l8 8",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "2.4",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            })
                                        }), (0, t.jsx)("span", {
                                            className: T.default.unread,
                                            children: "12"
                                        }), (0, t.jsx)("span", {
                                            className: T.default.avatar,
                                            children: ea.initials
                                        }), (0, t.jsxs)("div", {
                                            className: T.default.who,
                                            children: [(0, t.jsx)("span", {
                                                className: T.default.group,
                                                children: ea.group
                                            }), (0, t.jsx)("span", {
                                                className: T.default.members,
                                                children: ea.members
                                            })]
                                        }), (0, t.jsxs)("svg", {
                                            viewBox: "0 0 24 24",
                                            className: T.default.headIcon,
                                            children: [(0, t.jsx)("rect", {
                                                x: "2",
                                                y: "6",
                                                width: "14",
                                                height: "12",
                                                rx: "3",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8"
                                            }), (0, t.jsx)("path", {
                                                d: "m16 10.5 5-3v9l-5-3",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8",
                                                strokeLinejoin: "round"
                                            })]
                                        }), (0, t.jsx)("svg", {
                                            viewBox: "0 0 24 24",
                                            className: T.default.headIcon,
                                            children: (0, t.jsx)("path", {
                                                d: "M6.6 3.5 9 3l1.6 4-2 1.4a11 11 0 0 0 7 7l1.4-2 4 1.6-.5 2.4a2 2 0 0 1-2.1 1.6C10.5 18.6 5.4 13.5 5 5.6a2 2 0 0 1 1.6-2.1Z",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8",
                                                strokeLinejoin: "round"
                                            })
                                        })]
                                    }), (0, t.jsxs)("div", {
                                        className: T.default.chatBody,
                                        children: [(0, t.jsx)(z, {}), (0, t.jsx)("span", {
                                            className: T.default.day,
                                            children: ea.today
                                        }), (0, t.jsx)(W, {
                                            from: ea.aunt,
                                            time: "11:08",
                                            children: ea.ask
                                        }), (0, t.jsx)(W, {
                                            demo: "sending",
                                            out: !0,
                                            time: "11:11",
                                            read: !0,
                                            className: T.default.pop,
                                            children: ea.sending
                                        }), (0, t.jsxs)(W, {
                                            demo: "link",
                                            out: !0,
                                            time: "11:11",
                                            read: !0,
                                            className: `${T.default.pop} ${T.default.linkMsg}`,
                                            children: [(0, t.jsxs)("div", {
                                                "data-demo": "preview",
                                                className: T.default.preview,
                                                children: [(0, t.jsx)("img", {
                                                    className: T.default.card,
                                                    src: `${L}/${d}/share-card.webp`,
                                                    alt: "",
                                                    loading: "lazy",
                                                    decoding: "async"
                                                }), (0, t.jsxs)("div", {
                                                    className: T.default.meta,
                                                    children: [(0, t.jsx)("span", {
                                                        className: T.default.metaTitle,
                                                        children: ea.previewTitle
                                                    }), (0, t.jsx)("span", {
                                                        className: T.default.metaSub,
                                                        children: ea.previewMeta
                                                    }), (0, t.jsx)("span", {
                                                        className: T.default.domain,
                                                        children: "inviteeq.com"
                                                    })]
                                                })]
                                            }), (0, t.jsx)("span", {
                                                className: T.default.url,
                                                children: n.captureLocale ? `https://inviteeq.com/${n.captureLocale}${n.demoHref}` : n.url
                                            })]
                                        }), (0, t.jsx)(W, {
                                            demo: "late",
                                            from: ea.grandma,
                                            time: "11:11",
                                            className: `${T.default.pop} ${T.default.fromAlt}`,
                                            children: ea.reply
                                        })]
                                    }), (0, t.jsxs)("div", {
                                        className: T.default.compose,
                                        children: [(0, t.jsx)("svg", {
                                            viewBox: "0 0 24 24",
                                            className: T.default.headIcon,
                                            children: (0, t.jsx)("path", {
                                                d: "M12 5v14M5 12h14",
                                                stroke: "currentColor",
                                                strokeWidth: "2",
                                                strokeLinecap: "round"
                                            })
                                        }), (0, t.jsx)("span", {
                                            className: T.default.field
                                        }), (0, t.jsxs)("svg", {
                                            viewBox: "0 0 24 24",
                                            className: T.default.headIcon,
                                            children: [(0, t.jsx)("path", {
                                                d: "M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.5-2h4.4l1.5 2h1.8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5Z",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8"
                                            }), (0, t.jsx)("circle", {
                                                cx: "12",
                                                cy: "12.5",
                                                r: "3.4",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8"
                                            })]
                                        }), (0, t.jsxs)("svg", {
                                            viewBox: "0 0 24 24",
                                            className: T.default.headIcon,
                                            children: [(0, t.jsx)("rect", {
                                                x: "9",
                                                y: "3",
                                                width: "6",
                                                height: "11",
                                                rx: "3",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8"
                                            }), (0, t.jsx)("path", {
                                                d: "M6 11a6 6 0 0 0 12 0M12 17v4",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.8",
                                                strokeLinecap: "round"
                                            })]
                                        })]
                                    })]
                                })
                            }), (0, t.jsxs)("div", {
                                "data-demo": "open",
                                className: `${ee(1)} ${T.default.web}`,
                                style: F(n.colors.closed),
                                "aria-hidden": 1 !== o,
                                role: "img",
                                "aria-label": s.sceneAria[1],
                                children: [(0, t.jsx)(q, {
                                    tone: n.closedTone
                                }), (0, t.jsx)("div", {
                                    className: `${T.default.layer} ${T.default.on}`,
                                    "data-layer": "closed",
                                    children: (0, t.jsx)("div", {
                                        className: T.default.view,
                                        children: c(n.closed)
                                    })
                                }), n.pressed ? (0, t.jsx)("div", {
                                    className: T.default.layer,
                                    "data-layer": "pressed",
                                    children: (0, t.jsx)("div", {
                                        className: T.default.view,
                                        children: c(n.pressed, n.dir)
                                    })
                                }) : null, (0, t.jsxs)("div", {
                                    className: T.default.layer,
                                    "data-layer": "intro",
                                    children: [(0, t.jsx)(q, {
                                        tone: "dark",
                                        demo: "introbar",
                                        className: T.default.introBar,
                                        style: F(n.colors.intro)
                                    }), (0, t.jsxs)("div", {
                                        "data-demo": "reveal",
                                        className: `${T.default.view} ${"unroll"===n.opening?T.default.unroll:T.default.ripple}`,
                                        style: {
                                            "--rx": `${n.openTap[0]}%`,
                                            "--ry": `${5.4+n.openTap[1]}%`
                                        },
                                        children: [(0, t.jsx)("div", {
                                            className: T.default.clip,
                                            children: (0, t.jsx)("div", {
                                                "data-demo": "intro",
                                                className: T.default.strip,
                                                children: ["a0", "a1", "a2", "a3"].map(e => c(e))
                                            })
                                        }), "unroll" === n.opening ? (0, t.jsxs)(t.Fragment, {
                                            children: [(0, t.jsx)("span", {
                                                className: `${T.default.roller} ${T.default.rollerTop}`,
                                                "aria-hidden": "true"
                                            }), (0, t.jsx)("span", {
                                                className: `${T.default.roller} ${T.default.rollerBottom}`,
                                                "aria-hidden": "true"
                                            })]
                                        }) : null]
                                    })]
                                })]
                            }), (0, t.jsxs)("div", {
                                className: `${ee(2)} ${T.default.web}`,
                                style: F(n.colors.page),
                                "aria-hidden": 2 !== o,
                                role: "img",
                                "aria-label": s.sceneAria[2],
                                children: [(0, t.jsx)(q, {
                                    tone: "dark"
                                }), (0, t.jsx)("div", {
                                    className: T.default.view,
                                    children: (0, t.jsx)("div", {
                                        "data-demo": "events",
                                        className: T.default.strip,
                                        children: Array.from({
                                            length: Math.ceil(n.eventsEndScroll + 1)
                                        }, (e, t) => c(`b${t}`))
                                    })
                                }), (0, t.jsxs)("div", {
                                    "data-demo": "sheet",
                                    className: T.default.sheet,
                                    "aria-hidden": "true",
                                    children: [(0, t.jsx)("div", {
                                        className: T.default.grab
                                    }), (0, t.jsx)("div", {
                                        className: T.default.map,
                                        children: (0, t.jsx)("span", {
                                            className: T.default.pin
                                        })
                                    }), (0, t.jsx)("span", {
                                        className: T.default.venue,
                                        children: s.map.venue
                                    }), (0, t.jsx)("span", {
                                        className: T.default.area,
                                        children: s.map.area
                                    }), (0, t.jsx)("div", {
                                        className: T.default.dir,
                                        children: s.map.directions
                                    })]
                                })]
                            }), (0, t.jsxs)("div", {
                                "data-demo": "reply",
                                className: `${ee(3)} ${T.default.web}`,
                                style: F(n.colors.page),
                                "aria-hidden": 3 !== o,
                                role: "img",
                                "aria-label": s.sceneAria[3],
                                children: [(0, t.jsx)(q, {
                                    tone: "dark"
                                }), (0, t.jsx)("div", {
                                    className: T.default.view,
                                    children: (0, t.jsx)("div", {
                                        "data-demo": "form",
                                        className: T.default.strip,
                                        children: ["r0", "r1", "r2", "r3", "done"].map(e => (0, t.jsxs)("div", {
                                            className: `${T.default.layer} ${"r0"===e?T.default.on:""}`,
                                            "data-layer": e,
                                            children: [n.reply.layers[e].map(e => c(e)), "r0" === e ? (0, t.jsx)("span", {
                                                "data-demo": "typed",
                                                className: T.default.typed,
                                                "aria-hidden": "true",
                                                style: {
                                                    left: `${n.reply.field.left}%`,
                                                    top: `${n.reply.field.top}cqh`,
                                                    width: `${n.reply.field.width}%`,
                                                    height: `${n.reply.field.height}cqh`,
                                                    paddingLeft: `${n.reply.field.pad}%`,
                                                    ...n.reply.fieldStyle
                                                }
                                            }) : null]
                                        }, e))
                                    })
                                })]
                            }), (0, t.jsx)("span", {
                                "data-demo": "finger",
                                className: T.default.finger,
                                "aria-hidden": "true"
                            })]
                        })
                    }), (0, t.jsxs)("div", {
                        className: T.default.notes,
                        "aria-hidden": "true",
                        children: [(0, t.jsxs)("div", {
                            className: et(0),
                            children: [(0, t.jsx)(B, {
                                icon: w.f,
                                note: es.sent,
                                at: T.default.l1
                            }), (0, t.jsx)(B, {
                                icon: u.f,
                                note: es.preview,
                                at: T.default.r2
                            })]
                        }), (0, t.jsxs)("div", {
                            className: et(1),
                            children: [(0, t.jsx)(B, {
                                icon: N.f,
                                note: es.noApp,
                                at: T.default.l1
                            }), (0, t.jsx)(B, {
                                icon: k.f,
                                note: es.opening,
                                at: T.default.r2
                            })]
                        }), (0, t.jsxs)("div", {
                            className: et(2),
                            children: [(0, t.jsx)(B, {
                                icon: l.f,
                                note: es.functions,
                                at: T.default.l1
                            }), (0, t.jsx)(B, {
                                icon: p.f,
                                note: es.maps,
                                at: T.default.r2
                            })]
                        }), (0, t.jsxs)("div", {
                            className: et(3),
                            children: [(0, t.jsx)(B, {
                                icon: m.f,
                                note: es.perFunction,
                                at: T.default.l1
                            }), (0, t.jsxs)("div", {
                                "data-demo": "book",
                                className: T.default.book,
                                children: [(0, t.jsxs)("h3", {
                                    className: T.default.bookTitle,
                                    children: [er.title, " ", (0, t.jsx)("span", {
                                        className: T.default.bookCouple,
                                        children: er.couple
                                    })]
                                }), (0, t.jsxs)("ul", {
                                    className: T.default.rows,
                                    children: [(0, t.jsxs)("li", {
                                        children: [(0, t.jsx)("span", {
                                            children: er.rows[0]
                                        }), (0, t.jsxs)("span", {
                                            className: T.default.c,
                                            children: [n.counts[0], " ", (0, t.jsx)("small", {
                                                children: er.coming
                                            })]
                                        })]
                                    }), ["c1", "c2"].map((e, a) => (0, t.jsxs)("li", {
                                        className: T.default.hot,
                                        children: [(0, t.jsx)("span", {
                                            children: er.rows[a + 1]
                                        }), (0, t.jsxs)("span", {
                                            className: T.default.c,
                                            children: [(0, t.jsx)("span", {
                                                "data-demo": e
                                            }), " ", (0, t.jsx)("small", {
                                                children: er.coming
                                            })]
                                        })]
                                    }, e))]
                                }), (0, t.jsxs)("p", {
                                    className: T.default.newreply,
                                    children: [(0, t.jsx)("span", {
                                        className: T.default.dot
                                    }), (0, t.jsx)("span", {
                                        "data-demo": "who"
                                    })]
                                })]
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: T.default.caption,
                        children: [(0, t.jsx)("div", {
                            className: T.default.segs,
                            role: "group",
                            "aria-label": s.stepsLabel,
                            children: s.stepAria.map((e, a) => (0, t.jsx)("button", {
                                type: "button",
                                className: T.default.seg,
                                "aria-label": e,
                                "aria-pressed": a === o,
                                onClick: () => Q(a),
                                children: (0, t.jsx)("span", {
                                    children: (0, t.jsx)("i", {
                                        ref: e => void(Y.current[a] = e)
                                    })
                                })
                            }, a))
                        }), (0, t.jsxs)("div", {
                            className: T.default.capText,
                            "aria-live": "polite",
                            children: [(0, t.jsx)("p", {
                                className: T.default.capT,
                                children: s.steps[o].title
                            }), (0, t.jsx)("p", {
                                className: T.default.capD,
                                children: s.steps[o].desc
                            })]
                        })]
                    })]
                }), !D && (0, t.jsx)(S.K, {
                    type: "button",
                    variant: "outline",
                    size: "icon",
                    className: `rounded-full ${T.default.playback}`,
                    onClick: () => O(e => !e),
                    "aria-label": G ? s.play : s.pause,
                    children: G ? (0, t.jsx)(j.f, {
                        "aria-hidden": "true"
                    }) : (0, t.jsx)(v.f, {
                        "aria-hidden": "true"
                    })
                }), (0, t.jsxs)("div", {
                    className: T.default.actions,
                    children: [(0, t.jsx)(S.K, {
                        asChild: !0,
                        size: "lg",
                        className: `rounded-full ${T.default.cta}`,
                        children: (0, t.jsx)($.L, {
                            href: n.demoHref,
                            children: s.cta
                        })
                    }), (0, t.jsx)($.L, {
                        href: "/demos",
                        className: T.default.more,
                        children: s.more
                    })]
                })]
            }), (0, t.jsx)("p", {
                className: T.default.sample,
                children: s.sample
            })]
        })
    }], 329026)
}, 918204, e => {
    e.v({
        actions: "ecc_ga_actions",
        area: "ecc_ga_area",
        arrive: "ecc_ga_arrive",
        avatar: "ecc_ga_avatar",
        back: "ecc_ga_back",
        band: "ecc_ga_band",
        bar: "ecc_ga_bar",
        blink: "ecc_ga_blink",
        book: "ecc_ga_book",
        bookCouple: "ecc_ga_bookCouple",
        bookTitle: "ecc_ga_bookTitle",
        c: "ecc_ga_c",
        capD: "ecc_ga_capD",
        capT: "ecc_ga_capT",
        capText: "ecc_ga_capText",
        caption: "ecc_ga_caption",
        card: "ecc_ga_card",
        caret: "ecc_ga_caret",
        chat: "ecc_ga_chat",
        chatBody: "ecc_ga_chatBody",
        chatHead: "ecc_ga_chatHead",
        chip: "ecc_ga_chip",
        chipSub: "ecc_ga_chipSub",
        chipTitle: "ecc_ga_chipTitle",
        chipset: "ecc_ga_chipset",
        clip: "ecc_ga_clip",
        compose: "ecc_ga_compose",
        cta: "ecc_ga_cta",
        d: "ecc_ga_d",
        day: "ecc_ga_day",
        dir: "ecc_ga_dir",
        domain: "ecc_ga_domain",
        dot: "ecc_ga_dot",
        field: "ecc_ga_field",
        finger: "ecc_ga_finger",
        from: "ecc_ga_from",
        fromAlt: "ecc_ga_fromAlt",
        grab: "ecc_ga_grab",
        group: "ecc_ga_group",
        head: "ecc_ga_head",
        headIcon: "ecc_ga_headIcon",
        hot: "ecc_ga_hot",
        ic: "ecc_ga_ic",
        in: "ecc_ga_in",
        introBar: "ecc_ga_introBar",
        island: "ecc_ga_island",
        l1: "ecc_ga_l1",
        layer: "ecc_ga_layer",
        lede: "ecc_ga_lede",
        linkMsg: "ecc_ga_linkMsg",
        live: "ecc_ga_live",
        map: "ecc_ga_map",
        members: "ecc_ga_members",
        meta: "ecc_ga_meta",
        metaSub: "ecc_ga_metaSub",
        metaTitle: "ecc_ga_metaTitle",
        more: "ecc_ga_more",
        msg: "ecc_ga_msg",
        n: "ecc_ga_n",
        newreply: "ecc_ga_newreply",
        notes: "ecc_ga_notes",
        on: "ecc_ga_on",
        out: "ecc_ga_out",
        page: "ecc_ga_page",
        phone: "ecc_ga_phone",
        pin: "ecc_ga_pin",
        playback: "ecc_ga_playback",
        pop: "ecc_ga_pop",
        press: "ecc_ga_press",
        preview: "ecc_ga_preview",
        r2: "ecc_ga_r2",
        ripple: "ecc_ga_ripple",
        roller: "ecc_ga_roller",
        rollerBottom: "ecc_ga_rollerBottom",
        rollerTop: "ecc_ga_rollerTop",
        rows: "ecc_ga_rows",
        sample: "ecc_ga_sample",
        scene: "ecc_ga_scene",
        screen: "ecc_ga_screen",
        seg: "ecc_ga_seg",
        segs: "ecc_ga_segs",
        sheet: "ecc_ga_sheet",
        show: "ecc_ga_show",
        spacer: "ecc_ga_spacer",
        stage: "ecc_ga_stage",
        stamp: "ecc_ga_stamp",
        status: "ecc_ga_status",
        status_chat: "ecc_ga_status_chat",
        status_dark: "ecc_ga_status_dark",
        status_light: "ecc_ga_status_light",
        step: "ecc_ga_step",
        stepBtn: "ecc_ga_stepBtn",
        steps: "ecc_ga_steps",
        strip: "ecc_ga_strip",
        sys: "ecc_ga_sys",
        t: "ecc_ga_t",
        ticks: "ecc_ga_ticks",
        title: "ecc_ga_title",
        typed: "ecc_ga_typed",
        unread: "ecc_ga_unread",
        unroll: "ecc_ga_unroll",
        url: "ecc_ga_url",
        venue: "ecc_ga_venue",
        view: "ecc_ga_view",
        wallpaper: "ecc_ga_wallpaper",
        web: "ecc_ga_web",
        who: "ecc_ga_who",
        wrap: "ecc_ga_wrap"
    })
}, 872426, e => {
    "use strict";
    var t = e.i(729176),
        a = e.i(244835),
        s = e.i(345634);
    e.s(["HeroEventPhrase", 0, function(e) {
        let {
            phrases: r
        } = e, l = r.length - 1, [i, n] = (0, a.useState)(l), d = (0, a.useRef)(null), c = (0, a.useRef)(null);
        (0, a.useEffect)(() => {
            if (l < 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let e = [];
            for (let t = 0; t <= l; t++) e.push(window.setTimeout(() => n(t), 600 + 1700 * t));
            return () => e.forEach(e => window.clearTimeout(e))
        }, [l]);
        let o = (0, a.useRef)(null);
        return (0, a.useLayoutEffect)(() => {
            let e = d.current;
            if (!e || !c.current) return;
            let t = c.current.offsetWidth,
                a = o.current;
            o.current = t, null !== a && a !== t && (e.style.width = `${a}px`, e.offsetWidth, e.style.width = `${t}px`)
        }, [i]), (0, t.jsx)("span", {
            ref: d,
            className: s.default.slot,
            onTransitionEnd: e => {
                "width" === e.propertyName && (e.currentTarget.style.width = "")
            },
            children: (0, t.jsx)("span", {
                ref: c,
                className: s.default.word,
                children: r[i]
            }, i)
        })
    }])
}, 859708, e => {
    "use strict";
    var t = e.i(729176),
        a = e.i(244835),
        s = e.i(309531),
        r = e.i(520133);

    function l(e) {
        return Math.round(1.13 / (2 * Math.tan(Math.PI / e)) * 1e4) / 1e4
    }

    function i(e) {
        return Math.min(.8, .8 * Math.pow(Math.abs(e) / 92, 1.4))
    }

    function n(e) {
        return Math.min(1, Math.max(0, (Math.abs(Math.cos(e * Math.PI / 180)) - .45) / .4))
    }
    let d = [3, 1, 4],
        c = [
            [.86, .07, .5],
            [.09, .9, -.5],
            [.9, .93, 2.1]
        ],
        o = [
            [0, 2.5],
            [2.9, 4.2],
            [4.6, 5.9],
            [6.3, 7.8]
        ],
        m = function(e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            return Math.min(a, Math.max(t, e))
        },
        u = (e, t, a) => m((e - t) / (a - t)),
        h = (e, t, a) => e + (t - e) * a,
        p = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2,
        x = e => 1 - Math.pow(1 - e, 3);

    function f(e, t, a) {
        let s = a ? [...e, e[0]] : e,
            r = [0];
        for (let e = 1; e < s.length; e++) r.push(r[e - 1] + Math.hypot(s[e][0] - s[e - 1][0], s[e][1] - s[e - 1][1]));
        let l = r[r.length - 1],
            i = [],
            n = 0;
        for (let e = 0; e < t; e++) {
            let d = a ? e / t * l : e / (t - 1) * l;
            for (; n < r.length - 2 && r[n + 1] < d;) n++;
            let c = (d - r[n]) / (r[n + 1] - r[n] || 1);
            i.push([h(s[n][0], s[n + 1][0], c), h(s[n][1], s[n + 1][1], c)])
        }
        return i
    }
    var g = e.i(600079);
    let y = "(max-width: 767px)";

    function v(e) {
        let t = window.matchMedia(y);
        return t.addEventListener("change", e), () => t.removeEventListener("change", e)
    }
    let j = `.${g.default.scene}[data-phase='intro'] .${g.default.card}{--o:1}
.${g.default.scene}[data-phase='intro'] .${g.default.band},.${g.default.scene}[data-phase='intro'] .${g.default.floor},
.${g.default.scene}[data-phase='intro'] .${g.default.spot},.${g.default.scene}[data-phase='intro'] + .${g.default.caption}{opacity:1}`;
    e.s(["HeroRing", 0, function(e) {
        let {
            templates: b,
            labels: w
        } = e, N = (0, a.useSyncExternalStore)(v, () => window.matchMedia(y).matches, () => !1) ? b.filter((e, t) => t % 2 == 0) : b, k = (0, a.useRef)(null), _ = (0, a.useRef)(null), M = (0, a.useRef)(null), [$, S] = (0, a.useState)(0), T = (0, a.useId)(), E = N.length, C = 360 / E;
        if ((0, a.useEffect)(() => {
                let e = k.current,
                    t = _.current,
                    a = M.current,
                    s = null == t ? void 0 : t.offsetParent;
                if (!e || !t || !a || !s || 0 === E) return;
                let r = t => Array.from(e.querySelectorAll(t));
                return function(e, t) {
                    var a;
                    let s, {
                            stage: r,
                            scene: g,
                            ring: y,
                            viz: v,
                            whole: j,
                            canvas: b,
                            cards: w,
                            shades: N,
                            spots: k,
                            bands: _,
                            floor: M,
                            caption: $,
                            beats: S,
                            columns: T
                        } = e,
                        E = b.getContext("2d");
                    if (!E) return () => {};
                    let C = w.length,
                        L = 360 / C,
                        A = t.reducedMotion,
                        I = navigator,
                        R = r.clientWidth < 640 || 4 >= (navigator.hardwareConcurrency || 8) || (null == (a = I.connection) ? void 0 : a.saveData) === !0 ? 120 : 180,
                        q = Math.round(50 * R / 180),
                        D = R - q,
                        P = R / 6,
                        z = (s = 7, () => (s = Math.imul(s ^ s >>> 15, 1 | s), (((s ^= s + Math.imul(s ^ s >>> 7, 61 | s)) ^ s >>> 14) >>> 0) / 0x100000000)),
                        W = [];
                    for (let e = 0; e < R; e++) W.push({
                        d: .42 * z(),
                        arc: (z() - .5) * 90,
                        ph: 6.28 * z(),
                        rot: 6.28 * z(),
                        spin: (z() - .5) * 3,
                        sz: .75 + .55 * z(),
                        c: Math.floor(4 * z()),
                        sx: z(),
                        sy: z(),
                        fx: (z() - .5) * 120,
                        fy: 80 + 160 * z()
                    });
                    let B = c.map((e, t) => D + Math.round(t * q / 3) + 2);
                    B.forEach((e, t) => {
                        W[e].c = d[t] - 1
                    });
                    let H = new Float32Array(R),
                        F = new Float32Array(R),
                        G = [],
                        O = [],
                        K = "",
                        Z = [],
                        V = 0,
                        U = 1,
                        X = [0, 0],
                        Y = new Map,
                        J = null,
                        Q = e => e.sz * Math.max(.85, U) * 6.4;

                    function ee(e) {
                        let t = r.getBoundingClientRect(),
                            a = e.getBoundingClientRect();
                        return {
                            x: a.left - t.left,
                            y: a.top - t.top,
                            w: a.width,
                            h: a.height,
                            cx: a.left - t.left + a.width / 2,
                            cy: a.top - t.top + a.height / 2
                        }
                    }
                    let et = 400,
                        ea = 284,
                        es = 0,
                        er = 0,
                        el = null,
                        ei = !1,
                        en = 0,
                        ed = 0,
                        ec = 0,
                        eo = null,
                        em = 0,
                        eu = 0,
                        eh = 0,
                        ep = 0,
                        ex = -1,
                        ef = !1,
                        eg = !1;

                    function ey(e, a, s) {
                        let r = x(u(e, 7.9, 8.9));
                        y.style.transform = `translateZ(${-et}px) rotateX(${-7+s}deg) rotateY(${a}deg)`;
                        for (let e = 0; e < C; e++) {
                            let t = Math.min(e, C - e),
                                s = 0 === e ? 1 : x(m(1.7 * r - .11 * t));
                            w[e].style.transform = `rotateY(${e*L}deg) translateZ(${et}px) translateY(${(1-s)*ea*.7}px)`, w[e].style.setProperty("--o", String(0 === e ? r : s));
                            let l = ((e * L + a) % 360 + 540) % 360 - 180;
                            N[e].style.opacity = i(l).toFixed(3), w[e].style.setProperty("--edge", n(l).toFixed(2))
                        }
                        let l = x(u(e, 7.9 + .3, 9.2));
                        for (let e of _) e.style.opacity = String(l);
                        M.style.opacity = String(u(e, 7.9 + .3, 9.2));
                        let d = (Math.round(-a / L) % C + C) % C;
                        d !== ex && (ex = d, t.onFront(d)), $.style.opacity = String(u(e, 9, 9.6))
                    }

                    function ev() {
                        let e;
                        e = w[0].offsetWidth, ea = w[0].offsetHeight, et = e * l(C);
                        let a = Math.min(2, window.devicePixelRatio || 1),
                            s = r.clientWidth,
                            i = r.clientHeight;
                        b.width = Math.round(s * a), b.height = Math.round(i * a), E.setTransform(a, 0, 0, a, 0, 0);
                        let n = getComputedStyle(g);
                        O = [1, 2, 3, 4].map(e => n.getPropertyValue(`--hr-petal-${e}`).trim() || "#d9a24c"), K = n.getPropertyValue("--hr-table").trim() || "#d9cbc1";
                        let d = ee(v);
                        U = Math.max(Math.min(d.w, d.h) / 440, .7), G = [0, 1, 2, 3, 4, 5].map(() => new Float32Array(2 * R)), W.forEach((e, t) => {
                            G[0][2 * t] = d.x + (1.3 * e.sx - .15) * d.w, G[0][2 * t + 1] = -20 - e.sy * i * .7
                        });
                        let o = Math.min(.6 * d.w, .95 * d.h),
                            m = .64 * o,
                            u = d.x + d.w / 2 - o / 2,
                            h = d.y + .44 * d.h - m / 2;
                        f([
                            [u, h],
                            [u + o, h],
                            [u + o, h + m],
                            [u, h + m],
                            [u, h],
                            [u + o / 2, h + .55 * m],
                            [u + o, h]
                        ], R, !1).forEach((e, t) => {
                            G[1][2 * t] = e[0], G[1][2 * t + 1] = e[1]
                        }), V = Math.min(.1 * d.w, .13 * d.h), Z = [];
                        for (let e = 0; e < R; e++) {
                            let t = Math.floor(e / P),
                                a = e % P,
                                s = d.x + d.w * [.22, .5, .78][t % 3],
                                r = d.y + d.h * (t < 3 ? .28 : .66);
                            0 === a && Z.push([s, r]);
                            let l = a / P * Math.PI * 2 + t;
                            G[2][2 * e] = s + Math.cos(l) * V, G[2][2 * e + 1] = r + Math.sin(l) * V
                        }
                        let p = t.eventCounts,
                            x = p.reduce((e, t) => e + t, 0) || 1,
                            y = p.map(e => Math.round(e / x * R));
                        y[y.length - 1] += R - y.reduce((e, t) => e + t, 0);
                        let N = Math.max(7, 9 * U),
                            _ = d.y + .8 * d.h,
                            M = p.map((e, t) => d.x + d.w * ((t + 1) / (p.length + 1))),
                            $ = 0;
                        if (y.forEach((e, t) => {
                                for (let a = 0; a < e; a++) {
                                    let e = $ + a;
                                    G[3][2 * e] = M[t] + (a % 5 - 2) * N, G[3][2 * e + 1] = _ - Math.floor(a / 5) * N
                                }
                                $ += e;
                                let a = T[t];
                                a && (a.style.left = `${M[t]-d.x}px`, a.style.top = `${_-d.y+14}px`)
                            }), j) {
                            let e = ee(j);
                            f(s < 768 ? function(e) {
                                let t = e.x - 6,
                                    a = e.w + 12,
                                    s = e.y + .92 * e.h,
                                    r = Math.max(8, .28 * e.h),
                                    l = [];
                                for (let e = 0; e <= 120; e++) {
                                    let i = e / 120,
                                        n = 40 * Math.max(0, .12 - Math.min(i, 1 - i));
                                    l.push([t + a * i, s + r * Math.sin(Math.PI * i) - n])
                                }
                                return l
                            }(e) : function(e) {
                                let t = e.x + e.w / 2,
                                    a = e.y + e.h / 2 + .05 * e.h,
                                    s = e.w / 2 + 20,
                                    r = e.h / 2 + 12,
                                    l = 2 * Math.PI + .8,
                                    i = [];
                                for (let e = 0; e <= 240; e++) {
                                    let n = e / 240,
                                        d = 2.2 + l * n,
                                        c = .94 + .1 * n + .022 * Math.sin(3 * d + 1.3);
                                    n < .07 && (c -= (.07 - n) * 2.4);
                                    let o = s * c * Math.cos(d),
                                        m = r * c * Math.sin(d);
                                    i.push([t + .9987502603949663 * o - -.04997916927067833 * m, a + -.04997916927067833 * o + .9987502603949663 * m])
                                }
                                return i
                            }(e), D, !1).forEach((e, t) => {
                                G[4][2 * t] = e[0], G[4][2 * t + 1] = e[1]
                            }), X = [e.cx, e.cy]
                        } else
                            for (let e = 0; e < D; e++) G[4][2 * e] = G[3][2 * e], G[4][2 * e + 1] = G[3][2 * e + 1];
                        ey(14.2, 0, 0);
                        let L = ee(w[0].querySelector("img") ? ? w[0]),
                            A = f([
                                [L.x, L.y],
                                [L.x + L.w, L.y],
                                [L.x + L.w, L.y + L.h],
                                [L.x, L.y + L.h]
                            ], q, !0);
                        Y = new Map, c.forEach((e, t) => {
                            let [a, s, r] = e, l = B[t];
                            Y.set(l, {
                                x: L.x + a * L.w,
                                y: L.y + s * L.h,
                                a: r
                            });
                            let i = 1.8 * Q(W[l]) * 2,
                                n = k[t];
                            n && (n.style.width = `${i}px`, n.style.height = `${.62*i}px`)
                        }), A.forEach((e, t) => {
                            let a = D + t;
                            G[4][2 * a] = e[0], G[4][2 * a + 1] = e[1]
                        });
                        for (let e = D; e < R; e++) {
                            let t = W[e],
                                a = Y.get(e);
                            if (a) G[5][2 * e] = a.x, G[5][2 * e + 1] = a.y;
                            else {
                                let a = G[4][2 * e] - L.cx,
                                    s = G[4][2 * e + 1] - L.cy,
                                    r = Math.hypot(a, s) || 1,
                                    l = 50 + .4 * t.fy;
                                G[5][2 * e] = G[4][2 * e] + a / r * l + .3 * t.fx, G[5][2 * e + 1] = G[4][2 * e + 1] + s / r * l + 40
                            }
                        }
                        let I = (e, t, a) => {
                            e && (e.style.left = `${t-d.x}px`, e.style.top = `${a-d.y}px`)
                        };
                        I(S[0], d.x + d.w / 2, h + m + 18), I(S[1], d.x + d.w / 2, d.y + .66 * d.h + V + 18), I(S[2], d.x + d.w / 2, _ - Math.ceil(Math.max(...y) / 5) * N - 34)
                    }

                    function ej(e) {
                        E.clearRect(0, 0, b.width, b.height);
                        let t = u(e, 3.5, 4.2) * (1 - u(e, 4.6, 5));
                        if (t > 0) {
                            for (let [e, a] of (E.fillStyle = K, E.globalAlpha = .8 * t, Z)) E.beginPath(), E.arc(e, a, .62 * V, 0, 7), E.fill();
                            E.globalAlpha = 1
                        }
                        let a = (t, a, s) => {
                            let r = u(e, a, a + .3) * (1 - u(e, s, s + .25));
                            return t && (t.style.opacity = String(r)), r
                        };
                        a(S[0], 2.1, 2.9), a(S[1], 3.9, 4.6);
                        let s = a(S[2], 5.4, 6.3);
                        for (let e of T) e.style.opacity = String(s);
                        let r = Math.max(0, e - 9.2);
                        ey(e, es + 5 * eh, 2.5 * ep);
                        let l = 1 - u(e, 8.95, 9.2);
                        for (let t of k) t.style.opacity = String(e < 8 ? 0 : 1 - l);
                        let i = -1;
                        for (let t = o.length - 1; t >= 0; t--)
                            if (e >= o[t][0]) {
                                i = t;
                                break
                            }
                        for (let t = 0; t < R; t++) {
                            var n, d, c, f, g, y;
                            let a, s, v = W[t],
                                j = 0,
                                b = 1,
                                w = null,
                                N = 1;
                            if (i < 0) a = G[0][2 * t], s = G[0][2 * t + 1];
                            else {
                                let [n, d] = o[i], c = m((e - n) / (d - n)), f = m((c - v.d) / (1 - .42)), g = 0 === i ? 1 - Math.pow(1 - f, 2.4) : p(f), y = G[i][2 * t], k = G[i][2 * t + 1], _ = G[i + 1][2 * t], M = G[i + 1][2 * t + 1], $ = _ - y, S = M - k, T = Math.hypot($, S) || 1, E = Math.sin(Math.PI * g) * v.arc * (0 === i ? .3 : 1);
                                if (a = y + $ * g - S / T * E, s = k + S * g + $ / T * E, j = +(f > 0 && f < 1), 0 === i) {
                                    let t = 1 - g;
                                    a += 34 * Math.sin(2.1 * e + v.ph) * t, s += 8 * Math.cos(1.3 * e + v.ph) * t
                                }
                                if (3 === i && t < D && f >= 1 && !A) {
                                    let e = 1 + .018 * Math.sin(1.7 * r + .35 * t);
                                    a = X[0] + (a - X[0]) * e, s = X[1] + (s - X[1]) * e
                                }
                                if (3 === i && t >= D && e >= 8) {
                                    let r = Y.get(t),
                                        i = m((u(e, 8, 9.2) - .5 * v.d) / .79),
                                        n = p(i),
                                        d = G[4][2 * t],
                                        c = G[4][2 * t + 1],
                                        o = G[5][2 * t],
                                        f = G[5][2 * t + 1];
                                    if (r) {
                                        if (l <= 0) continue;
                                        a = h(d, o, n), s = h(c, f, n) - 14 * Math.sin(Math.PI * n), w = h(v.rot + 8 * v.spin * .35, r.a, n), N = h(1, 1.8, n), b = l, H[t] = F[t] = 0
                                    } else {
                                        let t = x(i);
                                        if (a = h(d, o, t) + 8 * Math.sin(2 * e + v.ph) * i, s = h(c, f, t), (b = 1 - u(i, .1, .7)) <= 0) continue
                                    }
                                }
                            }
                            if (null === w && J) {
                                let e = a + H[t] - J[0],
                                    r = s + F[t] - J[1],
                                    l = Math.hypot(e, r);
                                if (l < 80 && l > 0) {
                                    let a = (80 - l) / 80 * 4;
                                    H[t] += e / l * a, F[t] += r / l * a
                                }
                            }
                            H[t] *= .93, F[t] *= .93, n = a + H[t], d = s + F[t], c = null !== w ? w : v.rot + e * v.spin * (.35 + .9 * j), f = Q(v) * N, g = O[v.c], y = b, E.save(), E.translate(n, d), E.rotate(c), E.fillStyle = g, E.globalAlpha = .94 * y, E.beginPath(), E.moveTo(-f, 0), E.quadraticCurveTo(-(.2 * f), -(.62 * f), f, 0), E.quadraticCurveTo(-(.2 * f), .62 * f, -f, 0), E.fill(), E.globalAlpha = .22 * y, E.strokeStyle = "#000", E.lineWidth = .6, E.beginPath(), E.moveTo(-(.7 * f), 0), E.lineTo(.6 * f, 0), E.stroke(), E.restore()
                        }
                    }
                    let eb = A || r.getBoundingClientRect().bottom < 0 ? 10.2 : 0,
                        ew = performance.now(),
                        eN = !0,
                        ek = 0;

                    function e_(e) {
                        ek = 0;
                        let t = Math.min(.05, (e - ew) / 1e3);
                        ew = e;
                        let a = Math.max(0, (eb += t) - 9.2);
                        if (eb >= 9.2 && !ei)
                            if (null !== el) {
                                let e = el - es;
                                es += e * Math.min(1, 5 * t), .04 > Math.abs(e) && (es = el, el = null)
                            } else es += ((ef || eg ? 0 : -3.2 * Math.min(1, a / 1.5)) + er) * t, er *= Math.exp(-(2.6 * t));
                        eb >= 9.2 ? (eh += (em - eh) * Math.min(1, 4 * t), ep += (eu - ep) * Math.min(1, 4 * t)) : eh = ep = 0, g.dataset.live = eb >= 9.2 ? "true" : "false", ej(eb), eM()
                    }

                    function eM() {
                        A || ek || !eN || document.hidden || (ek = requestAnimationFrame(e_))
                    }

                    function e$() {
                        ew = performance.now(), eM()
                    }

                    function eS() {
                        g.dataset.live = "true", ej(eb)
                    }
                    let eT = new AbortController,
                        eE = (e, t, a) => e.addEventListener(t, a, {
                            signal: eT.signal
                        });
                    eE(r, "pointermove", e => {
                        let t = r.getBoundingClientRect();
                        "mouse" === e.pointerType && (J = [e.clientX - t.left, e.clientY - t.top]);
                        let a = g.getBoundingClientRect();
                        if (A || (em = m((e.clientX - a.left) / a.width * 2 - 1, -1, 1), eu = m((e.clientY - a.top) / a.height * 2 - 1, -1, 1)), !ei) return;
                        let s = performance.now(),
                            l = e.clientX - en,
                            i = 180 / Math.PI / et * 1.05;
                        es += l * i, ec += Math.abs(l), er = .6 * er + l * i / Math.max(.008, (s - ed) / 1e3) * .4, en = e.clientX, ed = s, A && eS()
                    }), eE(r, "pointerleave", () => {
                        J = null, em = eu = 0
                    }), eE(g, "pointerenter", () => {
                        ef = !0
                    }), eE(g, "pointerleave", () => {
                        ef = !1
                    }), eE(g, "focusin", () => {
                        ef = !0
                    }), eE(g, "focusout", () => {
                        ef = !1
                    }), eE(g, "pointerdown", e => {
                        var t, a;
                        if (eb >= 9.2) {
                            ei = !0, eg = !0, el = null, er = 0, en = e.clientX, ed = performance.now(), ec = 0, eo = (null == (t = (a = e.target).closest) ? void 0 : t.call(a, "[data-card]")) ? ? null, g.dataset.drag = "true";
                            try {
                                g.setPointerCapture(e.pointerId)
                            } catch {}
                        }
                    });
                    let eC = () => {
                        if (ei) {
                            if (ei = !1, delete g.dataset.drag, ec < 6) {
                                if (er = 0, eo) {
                                    let e = -Number(eo.dataset.card) * L;
                                    el = e + 360 * Math.round((es - e) / 360)
                                }
                            } else er = A ? 0 : m(er, -400, 400);
                            A && (null !== el && (es = el), el = null, eS())
                        }
                    };
                    eE(g, "pointerup", eC), eE(g, "pointercancel", eC), eE(g, "keydown", e => {
                        !(eb >= 9.2) || "ArrowLeft" !== e.key && "ArrowRight" !== e.key || (e.preventDefault(), eg = !0, el = (null !== el ? el : Math.round(es / L) * L) + ("ArrowLeft" === e.key ? L : -L), A && (es = el, el = null, eS()))
                    }), document.addEventListener("visibilitychange", () => {
                        document.hidden || e$()
                    }, {
                        signal: eT.signal
                    });
                    let eL = new IntersectionObserver(e => {
                        var t;
                        (eN = (null == (t = e[0]) ? void 0 : t.isIntersecting) ? ? !0) && e$()
                    });
                    eL.observe(r);
                    let eA = 0,
                        eI = new ResizeObserver(() => {
                            window.clearTimeout(eA), eA = window.setTimeout(() => {
                                ev(), ej(eb)
                            }, 60)
                        });
                    eI.observe(r), eI.observe(w[0]);
                    let eR = new MutationObserver(() => {
                        ev(), ej(eb)
                    });
                    return eR.observe(document.documentElement, {
                        attributes: !0,
                        attributeFilter: ["class"]
                    }), ev(), A ? eS() : e$(), () => {
                        eT.abort(), eL.disconnect(), eI.disconnect(), eR.disconnect(), window.clearTimeout(eA), ek && cancelAnimationFrame(ek)
                    }
                }({
                    stage: s,
                    scene: e,
                    ring: e.querySelector(`.${g.default.ring}`),
                    viz: e.querySelector(`.${g.default.viz}`),
                    whole: s.querySelector("[data-hero-whole]"),
                    canvas: t,
                    cards: r(`.${g.default.card}`),
                    shades: r(`.${g.default.shade}`),
                    spots: r(`.${g.default.spot}`),
                    bands: r(`.${g.default.band}`),
                    floor: e.querySelector(`.${g.default.floor}`),
                    caption: a,
                    beats: r(`.${g.default.beat}`),
                    columns: r(`.${g.default.column}`)
                }, {
                    eventCounts: w.events.map(e => e.count),
                    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
                    onFront: S
                })
            }, [E]), 0 === E) return null;
        let L = N[$] ? ? N[0];
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("noscript", {
                children: (0, t.jsx)("style", {
                    children: j
                })
            }), (0, t.jsxs)("div", {
                className: g.default.fit,
                children: [(0, t.jsxs)("div", {
                    ref: k,
                    className: g.default.scene,
                    style: {
                        "--hr-k": l(E)
                    },
                    "data-phase": "intro",
                    tabIndex: 0,
                    role: "group",
                    "aria-roledescription": "carousel",
                    "aria-label": w.scene,
                    "aria-describedby": T,
                    children: [(0, t.jsx)("div", {
                        className: g.default.floor
                    }), (0, t.jsxs)("div", {
                        className: g.default.viz,
                        "aria-hidden": !0,
                        children: [(0, t.jsx)("div", {
                            className: g.default.beat,
                            children: w.beatInvitation
                        }), (0, t.jsx)("div", {
                            className: g.default.beat,
                            children: w.beatTables
                        }), (0, t.jsx)("div", {
                            className: g.default.beat,
                            children: w.beatRsvps
                        }), w.events.map(e => (0, t.jsxs)("div", {
                            className: g.default.column,
                            children: [e.name, (0, t.jsx)("br", {}), e.count]
                        }, e.name))]
                    }), (0, t.jsxs)("div", {
                        className: g.default.ring,
                        children: [(0, t.jsx)("div", {
                            className: g.default.band
                        }), (0, t.jsx)("div", {
                            className: `${g.default.band} ${g.default.bandInner}`
                        }), N.map((e, a) => {
                            let r = (a * C % 360 + 540) % 360 - 180;
                            return (0, t.jsxs)("div", {
                                className: g.default.card,
                                "data-card": a,
                                style: {
                                    transform: `rotateY(${a*C}deg) translateZ(var(--r))`,
                                    "--edge": n(r).toFixed(2)
                                },
                                children: [(0, t.jsxs)("div", {
                                    className: g.default.front,
                                    children: [(0, t.jsx)(s.default, {
                                        src: e.image,
                                        alt: a === $ ? e.alt : "",
                                        width: 540,
                                        height: 960,
                                        sizes: "(max-width: 520px) 94px, 196px",
                                        loading: "lazy",
                                        fetchPriority: "low",
                                        draggable: !1
                                    }), (0, t.jsx)("i", {
                                        className: g.default.shade,
                                        style: {
                                            opacity: i(r)
                                        }
                                    }), 0 === a && c.map((e, a) => {
                                        let [s, r, l] = e;
                                        return (0, t.jsx)("svg", {
                                            "aria-hidden": !0,
                                            className: g.default.spot,
                                            viewBox: "-1 -.62 2 1.24",
                                            style: {
                                                left: `${100*s}%`,
                                                top: `${100*r}%`,
                                                transform: `translate(-50%,-50%) rotate(${l}rad)`,
                                                fill: `var(--hr-petal-${d[a]})`
                                            },
                                            children: (0, t.jsx)("path", {
                                                d: "M-1 0Q-.2 -.62 1 0Q-.2 .62 -1 0Z"
                                            })
                                        }, a)
                                    })]
                                }), (0, t.jsx)("div", {
                                    className: g.default.back
                                })]
                            }, e.slug)
                        })]
                    })]
                }), (0, t.jsxs)("p", {
                    ref: M,
                    className: g.default.caption,
                    children: [(0, t.jsx)("i", {
                        "aria-hidden": !0,
                        className: g.default.dot
                    }), (0, t.jsx)("span", {
                        id: T,
                        className: "sr-only",
                        "aria-live": "polite",
                        "aria-atomic": "true",
                        children: L.name
                    }), (0, t.jsx)("b", {
                        "aria-hidden": !0,
                        className: g.default.name,
                        children: L.name
                    }), (0, t.jsx)(r.L, {
                        href: `/demos/${L.slug}`,
                        className: g.default.use,
                        children: w.useTemplate
                    }), (0, t.jsx)("span", {
                        className: g.default.hint,
                        children: w.dragHint
                    })]
                })]
            }), (0, t.jsx)("canvas", {
                ref: _,
                className: g.default.canvas,
                "aria-hidden": !0
            })]
        })
    }, "HeroRingFallback", 0, function() {
        return (0, t.jsxs)("div", {
            className: g.default.fit,
            children: [(0, t.jsx)("div", {
                "aria-hidden": !0,
                className: g.default.scene
            }), (0, t.jsx)("p", {
                "aria-hidden": !0,
                className: g.default.caption
            })]
        })
    }], 859708)
}, 345634, e => {
    e.v({
        rise: "qsIa4G_rise",
        slot: "qsIa4G_slot",
        word: "qsIa4G_word"
    })
}, 600079, e => {
    e.v({
        back: "_5llksG_back",
        band: "_5llksG_band",
        bandInner: "_5llksG_bandInner",
        beat: "_5llksG_beat",
        canvas: "_5llksG_canvas",
        caption: "_5llksG_caption",
        card: "_5llksG_card",
        column: "_5llksG_column",
        dot: "_5llksG_dot",
        fit: "_5llksG_fit",
        floor: "_5llksG_floor",
        front: "_5llksG_front",
        hint: "_5llksG_hint",
        name: "_5llksG_name",
        ring: "_5llksG_ring",
        scene: "_5llksG_scene",
        shade: "_5llksG_shade",
        spot: "_5llksG_spot",
        use: "_5llksG_use",
        viz: "_5llksG_viz"
    })
}]);

//# debugId=254bfe3e-8637-9c9d-14d2-0f5cc3669f78