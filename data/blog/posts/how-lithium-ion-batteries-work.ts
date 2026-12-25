import type { BlogPost } from "../index"

const _how_lithium_ion_batteries_work: BlogPost = {
  slug: "how-lithium-ion-batteries-work",
  title: "How Lithium-Ion Batteries Work and Why They Sometimes Catch Fire",
  date: "2026-12-03",
  type: "article",
  cover_image: "/images/blog/covers/how-lithium-ion-batteries-work.webp",
  cover_credit: "Photo: Sevenethics, CC0, via Wikimedia Commons",
  cover_alt: "Two cylindrical lithium-ion cells, a 21700 and an 18650, resting in yellow holders on a grey surface",
  description:
    "An engineering student's explainer on lithium-ion cells: what moves inside them, why the charge curve looks the way it does, what thermal runaway is and the practical rules I follow when a project runs on one.",
  tags: ["Electronics", "Hardware", "Embedded", "Engineering", "Learning"],
  published: true,
  content: [
    {
      type: "p",
      text: "Almost every portable project I build ends up asking the same question: what powers it? For anything that has to run for more than a few hours away from a USB cable, the answer is usually a lithium-ion cell. They are light, they hold a lot of energy for their size and they recharge hundreds of times. They also need more respect than the AA batteries most of us grew up with.",
    },
    {
      type: "p",
      text: "This post is the explainer I wanted when I first wired a lithium cell to a microcontroller: what is going on inside, why chargers behave the way they do and why these cells occasionally make the news for the wrong reasons.",
    },
    {
      type: "h2",
      text: "What moves inside the cell",
    },
    {
      type: "p",
      text: "A lithium-ion cell has four main parts. The negative electrode is usually graphite. The positive electrode is a lithium metal oxide such as lithium cobalt oxide or a phosphate such as lithium iron phosphate. Between them is a liquid electrolyte, a lithium salt dissolved in organic solvents. There is also a thin porous separator that lets ions through but keeps the electrodes from touching.",
    },
    {
      type: "p",
      text: "When the cell discharges, lithium ions leave the graphite, travel through the electrolyte and slot into the structure of the positive electrode. The electrons they leave behind cannot cross the electrolyte, so they go the long way round through your circuit. That is the current that runs your project. Charging forces the process backwards. The ions slide back between the layers of graphite in a process called intercalation, a bit like cards being slotted back into a deck.",
    },
    {
      type: "diagram",
      code: `flowchart LR
    G[Graphite negative electrode] -->|Li+ ions through<br/>electrolyte and separator| O[Metal oxide positive electrode]
    G -->|electrons through<br/>your circuit| L[Load]
    L --> O`,
      caption: "During discharge: ions move inside the cell, electrons move through the circuit",
    },
    {
      type: "h2",
      text: "Who invented it",
    },
    {
      type: "p",
      text: "The [2019 Nobel Prize in Chemistry](https://www.nobelprize.org/prizes/chemistry/2019/popular-information/) went to three people for the lithium-ion battery. In the 1970s Stanley Whittingham showed that lithium ions could be stored between the layers of titanium disulfide. In 1980 John Goodenough showed that lithium cobalt oxide made a much higher voltage positive electrode. In 1985 Akira Yoshino built the first practical cell using a carbon-based negative electrode instead of reactive lithium metal, which made it far safer. Sony began selling the first commercial lithium-ion cells in 1991.",
    },
    {
      type: "h2",
      text: "Numbers worth knowing",
    },
    {
      type: "table",
      headers: ["Chemistry", "Nominal voltage", "Full charge", "Where you meet it"],
      rows: [
        ["Lithium cobalt oxide and similar", "3.6 to 3.7 V", "4.2 V", "Phones, laptops, most hobby LiPo packs and 18650 cells"],
        ["Lithium iron phosphate (LiFePO4)", "3.2 V", "3.6 V", "Power tools, solar storage, some vehicles"],
      ],
      caption: "Typical values. Always check the datasheet for your exact cell",
    },
    {
      type: "p",
      text: "For a microcontroller project that means a single cell sits somewhere between about 3.0 V when nearly flat and 4.2 V when full. A 3.3 V microcontroller needs a regulator with a low dropout voltage to make the most of that range. Without one the board browns out long before the cell is empty.",
    },
    {
      type: "h2",
      text: "Why chargers work the way they do",
    },
    {
      type: "p",
      text: "Lithium-ion cells are charged in two stages, known as [constant current then constant voltage](https://batteryuniversity.com/article/bu-409-charging-lithium-ion). First the charger pushes a fixed current and the cell voltage rises. When it reaches the full charge voltage, typically 4.2 V, the charger holds that voltage and lets the current fall away. When the current drops below a small threshold, charging stops.",
    },
    {
      type: "p",
      text: "Going above the full charge voltage is not a free bonus of capacity. It stresses the positive electrode and the electrolyte, shortens the cell's life and raises the risk of failure. This is why you should never charge a lithium cell with a simple bench supply and a hope. Use a proper [charger IC](https://www.ti.com/en-us/product-category/battery-management-ics/battery-charger-ics) designed for the chemistry.",
    },
    {
      type: "h2",
      text: "The layer that makes it work: the SEI",
    },
    {
      type: "p",
      text: "During the first few charges, a thin layer called the solid electrolyte interphase forms on the graphite. It lets lithium ions through but blocks electrons, which stops the electrolyte breaking down any further. Forming it uses up some lithium, which is part of why a new cell loses a little capacity early on. The layer keeps growing slowly over the cell's life, especially when it is kept hot, which is one of the [main reasons batteries age](https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries).",
    },
    {
      type: "h2",
      text: "Thermal runaway",
    },
    {
      type: "p",
      text: "The failure everyone worries about is [thermal runaway](https://batteryuniversity.com/article/bu-304a-safety-concerns-with-li-ion). Something heats the cell: an internal short, overcharging, physical damage or a hot environment. Above a certain temperature, reactions between the electrodes and the electrolyte start releasing heat themselves. That heat speeds up the reactions, which release more heat. The organic electrolyte is flammable, so the result can be venting, fire and in a pack of many cells, a chain reaction from one cell to the next.",
    },
    {
      type: "p",
      text: "Internal shorts are the hardest cause to guard against. Charging too fast or in the cold can make metallic lithium plate onto the graphite instead of slotting into it. Over time this can grow needle-like dendrites that pierce the separator. Manufacturing defects can do the same thing from day one.",
    },
    {
      type: "callout",
      tone: "note",
      text: "Two well-known examples. In 2013 Boeing's 787 fleet was grounded after lithium-ion battery fires and smoke incidents, including [one investigated by the US National Transportation Safety Board](https://www.ntsb.gov/investigations/Pages/DCA13IA037.aspx) in Boston. In 2016 Samsung recalled the Galaxy Note 7 after its batteries caught fire.",
    },
    {
      type: "h2",
      text: "Rules I follow in my own projects",
    },
    {
      type: "ol",
      items: [
        "Buy cells from a reputable supplier. Cheap unbranded cells often overstate their capacity and may lack protection.",
        "Use a protection circuit for over-charge, over-discharge and over-current. Many single-cell packs include one. Bare cells do not.",
        "Charge with a proper lithium charger IC, not a bench supply.",
        "Do not charge below freezing. Most datasheets say charging should happen roughly between 0 and 45 degrees Celsius.",
        "Never puncture, crush or short a cell. A swollen pouch cell is finished: stop using it and dispose of it properly.",
        "Measure the battery voltage in firmware through a divider on an ADC pin and shut down cleanly before the cell is over-discharged.",
      ],
    },
    {
      type: "code",
      lang: "c",
      text: `// read a single cell through a 2:1 divider on a 12-bit ADC with a 3.3 V reference.
// the divider keeps the 4.2 V maximum inside the ADC's input range
#define VREF        3.3f
#define ADC_MAX     4095.0f
#define DIVIDER     2.0f
#define CUTOFF_V    3.3f   // stop well above the cell's absolute minimum

float battery_volts(uint16_t raw) {
    return (raw / ADC_MAX) * VREF * DIVIDER;
}

void check_battery(void) {
    if (battery_volts(adc_read_battery()) < CUTOFF_V) {
        save_state();
        enter_deep_sleep();   // protect the cell rather than run it flat
    }
}`,
    },
    {
      type: "h2",
      text: "Why this matters for engineers",
    },
    {
      type: "p",
      text: "Batteries look like a solved problem from the outside: you buy one and plug it in. Inside they are a careful balance of chemistry, materials and control. Most of the safety comes from the electronics around the cell, which is exactly the part an electronics engineer designs. Understanding what is happening inside makes it much easier to get that part right.",
    },
    {
      type: "h2",
      text: "Further reading",
    },
    {
      type: "ol-links",
      items: [
        { text: "The Nobel Prize in Chemistry 2019", url: "https://www.nobelprize.org/prizes/chemistry/2019/summary/" },
        { text: "Battery University: charging lithium-ion", url: "https://batteryuniversity.com/article/bu-409-charging-lithium-ion" },
        { text: "The Nobel Prize: popular science background on the lithium-ion battery", url: "https://www.nobelprize.org/prizes/chemistry/2019/popular-information/" },
        { text: "Battery University: safety concerns with lithium-ion", url: "https://batteryuniversity.com/article/bu-304a-safety-concerns-with-li-ion" },
        { text: "Battery University: how to prolong lithium-based batteries", url: "https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries" },
        { text: "NTSB investigation of the 2013 Boeing 787 battery fire in Boston", url: "https://www.ntsb.gov/investigations/Pages/DCA13IA037.aspx" },
      ],
    },
    {
      type: "h2",
      text: "Watch or listen",
    },
    {
      type: "video",
      youtubeId: "4-1psMHSpKs",
      title: "The Limiting Factor: how a lithium-ion battery actually works, from the atom up",
    },
    {
      type: "spotify",
      episodeId: "4F94TzPUgoSqN3NRLVz27U",
      title: "Firefighter Podcast: Professor Paul Christensen on lithium-ion batteries and the danger they pose",
    },
  ],
}

export default _how_lithium_ion_batteries_work
