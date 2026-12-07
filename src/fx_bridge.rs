use wasm_bindgen::prelude::*;
use wasm_bindgen::JsCast;
use wasm_bindgen_futures::JsFuture;

#[wasm_bindgen]
extern "C" {
    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = initCursorAndSlashes)]
    pub fn init_cursor_and_slashes();

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = initPortfolioFx)]
    pub fn init_portfolio_fx(
        on_scroll_progress: &js_sys::Function,
        on_hero_scene_change: &js_sys::Function,
    );

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = destroyPortfolioFx)]
    pub fn destroy_portfolio_fx();

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = startPreloaderSequence)]
    pub fn start_preloader_sequence(on_complete: &js_sys::Function);

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = skipPreloaderSequence)]
    pub fn skip_preloader_sequence(on_complete: &js_sys::Function);

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = scrollToSelector)]
    pub fn scroll_to_selector(selector: &str);

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = scrollToHeroScene)]
    pub fn scroll_to_hero_scene(idx: usize, total: usize);

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = setScrollLocked)]
    pub fn set_scroll_locked(locked: bool);

    #[wasm_bindgen(js_namespace = ["window", "__tsushimaFx"], js_name = refreshScrollTriggers)]
    pub fn refresh_scroll_triggers();
}

pub fn copy_text_with_fallback(text: &str) {
    let Some(window) = web_sys::window() else { return };
    let clipboard = window.navigator().clipboard();
    let _ = clipboard.write_text(text);

    if let Some(doc) = window.document() {
        if let Ok(el) = doc.create_element("textarea") {
            if let Ok(ta) = el.dyn_into::<web_sys::HtmlTextAreaElement>() {
                ta.set_value(text);
                let _ = ta.set_attribute("style", "position:fixed;opacity:0;pointer-events:none;");
                if let Some(body) = doc.body() {
                    let _ = body.append_child(&ta);
                    ta.select();
                    if let Ok(html_doc) = js_sys::Reflect::get(&doc, &JsValue::from_str("execCommand")) {
                        if let Some(fn_val) = html_doc.dyn_ref::<js_sys::Function>() {
                            let _ = fn_val.call1(&doc, &JsValue::from_str("copy"));
                        }
                    }
                    let _ = body.remove_child(&ta);
                }
            }
        }
    }
}

pub fn url_encode(input: &str) -> String {
    js_sys::encode_uri_component(input)
        .as_string()
        .unwrap_or_else(|| input.to_string())
}

pub async fn post_json(url: &str, body_json: &str) -> Result<u16, String> {
    let window = web_sys::window().ok_or_else(|| "No window".to_string())?;
    let opts = web_sys::RequestInit::new();
    opts.set_method("POST");
    opts.set_mode(web_sys::RequestMode::Cors);
    opts.set_body(&JsValue::from_str(body_json));

    let headers = web_sys::Headers::new().map_err(|e| format!("{e:?}"))?;
    headers
        .set("Content-Type", "application/json")
        .map_err(|e| format!("{e:?}"))?;
    headers
        .set("Accept", "application/json")
        .map_err(|e| format!("{e:?}"))?;
    opts.set_headers(&headers);

    let request = web_sys::Request::new_with_str_and_init(url, &opts)
        .map_err(|e| format!("{e:?}"))?;
    let resp_value = JsFuture::from(window.fetch_with_request(&request))
        .await
        .map_err(|e| format!("{e:?}"))?;
    let resp: web_sys::Response = resp_value.dyn_into().map_err(|e| format!("{e:?}"))?;
    if !resp.ok() {
        return Err(format!("HTTP {}", resp.status()));
    }
    Ok(resp.status())
}
