"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle, FiShield, FiFileText, FiMapPin, FiCheck, FiLink, FiImage } from "react-icons/fi";
import { TbScale, TbPlaneDeparture, TbPlane, TbCoin, TbShirt, TbBox, TbTruckDelivery, TbUsers, TbPackage, TbArticle, TbFileInvoice, TbShoppingCart } from "react-icons/tb";
import Image from "next/image";
import { FiShoppingBag, FiStar, FiSmartphone, FiMonitor, FiTablet } from "react-icons/fi";
import { TbHeartHandshake, TbToolsKitchen2, TbBuildingSkyscraper, TbTag, TbClock, TbCalculator } from "react-icons/tb";
import "../styles/ProjectBanner.css";

/*
 * Illustrated banners for live client projects that have no screenshot.
 * Copy and features are taken from each product's public website; the UI
 * pieces are a stylised illustration, not a screenshot.
 * Everything is sized in container units, so one banner fits the small
 * card and the large featured card alike.
 */

const TaxBridge = () => (
    <div className="pb pb--tax">
        <span className="pb__glow" aria-hidden="true" />

        <div className="pb__copy">
            <span className="pb__brand">
                <span className="pb__logo"><TbScale /></span>
                TaxBridge
            </span>
            <span className="pb__title">
                Find Trusted <em>Tax Lawyers</em> in Bangladesh
            </span>
            <span className="pb__sub">Compare quotations · Pay securely through escrow</span>
            <span className="pb__cta">Post an RFQ</span>
        </div>

        <div className="pb__ui" aria-hidden="true">
            <div className="pb__card pb__card--main">
                <span className="pb__card-head">
                    <FiFileText /> Tax Return Filing
                </span>
                <span className="pb__row">
                    <span className="pb__avatar">A</span>
                    <span className="pb__lines"><i /><i /></span>
                    <span className="pb__price">Quote</span>
                </span>
                <span className="pb__row">
                    <span className="pb__avatar pb__avatar--2">M</span>
                    <span className="pb__lines"><i /><i /></span>
                    <span className="pb__price is-picked">Hired</span>
                </span>
            </div>

            <div className="pb__card pb__card--float pb__card--a">
                <FiShield /> Escrow secured
            </div>
            <div className="pb__card pb__card--float pb__card--b">
                <FiCheckCircle /> Verified lawyer
            </div>
        </div>
    </div>
);

/* ---------- Agrani: centred hero over a flight route ---------- */
const Agrani = () => (
    <div className="pb pb--agrani pb--center">
        <span className="pb__glow" aria-hidden="true" />
        <div className="pb__copy pb__copy--center">
            <span className="pb__brand">
                <span className="pb__logo"><TbPlaneDeparture /></span>
                Agrani Manpower
            </span>
            <span className="pb__title">
                Go Abroad for Work, <em>Without the Guesswork</em>
            </span>
            <span className="pb__sub">Jobs by country &amp; trade · Salary shown before you apply</span>
        </div>

        <div className="pb-route" aria-hidden="true">
            <span className="pb-route__from"><FiMapPin /> Dhaka</span>
            <span className="pb-route__line">
                <TbPlane className="pb-route__plane" />
            </span>
            <span className="pb-route__to">
                <i>Middle East</i>
                <i>Asia</i>
                <i>Europe</i>
            </span>
        </div>
    </div>
);

/* ---------- Garments: ERP dashboard window ----------
   Private client project: shows the modules built, never the client. */
const Garments = () => (
    <div className="pb pb--garments pb--dash">
        <aside className="pb-dash__side" aria-hidden="true">
            <span className="pb__logo"><TbShirt /></span>
            <span className="pb-dash__nav is-active"><TbShirt /><b>Merch</b></span>
            <span className="pb-dash__nav"><TbBox /><b>Inventory</b></span>
            <span className="pb-dash__nav"><TbCoin /><b>Accounts</b></span>
            <span className="pb-dash__nav"><TbUsers /><b>HRM</b></span>
        </aside>

        <div className="pb-dash__main">
            <span className="pb-dash__eyebrow">Garments ERP</span>
            <span className="pb__title">From Order to <em>Shipment</em></span>

            <div className="pb-dash__tiles" aria-hidden="true">
                <span className="pb-dash__tile"><b>Buyer Orders</b><i style={{ "--w": "72%" }} /></span>
                <span className="pb-dash__tile"><b>Stock Level</b><i style={{ "--w": "54%" }} /></span>
                <span className="pb-dash__tile"><b>Payroll</b><i style={{ "--w": "88%" }} /></span>
            </div>

            <div className="pb-dash__chart" aria-hidden="true">
                {[40, 62, 48, 75, 58, 88, 70, 95].map((h, i) => (
                    <i key={i} style={{ "--h": `${h}%` }} />
                ))}
            </div>
        </div>
    </div>
);

