"""Browser checks for the built setup wizard. Run from docs/ as described in README.md."""

import os
from pathlib import Path
from urllib.parse import urlsplit

import pytest
from playwright.sync_api import expect, sync_playwright

SETUP = "https://glow.test/setup/"
BUILD = Path(__file__).resolve().parents[1] / "build"
KEY = "glow-setup-v2"


def serve(route):
    """Serve the build locally, including offline stand-ins for release manifests."""
    url = urlsplit(route.request.url)
    if url.path.endswith("/manifest.json"):
        route.fulfill(
            json={"version": "test", "builds": [
                {"chipFamily": "ESP32", "parts": [{"path": "test.bin", "offset": 0}]}
            ]},
            headers={"Access-Control-Allow-Origin": "*"},
        )
        return
    path = (BUILD / url.path.lstrip("/")).resolve()
    if path.is_dir():
        path /= "index.html"
    if url.hostname == "glow.test" and path.is_relative_to(BUILD) and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()


@pytest.fixture(scope="module")
def browser():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE"))
        yield browser
        browser.close()


@pytest.fixture
def page(browser):
    page = browser.new_page(reduced_motion="reduce")
    page.route("**/*", serve)
    errors = []
    page.on("pageerror", lambda error: errors.append(error))
    page.set_default_timeout(5000)
    yield page
    page.close()
    assert not errors


def test_resume_discards_stale_fields(page):
    page.goto(SETUP)
    saved = dict(existing=False, board="esp32c3", led="off", step="wiring",
                 done=["meter", "board", "obsolete"], wires=["VCC", "unknown", "VCC"],
                 meter="led", imp=13, checked=True, status="measuring", obsolete="discard")
    page.evaluate("([key, data]) => localStorage.setItem(key, JSON.stringify(data))", [KEY, saved])
    page.reload()
    page.click("[data-continue]")
    expect(page.locator("[data-wired]")).to_have_text("1 of 3 wires connected")
    expect(page.locator("[data-checks]")).to_contain_text("GPIO10")
    restored = page.evaluate("key => JSON.parse(localStorage.getItem(key))", KEY)
    assert restored["imp"] == 0
    assert restored["wires"] == ["VCC"]
    assert restored["done"] == ["board"]
    assert {"checked", "status", "obsolete"}.isdisjoint(restored)


def test_reload_keeps_label_but_requires_fresh_readings(page):
    page.goto(SETUP + "?board=esp32&led=on&label=1000#pulses")
    page.check("[value=measuring]")
    page.check("[data-confirm-rate]")
    page.reload()
    expect(page.locator("[data-rate-line]")).to_have_text("1000 imp/kWh")
    expect(page.locator("[data-confirm-rate]")).not_to_be_checked()
    expect(page.locator("[name=status]:checked")).to_have_count(0)


def test_signal_retry_and_start_over(page):
    page.goto(SETUP)
    page.click("[data-route=existing]")
    page.check("[value=waiting]")
    expect(page.locator("[data-status-for=waiting]")).to_be_visible()
    page.click("[data-next]")
    page.click('[data-panel=done] a[href="#pulses"]')
    page.check("[value=measuring]")
    page.click("[data-next]")
    expect(page.locator("[data-outcome]")).to_have_text("Glow is receiving pulses")
    page.click("[data-restart]")
    expect(page.locator("[data-continue]")).to_be_hidden()
    page.click("[data-route=existing]")
    expect(page.locator("[name=status]:checked")).to_have_count(0)


def test_handoff_does_not_transfer_device_checks(page):
    page.add_init_script("delete Navigator.prototype.serial; delete Navigator.prototype.usb;")
    page.add_init_script("Object.defineProperty(navigator, 'clipboard', {value: undefined})")
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(SETUP + "?board=esp32c3&led=off&label=2000#firmware")
    page.click("[data-copy]")
    # A denied clipboard write displays the link for manual copying.
    expect(page.locator("[data-copied]")).to_contain_text("board=esp32c3&led=off&label=2000")
    link = page.inner_text("[data-copied]")
    page.click("[data-next]")
    page.click("[data-next]")
    page.check("[value=measuring]")
    page.check("[data-confirm-rate]")
    page.goto(link)
    expect(page.locator("[value=basic]")).to_be_checked()
    expect(page).to_have_url(SETUP + "#firmware")
    expect(page.locator("[data-confirm-rate]")).not_to_be_checked()
    expect(page.locator("[name=status]:checked")).to_have_count(0)
    page.goto(SETUP + "?board=obsolete&led=off&label=2000#firmware")
    expect(page.locator("[data-panel=board]")).to_be_visible()
    expect(page.locator("[data-hint]")).to_contain_text("incomplete")
    expect(page.locator("[value=off]")).to_be_checked()


@pytest.mark.parametrize("led,variant", [("on", "standard"), ("off", "basic")])
def test_retry_after_port_open_fails(page, led, variant):
    page.add_init_script("""
        navigator.serial.requestPort = async () => ({
          open: async () => { throw new Error('Port disconnected'); }
        });
    """)
    page.goto(SETUP + f"?board=esp32&led={led}#firmware")
    page.on("dialog", lambda dialog: dialog.dismiss())
    for _ in range(2):
        with page.expect_event("dialog") as dialog:
            page.click("[data-connect]")
        assert dialog.value.message == "Port disconnected"
        expect(page.locator(f"[value={variant}]")).to_be_checked()
    page.click("[data-panel=firmware] summary")
    expect(page.locator('a[href="/faq/change-wifi/"]')).to_be_visible()
    page.click("[data-next]")
    page.click("[data-panel=homeassistant] summary")
    help_text = page.locator("[data-panel=homeassistant] details")
    expect(help_text).to_contain_text("already listed")
    expect(help_text).to_contain_text("6053")
