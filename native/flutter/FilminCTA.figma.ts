// url=https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22018-5355
// source=native/flutter/lib/filmin_card.dart
// component=FilminCTA

import figma from "figma"

const instance = figma.selectedInstance

function quote(value: string): string {
  return '"' + Array.from(value).map((character) => {
    if (character === "$" ) return "\\$"
    let escaped = JSON.stringify(character).slice(1, -1)
    return escaped
  }).join("") + '"'
}

const label = quote(instance.getString("Label"))

export default {
  id: "FilminCTA",
  imports: ["import 'package:filmin_demo/filmin_card.dart';"],
  example: figma.code`FilminCTA(label: ${label}, onPressed: () {})`,
  metadata: { nestable: true },
}
