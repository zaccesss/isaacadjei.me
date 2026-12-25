type Words = { top: string; bottom: string }

export function liftNextStep({ top, bottom }: Words, jammed = false): string {
  if (bottom === "Release the stop") return "Press Release the stop."
  if (bottom.startsWith("Wait ")) return "Wait for the five seconds to pass. The buzzer sounds until then."
  if (bottom.startsWith("Hold call 0")) return "Hold Call level 0 for three seconds. Nothing moves until somebody does."
  if (top === "Too heavy") return "Take the extra load off."
  if (top === "Door opened") return "Shut the door. The lift then finds level 0 and carries on with its calls."
  if (bottom === "Close the doors" || bottom === "Door open") return "Shut both doors. The lift does not move while one is open."
  if (top.startsWith("Going to")) return "It beeps for two seconds before it moves."
  if (jammed && (top.startsWith("Going") || top.startsWith("Finding"))) return "The motor runs and the cabin does not. The lift gives up by itself in 20 to 30 seconds."
  if (top.startsWith("Going")) return "Press Emergency stop or open a door while it moves."
  if (top.startsWith("Finding")) return "It does not know where the cabin is. It goes down slowly until the bottom switch closes."
  if (bottom === "Open the door") return "The doors can be opened now. It takes the next call after five seconds."
  if (top === "Level 0") return "Press Call level 1 to send it up."
  if (top === "Level 1") return "Press Call level 0 to send it down."
  return "The board is starting."
}

export function millNextStep({ top, bottom }: Words): string {
  if (bottom === "Release the stop") return "Press Release the stop."
  if (bottom === "Check the tool") return "Free the tool."
  if (bottom === "Start to reset") return "Press Start the cut once to reset it. That press never starts a cut."
  if (top === "Not ready") return "Open the door and shut it again. It checks the door switch this way before a cut."
  if (top === "Door open") return "Shut the door."
  if (top === "Ready") return "Press Start the cut."
  if (top === "Cutting") return "Press Emergency stop, open the door or jam the tool while it cuts."
  if (top === "Cycle complete") return "Keep the door shut for five seconds while the cutter runs down."
  return "The board is starting."
}
