export const ZACESS_THEMES = {
  "version": "0.6.1",
  "styles": {
    "keyword": [
      "bold"
    ],
    "control": [
      "bold"
    ],
    "function": [],
    "type": [],
    "variable": [],
    "parameter": [
      "italic"
    ],
    "property": [],
    "string": [],
    "number": [],
    "comment": [
      "italic"
    ],
    "operator": [],
    "tag": [
      "bold"
    ],
    "attribute": [],
    "regex": [],
    "invalid": [
      "underline"
    ],
    "added": [],
    "removed": [],
    "changed": []
  },
  "sample": [
    {
      "highlight": false,
      "tokens": [
        [
          "comment",
          "// read the page aloud at the reader's pace"
        ]
      ]
    },
    {
      "highlight": false,
      "tokens": [
        [
          "keyword",
          "export"
        ],
        [
          "operator",
          " "
        ],
        [
          "keyword",
          "function"
        ],
        [
          "operator",
          " "
        ],
        [
          "function",
          "speak"
        ],
        [
          "operator",
          "("
        ],
        [
          "parameter",
          "page"
        ],
        [
          "operator",
          ": "
        ],
        [
          "type",
          "Page"
        ],
        [
          "operator",
          ", "
        ],
        [
          "parameter",
          "rate"
        ],
        [
          "operator",
          " = "
        ],
        [
          "number",
          "1.25"
        ],
        [
          "operator",
          "): "
        ],
        [
          "type",
          "string"
        ],
        [
          "operator",
          " {"
        ]
      ]
    },
    {
      "highlight": true,
      "tokens": [
        [
          "operator",
          "  "
        ],
        [
          "control",
          "if"
        ],
        [
          "operator",
          " (!"
        ],
        [
          "variable",
          "page"
        ],
        [
          "operator",
          "."
        ],
        [
          "property",
          "text"
        ],
        [
          "operator",
          ") "
        ],
        [
          "control",
          "return"
        ],
        [
          "operator",
          " "
        ],
        [
          "string",
          "\"\""
        ],
        [
          "operator",
          ";"
        ]
      ]
    },
    {
      "highlight": false,
      "tokens": [
        [
          "operator",
          "  "
        ],
        [
          "control",
          "return"
        ],
        [
          "operator",
          " "
        ],
        [
          "variable",
          "page"
        ],
        [
          "operator",
          "."
        ],
        [
          "property",
          "text"
        ],
        [
          "operator",
          "."
        ],
        [
          "function",
          "replace"
        ],
        [
          "operator",
          "("
        ],
        [
          "regex",
          "/\\s+/g"
        ],
        [
          "operator",
          ", "
        ],
        [
          "string",
          "\" \""
        ],
        [
          "operator",
          ");"
        ]
      ]
    },
    {
      "highlight": false,
      "tokens": [
        [
          "operator",
          "}"
        ]
      ]
    }
  ],
  "themes": [
    {
      "id": "light",
      "name": "Zacess Light",
      "appearance": "light",
      "ui": {
        "background": "#ffffff",
        "foreground": "#111111",
        "border": "#707070",
        "lineHighlight": "#d6dde8",
        "lineNumber": "#4d4d4d",
        "lineNumberActive": "#111111"
      },
      "syntax": {
        "foreground": "#111111",
        "keyword": "#030091",
        "control": "#6b0243",
        "function": "#0049a3",
        "type": "#014353",
        "variable": "#111111",
        "parameter": "#653931",
        "property": "#030075",
        "string": "#264607",
        "number": "#431301",
        "comment": "#97016b",
        "operator": "#111111",
        "tag": "#59029f",
        "attribute": "#412300",
        "regex": "#5b0020",
        "invalid": "#5d0002",
        "added": "#005b14",
        "removed": "#5d0002",
        "changed": "#001940"
      },
      "weakest": 8.2
    },
    {
      "id": "dark",
      "name": "Zacess Dark",
      "appearance": "dark",
      "ui": {
        "background": "#121212",
        "foreground": "#f5f5f5",
        "border": "#7a7a7a",
        "lineHighlight": "#2f2f2f",
        "lineNumber": "#b8b8b8",
        "lineNumberActive": "#f5f5f5"
      },
      "syntax": {
        "foreground": "#f5f5f5",
        "keyword": "#eac9fd",
        "control": "#fbe0fd",
        "function": "#84b7fa",
        "type": "#23dfd0",
        "variable": "#f5f5f5",
        "parameter": "#ffb97f",
        "property": "#c5e1ff",
        "string": "#92e118",
        "number": "#ffd9ba",
        "comment": "#8fc13c",
        "operator": "#f5f5f5",
        "tag": "#d3bdff",
        "attribute": "#ffdb9e",
        "regex": "#f3989e",
        "invalid": "#ffd7d2",
        "added": "#01ea45",
        "removed": "#f39992",
        "changed": "#c9e0ff"
      },
      "weakest": 8.7
    },
    {
      "id": "yellow-on-black",
      "name": "Zacess Yellow on Black",
      "appearance": "dark",
      "ui": {
        "background": "#000000",
        "foreground": "#ffeb3b",
        "border": "#7a7a7a",
        "lineHighlight": "#262626",
        "lineNumber": "#d9d9d9",
        "lineNumberActive": "#ffeb3b"
      },
      "syntax": {
        "foreground": "#ffeb3b",
        "keyword": "#ffffff",
        "control": "#3df7fd",
        "function": "#90cbfe",
        "type": "#c9a7d5",
        "variable": "#ffeb3b",
        "parameter": "#f6c0a6",
        "property": "#ffffff",
        "string": "#7cfd8c",
        "number": "#f8a17a",
        "comment": "#88c200",
        "operator": "#ffeb3b",
        "tag": "#ffffff",
        "attribute": "#ffffff",
        "regex": "#ffa1ce",
        "invalid": "#ffa59d",
        "added": "#28f74f",
        "removed": "#ffa59d",
        "changed": "#ddedff"
      },
      "weakest": 9.7
    },
    {
      "id": "cream",
      "name": "Zacess Cream",
      "appearance": "light",
      "ui": {
        "background": "#fdf6e3",
        "foreground": "#000000",
        "border": "#6e6555",
        "lineHighlight": "#c8dadd",
        "lineNumber": "#4a4337",
        "lineNumberActive": "#000000"
      },
      "syntax": {
        "foreground": "#000000",
        "keyword": "#530093",
        "control": "#3b0849",
        "function": "#3524cc",
        "type": "#003232",
        "variable": "#000000",
        "parameter": "#522a24",
        "property": "#020068",
        "string": "#264002",
        "number": "#3d0f00",
        "comment": "#8b0162",
        "operator": "#000000",
        "tag": "#530093",
        "attribute": "#3a1f00",
        "regex": "#52001c",
        "invalid": "#540002",
        "added": "#005512",
        "removed": "#540002",
        "changed": "#001538"
      },
      "weakest": 8.4
    },
    {
      "id": "high-contrast-dark",
      "name": "Zacess High Contrast Dark",
      "appearance": "dark",
      "ui": {
        "background": "#000000",
        "foreground": "#ffffff",
        "border": "#a6a6a6",
        "lineHighlight": "#262626",
        "lineNumber": "#e6e6e6",
        "lineNumberActive": "#f5c400"
      },
      "syntax": {
        "foreground": "#ffffff",
        "keyword": "#f0f87f",
        "control": "#ffcdf0",
        "function": "#b8c4fc",
        "type": "#28f6cb",
        "variable": "#ffffff",
        "parameter": "#febea7",
        "property": "#c7a4fb",
        "string": "#82f51d",
        "number": "#efa267",
        "comment": "#c7b404",
        "operator": "#ffffff",
        "tag": "#f5c400",
        "attribute": "#fff0b8",
        "regex": "#ffa6c9",
        "invalid": "#ff9e94",
        "added": "#3bff59",
        "removed": "#ffaba3",
        "changed": "#e6f2ff"
      },
      "weakest": 9.9
    },
    {
      "id": "high-contrast-light",
      "name": "Zacess High Contrast Light",
      "appearance": "light",
      "ui": {
        "background": "#ffffff",
        "foreground": "#000000",
        "border": "#262626",
        "lineHighlight": "#c3e5fe",
        "lineNumber": "#262626",
        "lineNumberActive": "#000000"
      },
      "syntax": {
        "foreground": "#000000",
        "keyword": "#530091",
        "control": "#8e004c",
        "function": "#00105d",
        "type": "#004f4e",
        "variable": "#000000",
        "parameter": "#6f352e",
        "property": "#1e0090",
        "string": "#374e00",
        "number": "#4e1d00",
        "comment": "#1701fb",
        "operator": "#000000",
        "tag": "#4b0091",
        "attribute": "#4f3200",
        "regex": "#720030",
        "invalid": "#600000",
        "added": "#005518",
        "removed": "#4a0000",
        "changed": "#002a74"
      },
      "weakest": 8.6
    },
    {
      "id": "deep-contrast-dark",
      "name": "Zacess Deep Contrast Dark",
      "appearance": "dark",
      "ui": {
        "background": "#000000",
        "foreground": "#ffffff",
        "border": "#00ffff",
        "lineHighlight": "#262626",
        "lineNumber": "#ffffff",
        "lineNumberActive": "#ffff00"
      },
      "syntax": {
        "foreground": "#ffffff",
        "keyword": "#67aeff",
        "control": "#f9affa",
        "function": "#ffed79",
        "type": "#00ebb1",
        "variable": "#ffffff",
        "parameter": "#ffffff",
        "property": "#c195ff",
        "string": "#ffaa7c",
        "number": "#bfae31",
        "comment": "#97e008",
        "operator": "#ffffff",
        "tag": "#67aeff",
        "attribute": "#c195ff",
        "regex": "#ff80c5",
        "invalid": "#fd8b78",
        "added": "#38f216",
        "removed": "#ffaa7c",
        "changed": "#67aeff"
      },
      "weakest": 9.0
    },
    {
      "id": "deep-contrast-light",
      "name": "Zacess Deep Contrast Light",
      "appearance": "light",
      "ui": {
        "background": "#ffffff",
        "foreground": "#000000",
        "border": "#0f4a85",
        "lineHighlight": "#c8debd",
        "lineNumber": "#000000",
        "lineNumberActive": "#000000"
      },
      "syntax": {
        "foreground": "#000000",
        "keyword": "#002ec2",
        "control": "#580083",
        "function": "#7b3839",
        "type": "#003a39",
        "variable": "#000000",
        "parameter": "#000000",
        "property": "#28017c",
        "string": "#6e0116",
        "number": "#a3005f",
        "comment": "#285d11",
        "operator": "#000000",
        "tag": "#002ec2",
        "attribute": "#2e0078",
        "regex": "#a60049",
        "invalid": "#aa0000",
        "added": "#0b6023",
        "removed": "#6c0902",
        "changed": "#5c08b6"
      },
      "weakest": 7.7
    },
    {
      "id": "warm-dark",
      "name": "Zacess Warm Dark",
      "appearance": "dark",
      "ui": {
        "background": "#211b17",
        "foreground": "#e5d5b6",
        "border": "#988c7e",
        "lineHighlight": "#36322d",
        "lineNumber": "#bbafa0",
        "lineNumberActive": "#e5d5b6"
      },
      "syntax": {
        "foreground": "#e5d5b6",
        "keyword": "#fd9c3e",
        "control": "#fcafca",
        "function": "#fefca8",
        "type": "#71c0b6",
        "variable": "#e5d5b6",
        "parameter": "#fed6b1",
        "property": "#a4c9e9",
        "string": "#a0bd77",
        "number": "#d2bcef",
        "comment": "#beb19e",
        "operator": "#e5d5b6",
        "tag": "#f89b7b",
        "attribute": "#ffce9f",
        "regex": "#a6e3cd",
        "invalid": "#ffb1aa",
        "added": "#8ec171",
        "removed": "#ffb1aa",
        "changed": "#b6dbfc"
      },
      "weakest": 8.0
    },
    {
      "id": "warm-light",
      "name": "Zacess Warm Light",
      "appearance": "light",
      "ui": {
        "background": "#f4ead5",
        "foreground": "#342410",
        "border": "#7e6f5f",
        "lineHighlight": "#d0cec0",
        "lineNumber": "#514639",
        "lineNumberActive": "#342410"
      },
      "syntax": {
        "foreground": "#342410",
        "keyword": "#901631",
        "control": "#6d043e",
        "function": "#794b09",
        "type": "#2f4b31",
        "variable": "#342410",
        "parameter": "#3f0f00",
        "property": "#012e89",
        "string": "#064f51",
        "number": "#630772",
        "comment": "#3f3c09",
        "operator": "#342410",
        "tag": "#930e04",
        "attribute": "#95370a",
        "regex": "#043d42",
        "invalid": "#62020b",
        "added": "#3a5f18",
        "removed": "#6f050f",
        "changed": "#074687"
      },
      "weakest": 6.2
    }
  ]
} as const
