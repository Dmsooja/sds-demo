import SwiftUI

/// Native demo counterpart of the SDS Image / Stroke / Vertical card.
public struct FilminCard<Action: View>: View {
    public let title: String
    public let synopsis: String
    public let showsArtwork: Bool
    public let showsAction: Bool
    private let action: Action

    public init(
        title: String,
        synopsis: String,
        showsArtwork: Bool = true,
        showsAction: Bool = true,
        @ViewBuilder action: () -> Action
    ) {
        self.title = title
        self.synopsis = synopsis
        self.showsArtwork = showsArtwork
        self.showsAction = showsAction
        self.action = action()
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 24) {
            if showsArtwork {
                GeometryReader { geometry in
                    Image("FilminArtwork", bundle: .module)
                        .resizable()
                        .scaledToFill()
                        .frame(width: geometry.size.width, height: 160)
                        .clipped()
                }
                .frame(height: 160)
                .accessibilityLabel(title)
            }
            VStack(alignment: .leading, spacing: 8) {
                Text(title).font(.system(size: 24, weight: .semibold))
                Text(synopsis).font(.system(size: 16)).foregroundStyle(.secondary)
            }
            if showsAction { action }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(24)
        .foregroundStyle(.primary)
        .background(Color.primary.opacity(0.02))
        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color.primary.opacity(0.16)))
    }
}

public struct FilminCTA: View {
    public let title: String
    public let onPlay: () -> Void

    public init(title: String, onPlay: @escaping () -> Void) {
        self.title = title
        self.onPlay = onPlay
    }

    public var body: some View {
        Button(title, action: onPlay).buttonStyle(.borderedProminent)
    }
}
