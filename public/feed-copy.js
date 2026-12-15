// the subscription address stays selectable when clipboard access is unavailable
const button = document.querySelector("#copy-feed")
const address = document.querySelector(".feed-url")
const statusLine = document.querySelector("#copy-status")
if (button && address && statusLine && navigator.clipboard) {
  button.hidden = false
  let reset
  button.addEventListener("click", async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(address.textContent)
      statusLine.textContent = "Feed link copied"
    } catch {
      window.getSelection()?.selectAllChildren(address)
      statusLine.textContent = "Select the address and copy it manually."
    }
    reset = setTimeout(() => { statusLine.textContent = "" }, 3500)
  })
}
