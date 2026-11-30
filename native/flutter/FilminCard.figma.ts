// url=https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22018-5428
// source=native/flutter/lib/filmin_card.dart
// component=FilminCard

import figma from "figma"

const instance = figma.selectedInstance

function quote(value: string): string {
  return '"' + Array.from(value).map((character) => {
    if (character === "$" ) return "\\$"
    let escaped = JSON.stringify(character).slice(1, -1)
    return escaped
  }).join("") + '"'
}

const title = quote(instance.getString("Heading"))
const synopsis = quote(instance.getString("Body"))
const showArtwork = instance.getBoolean("Asset")
const showAction = instance.getBoolean("Button")
const button = instance.findInstance("Button", {
  traverseInstances: true,
})
const action = showAction && button.type === "INSTANCE"
  ? button.executeTemplate().example
  : undefined

export default {
  id: "FilminCard",
  imports: ["import 'package:filmin_demo/filmin_card.dart';"],
  example: figma.code`FilminCard(
    title: ${title},
    synopsis: ${synopsis},
    showArtwork: ${showArtwork},
    showAction: ${showAction},
    action: ${action ?? figma.code`null`},
  )`,
  metadata: { nestable: true },
}