/* ---------- Picofast: shipment tracking timeline ---------- */
const PICO_STEPS = ["Booked", "Picked Up", "In Transit", "Delivered"];

const Picofast = () => (
    <div className="pb pb--picofast pb--track">
        <span className="pb__glow" aria-hidden="true" />
        <div className="pb-track__top">
            <div className="pb__copy">
                <span className="pb__brand">
                    <span className="pb__logo"><TbTruckDelivery /></span>
                    Picofast Courier
                </span>
                <span className="pb__title">
                    Every Parcel, <em>Delivered &amp; Tracked</em>
                </span>
            </div>
            <span className="pb-track__id" aria-hidden="true">
                <TbPackage />
                <span><b>Parcel</b><i>#PF-24A7</i></span>
            </span>
        </div>

        <div className="pb-track__line" aria-hidden="true">
            <span className="pb-track__bar"><TbTruckDelivery className="pb-track__truck" /></span>
            {PICO_STEPS.map((step, i) => (
                <span key={step} className={`pb-track__step${i < 3 ? " is-done" : ""}`}>
                    <i>{i < 3 ? <FiCheck /> : <FiMapPin />}</i>
                    <b>{step}</b>
                </span>
            ))}
        </div>
    </div>
);

/* ---------- Blog: light editorial article sheet ---------- */
const Blog = () => (
    <div className="pb pb--blog pb--editorial">
        <div className="pb-ed__tools" aria-hidden="true">
            <b>B</b><b><em>I</em></b><b>H1</b><FiLink /><FiImage />
        </div>

        <div className="pb-ed__sheet" aria-hidden="true">
            <span className="pb-ed__tag">Laravel · Blog</span>
            <span className="pb-ed__title">Write, Organize &amp; Publish</span>
            <span className="pb-ed__author">
                <span className="pb-ed__avatar" />
                <i /><i />
            </span>
            <span className="pb-ed__cover" />
            <span className="pb-ed__text"><i /><i /><i /></span>
            <span className="pb-ed__stamp"><FiCheckCircle /> Published</span>
        </div>

        <span className="pb-ed__brand">
            <span className="pb__logo"><TbArticle /></span>
            Blog Manager
        </span>
    </div>
);

/* ---------- Invoice: paper invoice with a PAID stamp ---------- */
const Invoice = () => (
    <div className="pb pb--invoice pb--doc">
        <span className="pb__glow" aria-hidden="true" />

        <div className="pb-doc__paper" aria-hidden="true">
            <span className="pb-doc__head">
                <b>INVOICE</b>
                <i>#INV-0042</i>
            </span>
            <span className="pb-doc__meta"><i /><i /></span>
            <span className="pb-doc__rows">
                <span><i /><i /></span>
                <span><i /><i /></span>
                <span><i /><i /></span>
            </span>
            <span className="pb-doc__total"><b>Total</b><i /></span>
            <span className="pb-doc__stamp">PAID</span>
        </div>

        <div className="pb__copy">
            <span className="pb__brand">
                <span className="pb__logo"><TbFileInvoice /></span>
                Invoice Manager
            </span>
            <span className="pb__title">
                Invoices, Created &amp; <em>Tracked</em>
            </span>
            <span className="pb__sub">Create, track and manage invoices in one place</span>
        </div>
    </div>
);

/* ---------- Smart Ordering: phone + API response ---------- */
const SmartOrder = () => (
    <div className="pb pb--smartorder pb--api">
        <span className="pb__glow" aria-hidden="true" />

        <div className="pb-api__phone" aria-hidden="true">
            <span className="pb-api__notch" />
            <span className="pb-api__product"><TbShoppingCart /></span>
            <span className="pb-api__lines"><i /><i /></span>
            <span className="pb-api__qty"><b>−</b><i>2</i><b>+</b></span>
            <span className="pb-api__btn">Place Order</span>
        </div>

        <div className="pb-api__right">
            <span className="pb__brand">
                <span className="pb__logo"><TbShoppingCart /></span>
                Smart Ordering
            </span>
            <span className="pb__title">
                Place Orders, <em>Verify Instantly</em>
            </span>
            <code className="pb-api__code" aria-hidden="true">
                <span><b className="m">POST</b> /api/orders</span>
                <span className="c">{"{ product_id: 12, qty: 2 }"}</span>
                <span><b className="ok">200 OK</b> <FiCheckCircle /> verified</span>
            </code>
        </div>
    </div>
);

