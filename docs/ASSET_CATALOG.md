# Asset Catalog

No external runtime assets are currently approved or included.

For every asset record:
- asset_id
- filename/path
- description and intended use
- source URL and author
- license and attribution requirement
- date acquired
- modifications
- file hash if practical
- approved by / status

Never treat an entire website as one license. Do not use Bakugan game assets, screenshots, models, logos, music or extracted files in the shipped game. Reference screenshots may be stored separately for internal analysis only if rights and access terms permit.


## Generated concept references (not runtime assets)
Three concept screenshots were generated for internal visual direction in the ChatGPT conversation:
- Archive hub / creature showcase.
- Multi-screen overview: battle, collection, pack reveal and transformation.
- Feature montage: battle, collection, transformation, pack opening and rare discovery.

Their individual generation prompts and production notes are stored in docs/visual-prompts/. The PNG binaries are not currently present in this repository. Do not list them as shipped assets or use them in the game build. Once files are manually/automatically added, record exact filenames, dimensions, hashes and status here.

## Approved visual pipeline
Prefer layered original 2D artwork (transparent PNG/WebP layers or SVG where suitable) with authored pivots for shell parts, body, limbs, glow and shadow. Export lightweight atlases only when animation complexity warrants them. Keep source files editable and retain a consistent scale/viewpoint per creature. Every creature needs closed, intermediate-open and active-state artwork plus a transformation timing/pivot specification.
