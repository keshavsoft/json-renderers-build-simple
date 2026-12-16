import items from "./items.json" with { type: "json" };

import spec from "https://keshavsoft.github.io/declarative-spec/json/v8/spec.json" with { type: "json" };

import "../../../../docs/dist/v17/min.js";

const targetHtmlId = "dom-render-container";

const start = () => {
    try {
        console.log("spec : ", spec);

        const localBase = structuredClone(spec?.headerBase);

        const result = window.ks.jsonRenderers.runInstructions.steps.runInstructions({
            instructions: [
                { type: "single", key: "buildHeaderNavItems" }
            ],
            base: localBase,
            data: { items },
            showLog: false
        });
        console.log("result : ", result);

        window.ks.jsonToDom.appendToDom({
            jsonSpec: result,
            targetHtmlId, appendPosition: "replace", showLog: false
        });

        setupCollapsibleHeaderNav();
    } catch (err) {
        console.error("V7 Table error:", err);
        const container = document.getElementById(targetHtmlId);
        if (container) {
            container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
        }
    }
};

const setupCollapsibleHeaderNav = () => {
    const styleId = "collapsible-header-nav-style";

    if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            @media (max-width: 991.98px) {
                [data-role="header-nav-list"] {
                    width: 100%;
                    max-height: 0;
                    overflow: hidden;
                    opacity: 0;
                    transition: max-height 0.25s ease, opacity 0.2s ease;
                    flex-basis: 100%;
                    justify-content: flex-start !important;
                    align-items: stretch;
                    text-align: left;
                }

                [data-role="header-nav-list"].show {
                    max-height: 240px;
                    opacity: 1;
                }

                [data-role="header-nav-list"] .nav-link {
                    position: relative;
                    display: flex;
                    width: 100%;
                    min-height: 44px;
                    padding: 10px 48px 10px 16px;
                    text-align: left !important;
                    border-radius: 8px;
                    justify-content: flex-start;
                }

                [data-role="header-nav-list"] .nav-link i {
                    position: absolute;
                    right: 16px;
                    top: 50%;
                    margin: 0 !important;
                    transform: translateY(-50%);
                }

                [data-role="header-nav-list"] li {
                    width: 100%;
                    text-align: left;
                }

                [data-role="header-nav-list"] .nav-link:hover {
                    background: rgba(255, 255, 255, 0.1);
                }

                [data-role="header-nav-list"] i {
                    display: inline-block !important;
                    margin: 0 8px 0 0 !important;
                    vertical-align: middle;
                }

                .header-nav-toggle {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 44px;
                    height: 44px;
                    padding: 8px;
                }

                .header-nav-toggle .hamburger-bar {
                    display: block;
                    width: 24px;
                    height: 2px;
                    margin: 3px 0;
                    background: #fff;
                    border-radius: 2px;
                    transition: transform 0.2s ease, opacity 0.2s ease;
                }

                .header-nav-toggle .hamburger-bars {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .header-nav-toggle[aria-expanded="true"] .hamburger-bar:nth-child(1) {
                    transform: translateY(8px) rotate(45deg);
                }

                .header-nav-toggle[aria-expanded="true"] .hamburger-bar:nth-child(2) {
                    opacity: 0;
                }

                .header-nav-toggle[aria-expanded="true"] .hamburger-bar:nth-child(3) {
                    transform: translateY(-8px) rotate(-45deg);
                }
            }

            @media (min-width: 992px) {
                .header-nav-toggle {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    const container = document.getElementById(targetHtmlId);
    const navList = container?.querySelector('[data-role="header-nav-list"]');
    const headerRow = navList?.closest(".d-flex");

    if (!navList || !headerRow) return;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "header-nav-toggle navbar-toggler border-0 text-white ms-auto d-lg-none";
    toggle.setAttribute("aria-controls", "header-nav-menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Toggle navigation");
    toggle.innerHTML = `
        <span class="hamburger-bars" aria-hidden="true">
            <span class="hamburger-bar"></span>
            <span class="hamburger-bar"></span>
            <span class="hamburger-bar"></span>
        </span>
    `;

    navList.id = "header-nav-menu";
    navList.classList.remove("show");
    headerRow.insertBefore(toggle, navList);

    toggle.addEventListener("click", () => {
        const isOpen = navList.classList.toggle("show");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navList.addEventListener("click", (event) => {
        if (event.target.closest("a") && window.innerWidth < 992) {
            navList.classList.remove("show");
            toggle.setAttribute("aria-expanded", "false");
        }
    });
};

start();
