# Local connection prototype (#1109)

Serve the standalone page from the repository root with
`python3 -m http.server 8011 --bind 127.0.0.1 --directory docs/static`.
Open [the preview](http://127.0.0.1:8011/setup/) in desktop Chromium and choose
**Try a demo**. This mode simulates pulse counts and never contacts a device.
The page also ships as `/setup/` in a Docusaurus build. Use a full page navigation
to load it independently of the docs app.

## Testing with hardware

Use a test device on a trusted LAN with the diagnostics from #1123, the default
node name and ESPHome 2026.12.3. Add the exact preview origin to the existing
web server section of a private test configuration before building it.

```yaml
web_server:
  id: esphome_web_server
  version: 3
  allowed_origins:
    - http://127.0.0.1:8011
```

Serve only this preview on that port while testing. Remove the exception after
the test. ESPHome authorizes the entire origin across web server endpoints.
Do not use a wildcard or grant the public documentation site access by default.
For deployment, evaluate a dedicated HTTPS origin without analytics or third-party
scripts. Hosting the preview under a path alone does not isolate its permissions.

1. Find the device's private IPv4 address via **Visit Device** in ESP Web Tools.
   Enter it in the preview and allow local network access if prompted.
2. Check the displayed name, version and address against the intended device.
   The preview checks the default Standard or Basic node name and expected
   entities from ESPHome's event stream. This is a compatibility check.
   It does not authenticate the device or encrypt local HTTP traffic.
3. Compare the count with **Pulses since boot**. Allow five seconds for updates.
   Disconnect the device, verify the recovery message and reconnect.
4. Only on a test meter, record the old pulse rate, save a different valid rate,
   verify it in the local web interface and restore the original rate. Changing
   this setting affects subsequent energy calculations.

The browser test used Chromium 149, simulated network permissions and an ESPHome
test server. Physical boards, USB handoff, Safari and Firefox remain unverified.
If the connection fails, use **Visit Device** or open the device IP address
directly in the browser. Under **Configuration**, check **Pulse rate** against
the meter label. Under **Diagnostics**, check **Measurement status** and the
pulse count if available. A manual connection needs no origin exception.
