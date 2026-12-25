import type { Project } from "../index"

const _cnc_control: Project = {
    id: "cnc-control",
    title: "CNC Milling Machine Control System",
    description:
      "An Arduino Uno prototype of a CNC milling machine controller with a door interlock, an emergency stop, a timed cutting cycle, status LEDs, a buzzer and an LCD.",
    longDescription:
      "I built this prototype in May 2024 as a control system for a CNC milling machine. The requirements were clear: the cutting cycle must not start with the door open, it must run for exactly ten seconds, an emergency stop must halt everything at once and the operator must always know what the machine is doing.\n\nIt runs on an Arduino Uno on a breadboard. A toggle switch stands in for the door sensor, two push buttons are the Start and Emergency Stop controls and a small DC motor stands in for the cutter.",
    technologies: ["Arduino", "C++", "Embedded Systems", "LCD", "Safety Systems"],
    category: "embedded",
    featured: false,
    cover: "/images/projects/cnc-control/cover-v2.webp",
    order: 14,
    status: "completed",
    github: "https://github.com/zaccesss/cnc-mill-control",
    images: [
      "/images/projects/cnc-control/main-v2.webp",
      "/images/projects/cnc-control/safety-test.webp",
      "/images/projects/cnc-control/lcd.webp",
      "/images/projects/cnc-control/circuit.webp",
    ],
    date: "2024",
    highlights: [
      "Door interlock: the cycle cannot start until the door has been opened and closed. Opening it mid-cycle stops the motor",
      "Ten-second cutting cycle run as 40 steps of 250 ms, with the emergency stop checked between every step",
      "Emergency stop routine that cuts the motor, lights the red LED, sounds the buzzer for two seconds and shows a message",
      "Five-second wait after each cycle before the door may be opened",
      "Red, yellow and green status LEDs plus a 16x2 LCD with plain-English messages",
      "The 2026 firmware runs on this page on a simulated Arduino Uno, with buttons to use the machine and to break it",
      "Requirements analysis, test plan, flow chart and build log written alongside the build",
    ],
    sections: [
      { type: "h2", text: "Try the machine" },
      {
        type: "p",
        text: "This is the firmware I wrote in 2026, the same file that would be flashed to the board. It runs on a simulated Arduino Uno in your browser. Start a cut, then open the door or press the emergency stop and see how long the chip takes to cut the motor.",
      },
      {
        type: "simulation",
        machine: "mill",
        caption: "The machine and its switches are drawn. Every decision, lamp and word on the display comes from the firmware",
      },
      { type: "h2", text: "How the sketch works" },
      {
        type: "p",
        text: "I drew the circuit in Cirkit Designer and wrote a flow chart and pseudocode before any code, then turned them into a single Arduino sketch and tested it on the bench. Every pass of the loop checks the emergency stop first, then the door, then the Start button.",
      },
      {
        type: "image",
        src: "/images/projects/cnc-control/circuit.webp",
        alt: "A drawing of the circuit: an Arduino Uno wired to a breadboard with red, yellow and green LEDs, a buzzer, two push buttons, a slide switch for the door, a transistor with a diode for the motor and a 16x2 display",
        caption: "The circuit as I drew it in May 2024. The motor moved from pin 11 to pin 10 in the finished sketch",
      },
      {
        type: "p",
        text: "The door has to be opened and closed once before anything can start. With the door closed the system shows Ready. Pressing Start then runs the cutting cycle. Red, yellow and green LEDs show the state and a 16x2 LCD driven by the LiquidCrystal library prints messages such as \"Close Door to Start\", \"Ready\", \"Cutting...\" and \"Emergency Stop!\".",
      },
      {
        type: "diagram",
        code: `flowchart TD
    A[Start of loop] --> B{Emergency stop pressed?}
    B -->|Yes| S[Stop motor, red LED, buzzer, message]
    B -->|No| C{Door open?}
    C -->|Yes, no cycle running| D[Red LED, Close Door to Start]
    C -->|Yes, cycle running| S
    C -->|No| E{Door opened once already?}
    E -->|No| A
    E -->|Yes| F[Green LED, Ready]
    F --> G{Start pressed?}
    G -->|Yes| H[Yellow LED, motor on for 40 steps of 250 ms]
    H --> I[Motor off, wait 5 s before the door may open]
    G -->|No| A
    D --> A
    S --> A
    I --> A`,
        caption: "One pass of the control loop, as the sketch runs it",
      },
      {
        type: "image",
        src: "/images/projects/cnc-control/safety-test.webp",
        alt: "The control sketch open in the Arduino IDE, showing the pin definitions, the LCD setup and the start of the loop",
        caption: "The sketch in the Arduino IDE",
      },
      { type: "h2", text: "The safety features" },
      {
        type: "table",
        headers: ["Feature", "How the sketch does it"],
        rows: [
          ["Door interlock", "The cycle only starts with the door closed, after it has been opened once. Opening it during a cycle calls the emergency stop routine"],
          ["Emergency stop", "Checked at the top of every loop and between each 250 ms step of the cycle. It cuts the motor, lights the red LED and sounds the buzzer for two seconds"],
          ["Timed cycle", "The motor runs for 40 steps of 250 ms, which is the ten seconds the requirements asked for"],
          ["Door delay", "Five seconds after a cycle ends before the door may be opened"],
          ["Operator feedback", "Green for ready, yellow while cutting and red for a fault, with the same state written on the LCD"],
        ],
        caption: "What each safety requirement became in the sketch",
      },
      { type: "h2", text: "Testing" },
      {
        type: "p",
        text: "My test plan had twelve tests, from the emergency stop during a cycle and refusing to start with the door open to a power cut and a whole run from start to finish. Each one had a stated condition and an expected result. My build log records what I fixed between sessions.",
      },
      {
        type: "image",
        src: "/images/projects/cnc-control/lcd.webp",
        alt: "The prototype on a bench next to a laptop running the Arduino IDE, with the breadboard, LEDs, buzzer and motor wired to the Arduino Uno",
        caption: "The prototype on the bench",
      },
      { type: "h2", text: "Writing it again in 2026" },
      {
        type: "p",
        text: "Looking back after two years of embedded work, the weak spot is that the sketch blocks. The cycle and the five-second wait use delay(). The emergency stop is only seen between steps, up to a quarter of a second late. The door is not read at all while the cycle loop runs.",
      },
      {
        type: "p",
        text: "In December 2026 I wrote the firmware again. It fits the same wiring with one more connection, a signal for a broken or jammed tool. The brief asked for that in 2024 and I never built it. The repository holds the new firmware beside the 2024 sketch, which is unchanged.",
      },
      {
        type: "table",
        headers: ["", "2024 sketch", "2026 firmware"],
        rows: [
          ["Emergency stop during a cut", "Read between steps, up to 250 ms late", "A hardware interrupt, 1 to 2 µs in the simulator"],
          ["After the stop", "Ready again by itself", "Stays stopped until a person resets it"],
          ["Door during a cut", "Not read until the cycle had ended", "On the same interrupt as the stop"],
          ["Broken tool", "Asked for in the brief but not built", "Stops the cut when a current sensor reports too much motor current for 150 ms"],
          ["Waiting", "delay() while nothing else runs", "A millisecond clock with every input read on every pass"],
          ["A program that hangs", "The motor stays on", "A watchdog takes it off in about 256 ms"],
        ],
        caption: "The two versions side by side",
      },
      {
        type: "p",
        text: "The new firmware passes its tests on a simulated Arduino Uno, where one cut lasts ten seconds to within 0.1 ms. It has not run on the breadboard, which I took apart after the course. A real machine would also need a safety-rated stop circuit that cuts the motor's power without any software.",
      },
    ],
    references: [
      { title: "avr8js", url: "https://github.com/wokwi/avr8js", note: "The simulated chip behind the machine on this page" },
      { title: "simavr", url: "https://github.com/buserror/simavr", note: "The simulator the 2026 firmware is tested on" },
      { title: "Arduino Uno Rev3", url: "https://docs.arduino.cc/hardware/uno-rev3/", note: "The board the prototype runs on" },
      { title: "LiquidCrystal library", url: "https://docs.arduino.cc/libraries/liquidcrystal/", note: "Driving the 16x2 LCD" },
      { title: "pinMode() and INPUT_PULLUP", url: "https://docs.arduino.cc/language-reference/en/functions/digital-io/pinMode/", note: "How the buttons and the door switch are read" },
      { title: "Blink Without Delay", url: "https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/", note: "The pattern behind timing without delay()" },
      { title: "attachInterrupt()", url: "https://docs.arduino.cc/language-reference/en/functions/external-interrupts/attachInterrupt/", note: "How an interrupt-driven emergency stop would work" },
      { title: "Cirkit Designer", url: "https://app.cirkitdesigner.com/", note: "Where I drew the circuit first" },
    ],
  }

export default _cnc_control
