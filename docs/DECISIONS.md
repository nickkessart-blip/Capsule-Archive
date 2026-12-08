# Architecture & Product Decisions

## Accepted
- D-001: Original IP only. Bakugan is a functional design reference, not an asset source.
- D-002: Collection and booster opening are the primary product loop; idle battle is secondary.
- D-003: Bakugan Dimensions is the systemic foundation for player/collection/roster/hub/battle relationships.
- D-004: Web-first static HTML application; Android and desktop wrappers only after Web MVP.
- D-005: No backend or multiplayer in MVP.
- D-006: DOM/CSS for collection UI; Phaser only for canvas scenes if justified.
- D-007: Local versioned saves with migrations and export/import.
- D-008: Start with 12–18 species, two series, two pack types, three roster slots, one expedition.
- D-012: Visual foundation is a hybrid of sci-fi collectible and stylized fantasy. The world, capsules, archive and interface use a coherent technological language; creatures remain imaginative, expressive and varied rather than uniformly mechanical. This is an art-direction foundation, not a restriction that every creature must contain machinery.
- D-013: Every creature must have a distinct dormant collectible form and a clearly visible transformation-opening sequence into its active figure. The dormant container may be a capsule, shell, crystal, relic or other creature-specific object, but the reveal/unfolding into the figure is a core fantasy and must never be reduced to a static swap or simple fade.
- D-014: Creature construction uses a mixed material/anatomy language. Mechanical joints and panels, organic bodies, crystal structures, armor and energy features may coexist across the roster. Each creature should have a coherent species identity and a physically readable opening transformation; the entire roster must not look uniformly robotic or uniformly soft/cartoonish.
- D-015: The creature roster has a deliberately broad personality and mood range: cute/friendly, majestic, strange, mysterious, intimidating and dangerous designs can coexist. Each creature must remain appealing and collectible through a distinct silhouette and identity; the game should not force every species into a single cute or grim tone.
- D-016: Creature and collectible presentation uses 2D pseudo-3D rather than full real-time 3D or flat side-view sprites. Build perceived volume with layered illustration, perspective, controlled highlights, cast shadows and limited depth/parallax. Use lightweight frame-based or part-based animation for opening transformations; do not introduce a 3D runtime or asset pipeline for the MVP.
- D-017: The visual style combines expressive stylized/cartoon proportions with carefully rendered materials, lighting, surface detail and depth. Silhouettes and facial/body expression should remain readable and appealing, while materials such as metal, shell, crystal, fur, stone and energy receive distinct visual treatment. Avoid both flat minimal cartoons and near-photorealistic rendering.
- D-018: Creature presentation uses individually chosen, designed viewpoints rather than one mandatory camera angle. Each species may use the angle and pose that best communicate its silhouette, personality and anatomy. Maintain a coherent lighting/rendering language and ensure the figure remains readable in collection thumbnails. This does not imply free 360-degree rotation or real-time 3D.
- D-019: The overall color atmosphere is balanced: the archive, navigation and technology use a restrained dark technological foundation, while creatures, dormant forms and collectible discoveries carry varied, vivid colors. Brightness and effects should emphasize meaningful objects and events rather than making every interface surface neon. Exact palette values remain open for the art-direction board.
- D-020: The creature universe is a hybrid fantasy-science setting, not limited to one biological or mythological category. Cosmic fauna, mythic beings, elemental entities, engineered lifeforms and original stranger species may coexist. The first two collectible series must still have distinct visual identities and internal cohesion; variety is not an excuse for an arbitrary disconnected roster.
- D-021: The first two collectible series are divided by **wild nature and ancient forces**. Series One focuses on natural, beast-like and elemental creatures; Series Two focuses on mythic, mystical and ancient beings. Both belong to the same hybrid fantasy-science universe and share the core rendering and archive presentation language. Their motifs, dormant-form designs and palette logic must make the distinction clear without restricting future species to rigid categories.
- D-022: The two starter series are visually differentiated primarily through **shape language and recurring motifs**, supported by material choices. Wild Nature uses more organic, asymmetrical, flowing or growth-driven forms and motifs drawn from anatomy, habitats and natural patterns. Ancient Forces uses more deliberate geometry, symbolic structures, ritual ornament, relic-like construction and controlled symmetry or monumental shapes. Materials reinforce these identities but do not become rigid rules; either series may use varied materials. Do not reduce the distinction to “green animals” versus “purple magic”.

- D-023: Creature figures use a **premium collectible miniature × expressive stylized fantasy character hybrid**. They feel like tangible carefully rendered collectibles while retaining expressive proportions, faces and silhouettes. Avoid flat icons and photorealism.
- D-024: The prototype and MVP use five rarity tiers: Common, Uncommon, Rare, Epic and Legendary. Rarity must not rely on color alone.
- D-025: Duplicates grant species fragments. The full economy target converts fragment overflow into universal Archive Data after a species-specific threshold; the current prototype only grants fragments and a small coin bonus.
- D-026: Every Field or Relic pack grants exactly one creature. Pack odds are visible before purchase; no paid random packs or real-money purchase flow.
- D-027: Initial offline reward cap is eight hours and remains configurable.
- D-028: MVP is fully single-player and offline-first. Local save export/import is required; cloud sync is deferred.
- D-029: Transformation grammar is anticipation → physical shell release (split/hinge/unfold/rotate) → creature reveal/emergence → final identity pose. The current prototype demonstrates rotating split shell panels with CSS.
- D-030: Minimum species content schema must separate species definitions from player-owned instances, including stable ID, series, role, rarity, stats, visual states, asset references and transformation timeline. The current prototype is a temporary compact data model in app.js.
- D-031: Phaser 3.90 remains the preferred candidate for future richer reveal/battle canvas scenes, subject to a measured comparison with the user's 3.80 DevKit. No Phaser dependency is included in prototype 0.1.0.
- D-032: Full starter roster goal is 15 species (8 Wild Nature, 7 Ancient Forces); prototype 0.1.0 intentionally uses six test species.
- D-033: First working vertical slice uses static HTML/CSS/JavaScript with DOM-based screens, CSS shell-opening animation and a timed expedition result. This prioritizes a fast, mobile-linkable, low-end-friendly test. It is not a final renderer/architecture lock; refactor domain logic before adding more content.

## Proposed / needs validation
- D-009: Phaser 3.80.0 baseline from DevKit, compare against 3.90.0 and 4.2.1 before Slice A.
- D-010: Offline idle rewards are calculated on next launch using elapsed time and a cap.
- D-011: Duplicate conversion into a universal material or species mastery; exact economy requires prototype tests.

## Rejected for MVP
PvP, trade, accounts/backend, paid random packs, ads, clans/chat, live operations, 3D world, large campaign.
