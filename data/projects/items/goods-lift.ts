import type { Project } from "../index"

const _goods_lift: Project = {
    id: "goods-lift",
    title: "Goods Lift Control System",
    description:
      "A controller for a small goods lift on an Arduino Uno. I built the prototype at college in 2024 and wrote its firmware again in 2026, with an emergency stop on an interrupt and tests on a simulated board.",
    longDescription:
      "In early 2024 I built a two-level goods lift controller on a breadboard, with call buttons, door messages, a buzzer and a small DC motor. The final sketch did not survive. A January draft did. In December 2026 I wrote the controller again from the original specification.\n\nThe new firmware moves only with both doors shut, answers the nearest call in the direction it is going and cuts the motor within microseconds of an emergency stop. It passes its tests on a simulated Arduino Uno. It has not run on real hardware.",
    technologies: ["Arduino", "C++", "Embedded Systems", "LCD", "Motor Control", "Safety Systems"],
    category: "embedded",
    featured: false,
    cover: "/images/projects/goods-lift/cover.webp",
    order: 17,
    status: "completed",
    github: "https://github.com/zaccesss/goods-lift-control",
    images: [
      "/images/projects/goods-lift/main.webp",
      "/images/projects/goods-lift/breadboard.webp",
    ],
    date: "2024",
    highlights: [
      "Answers the nearest call in the direction it is going, joins repeated presses and drops a call nobody could serve for two minutes",
      "Starts gently, slows before the level and stops on that level's switch",
      "Moves only with both doors shut. A door that opens on the way cuts the motor",
      "Emergency stop on a hardware interrupt that cuts the motor in under 10 µs in the simulator, then waits for a person to reset it",
      "Refuses to move while the load switch says it is overloaded",
      "Runs on this page: the real firmware on a simulated Arduino Uno, with buttons to use it and to break it",
      "Rules tested against a model of a lift shaft and the real program tested on a simulated Arduino Uno",
    ],
    sections: [
      { type: "h2", text: "Try the lift" },
      {
        type: "p",
        text: "This is the real 2026 firmware, the same file that would be flashed to the board. It runs on a simulated Arduino Uno in your browser. Call the lift, open a door on the way or hang the program and see how long the chip takes to cut the motor.",
      },
      {
        type: "simulation",
        machine: "lift",
        caption: "The lift, its switches and its load are drawn. Every decision and every word on the display comes from the firmware",
      },
      { type: "h2", text: "What it had to do" },
      {
        type: "p",
        text: "The project started from a written specification for a lift that carries goods between two levels. The 2024 prototype and the 2026 firmware were both built to it.",
      },
      {
        type: "table",
        headers: ["Part", "What the specification asked for"],
        rows: [
          ["Call button", "An LED beside the button on both levels that lights once the call is registered"],
          ["Door opening", "A \"Door Open\" message on an LCD by the entrance once it is safe to open the door by hand, with a buzzer for anyone who cannot see it. A slide switch stands in for the doors and the emergency button"],
          ["Selected level", "An LCD in the cabin that shows the chosen level, 0 or 1, in clear symbols and text"],
          ["Motor", "A driver circuit for the single DC motor, with the Arduino setting its direction and speed and slowing it for a smooth stop"],
          ["Emergency", "A button in the lift that halts it at once and sounds an alarm, with the procedure in the user guide"],
          ["Overload", "An optional load cell that can stop the lift and raise an alert when the load passes a safe limit"],
          ["Ease of use", "Short, clear messages on the displays, a buzzer for sound feedback and gentle starts and stops"],
          ["The unexpected", "Sensors that spot something in the doorway and stop the doors closing, with fail-safes for a power cut or lost communication"],
        ],
        caption: "The 2024 specification, in short",
      },
      { type: "h2", text: "What went wrong in the first draft" },
      {
        type: "p",
        text: "A lift spends most of its time waiting. My first draft did all its waiting with delay(). These lines from January 2024 show the problem. The emergency switch is read once on each pass of the loop and a journey holds that loop for ten seconds.",
      },
      {
        type: "code",
        lang: "cpp",
        text: `void loop() {
  // ...
  if (isEmergencySwitchOn()) {
    emergencyStop();
  }
}

void moveToLevel(int targetLevel) {
  // ...
  digitalWrite(motorDriverEnablePin, HIGH);
  digitalWrite(dcMotorPin, HIGH);
  delay(7000); // Simulate 7 seconds of normal speed
  // ...
  delay(3000); // Simulate 3 seconds of slow speed
  digitalWrite(dcMotorPin, LOW);
  digitalWrite(motorDriverEnablePin, LOW);
  // ...
}`,
      },
      {
        type: "p",
        text: "A press in the middle of a journey did nothing until the lift had arrived. The doors were fixed as shut in the code and only one call was handled at a time.",
      },
      { type: "h2", text: "What changed in 2026" },
      {
        type: "table",
        headers: ["", "January 2024 draft", "2026 firmware"],
        rows: [
          ["Emergency stop on the way", "Not read until the journey was over", "A hardware interrupt, under 10 µs in the simulator"],
          ["Position", "An ultrasonic reading taken once", "A switch at each level, with the bottom level found again whenever it is in doubt"],
          ["Doors", "Fixed as shut in the code", "Both read all the time, on an interrupt while the lift moves"],
          ["Motor", "One on and off pin", "A driver with direction and speed, ramped up and down"],
          ["Calls", "One at a time, the rest lost", "Kept, joined and dropped after two minutes"],
          ["Something jams", "It never finds out", "It stops after 20 seconds without a level switch"],
        ],
        caption: "The first draft beside the new firmware",
      },
      { type: "h2", text: "How the new firmware decides" },
      {
        type: "p",
        text: "The controller is always in one state. A normal journey goes round from waiting to moving and back. A door, an overload or an emergency stop can break into it and each has its own way out.",
      },
      {
        type: "diagram",
        code: `stateDiagram-v2
    [*] --> Homing
    Homing --> Idle: bottom level found
    Idle --> Warning: call waiting,<br/>doors shut
    Warning --> Moving: 2 s
    Moving --> Arrived: level switch
    Arrived --> Idle: 5 s
    Moving --> DoorOpen: a door opens
    DoorOpen --> Homing: doors shut
    Idle --> Overload: too heavy
    Warning --> Overload: too heavy
    Overload --> Idle: load removed
    Moving --> Stopped: emergency stop,<br/>jam or bad switch
    Stopped --> Homing: 5 s wait, then<br/>a held button`,
        caption: "The states of the 2026 firmware. An emergency stop leads to Stopped from every one of them",
      },
      {
        type: "p",
        text: "After power-on or a stop on the way, the cabin may be between levels. The lift then goes down slowly until the bottom switch closes. It never guesses where it is.",
      },
      {
        type: "p",
        text: "Serving calls in the order they arrive makes a lift bounce up and down. This one keeps going the way it is going, stops at the nearest call ahead and turns round only when none is left on that side. The board has enough pins for two levels. The rules work for up to eight.",
      },
      { type: "h2", text: "Stopping and starting again" },
      {
        type: "p",
        text: "The emergency stop and both doors take the motor's power away in an interrupt, whatever the rest of the program is doing. If the program itself hangs, a watchdog cuts the motor in about a quarter of a second.",
      },
      {
        type: "p",
        text: "Nothing moves again by itself. The stop is released, five seconds count down with the buzzer on, both doors are shut and then somebody holds a call button for three seconds. A button that was already stuck down does not count.",
      },
      { type: "h2", text: "How it was tested" },
      {
        type: "p",
        text: "The rules are kept apart from the pins. They run on a computer against a model of a lift shaft with two levels and with five. Then the real program runs on a simulated Arduino Uno, where a test presses the buttons, moves the cabin and reads the display.",
      },
      {
        type: "table",
        headers: ["Measured on the simulated board", "Result"],
        rows: [
          ["Motor power when starting, running and near the level", "39%, 100% and 39%"],
          ["Motor off after the level switch closes", "Under 0.2 ms"],
          ["Slowest stop out of 12, by the emergency stop and both doors", "4 to 9 µs"],
          ["Motor off after the program hangs", "256 ms"],
        ],
        caption: "Results from 24 December 2026",
      },
      {
        type: "p",
        text: "A simulator does not model a real motor, a switch that bounces or electrical noise. Those need the board. It is a learning project too: a real lift needs certified safety gear that works without any software.",
      },
    ],
    references: [
      { title: "avr8js", url: "https://github.com/wokwi/avr8js", note: "The simulated chip behind the lift on this page" },
      { title: "simavr", url: "https://github.com/buserror/simavr", note: "The simulator the firmware is tested on" },
      { title: "Arduino millis() reference", url: "https://docs.arduino.cc/language-reference/en/functions/time/millis/", note: "Timing without stopping the program" },
      { title: "Arduino attachInterrupt() reference", url: "https://docs.arduino.cc/language-reference/en/functions/external-interrupts/attachInterrupt/", note: "How an interrupt-driven emergency stop works" },
      { title: "Arduino LiquidCrystal library", url: "https://docs.arduino.cc/libraries/liquidcrystal/", note: "Drove the display in the 2024 draft" },
      { title: "HD44780U LCD controller datasheet (Hitachi)", url: "https://cdn.sparkfun.com/assets/9/5/f/7/b/HD44780.pdf", note: "The controller inside the 16x2 display" },
    ],
  }

export default _goods_lift
