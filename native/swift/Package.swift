// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "FilminDemo",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [.library(name: "FilminDemo", targets: ["FilminDemo"])],
    targets: [.target(name: "FilminDemo", resources: [.process("Resources")])]
)
