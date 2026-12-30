/** Pin map, from the firmware YAML and the GPIO page of the documentation. */
export type BoardId = 'esp32' | 'esp32c3' | 'esp8266';
export type Pins = { DO: string; R: string; G: string; B: string };
export const boards: { id: BoardId; name: string; note: string; pins: Pins }[] = [
  { id: 'esp32', name: 'ESP32', note: 'Recommended. If you still have to buy a board, get this one.', pins: { DO: 'GPIO26', R: 'GPIO2', G: 'GPIO4', B: 'GPIO5' } },
  { id: 'esp32c3', name: 'ESP32-C3', note: 'Supported. Uses different pins from the ESP32.', pins: { DO: 'GPIO10', R: 'GPIO0', G: 'GPIO1', B: 'GPIO3' } },
  { id: 'esp8266', name: 'ESP8266', note: 'Supported. A good use for a NodeMCU you already have.', pins: { DO: 'GPIO13 (D7)', R: 'GPIO2 (D4)', G: 'GPIO4 (D2)', B: 'GPIO5 (D1)' } },
];
