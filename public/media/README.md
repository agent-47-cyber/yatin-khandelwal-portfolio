# Portfolio Motion Assets (`public/media/`)

Drop the `.mp4` motion loops generated from `colab/open_generative_ai_colab_motions.ipynb` (powered by `Anil-matcha/Open-Generative-AI` + `Wan2.1` on Google Colab) into this folder:

- `hero-vice.mp4` — Act 01 GTA VI Leonida hero motion backdrop
- `realm-tsushima.mp4` — Act 02 Ghost of Tsushima Missions backdrop
- `realm-ragnarok.mp4` — Act 03 God of War Ragnarök Runic Forge backdrop
- `realm-mw-ghost.mp4` — Act 04 Modern Warfare Ghost Classified Dossier backdrop
- `realm-vice-heist.mp4` — Act 06 GTA VI Heist Planning Board backdrop

After extracting your Colab zip into this folder, run from `yatin-portfolio/`:

```powershell
node scripts/enable-colab-media.mjs
npm run build
```
