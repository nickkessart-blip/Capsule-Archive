# Capsule Archive — Art Bible (working draft)

**Status:** Foundation approved; details remain to be validated with reference boards and prototype tests.

## 1. Core art direction

The visual foundation combines:
- **Sci-fi collectible:** capsules, archive technology, scanners, display devices, laboratory/collector infrastructure and precise interface feedback.
- **Stylized fantasy:** imaginative creature anatomy, expressive silhouettes, strong character identity and varied visual motifs.

The technology frames and presents the collection. It does not force every creature to look like a robot. A creature may be organic, elemental, crystalline, spectral, mechanical or a deliberate hybrid, provided it belongs to the same fictional world.

## 2. Visual hierarchy

1. The creature is the primary emotional and visual focus.
2. Its capsule / dormant form creates anticipation and establishes collectible identity.
3. Rarity and series are communicated through controlled accents, framing, symbols and effects.
4. The archive interface supports discovery without competing with the creature.

## 3. Dormant form and transformation (core requirement)

Every creature has two designed states: a compact dormant collectible form and an active figure. The dormant object may be a capsule, shell, crystal, relic or another creature-specific container, but it must physically open, unfold, split, rotate, expand or otherwise transform to reveal the figure. The opening sequence is a signature part of the collection fantasy, not an optional flourish.

- The transformation must be understandable in silhouette, even at small size.
- The active figure should visibly emerge from or be assembled out of the dormant form; avoid a simple dissolve or instant model swap.
- Creature construction may mix mechanical joints/panels, organic anatomy, crystals, armor and energy motifs. Choose materials to support each species identity rather than applying one material recipe to the entire roster.
- Give the sequence anticipation, mechanical/physical release, reveal and a brief final pose.
- Each species may have its own transformation motif, while sharing timing and visual grammar so the collection feels coherent.
- Keep the first implementation 2D-friendly and lightweight; layered sprites, vector parts and CSS/Phaser animation are valid approaches.

## 4. Creature universe and series identity

The setting is a hybrid fantasy-science universe. The roster is not restricted to a single creature category or source of inspiration: cosmic fauna, mythic beings, elemental entities, engineered lifeforms and wholly original organisms may coexist.

### Series One: Wild Nature and Elements
The first series is rooted in living nature: beasts, predators, guardians, unusual fauna, plant-like organisms and elemental creatures. Its visual language should suggest vitality, instinct, habitats, natural patterns and elemental forces.

**Primary shape language:** organic, asymmetrical, flowing, branching, layered or growth-driven forms. Silhouettes may draw from anatomy, shells, horns, roots, leaves, fins, claws, flowing bodies and natural formations. Avoid making every creature a conventional animal; the series can include strange organisms and elemental life.

**Material support:** fur, hide, scales, shell, wood-like structures, stone, naturally formed crystal, water/ice, flame-like energy and other materials that reinforce the individual creature. These are options, not a fixed checklist.

Dormant forms can evoke seeds, shells, stones, eggs, pods, fossils or naturally grown mineral structures, while retaining a collectible-object silhouette.

### Series Two: Ancient Forces and Myth
The second series is rooted in the legendary and unknowable: mythic beings, mystical entities, ancient guardians, forgotten powers and creatures associated with relics, cosmic mysteries or lost civilizations.

**Primary shape language:** deliberate geometry, symbolic structures, ritual ornament, relic-like construction and controlled symmetry where appropriate. Silhouettes may use monumental proportions, repeated patterns, carved planes, rings, seals, runic arrangements or architectural references. Avoid making every creature a humanoid wizard or a generic monster covered in runes.

**Material support:** aged metal, carved stone, ceramic, glass, luminous mineral, engraved armor, antique mechanisms, spectral matter and other materials that reinforce age, mystery or power. These are options, not a fixed checklist.

Dormant forms can evoke sealed relics, runic stones, talismans, ancient mechanisms or enigmatic artifacts.

### Shared rules
- These are thematic identities, not rigid taxonomic cages. A creature can combine nature, myth and technology when its design has a clear dominant identity.
- **Shape language and recurring motifs create the main distinction; materials reinforce it.** Do not rely on materials alone.
- Both series share the same world, 2D pseudo-3D rendering quality, lighting logic and archive technology.
- Make the distinction readable through recurring motifs, silhouette tendencies, dormant-form language and palette logic, not by assigning one series a single element or one fixed color.
- Avoid making Series One merely “green animals” and Series Two merely “purple magic”. Each needs a broad, varied palette.
- Future series may expand the universe without invalidating this first pair.

## 5. Creature personality and tone

The collection should contain a broad range of creature personalities rather than a single uniform mood. Cute companions, playful oddities, majestic guardians, mysterious entities and dangerous predators may coexist. Each design needs a clear emotional read and a memorable identity. Contrast between species makes opening boosters and completing the collection more rewarding. Avoid making every creature either harmlessly cute or relentlessly aggressive.

## 6. Rendering approach: 2D pseudo-3D

