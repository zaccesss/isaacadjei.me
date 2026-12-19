import type { TILEntry } from "../index"

const _ws2812b_level_shifter: TILEntry = {
    id: "ws2812b-level-shifter",
    title: "WS2812B LEDs need a level shifter when driven from 3.3 V logic",
    date: "2026-12-18",
    category: "Embedded",
    published: true,
    body: "The [WS2812B datasheet](https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf) asks for a logic high of at least 0.7 x VDD, so on a 5 V supply the data line has to reach 3.5 V. A 3.3 V microcontroller such as an ESP32-S3 sits below that, which often works on the bench and then fails with a longer wire or a slightly higher supply. A [74AHCT125](https://www.ti.com/product/SN74AHCT125) powered from 5 V fixes it: its TTL-level inputs read 3.3 V as high and its outputs swing to 5 V. The MELOPHOS hub sends its key and fret LED data through one for that reason.",
    detail: [
      {
        type: "code",
        lang: "text",
        code: `VDD = 5.0 V   ->  VIH = 0.7 x 5.0 = 3.50 V
ESP32-S3 GPIO high ≈ 3.3 V  ->  0.2 V short, outside the datasheet

74AHCT125 at 5 V: VIH = 2.0 V  ->  3.3 V is a clean high
                  output high ≈ 5 V  ->  comfortably above 3.5 V`,
        caption: "The arithmetic behind the extra chip",
      },
      {
        type: "note",
        text: "Add a resistor of a few hundred ohms in series with the data line near the first LED and a large capacitor across the strip's supply. Both protect the first pixel, which takes the brunt of any spike.",
      },
    ],
    tags: ["embedded", "LEDs", "ESP32", "hardware"],
    source: { label: "Adafruit NeoPixel Uberguide: powering NeoPixels", url: "https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels" },
    project: { name: "MELOPHOS", url: "https://melophos.com", slug: "melophos" },
    series: "Driving LEDs",
    seriesPart: 2,
  }

export default _ws2812b_level_shifter
