// url=https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22018-5355
// source=native/kotlin/src/main/kotlin/com/filmin/demo/FilminCard.kt
// component=FilminCTA

import figma from "figma"

const instance = figma.selectedInstance

function quote(value: string): string {
  return '"' + Array.from(value).map((character) => {
    if (character === "$" ) return "\\$"
    let escaped = JSON.stringify(character).slice(1, -1)
    if (character === "\f") escaped = "\\u000c"
    return escaped
  }).join("") + '"'
}

const label = quote(instance.getString("Label"))

export default {
  id: "FilminCTA",
  imports: ["import com.filmin.demo.FilminCTA"],
  example: figma.code`FilminCTA(label = ${label}, onPlay = {})`,
  metadata: { nestable: true },
}