The approved presentation is 2D pseudo-3D. Creatures and dormant forms should feel like small physical collectible figures with volume and depth, while remaining lightweight 2D assets suitable for a browser game.

- Build depth through layered artwork, perspective, overlapping forms, controlled highlights, material shading and cast shadows.
- Use limited parallax or small presentation turns only where they improve the sense of volume; do not promise unrestricted 360-degree inspection.
- Transformations can use separated illustrated parts, pivot-based movement, scale/rotation and frame sequences to make the dormant object physically unfold into the active creature.
- Prefer reusable layered source files and optimized exported PNG/WebP assets. Keep a clean fallback for small screens and low-end devices.
- This is not a mandate for real-time 3D models, 3D rendering, complex shaders or a 3D engine.

## 7. Stylization and material rendering

Use a mixed visual treatment: expressive stylized proportions and clear character acting, paired with carefully rendered materials, lighting and surface detail. The result should feel like premium illustrated collectible figures, not flat icons and not miniature photorealistic creatures.

- Preserve strong silhouettes, readable faces and clear poses before adding detail.
- Use selective material definition: metallic edges and joints, translucent or faceted crystals, soft organic surfaces, hard shell, stone, fabric or energy effects should each read differently.
- Lighting and shadows should reinforce volume and material, not bury the design in dramatic darkness or glossy effects.
- Detail density should vary by creature and rarity, but small-screen readability is mandatory.
- Keep the same overall rendering logic across the collection so very different species still belong to one product.

## 8. Creature viewpoints and composition

Do not force every creature into the same front-facing or three-quarter pose. Choose a deliberate viewpoint and composition for each species to best communicate its anatomy, silhouette, personality and signature features. Some creatures may be frontal, others in profile, three-quarter, low-angle, high-angle or dynamic poses.

- Keep the collection visually coherent through consistent rendering quality, lighting logic, scale conventions and presentation framing, not identical camera angles.
- Prioritize a clean silhouette and recognizable face or defining features at thumbnail size.
- The chosen view is authored artwork, not a promise of free 360-degree inspection or real-time 3D rotation.
- Transformation frames must preserve spatial continuity so the dormant form visibly unfolds into the active figure from the chosen presentation angle.

## 9. Creature readability

- Each species needs a recognizable silhouette at small display sizes.
- Prefer a few memorable shape features over excessive surface detail.
- Use distinct body proportions, posture and face/eye language to communicate personality.
- Keep effects short and restrained; do not hide the creature behind particles or bloom.
- Design for 2D presentation and lightweight browser rendering first.

## 10. World and interface

- Archive technology should feel designed, modular and functional rather than generic neon cyberpunk.
- Use consistent panel geometry, icon language, spacing and feedback states.
- Reserve animation and bright effects for meaningful events: opening, discovery, rarity reveal, transformation and expedition rewards.
- The collection screen must remain readable on narrow mobile screens and low-resolution displays.

## 11. Color atmosphere and rarity

The overall atmosphere is balanced between a restrained dark technological archive and a vivid, varied collection. Archive panels, navigation, scanners and structural UI elements use darker neutral foundations. Creatures, dormant forms, series identities and discovery moments provide the stronger color accents.

- Do not turn the entire interface into a wall of neon. Reserve saturated highlights for interactive focus, rarity cues and important events.
- Give each creature a distinctive palette suited to its identity, while maintaining consistent lighting and material rendering.
- Rarity must not rely on color alone; combine color with shape, iconography, labels and restrained effects.
- Exact base colors, accent colors and rarity palette are not yet locked. Establish them on the art-direction board and test contrast, color-blind readability and grayscale legibility.

## 12. Motion principles

- Transformation should be legible as a sequence with anticipation, reveal and settling.
- Keep routine UI transitions quick; reserve longer animation for pack opening and major discoveries.
- Avoid expensive full-screen effects and continuous particles.
- Provide reduced-motion behavior where practical.

## 13. Technical art constraints

- Web-first, offline-capable 2D game.
- Prioritize SVG, optimized PNG/WebP and CSS animation where appropriate.
- Use sprite sheets only when they materially simplify animation or improve performance.
- Avoid large texture atlases, heavy shaders, unnecessary blur and high particle counts.
- Test on the target low-end PC and a mobile browser before locking effects.

## 14. Reference and asset rules

References are for analysis, not permission to copy. Do not reuse protected characters, logos, models, screenshots, music or extracted game assets. Every shipped third-party asset requires a recorded source, creator, license, attribution requirements, modifications and file hash in docs/ASSET_CATALOG.md.

## 15. Validation boards still required

- Creature silhouette and anatomy board.
- Capsule closed/open state and transformation sequence.
- Two starter-series identity board.
- Booster packaging and rarity treatment.
- Archive hub and collection UI.
- Creature detail, roster and expedition screens.
- Battle readability and lightweight effects.
- Typography, iconography, palette and sound direction.

This document is a living foundation. Do not treat unresolved items as final art decisions.
