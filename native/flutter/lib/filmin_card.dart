import 'package:flutter/material.dart';

/// Native demo counterpart of the SDS Image / Stroke / Vertical card.
class FilminCard extends StatelessWidget {
  const FilminCard({
    super.key,
    required this.title,
    required this.synopsis,
    this.showArtwork = true,
    this.showAction = true,
    this.action,
  });

  final String title;
  final String synopsis;
  final bool showArtwork;
  final bool showAction;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      elevation: 0,
      margin: EdgeInsets.zero,
      color: theme.colorScheme.surface,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(8),
        side: BorderSide(color: theme.colorScheme.outlineVariant),
      ),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (showArtwork) ...[
              Image.asset(
                'assets/filmin_artwork.png',
                package: 'filmin_demo',
                width: double.infinity,
                height: 160,
                fit: BoxFit.cover,
                semanticLabel: title,
              ),
              const SizedBox(height: 24),
            ],
            Text(title, style: theme.textTheme.headlineSmall),
            const SizedBox(height: 8),
            Text(synopsis, style: theme.textTheme.bodyLarge?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
            )),
            if (showAction && action != null) ...[
              const SizedBox(height: 24),
              action!,
            ],
          ],
        ),
      ),
    );
  }
}

class FilminCTA extends StatelessWidget {
  const FilminCTA({super.key, required this.label, required this.onPressed});

  final String label;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) => FilledButton(
    onPressed: onPressed,
    child: Text(label),
  );
}
