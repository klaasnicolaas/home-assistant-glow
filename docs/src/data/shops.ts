/** Shop links. Most are affiliate links that support the project. */
export type Offer = { model?: string; links: [shop: string, url: string][] };
export const shops = {
  board: [
    { model: 'ESP32', links: [
      ['AliExpress 1', 'https://s.click.aliexpress.com/e/_DdAe4Fl'],
      ['AliExpress 2', 'https://tc.tradetracker.net/?c=15640&m=12&a=417111&r=&u=https%3A%2F%2Faliexpress.com%2Fitem%2F1005005970816555.html'],
      ['Banggood', 'https://www.banggood.com/bang/?tt=16956_12_417111_&r=https%3A%2F%2Fnl.banggood.com%2FGeekcreit-ESP32-WiFi%2Bbluetooth-Development-Board-Ultra-Low-Power-Consumption-Dual-Cores-Pins-Unsoldered-p-1214159.html'],
    ] },
    { model: 'ESP32-C3', links: [
      ['AliExpress 1', 'https://s.click.aliexpress.com/e/_c33qKQuJ'],
      ['AliExpress 2', 'https://tc.tradetracker.net/?c=15640&m=12&a=417111&r=&u=%2Fitem%2F1005006391993583.html'],
    ] },
    { model: 'ESP8266', links: [
      ['AliExpress 1', 'https://s.click.aliexpress.com/e/_omR3PTr'],
      ['AliExpress 2', 'https://tc.tradetracker.net/?c=15640&m=12&a=417111&r=&u=https%3A%2F%2Faliexpress.com%2Fitem%2F1005005977505151.html'],
      ['Banggood', 'https://www.banggood.com/bang/?tt=16956_12_417111_&r=%2Fnl%2FGeekcreit-NodeMcu-Lua-ESP8266-ESP-12F-WIFI-Development-Board-p-985891.html'],
    ] },
  ],
  wires: [
    { links: [
      ['AliExpress 1', 'https://s.click.aliexpress.com/e/_DmbrJsj'],
      ['AliExpress 2', 'https://tc.tradetracker.net/?c=15640&m=12&a=417111&r=&u=https%3A%2F%2Faliexpress.com%2Fitem%2F1005005945668553.html'],
      ['Banggood', 'https://www.banggood.com/bang/?tt=16956_12_417111_&r=https%3A%2F%2Fwww.banggood.com%2Fnl%2F120pcs-40PIN-20CM-Dupont-Line-Male-to-Male-%2B-Male-to-Female-%2B-Female-to-Female-Jumper-Dupont-Wire-Cable-for-DIY-KIT-p-1817209.html'],
    ] },
  ],
  sensor: [
    { links: [
      ['AliExpress 1', 'https://s.click.aliexpress.com/e/_c3utxSRp'],
      ['AliExpress 2', 'https://tc.tradetracker.net/?c=15640&m=12&a=417111&r=&u=https%3A%2F%2Faliexpress.com%2Fitem%2F1005003302215339.html'],
      ['Banggood', 'https://www.banggood.com/bang/?tt=16956_12_417111_&r=https%3A%2F%2Fnl.banggood.com%2F4Pin-Photodiode-Sensor-Controller-Module-Measure-Module-p-1416445.html'],
    ] },
  ],
  led: [
    { links: [
      ['AliExpress 1', 'https://s.click.aliexpress.com/e/_c3H3JVT9'],
      ['AliExpress 2', 'https://tc.tradetracker.net/?c=15640&m=12&a=417111&r=&u=%2Fitem%2F4000225253691.html'],
      ['Banggood', 'https://www.banggood.com/bang/?tt=16956_12_417111_&r=https%3A%2F%2Fnl.banggood.com%2F50pcs-LED-RGB-Common-Cathode-4-Pin-F5-5MM-Diode-p-1016398.html'],
    ] },
  ],
  expansion: [
    { links: [
      ['AliExpress', 'https://s.click.aliexpress.com/e/_DdWH7ET'],
    ] },
  ],
} satisfies Record<string, Offer[]>;
