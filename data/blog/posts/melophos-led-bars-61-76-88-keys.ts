import type { BlogPost } from "../index"

const _melophos_led_bars_61_76_88_keys: BlogPost = {
    slug: "melophos-led-bars-61-76-88-keys",
    title: "Designing LED Bars That Fit 61, 76 and 88-Key Keyboards",
    date: "2026-12-17",
    type: "blog",
    cover_image: "/images/blog/covers/melophos-led-bars-61-76-88-keys-shot.webp",
    cover_alt: "The MELOPHOS logo, three piano keys with a glowing amber dot above the middle key, beside the tagline Song made visible",
    projectSlug: "melophos",
    description:
      "How MELOPHOS puts exactly one LED above every key on three different keyboard sizes using one octave bar design, short end bars and a power budget that respects USB and the LEDs.",
    tags: ["Hardware", "Embedded", "Electronics", "Open Source"],
    published: true,
    content: [
      {
        type: "p",
        text: "[MELOPHOS](https://melophos.com) lights up the next notes to play above a keyboard. The [browser Studio](/blog/web-midi-light-guided-practice) already does this on screen with an amber guide light. The hardware version needs a strip of LEDs that sits above the real keys. That is harder than it sounds. A cheap LED strip almost fits, then drifts until the light at the top of the keyboard is half a key away from the note it is meant to show. This post covers the design for the octave LED bars, which is still in its first revision. It also covers the numbers behind it.",
      },
      {
        type: "clip",
        src: "/videos/projects/melophos/practice.mp4",
        poster: "/videos/projects/melophos/practice.webp",
        alt: "The MELOPHOS Studio playing Ode to Joy with a simulated player: an amber light above the on-screen keyboard moves to each next note and a line below reports whether each note was right and how many milliseconds early or late it landed.",
        caption: "The on-screen guide light the LED bars are meant to reproduce above real keys.",
      },
      {
        type: "h2",
        text: "Why a plain strip drifts",
      },
      {
        type: "p",
        text: "Keyboards are not built on a grid of equal steps. White keys sit at a regular pitch of about 23.5 mm on most full-size instruments. The twelve notes of an octave share only seven white-key widths. The black keys sit between them at uneven positions. A strip of 144 LEDs per metre has a fixed pitch of about 6.94 mm, which matches neither. The firmware can still pick the nearest LED for each key centre. That is supported as a cheap option. Some keys still end up with their light slightly off centre and the error depends on where along the keyboard you are.",
      },
      {
        type: "p",
        text: "The bars fix this physically instead of in software. Each one carries 12 LEDs placed at the real key positions: 7 on the white-key line and 5 set back on the black-key line, so the light for C sharp actually sits above C sharp.",
      },
      {
        type: "h2",
        text: "One bar per octave",
      },
      {
        type: "table",
        headers: ["Property", "Rev A target"],
        rows: [
          ["LEDs", "12 WS2812B-2020, ordered C, C sharp, D and so on up to B"],
          ["Pitch", "Standard white key width of 23.5 mm"],
          ["Bar length", "7 white keys x 23.5 mm = 164.5 mm"],
          ["Connections", "Data in, data out and 5 V on edge connectors, so bars chain end to end"],
          ["Mounting", "Holes that match an aluminium rail shared with the enclosure design"],
        ],
        caption: "The octave bar requirements from the MELOPHOS hardware folder.",
      },
      {
        type: "p",
        text: "Real keyboards vary slightly from 23.5 mm, usually somewhere between 23.3 and 23.6 mm. Across one bar that error is tiny. Across a whole keyboard it adds up, which is why the instrument profile keeps a white_key_mm value you can adjust in 0.1 mm steps after measuring across seven white keys and dividing by seven.",
      },
      {
        type: "h2",
        text: "Three keyboards, one bar design",
      },
      {
        type: "p",
        text: "The awkward part is that common keyboards do not start and end on C. A 61-key keyboard runs from C2 to C7, a 76-key from E1 to G7 and an 88-key piano from A0 to C8 ([MIDI note numbers](https://inspiredacoustics.com/en/MIDI_note_numbers_and_center_frequencies) 36 to 96, 28 to 103 and 21 to 108). Full octave bars cover everything from one C to the next B. Whatever is left at each end needs a short end bar.",
      },
      {
        type: "table",
        headers: ["Keyboard", "Range (MIDI notes)", "White keys", "Width at 23.5 mm", "Bars"],
        rows: [
          ["61 keys", "C2 to C7 (36 to 96)", "36", "846 mm", "5 octave bars + a 1-key end bar (C7)"],
          ["76 keys", "E1 to G7 (28 to 103)", "45", "1057.5 mm", "8-key end bar (E1 to B1) + 5 octave bars + 8-key end bar (C7 to G7)"],
          ["88 keys", "A0 to C8 (21 to 108)", "52", "1222 mm", "3-key end bar (A0 to B0) + 7 octave bars + 1-key end bar (C8)"],
        ],
        caption: "Working out the bar layout for each keyboard size. Every key still gets exactly one LED.",
      },
      {
        type: "p",
        text: "Writing it out like this made one design decision obvious. The end bars cannot be arbitrary lengths for every instrument, so my current thinking is one short bar that carries the LED positions for part of an octave and only populates or uses the ones each instrument needs. The same rule covers 25-key and 49-key controllers too, since they start on C.",
      },
      {
        type: "h2",
        text: "The firmware does not care where bars join",
      },
      {
        type: "p",
        text: "Because every key gets one LED and the chain runs in note order, the mapping from a MIDI note to an LED index is a subtraction. The bar boundaries never appear in the code. That keeps the firmware identical for every keyboard size: only the profile changes.",
      },
      {
        type: "code",
        lang: "cpp",
        text: `// per-key layout: LED n lights key n, whichever bar it sits on
int ledIndexForNote(const KeyboardProfile &p, uint8_t note) {
    if (note < p.lowest || note > p.highest) {
        return -1;  // outside the instrument's range
    }
    int index = note - p.lowest + p.offset;
    if (p.reversed) {
        index = ledCount(p) - 1 - (index - p.offset) + p.offset;
    }
    return index;
}`,
      },
      {
        type: "code",
        lang: "json",
        text: `{
  "id": "piano-76",
  "name": "76-key keyboard (E1 to G7)",
  "type": "keyboard",
  "notes": { "lowest": 28, "highest": 103 },
  "geometry": { "white_key_mm": 23.5 },
  "leds": { "layout": "per-key", "offset": 0, "reversed": false }
}`,
      },
      {
        type: "p",
        text: "The mapping is unit tested on the host with [PlatformIO's native environment](https://docs.platformio.org/en/latest/platforms/native.html), so I can change it without flashing a board.",
      },
      {
        type: "h2",
        text: "Power: the part that can melt things",
      },
      {
        type: "p",
        text: "A WS2812B LED can draw around 60 mA at full white. Eighty-eight of them at full brightness would want over 5 A from a 5 V rail, which is more than any USB port and more than thin connectors like to carry. The design handles this in three layers rather than trusting one.",
      },
      {
        type: "ul",
        items: [
          "Firmware cap: [FastLED](https://fastled.io) is told the supply is 5 V with a 3000 mA limit. Global brightness starts at 64 out of 255. FastLED scales the frame down if it would exceed the budget.",
          "Supply sizing: the hub's power table allows 0.5 A for the ESP32-S3 with Wi-Fi, 1 A for the instrument on the USB host port and 3 A for the LEDs, so a 5 V 6 A supply leaves headroom.",
          "Protection: a 4 A resettable fuse and 1000 uF of bulk capacitance on the LED supply, so an inrush or a short does not brown out the microcontroller.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "In practice MELOPHOS lights a handful of keys at a time, so the typical LED draw is about 0.2 A. Design for the worst case anyway: one bug that sets every LED to white is enough to find out what happens when you do not.",
      },
      {
        type: "h2",
        text: "3.3 V logic, 5 V LEDs",
      },
      {
        type: "p",
        text: "The [ESP32-S3](https://www.espressif.com/en/products/socs/esp32-s3) drives its pins at 3.3 V. A WS2812B powered from 5 V expects a logic high of roughly 70% of its supply according to its [datasheet](https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf), which is about 3.5 V. A 3.3 V signal is just under that, so it often works on the bench and then fails on a long chain or a warm day. The hub board puts a [74AHCT125](https://www.ti.com/product/SN74AHCT125) buffer on each LED output to shift the data line up to 5 V, with a 330 ohm series resistor to damp ringing on the cable. It is a cheap part that removes a whole category of intermittent faults.",
      },
      {
        type: "h2",
        text: "What is still open",
      },
      {
        type: "p",
        text: "Rev A is in design in [KiCad](https://www.kicad.org), so none of this has been through a real board yet. The open questions are how the bars clip to the rail without blocking the music stand, whether the black-key LEDs need a small diffuser to read clearly from a playing position and how robust the edge connectors are when a bar is knocked. Those are the kind of answers that only come from building one, which is the next step. Progress is tracked in [melophos/hardware](https://github.com/melophos/hardware) and the whole project is on the [MELOPHOS project page](/projects/melophos).",
      },
      {
        type: "h2",
        text: "Further reading",
      },
      {
        type: "ol-links",
        items: [
          { text: "melophos/hardware: the hub, octave bar and fret bar requirements", url: "https://github.com/melophos/hardware" },
          { text: "melophos/profiles: instrument profiles and their JSON schema", url: "https://github.com/melophos/profiles" },
          { text: "Adafruit NeoPixel Uberguide: powering and driving WS2812B LEDs", url: "https://learn.adafruit.com/adafruit-neopixel-uberguide" },
          { text: "Texas Instruments SN74AHCT125 quadruple buffer", url: "https://www.ti.com/product/SN74AHCT125" },
          { text: "FastLED library, including its power limiting functions", url: "https://github.com/FastLED/FastLED" },
          { text: "Inspired Acoustics: MIDI note numbers and centre frequencies", url: "https://inspiredacoustics.com/en/MIDI_note_numbers_and_center_frequencies" },
          { text: "Worldsemi WS2812B datasheet (PDF, hosted by Adafruit)", url: "https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf" },
          { text: "PlatformIO: the native platform for host-side unit tests", url: "https://docs.platformio.org/en/latest/platforms/native.html" },
          { text: "MELOPHOS project site", url: "https://melophos.com" },
        ],
      },
    ],
  }

export default _melophos_led_bars_61_76_88_keys