/* ==========================================================
   Front-end projects: the real screenshot, staged in a scene
   ========================================================== */

const Shot = ({ img, alt, position = "top" }) => (
    <Image
        src={img}
        alt={alt}
        fill
        sizes="(max-width: 767px) 90vw, 420px"
        className="pb-shot"
        style={{ objectPosition: position }}
    />
);

/* ---------- Ziker App: phone on a calm green pattern ---------- */
const Ziker = ({ img, alt }) => (
    <div className="pb pb--ziker pb--phone">
        <span className="pb__glow" aria-hidden="true" />
        <div className="pb__copy">
            <span className="pb__brand">
                <span className="pb__logo"><TbHeartHandshake /></span>
                Ziker App
            </span>
            <span className="pb__title">
                Daily Zikr, <em>Counted with Calm</em>
            </span>
            <span className="pb__sub">Tasbih counter · Progress tracking · Rotating duas</span>
            <span className="pb-tags">
                <i>React</i><i>Bootstrap</i>
            </span>
        </div>

        <div className="pb-phone" aria-hidden="true">
            <span className="pb-phone__ring" />
            <div className="pb-phone__body">
                <span className="pb-phone__notch" />
                <div className="pb-phone__screen">
                    <Shot img={img} alt={alt} position="50% 30%" />
                </div>
            </div>
            <span className="pb-chip pb-chip--a"><FiSmartphone /> Mobile-first</span>
        </div>
    </div>
);

/* ---------- Aytor: laptop + sale tag ---------- */
const Aytor = ({ img, alt }) => (
    <div className="pb pb--aytor pb--laptop">
        <span className="pb__glow" aria-hidden="true" />

        <div className="pb-laptop" aria-hidden="true">
            <div className="pb-laptop__lid">
                <div className="pb-laptop__screen">
                    <Shot img={img} alt={alt} />
                </div>
            </div>
            <span className="pb-laptop__base" />
            <span className="pb-chip pb-chip--sale"><TbTag /> Up to 35% Off</span>
            <span className="pb-chip pb-chip--bag"><FiShoppingBag /> Add to cart</span>
        </div>

        <div className="pb__copy">
            <span className="pb__brand">
                <span className="pb__logo"><FiShoppingBag /></span>
                Aytor
            </span>
            <span className="pb__title">
                Shop Smarter, <em>Everywhere</em>
            </span>
            <span className="pb__sub">Responsive multi-category e-commerce storefront</span>
        </div>
    </div>
);

/* ---------- Restaurant: tilted poster + menu chips ---------- */
const Restaurant = ({ img, alt }) => (
    <div className="pb pb--restaurant pb--poster">
        <span className="pb__glow" aria-hidden="true" />
        <div className="pb__copy">
            <span className="pb__brand">
                <span className="pb__logo"><TbToolsKitchen2 /></span>
                Restaurant
            </span>
            <span className="pb__title">
                Taste First, <em>Order Fast</em>
            </span>
            <span className="pb__sub">Menus, dishes &amp; ordering in a rich, responsive layout</span>
        </div>

        <div className="pb-poster" aria-hidden="true">
            <div className="pb-poster__card">
                <Shot img={img} alt={alt} />
            </div>
            <span className="pb-chip pb-chip--a"><FiStar /> Popular Dishes</span>
            <span className="pb-chip pb-chip--order">Order Now</span>
        </div>
    </div>
);

/* ---------- Bizzency: responsive device stack ---------- */
const Bizzency = ({ img, alt }) => (
    <div className="pb pb--bizzency pb--devices">
        <span className="pb__glow" aria-hidden="true" />

        <div className="pb__copy pb__copy--center">
            <span className="pb__brand">
                <span className="pb__logo"><TbBuildingSkyscraper /></span>
                Bizzency
            </span>
            <span className="pb__title">
                Your Success, <em>Our Ambition</em>
            </span>
        </div>

        <div className="pb-devices" aria-hidden="true">
            <div className="pb-devices__desktop">
                <span className="pb-devices__bar"><i /><i /><i /></span>
                <div className="pb-devices__screen"><Shot img={img} alt={alt} /></div>
            </div>
            <div className="pb-devices__tablet">
                <div className="pb-devices__screen"><Shot img={img} alt="" position="20% top" /></div>
            </div>
            <span className="pb-chip pb-chip--a"><FiMonitor /> <FiTablet /> Fully responsive</span>
        </div>
    </div>
);

/* ==========================================================
   Static projects
   ========================================================== */

