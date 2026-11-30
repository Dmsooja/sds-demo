// url=https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22018-5428
// source=native/swift/Sources/FilminDemo/FilminCard.swift
// component=FilminCard

import figma from "figma"

const instance = figma.selectedInstance

function quote(value: string): string {
  return '"' + Array.from(value).map((character) => {
    let escaped = JSON.stringify(character).slice(1, -1)
    escaped = escaped.replace(/\\u([0-9a-fA-F]{4})/g, "\\u{$1}")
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
  imports: ["import FilminDemo"],
  example: figma.code`FilminCard(
    title: ${title},
    synopsis: ${synopsis},
    showsArtwork: ${showArtwork},
    showsAction: ${showAction}
  ) {
    ${action}
  }`,
  metadata: { nestable: true },
}
