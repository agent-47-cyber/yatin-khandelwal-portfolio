mod components;
mod data;
mod fx_bridge;
mod pages;

use leptos::prelude::*;
use leptos_router::components::{Route, Router, Routes};
use leptos_router::path;
use send_wrapper::SendWrapper;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;

use crate::components::arsenal::ArsenalStackSection;
use crate::components::chronicle::ChronicleSection;
use crate::components::cinema_reel::CinemaReelSection;
use crate::components::colophon::ContactColophon;
use crate::components::freelance::FreelanceSection;
use crate::components::hero_stage::TsushimaHeroStage;
use crate::components::katana_rail::ScrollKatanaRail;
use crate::components::marquee::{CrossMarqueeDivider, HeroDiagonalMarquee};
use crate::components::preloader::TsushimaPreloader;
use crate::components::receipts::ReceiptsSection;
use crate::components::tales::TalesSection;
use crate::components::top_bar::TsushimaTopBar;
use crate::data::SITE_CONFIG;
use crate::fx_bridge::{destroy_portfolio_fx, init_cursor_and_slashes, init_portfolio_fx};
use crate::pages::mission_detail::MissionDetailPage;

#[component]
fn KatanaCursorLayer() -> impl IntoView {
    Effect::new(move |_| {
        init_cursor_and_slashes();
    });

    view! {
        <>
            <canvas
                id="katana-slash-canvas"
                aria-hidden="true"
                class="pointer-events-none fixed inset-0 z-[97]"
            />
            <div
                id="katana-cursor-ring"
                aria-hidden="true"
                class="pointer-events-none fixed top-0 left-0 z-[99] hidden lg:block h-8 w-8 rounded-full border border-[#B52328]/85 shadow-[0_0_14px_rgba(181,35,40,0.55)] transition-opacity duration-150 opacity-0"
            />
            <div
                id="katana-cursor-blade"
                aria-hidden="true"
                class="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block origin-top-left opacity-0 will-change-transform drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
            >
                <img
                    src=SITE_CONFIG.katana_cursor_image
                    alt=""
                    class="h-16 w-16 object-contain pointer-events-none select-none"
                />
            </div>
            <div
                id="katana-inspect-pill"
                aria-hidden="true"
                class="pointer-events-none fixed top-0 left-0 z-[101] hidden lg:flex items-center gap-1.5 bg-[#B52328] text-[#F8F2EA] border border-[#F8F2EA]/50 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.2em] uppercase shadow-xl opacity-0 will-change-transform transition-opacity duration-150"
            >
                <span>"READ ↗"</span>
            </div>
        </>
    }
}

#[component]
fn HomePage() -> impl IntoView {
    let (scroll_progress, set_scroll_progress) = signal(0.0f64);
    let (active_scene, set_active_scene) = signal(0usize);

    Effect::new(move |_| {
        let on_progress = SendWrapper::new(Closure::<dyn Fn(f64)>::wrap(Box::new(move |p: f64| {
            set_scroll_progress.set(p);
        })));
        let on_scene = SendWrapper::new(Closure::<dyn Fn(usize)>::wrap(Box::new(move |idx: usize| {
            set_active_scene.set(idx);
        })));

        let prog_fn = SendWrapper::new(on_progress.as_ref().unchecked_ref::<js_sys::Function>().clone());
        let scene_fn = SendWrapper::new(on_scene.as_ref().unchecked_ref::<js_sys::Function>().clone());

        request_animation_frame(move || {
            init_portfolio_fx(&prog_fn, &scene_fn);
        });

        on_cleanup(move || {
            destroy_portfolio_fx();
            drop(on_progress);
            drop(on_scene);
        });
    });

    view! {
        <div class="relative min-h-screen bg-[#110E0D]">
            <TsushimaPreloader />
            <div
                id="tsushima-3d-stage"
                aria-hidden="true"
                class="pointer-events-none fixed inset-0 w-screen h-screen z-[15] opacity-35 transition-opacity duration-300"
            />
            <TsushimaTopBar scroll_progress=scroll_progress />
            <ScrollKatanaRail scroll_progress=scroll_progress />

            <main>
                <TsushimaHeroStage active_scene=active_scene />
                <HeroDiagonalMarquee />
                <TalesSection />
                <CrossMarqueeDivider />
                <ArsenalStackSection />
                <CinemaReelSection />
                <ChronicleSection />
                <ReceiptsSection />
                <FreelanceSection />
                <ContactColophon />
            </main>
        </div>
    }
}

#[component]
fn App() -> impl IntoView {
    view! {
        <Router>
            <KatanaCursorLayer />
            <Routes fallback=|| view! { <HomePage /> }>
                <Route path=path!("/") view=HomePage />
                <Route path=path!("/missions/:slug") view=MissionDetailPage />
            </Routes>
        </Router>
    }
}

fn main() {
    console_error_panic_hook::set_once();
    mount_to_body(App);
}