/* ---------- Clock: live analog face + digital pill, showing the
   visitor's local time. Styled after the project's own colours. */
const CLOCK_NUMS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const pad = (n) => String(n).padStart(2, "0");

// Time is read only after mount, so server and client HTML match.
function useNow() {
    const [now, setNow] = useState(null);
    useEffect(() => {
        let timer;
        const tick = () => {
            setNow(new Date());
            // align to the next full second
            timer = setTimeout(tick, 1000 - (Date.now() % 1000));
        };
        tick();
        return () => clearTimeout(timer);
    }, []);
    return now;
}

const Clock = () => {
    const now = useNow();

    let hDeg = 0, mDeg = 0, sDeg = 0, digital = null;
    if (now) {
        const h = now.getHours(), m = now.getMinutes(), sec = now.getSeconds();
        // angles keep growing through the day, so a hand never spins backwards at :00
        const daySeconds = h * 3600 + m * 60 + sec;
        sDeg = daySeconds * 6;
        mDeg = daySeconds * 0.1;
        hDeg = daySeconds / 120;
        digital = { h: pad(h % 12 || 12), m: pad(m), s: pad(sec), ap: h < 12 ? "AM" : "PM" };
    }

    return (
        <div className={`pb pb--clock pb--dial${now ? " is-live" : ""}`}>
            <span className="pb__glow" aria-hidden="true" />

            <div className="pb-dial" aria-hidden="true">
                <span className="pb-dial__orbit pb-dial__orbit--1"><i /></span>
                <span className="pb-dial__orbit pb-dial__orbit--2"><i /></span>
                <div className="pb-dial__face">
                    {CLOCK_NUMS.map((n, i) => (
                        <b key={n} style={{ "--a": `${i * 30}deg` }}><span>{n}</span></b>
                    ))}
                    <span className="pb-dial__hand pb-dial__hand--h" style={{ transform: `rotate(${hDeg}deg)` }} />
                    <span className="pb-dial__hand pb-dial__hand--m" style={{ transform: `rotate(${mDeg}deg)` }} />
                    <span className="pb-dial__hand pb-dial__hand--s" style={{ transform: `rotate(${sDeg}deg)` }} />
                    <span className="pb-dial__pin" />
                </div>
                <span className="pb-dial__digital">
                    {digital ? (
                        <>
                            <i className="h">{digital.h}</i>:<i className="m">{digital.m}</i>:<i className="s">{digital.s}</i>{" "}
                            <small>{digital.ap}</small>
                        </>
                    ) : (
                        <>
                            <i className="h">--</i>:<i className="m">--</i>:<i className="s">--</i>
                        </>
                    )}
                </span>
            </div>

            <div className="pb__copy">
                <span className="pb__brand">
                    <span className="pb__logo"><TbClock /></span>
                    Analog &amp; Digital Clock
                </span>
                <span className="pb__title">
                    Time, in <em>Two Styles</em>
                </span>
                <span className="pb__sub">Real-time analog face and digital display, built with vanilla JavaScript</span>
            </div>
        </div>
    );
};

/* ---------- Calculator: real screenshot + floating keys ---------- */
const Calculator = ({ img, alt }) => (
    <div className="pb pb--calc pb--keys">
        <span className="pb__glow" aria-hidden="true" />

        <div className="pb__copy">
            <span className="pb__brand">
                <span className="pb__logo"><TbCalculator /></span>
                Scientific Calculator
            </span>
            <span className="pb__title">
                Complex Math, <em>Simple Keys</em>
            </span>
            <span className="pb-fns">
                <i>sin</i><i>cos</i><i>log</i><i>n!</i><i>x^y</i><i>√</i>
            </span>
        </div>

        <div className="pb-keys" aria-hidden="true">
            <div className="pb-keys__device">
                <Shot img={img} alt={alt} position="48% 50%" />
            </div>
            <span className="pb-key pb-key--a">π</span>
            <span className="pb-key pb-key--b">√</span>
            <span className="pb-key pb-key--c">=</span>
        </div>
    </div>
);

const banners = { taxbridge: TaxBridge, agrani: Agrani, garments: Garments, picofast: Picofast,
    blog: Blog,
    invoice: Invoice,
    smartorder: SmartOrder,
    ziker: Ziker,
    aytor: Aytor,
    restaurant: Restaurant,
    bizzency: Bizzency,
    clock: Clock,
    calculator: Calculator,
};

export default function ProjectBanner({ name, image, title }) {
    const Banner = banners[name];
    if (!Banner) return null;
    return (
        <div className="pb-wrap">
            <Banner img={image} alt={title ? `${title} website screenshot` : ""} />
        </div>
    );
}
