// url=https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22018-5355
// source=native/swift/Sources/FilminDemo/FilminCard.swift
// component=FilminCTA

import figma from "figma"

const instance = figma.selectedInstance

function quote(value: string): string {
  return '"' + Array.from(value).map((character) => {
    let escaped = JSON.stringify(character).slice(1, -1)
    escaped = escaped.replace(/\\u([0-9a-fA-F]{4})/g, "\\u{$1}")
    return escaped
  }).join("") + '"'
}

const label = quote(instance.getString("Label"))

export default {
  id: "FilminCTA",
  imports: ["import FilminDemo"],
  example: figma.code`FilminCTA(title: ${label}, onPlay: {})`,
  metadata: { nestable: true },
}
