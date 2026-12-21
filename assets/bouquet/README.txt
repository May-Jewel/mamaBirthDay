Bouquet reveal image (Scene 1 + Scene 2 hotspots)
=================================================

The bouquet image used after the garden (and as the interactive Scene 2 bouquet) is:

  assets/bouquet/test.png   (preferred, supports transparent background)
  assets/bouquet/test.jpg   (fallback)

To replace it:
- Put your own bouquet image in this folder and name it: test.png
  (PNG with transparent background recommended).
- Or name it test.jpg (works too, but JPG cannot be transparent).
- Keep the same file name, or update the src in index.html.

Recommended: portrait PNG, around 900x1100px, transparent background.

If the image is missing, Scene 1 falls back to the built-in illustrated SVG bouquet.
Scene 2 uses this same image as the background for clickable flower hotspots.