const el = (id) => document.getElementById(id);
const rateId = "number/Pulse rate";
const countId = "text_sensor/Pulses since boot";
const statusId = "text_sensor/Measurement status";
const versionId = "text_sensor/Installed Version";
const statuses = ["Waiting for pulses", "Measuring", "No recent pulses"];
let session;

function localAddress() {
  const host = el("address").value.trim();
  const parts = host.split(".");
  if (parts.length !== 4 || parts.some(p => !/^(0|[1-9]\d{0,2})$/.test(p) || +p > 255)) return null;
  const [a, b] = parts.map(Number);
  if (a === 10 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31)) {
    return "http://" + host;
  }
  return null;
}

function notice(text) {
  el("message").textContent = text;
}

function stop(reason = "") {
  session?.abort.abort();
  session = null;
  el("start").hidden = false;
  el("device").hidden = true;
  el("address").disabled = el("submit").disabled = el("demo").hidden = false;
  el("cancel").hidden = true;
  el("manual").open = Boolean(reason);
  notice(reason);
  el("address").focus();
}

function showDevice(title, version, rate) {
  el("start").hidden = true;
  el("device").hidden = false;
  el("name").textContent = title;
  el("badge").textContent = session.base ? "Connected" : "Demo · simulated readings";
  el("identity").textContent = session.base
    ? el("address").value + " · Firmware " + version
    : "Changes in this preview only affect the demo.";
  el("activity").textContent = el("count").textContent = "Waiting…";
  el("rate").value = rate;
  el("save").disabled = false;
  el("save").textContent = session.base ? "Save pulse rate" : "Try pulse rate";
  el("manual").open = false;
  notice("");
  el("name").focus();
}

function connect(base) {
  const current = session = {base, abort: new AbortController()};
  const events = new EventSource(base + "/events");
  const values = new Map();
  let title, timer, ready = false;
  function timeout(ms) {
    clearTimeout(timer);
    timer = setTimeout(() => stop("No response from Glow. Check the IP address and try again."), ms);
  }
  current.abort.signal.onabort = () => {
    clearTimeout(timer);
    events.close();
  };
  timeout(30000);
  events.onerror = () => {
    if (session !== current) return;
    stop(ready ? "Connection lost. Reconnect to check the current pulse rate."
      : "Could not connect. Check network permission or use the local interface. Standard firmware may block direct access.");
  };

  function update(event) {
    if (session !== current) return;
    let data;
    try {
      data = JSON.parse(event.data);
    } catch {
      return stop("Unexpected response. Check the device address.");
    }
    if (event.type === "ping") {
      if (data?.title) {
        title = data.title;
        if (!/^(home-assistant-glow|glow-basic)-[0-9a-f]{6}$/i.test(title)) {
          return stop("This device does not identify as a supported Glow. Check the IP address.");
        }
      }
      if (ready) timeout(30000);
    } else if ([versionId, rateId, countId, statusId].includes(data?.id)) {
      values.set(data.id, data.value);
    }
    if (!ready) {
      const rate = Number(values.get(rateId));
      if (!title || !values.get(versionId) || !values.has(countId) ||
          !values.has(statusId) || !Number.isInteger(rate) || rate < 10 || rate > 10000) return;
      ready = true;
      timeout(30000);
      showDevice(title, values.get(versionId), rate);
    }
    const status = values.get(statusId);
    el("activity").textContent = statuses.includes(status) ? status : "Waiting…";
    const count = values.get(countId);
    el("count").textContent = /^\d+$/.test(count) ? count : "Waiting…";
  }
  events.addEventListener("ping", update);
  events.addEventListener("state", update);
}

el("address").oninput = () => {
  el("address").setCustomValidity("");
  el("open").hidden = !localAddress();
  if (localAddress()) el("open").href = localAddress();
};
el("connect").onsubmit = (event) => {
  event.preventDefault();
  const base = localAddress();
  if (!base) {
    el("address").setCustomValidity("Enter a private IPv4 address, for example 192.168.1.42.");
    el("address").reportValidity();
    return;
  }
  if (!window.isSecureContext || !window.EventSource) {
    return stop("Open the wizard over HTTPS or use the local interface.");
  }
  el("address").disabled = el("submit").disabled = el("demo").hidden = true;
  el("cancel").hidden = false;
  notice("Checking your Glow…");
  connect(base);
};

el("settings").onsubmit = async (event) => {
  event.preventDefault();
  const current = session;
  const rate = el("rate").valueAsNumber;
  if (!current.base) return notice("Demo pulse rate updated to " + rate + " imp/kWh.");
  if (!confirm("Set " + el("name").textContent + " to " + rate + " imp/kWh?")) return;
  el("save").disabled = true;
  notice("Saving and checking the new value…");
  const url = current.base + "/number/Pulse%20rate";
  const signal = AbortSignal.any([current.abort.signal, AbortSignal.timeout(6000)]);
  const options = {signal, credentials: "omit", redirect: "error", cache: "no-store"};
  try {
    const result = await fetch(url + "/set?value=" + rate, {...options, method: "POST"});
    if (!result.ok) throw new Error();
    // ESPHome queues the write. A successful POST alone does not confirm the value.
    for (let i = 0; i < 5; i++) {
      await new Promise(resolve => setTimeout(resolve, 350));
      const response = await fetch(url, options);
      if (!response.ok) break;
      const reading = await response.json();
      if (reading.id === rateId && Number(reading.value) === rate) {
        if (session === current) notice("Confirmed on Glow · " + rate + " imp/kWh.");
        return;
      }
    }
    throw new Error();
  } catch {
    if (session === current) notice("Could not confirm the change. Check the local interface before retrying.");
  } finally {
    if (session === current) el("save").disabled = false;
  }
};

el("demo").onclick = () => {
  session = {abort: new AbortController()};
  showDevice("Glow Basic", "", 1000);
  el("activity").textContent = "Measuring";
  let count = 12;
  el("count").textContent = count;
  const timer = setInterval(() => el("count").textContent = ++count, 5000);
  session.abort.signal.onabort = () => clearInterval(timer);
};
el("cancel").onclick = el("disconnect").onclick = () => stop();
window.addEventListener("pagehide", () => { if (session) stop(); });
