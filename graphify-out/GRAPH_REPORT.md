# Graph Report - cube-platform  (2026-11-29)

## Corpus Check
- 222 files · ~821,546 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4635 nodes · 11024 edges · 196 communities (151 shown, 45 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 663 edges (avg confidence: 0.59)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `46330ac9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- src/lib/cube.js
- gen-f2l.mjs
- dependencies
- CubeTimer.jsx
- src/lib/solve.js
- App.jsx
- ui-check.mjs
- _
- .oxlintrc.json
- src/lib/cubeColors.js
- Layer by Layer
- Hands.jsx
- cube.settings.ts
- src/themes/cube/cube.variants.d.ts
- themes/cube/cube.variants.d.ts
- responsive-check.mjs
- cube.palette.ts
- colors.js
- themes/cube/cube.js
- Layer by Layer — Complete Project Documentation
- src/lib/themeMode.js
- _
- t
- $
- push
- c
- useTheme
- ru
- o
- mobile/src/lib/solve.js
- lc
- n
- cm
- settings/index.tsx
- .forEach
- solve.tsx
- l
- react
- t
- .add
- o
- __expo-metro-runtime-9f1a7b6acd20011e290bc79f0164ae37.js
- PermutationMandala.jsx
- oc-delegate.mjs
- theme.ts
- n
- expo
- is
- cube3d.ts
- _layout-454cba9922be8e46c9a81a4d8337e5a0.js
- c
- enqueue
- f
- tl
- e
- n
- u
- solve.js
- Intuitive.jsx
- mobile/src/lib/cube.js
- dh
- ._createEventHandlers
- blur
- timer/index.tsx
- ah
- u
- Sr
- hc
- dependencies
- ur
- ar
- H
- es
- El
- cubing
- sd
- mt
- Dev Team Guide
- Danniel's global agent rules
- OpenCode Skills Integration Guide
- Design Approval
- UI Component MCP — On-Demand Toggle & Integration Guide
- include
- solve-18aa7cc123cf05506911cbea5543c86b.js
- Skill Reference
- Mobile-Specific Screens
- mobile/package.json
- Design Studio
- Prompt: add the "Cube Without Algorithms" lesson to the cube site
- push
- Qf
- QA/Review Crew
- UI Designer
- reset-project.js
- Finger-trick-friendly CFOP algorithms
- devDependencies
- runAfterInteractions
- command
- Screen Map
- Layer by Layer — Mobile Porting Brief
- twisty-player-dom.tsx
- Prompt: update the cube site's algorithms to finger-trick-friendly choices
- 3D Cube Visualization — Feasibility Spike
- mapChildrenToProps
- _startListeningToNativeValueUpdates
- mapChildrenToProps
- Dev Crew
- Ops/Planning Crew
- Mobile App Patterns
- Layer by Layer — Mobile (Expo)
- _stopListeningForNativeValueUpdates
- Debugger
- Game Dev Crew
- Game Development
- Welcome to your Expo app 👋
- generate-cube-assets.ps1
- animated-icon.tsx
- animated-icon.web.tsx
- make-app-icons.py
- mcp
- command
- graphify
- shadcn
- vengeanceui
- Web Projects
- Component Inventory
- Design Approval
- Screen Map
- cross-af1a42c1e44997a83cd52d03edf6fe7d.js
- [id]-5bc65b84d39c265e93d5362690779987.js
- _layout-bd8c3a4fe34c4e82184f3d61f40c15c6.js
- learn-ff251e8ce34677aa35910cea9c8e8474.js
- notation-572b2d2174635d31ae22a1cdca007a44.js
- ci
- blender
- figma
- Catalog archive (aitmpl.com)
- Quick Reference: Project Setup
- Project Team Guide
- Project Team Guide
- index-19230dff82310d60b405dad9ef5bbb2d.js
- search-b65e5f2804b4068ab732cadd43a0e323.js
- settings-1c3cff0d555f4217e75d03c65882001c.js
- astryx
- mobile/src/lib/search.js
- search.js
- eslint.config.js
- V
- deactivateAndFlush
- applyWithGuard
- blur
- deactivateAndFlush
- metro.config.js
- mobile/src/data/colors.js
- expo-constants
- expo-device
- expo-font
- expo-gl
- @expo-google-fonts/rubik
- expo-haptics
- expo-image
- expo-linking
- expo-splash-screen
- expo-status-bar
- expo-symbols
- expo-system-ui
- @expo/ui
- @expo/vector-icons
- expo-web-browser
- DESIGN-TOKENS.md
- migration-progress.md
- Ta
- back
- kp
- wc
- react
- react-dom
- react-native
- react-native-reanimated
- react-native-safe-area-context
- react-native-svg
- react-native-webview
- react-native-worklets
- three
- twisty-types.ts

## God Nodes (most connected - your core abstractions)
1. `_` - 1206 edges
2. `_` - 1039 edges
3. `$` - 189 edges
4. `t()` - 141 edges
5. `push()` - 141 edges
6. `c()` - 121 edges
7. `o()` - 118 edges
8. `n()` - 118 edges
9. `f()` - 110 edges
10. `c()` - 108 edges

## Surprising Connections (you probably didn't know these)
- `Qa()` --references--> `cr`  [EXTRACTED]
  mobile/.expo-export-test/server/_expo/server/render.js → scripts/solve-check.mjs
- `consider()` --indirect_call--> `moveToString()`  [INFERRED]
  scripts/gen-f2l.mjs → src/lib/cube.js
- `me()` --indirect_call--> `gt()`  [INFERRED]
  mobile/.expo-export-test/server/_expo/server/render.js → mobile/.expo-export-test/client/_expo/static/js/web/__common-766019085ccb814819b6897e275d1e63.js
- `w()` --references--> `U`  [EXTRACTED]
  mobile/.expo-export-test/client/_expo/static/js/web/entry-822f6ab0f34883de090b57370c10c1b6.js → scripts/gen-f2l.mjs
- `jo()` --indirect_call--> `jt()`  [INFERRED]
  mobile/.expo-export-test/server/_expo/server/render.js → mobile/.expo-export-test/client/_expo/static/js/web/entry-822f6ab0f34883de090b57370c10c1b6.js

## Import Cycles
- None detected.

## Communities (196 total, 45 thin omitted)

### Community 0 - "src/lib/cube.js"
Cohesion: 0.10
Nodes (38): MIRROR, simplify(), CubePlayer(), LONGITUDE, MASKS, SPEEDS, withMirror(), ALL (+30 more)

### Community 1 - "gen-f2l.mjs"
Cohesion: 0.08
Nodes (22): adv, AUF, best, canon(), cases, consider(), cornerIds, cubeEdge (+14 more)

### Community 2 - "dependencies"
Cohesion: 0.04
Nodes (45): @astryxdesign/cli, @astryxdesign/core, @astryxdesign/theme-neutral, oxlint, dependencies, @astryxdesign/cli, @astryxdesign/core, @astryxdesign/theme-neutral (+37 more)

### Community 3 - "CubeTimer.jsx"
Cohesion: 0.38
Nodes (9): aoN(), CubeTimer(), effectiveMs(), FACES, format(), loadJSON(), normalizeHistory(), randomScramble() (+1 more)

### Community 4 - "src/lib/solve.js"
Cohesion: 0.07
Nodes (52): cornerPos, corrupt, cr, cs, FACES, good, N, checkAlts() (+44 more)

### Community 5 - "App.jsx"
Cohesion: 0.07
Nodes (37): App(), defaultThemeSlug, themes, CaseCard(), CaseGrid(), INTUITIVE_SEARCH, NOTATION, TIPS (+29 more)

### Community 7 - "_"
Cohesion: 0.00
Nodes (46): _, aa(), androidResetScreenShadowStateOnOrientationChangeEnabled(), appendBaseUrl(), appendIsInitial(), assert(), cleanPath(), configRegExp() (+38 more)

### Community 8 - ".oxlintrc.json"
Cohesion: 0.25
Nodes (7): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxc, warn

### Community 9 - "src/lib/cubeColors.js"
Cohesion: 0.11
Nodes (28): BootLoader(), FirstTwoLayers(), isLLPiece(), LastLayer(), PAIR, VIEW, CubeColorSettings(), cell() (+20 more)

### Community 10 - "Layer by Layer"
Cohesion: 0.17
Nodes (11): Contents, Data model, Deployment, Features, How it fits together, Layer by Layer, Project layout, Running it (+3 more)

### Community 12 - "Hands.jsx"
Cohesion: 0.31
Nodes (7): ALL, FINGERS, Hands(), describeFingers(), FINGER_NAMES, fingersFor(), MAP

### Community 13 - "cube.settings.ts"
Cohesion: 0.47
Nodes (3): cubeSettings, cubeTheme, cubePaletteRefs

### Community 14 - "src/themes/cube/cube.variants.d.ts"
Cohesion: 0.40
Nodes (4): @astryxdesign/core/Badge, @astryxdesign/core/ProgressBar, BadgeVariantMap, ProgressBarVariantMap

### Community 15 - "themes/cube/cube.variants.d.ts"
Cohesion: 0.40
Nodes (4): @astryxdesign/core/Badge, @astryxdesign/core/ProgressBar, BadgeVariantMap, ProgressBarVariantMap

### Community 16 - "responsive-check.mjs"
Cohesion: 0.50
Nodes (3): errors, routes, widths

### Community 17 - "cube.palette.ts"
Cohesion: 0.50
Nodes (3): black, palette, white

### Community 27 - "Layer by Layer — Complete Project Documentation"
Cohesion: 0.05
Nodes (39): 10. Build, Run, Verify, 11. Graphify Insights, 12.1 Recommended Product Direction, 12.2 Platform Strategy, 12.3 What to Reuse Directly, 12.4 What Needs Mobile Reimplementation, 12.5 Mobile UX Improvements, 12.6 Suggested Mobile Data/Module Architecture (+31 more)

### Community 28 - "src/lib/themeMode.js"
Cohesion: 0.18
Nodes (13): emit(), getThemeMode(), listeners, mode, MODES, setThemeMode(), subscribe(), THEME_MODES (+5 more)

### Community 29 - "_"
Cohesion: 0.00
Nodes (57): _, ao(), appendBaseUrl(), appendIsInitial(), Ch(), cleanPath(), configRegExp(), debugLogging() (+49 more)

### Community 30 - "t"
Cohesion: 0.03
Nodes (12): Cn(), configureNextLayoutAnimation(), f(), __getAnimatedValue(), getBrowserHistoryForAction(), ka(), linkTo(), mark() (+4 more)

### Community 31 - "$"
Cohesion: 0.02
Nodes (8): $, dt(), G, gt(), ie(), ne, te, xt()

### Community 32 - "push"
Cohesion: 0.10
Nodes (77): ae(), an(), at(), bd(), be(), bt(), canGoBack(), cd() (+69 more)

### Community 33 - "c"
Cohesion: 0.05
Nodes (55): a(), addChangeListener(), addEventListener(), b(), c(), computeViewableItems(), create(), currentlyFocusedField() (+47 more)

### Community 34 - "useTheme"
Cohesion: 0.09
Nodes (58): algsOf(), CaseScreen(), NotationScreen(), SearchScreen(), matchCase(), SetScreen(), STATUS, styles (+50 more)

### Community 35 - "ru"
Cohesion: 0.06
Nodes (97): D, eo(), Ga(), io(), ad(), ao(), Au(), Bo() (+89 more)

### Community 36 - "o"
Cohesion: 0.05
Nodes (8): __debouncedOnEnd(), getState(), measureInWindow(), o(), start(), __startNativeAnimation(), stop(), unloadAsync()

### Community 37 - "mobile/src/lib/solve.js"
Cohesion: 0.09
Nodes (47): OLL, OLL_WIKI, PLL, PLL_WIKI, applyAlg(), moveToString(), normalize(), altFor() (+39 more)

### Community 38 - "lc"
Cohesion: 0.06
Nodes (55): ac(), al(), ap(), as(), bs(), cc(), Cf(), cs() (+47 more)

### Community 39 - "n"
Cohesion: 0.04
Nodes (14): backIndex(), componentWillUnmount(), easing(), getInitialState(), getSize(), load(), n(), __onAnimatedValueUpdateReceived() (+6 more)

### Community 40 - "cm"
Cohesion: 0.25
Nodes (11): am(), cm(), dm(), lm(), Mm(), Nm(), om(), pm() (+3 more)

### Community 41 - "settings/index.tsx"
Cohesion: 0.07
Nodes (44): COLOR_PRESETS, SettingsScreen(), TECH, cell(), Face(), lerp(), Pt, FieldLabel() (+36 more)

### Community 42 - ".forEach"
Cohesion: 0.10
Nodes (55): ah(), ar(), Ba(), bn(), br(), cr(), Dn(), dr() (+47 more)

### Community 43 - "solve.tsx"
Cohesion: 0.10
Nodes (35): CrossScreen(), EXAMPLES, FACES, randomScramble(), STEPS, TIPS, FACES, PAINTS (+27 more)

### Community 44 - "l"
Cohesion: 0.13
Nodes (28): A(), b(), currentlyFocusedField(), E(), emit(), emitChange(), getStateForAction(), hideAsync() (+20 more)

### Community 45 - "react"
Cohesion: 0.07
Nodes (30): { installCrashCapture, saveLastCrash }, RootLayout(), BootErrorBoundary, Props, State, BootScreen(), CrashReport(), Props (+22 more)

### Community 46 - "t"
Cohesion: 0.05
Nodes (12): addChangeListener(), componentWillUnmount(), configureNextLayoutAnimation(), getSize(), getStateForDeclaredRoutes(), insert(), load(), ps() (+4 more)

### Community 47 - ".add"
Cohesion: 0.09
Nodes (23): bh(), bp(), bu(), cd(), clearInteractionHandle(), create(), createInteractionHandle(), eh() (+15 more)

### Community 48 - "o"
Cohesion: 0.06
Nodes (9): computeViewableItems(), __debouncedOnEnd(), measureInWindow(), o(), onUpdate(), _onUpdateSync(), start(), __startNativeAnimation() (+1 more)

### Community 49 - "__expo-metro-runtime-9f1a7b6acd20011e290bc79f0164ae37.js"
Cohesion: 0.13
Nodes (39): a(), applyWithGuard(), assert(), c(), d(), e(), f(), g() (+31 more)

### Community 50 - "PermutationMandala.jsx"
Cohesion: 0.10
Nodes (33): cycleSet(), exact, pieces(), CycleLab(), toPlainMoves(), CENTRE, FACE_OF, HOME_FACE (+25 more)

### Community 51 - "oc-delegate.mjs"
Cohesion: 0.11
Nodes (39): BASE, buildBrief(), BUILTIN_CREWS, CREW_ORDER, crewDirs(), diffSnapshots(), exists(), fail() (+31 more)

### Community 52 - "theme.ts"
Cohesion: 0.08
Nodes (27): ALL, FINGERS, Hands(), HandShape(), HintRowProps, styles, styles, ThemedText() (+19 more)

### Community 53 - "n"
Cohesion: 0.10
Nodes (21): b(), c(), f(), getLoadedFonts(), h(), i(), j(), k() (+13 more)

### Community 54 - "expo"
Cohesion: 0.05
Nodes (37): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, backgroundColor, icon, package (+29 more)

### Community 55 - "is"
Cohesion: 0.11
Nodes (34): al(), as(), bs(), ea(), Ec(), Gl(), go(), Ha() (+26 more)

### Community 56 - "cube3d.ts"
Cohesion: 0.09
Nodes (20): ALL, Anim, axisName(), BOOT_ALG, BOOT_SETUP, createCanvasShim(), CubeColors, CubeEngine (+12 more)

### Community 57 - "_layout-454cba9922be8e46c9a81a4d8337e5a0.js"
Cohesion: 0.11
Nodes (24): current(), d(), e(), getInitialState(), getIsInitial(), getKey(), getRehydratedState(), getState() (+16 more)

### Community 58 - "c"
Cohesion: 0.05
Nodes (53): Bd(), bm(), c(), cancel(), ct(), Df(), di(), dt() (+45 more)

### Community 59 - "enqueue"
Cohesion: 0.22
Nodes (10): cancelTasks(), ds(), enqueue(), enqueueTasks(), _genPromise(), _getCurrentQueue(), hasTasksToProcess(), processNext() (+2 more)

### Community 60 - "f"
Cohesion: 0.04
Nodes (11): __addChild(), f(), getInitialURL(), __getNativeTag(), getStateForRouteFocus(), getStateFromPath(), __onAnimatedValueUpdateReceived(), __removeChild() (+3 more)

### Community 61 - "tl"
Cohesion: 0.14
Nodes (18): cl(), Ef(), fm(), il(), iu(), Kl(), ll(), ol() (+10 more)

### Community 62 - "e"
Cohesion: 0.10
Nodes (27): a(), _cancelLongPressDelayTimeout(), e(), _endHighlight(), _getDistanceBetweenPoints(), _handleDelay(), _handleLongDelay(), _performSideEffectsForTransition() (+19 more)

### Community 63 - "n"
Cohesion: 0.08
Nodes (4): easing(), ii(), n(), oi()

### Community 64 - "u"
Cohesion: 0.04
Nodes (17): __addChild(), cancel(), clearInteractionHandle(), createInteractionHandle(), current(), Ea(), ec(), Eo() (+9 more)

### Community 65 - "solve.js"
Cohesion: 0.13
Nodes (23): AXIS, CROSS, distTable(), enc(), FACES, homeIdsByPos, idaSolve(), IDENTITY (+15 more)

### Community 66 - "Intuitive.jsx"
Cohesion: 0.13
Nodes (17): AlgLine(), InlineText(), renderInline(), CLUSTERS, dots(), PermutationCircles(), RINGS, TryOnCube() (+9 more)

### Community 67 - "mobile/src/lib/cube.js"
Cohesion: 0.07
Nodes (46): FirstTwoLayers(), isLLPiece(), LastLayer(), PAIR, VIEW, cell(), cellSizeFor(), CENTER (+38 more)

### Community 68 - "dh"
Cohesion: 0.16
Nodes (16): Gm(), kh(), bf(), bm(), dh(), fd(), fh(), ih() (+8 more)

### Community 69 - "._createEventHandlers"
Cohesion: 0.09
Nodes (22): _cancelLongPressDelayTimeout(), _endHighlight(), _getDistanceBetweenPoints(), _handleDelay(), _handleLongDelay(), _performSideEffectsForTransition(), _receiveSignal(), _savePressInLocation() (+14 more)

### Community 71 - "timer/index.tsx"
Cohesion: 0.25
Nodes (18): haptic(), StatCard(), TimerScreen(), aoN(), bestAverage(), bestOf(), effectiveMs(), FACES (+10 more)

### Community 72 - "ah"
Cohesion: 0.07
Nodes (40): ah(), ai(), ba(), bi(), ci(), cl(), dl(), ei() (+32 more)

### Community 74 - "Sr"
Cohesion: 0.29
Nodes (8): cr(), Er(), hr(), mr(), Nr(), Sr(), wr(), zr()

### Community 75 - "hc"
Cohesion: 0.50
Nodes (8): dc(), gc(), hc(), jf(), la(), mc(), pc(), vc()

### Community 76 - "dependencies"
Cohesion: 0.12
Nodes (17): expo, expo-glass-effect, expo-router, dependencies, expo, expo-glass-effect, expo-router, @react-native-async-storage/async-storage (+9 more)

### Community 77 - "ur"
Cohesion: 0.67
Nodes (3): kt(), lr(), ur()

### Community 79 - "H"
Cohesion: 0.12
Nodes (30): ae, be(), ce(), de(), fe(), ge(), he(), je() (+22 more)

### Community 80 - "es"
Cohesion: 0.05
Nodes (68): am(), bl(), bo(), ca(), co(), cu(), da(), du() (+60 more)

### Community 83 - "sd"
Cohesion: 0.06
Nodes (52): re, ac(), ad(), an(), Bc(), bn(), Cc(), Cp() (+44 more)

### Community 85 - "mt"
Cohesion: 0.42
Nodes (14): At(), bt(), Ct(), Et(), Ft(), kt(), mt(), pt() (+6 more)

### Community 86 - "Dev Team Guide"
Cohesion: 0.14
Nodes (13): Design Studio — `design-studio`, Dev Team Guide, Developers — `dev-build`, Full skill inventory per crew, Game Dev — `game-dev`, Ops/Planning — `ops-planning`, Per-project setup, Priority skills (apply to every crew) (+5 more)

### Community 88 - "Danniel's global agent rules"
Cohesion: 0.15
Nodes (12): Astryx — first-choice design system for new projects, Danniel's global agent rules, Delegating to OpenCode (Claude Code → OpenCode bridge), Design and motion routing, Diagrams and visual explanation, How gstack and my crews split the work, Knowledge graph (graphify), Mobile (Expo / React Native) (+4 more)

### Community 89 - "OpenCode Skills Integration Guide"
Cohesion: 0.15
Nodes (12): Animation Reference, Component Reference, Desktop Applications, Electron Apps, GSAP Quick Reference, Icons, OpenCode Skills Integration Guide, React Native Reanimated Quick Reference (+4 more)

### Community 90 - "Design Approval"
Cohesion: 0.15
Nodes (12): Change control, Design Approval, Freeze, Gate 1 — Inputs, Gate 2 — Screens, Gate 3 — Tokens, Gate 4 — Components, Gate 5 — States and responsive (+4 more)

### Community 91 - "UI Component MCP — On-Demand Toggle & Integration Guide"
Cohesion: 0.15
Nodes (12): Crew ownership, Enabling / disabling on demand, Files & locations, Per-project registry setup (shadcn), The five MCP servers, Typical integration flow (search before you build), UI Component MCP — On-Demand Toggle & Integration Guide, Web vs Mobile: which path (+4 more)

### Community 92 - "include"
Cohesion: 0.15
Nodes (12): compilerOptions, paths, strict, extends, include, @/assets/*, ./assets/*, expo-env.d.ts (+4 more)

### Community 94 - "solve-18aa7cc123cf05506911cbea5543c86b.js"
Cohesion: 0.30
Nodes (9): A(), b(), c(), e(), L(), T(), v(), w() (+1 more)

### Community 95 - "Skill Reference"
Cohesion: 0.17
Nodes (12): 3D / WebGL Skills, Animation Skills, Component Skills, Content Skills, Design Skills, Diagrams & Architecture, Meta / Discovery, Priority workflow skills (Pocock + Karpathy) (+4 more)

### Community 96 - "Mobile-Specific Screens"
Cohesion: 0.17
Nodes (12): Chat/Messaging Screen, Checkout/Payment Screen, Detail/Item Screen, Home/Feed Screen, Login/Signup Screen, Map/Location Screen, Mobile-Specific Screens, Notification Screen (+4 more)

### Community 97 - "mobile/package.json"
Cohesion: 0.17
Nodes (11): main, name, private, scripts, android, ios, lint, reset-project (+3 more)

### Community 102 - "Design Studio"
Cohesion: 0.18
Nodes (10): Catalog archive (reference, not loaded), Design Studio, Role, Rules, SEO pack, Skill packs (load when the task matches), Skills you command (load via the skill tool), UI component workflow (see skills/ui-component-integration.md) (+2 more)

### Community 104 - "Prompt: add the "Cube Without Algorithms" lesson to the cube site"
Cohesion: 0.20
Nodes (9): Appendix: the complete lesson page (source of truth), Prompt: add the "Cube Without Algorithms" lesson to the cube site, Rules, Step 1: Learn the project first, Step 2: Route and navigation, Step 3: Content as data, Step 4: Components, Step 5: Tests (must pass) (+1 more)

### Community 105 - "push"
Cohesion: 0.12
Nodes (23): addEventListener(), addListener(), ap(), cm(), Dp(), Dr(), fp(), fr() (+15 more)

### Community 106 - "Qf"
Cohesion: 0.11
Nodes (25): aa(), Af(), Bf(), dd(), fd(), Gf(), gu(), Je() (+17 more)

### Community 109 - "QA/Review Crew"
Cohesion: 0.20
Nodes (9): Catalog archive (reference, not loaded), Compliance gate (`website-compliance-checklist`), Design review gate (`web-design-guidelines`), Motion gate (`web-animation` / `gsap-core`), Output contract, QA/Review Crew, Role, Skill packs (load when the task matches) (+1 more)

### Community 110 - "UI Designer"
Cohesion: 0.20
Nodes (9): 1. Context and constraints, 2. Design execution, 3. Handoff and documentation, Collaboration, Context Discovery (mandatory first step), Deliverables by type, Execution Flow, UI Designer (+1 more)

### Community 111 - "reset-project.js"
Cohesion: 0.20
Nodes (8): exampleAssets, exampleDirPath, fs, oldDirs, path, readline, rl, root

### Community 112 - "Finger-trick-friendly CFOP algorithms"
Cohesion: 0.22
Nodes (8): Bugs found in the current alg data, F2L (front-right slot, white cross on the bottom), Finger-trick-friendly CFOP algorithms, Hand-off prompt for the AI agent, OLL, PLL, Sources, Summary

### Community 113 - "devDependencies"
Cohesion: 0.22
Nodes (9): eslint, eslint-config-expo, devDependencies, eslint, eslint-config-expo, @types/react, typescript, @types/react (+1 more)

### Community 114 - "runAfterInteractions"
Cohesion: 0.25
Nodes (9): cancelTasks(), enqueue(), enqueueTasks(), _genPromise(), _getCurrentQueue(), hasTasksToProcess(), processNext(), runAfterInteractions() (+1 more)

### Community 117 - "command"
Cohesion: 0.22
Nodes (9): command, playwright, command, enabled, type, npx, @playwright/mcp@latest, @upstash/context7-mcp (+1 more)

### Community 118 - "Screen Map"
Cohesion: 0.22
Nodes (8): 1. Screens, 2. State matrix, 3. Responsive behavior, 4. Flows, 5. Scope check, Flow A — _<first-time user>_, Flow B — _<returning user>_, Screen Map

### Community 119 - "Layer by Layer — Mobile Porting Brief"
Cohesion: 0.22
Nodes (8): Agent workflow, Feature map (web → mobile), Layer by Layer — Mobile Porting Brief, Mobile stack constraints, Product goal, Source of truth (web), Status (updated), Suggested first milestones

### Community 120 - "twisty-player-dom.tsx"
Cohesion: 0.31
Nodes (8): applyCubeColors(), LONGITUDE, MASKS, Props, setupAlg(), sizePlayer(), TwistyCommand, TwistyPlayerDom()

### Community 121 - "Prompt: update the cube site's algorithms to finger-trick-friendly choices"
Cohesion: 0.25
Nodes (7): Checks before you open the PR, Data (all algorithms verified against `src/lib/cube.js` on 2026-11-25), Goal, How the data is stored today (read these files first), Prompt: update the cube site's algorithms to finger-trick-friendly choices, Pull request, What to change

### Community 122 - "3D Cube Visualization — Feasibility Spike"
Cohesion: 0.25
Nodes (7): 3D Cube Visualization — Feasibility Spike, Acceptance criteria for spike, Constraints, Goal, Integration points, Options, Recommendation

### Community 125 - "mapChildrenToProps"
Cohesion: 0.33
Nodes (6): flattenArrayTypeChildren(), mapArrayTypeChildrenToProps(), mapChildrenToProps(), mapNestedChildrenToProps(), mapObjectTypeChildren(), warnOnInvalidChildren()

### Community 127 - "_startListeningToNativeValueUpdates"
Cohesion: 0.33
Nodes (6): addListener(), hasListeners(), __makeNative(), removeAllListeners(), _startListeningToNativeValueUpdates(), _stopListeningForNativeValueUpdates()

### Community 128 - "mapChildrenToProps"
Cohesion: 0.33
Nodes (6): flattenArrayTypeChildren(), mapArrayTypeChildrenToProps(), mapChildrenToProps(), mapNestedChildrenToProps(), mapObjectTypeChildren(), warnOnInvalidChildren()

### Community 129 - "Dev Crew"
Cohesion: 0.25
Nodes (7): Catalog archive (reference, not loaded), Dev Crew, Output contract, Role, Skill packs (load when the task matches), Skills you command (load in this order), Verification

### Community 130 - "Ops/Planning Crew"
Cohesion: 0.25
Nodes (7): Catalog archive (reference, not loaded), Coordination protocol (work splitting), Ops/Planning Crew, Output contract, Role, Skill packs (load when the task matches), Skills you command (load in this order)

### Community 131 - "Mobile App Patterns"
Cohesion: 0.25
Nodes (8): Infinite Scroll, Mobile App Patterns, Mobile Navigation Patterns, Mobile Projects, Modal/Bottom Sheet, Pull-to-Refresh, React Native / Expo Apps, Skeleton Loading

### Community 132 - "Layer by Layer — Mobile (Expo)"
Cohesion: 0.29
Nodes (6): Building with EAS, Commands, Expo has changed — do not trust your training data, Layer by Layer — Mobile (Expo), Navigation & Routing, Rules

### Community 133 - "_stopListeningForNativeValueUpdates"
Cohesion: 0.40
Nodes (4): hasListeners(), __makeNative(), removeAllListeners(), _stopListeningForNativeValueUpdates()

### Community 135 - "Debugger"
Cohesion: 0.29
Nodes (6): Debugger, Method, Output contract, Role, Rules, Skills you command (load in this order)

### Community 136 - "Game Dev Crew"
Cohesion: 0.29
Nodes (6): Catalog archive (reference, not loaded), Game Dev Crew, Output contract, Role, Rules, Skills you command (load via the skill tool)

### Community 137 - "Game Development"
Cohesion: 0.29
Nodes (7): 2D Games, 3D Game Assets (Blender → Godot), 3D Games, 3D Models → 2D Sprites (Blender), Game Development, Mobile Games, Web Games

### Community 138 - "Welcome to your Expo app 👋"
Cohesion: 0.29
Nodes (6): Get a fresh project, Get started, Join the community, Learn more, Other setup steps, Welcome to your Expo app 👋

### Community 139 - "generate-cube-assets.ps1"
Cohesion: 0.43
Nodes (4): AddP(), DrawCube(), DrawFace(), NewCubeBitmap()

### Community 140 - "animated-icon.tsx"
Cohesion: 0.29
Nodes (4): glowKeyframe, keyframe, logoKeyframe, styles

### Community 141 - "animated-icon.web.tsx"
Cohesion: 0.29
Nodes (4): glowKeyframe, keyframe, logoKeyframe, styles

### Community 142 - "make-app-icons.py"
Cohesion: 0.53
Nodes (5): Image, draw_mark(), main(), Generate EAS-ready Layer by Layer icons from the website favicon mark., save()

### Community 145 - "mcp"
Cohesion: 0.33
Nodes (5): enabled, type, mcp, context7, $schema

### Community 146 - "command"
Cohesion: 0.33
Nodes (6): command, blender-mcp, --directory, __DOTOPENCODE__/vendor/blender_mcp/mcp, run, uv

### Community 147 - "graphify"
Cohesion: 0.33
Nodes (6): command, enabled, type, graphify, __DOTOPENCODE__/graphify-out/graph.json, graphify-mcp

### Community 148 - "shadcn"
Cohesion: 0.33
Nodes (6): shadcn, command, enabled, type, mcp, shadcn@latest

### Community 149 - "vengeanceui"
Cohesion: 0.33
Nodes (6): vengeanceui, command, enabled, type, node, __USERPROFILE__/.mcp-servers/vengeanceui-mcp-official/dist/index.js

### Community 150 - "Web Projects"
Cohesion: 0.33
Nodes (6): Documentation / Blogs, E-commerce, Landing Pages / Marketing Sites, Portfolios / Creative Sites, SaaS Dashboards, Web Projects

### Community 151 - "Component Inventory"
Cohesion: 0.33
Nodes (5): 1. Inventory, 2. Custom-build log, 3. Coverage check, 4. Summary for approval, Component Inventory

### Community 152 - "Design Approval"
Cohesion: 0.40
Nodes (4): Change control, Design Approval, Frozen, Scope approved

### Community 153 - "Screen Map"
Cohesion: 0.40
Nodes (4): 1. Screens, 2. Native chrome, 3. States, Screen Map

### Community 154 - "cross-af1a42c1e44997a83cd52d03edf6fe7d.js"
Cohesion: 0.60
Nodes (3): b(), p(), x()

### Community 156 - "[id]-5bc65b84d39c265e93d5362690779987.js"
Cohesion: 0.60
Nodes (3): C(), k(), L()

### Community 157 - "_layout-bd8c3a4fe34c4e82184f3d61f40c15c6.js"
Cohesion: 0.70
Nodes (4): b(), f(), S(), u()

### Community 158 - "learn-ff251e8ce34677aa35910cea9c8e8474.js"
Cohesion: 0.60
Nodes (3): j(), S(), x()

### Community 159 - "notation-572b2d2174635d31ae22a1cdca007a44.js"
Cohesion: 0.60
Nodes (3): j(), S(), T()

### Community 160 - "ci"
Cohesion: 0.50
Nodes (4): ci(), gi(), hi(), yi()

### Community 161 - "blender"
Cohesion: 0.40
Nodes (5): enabled, environment, type, BLENDER_MCP_SAFE_MODE, blender

### Community 162 - "figma"
Cohesion: 0.40
Nodes (5): enabled, oauth, type, url, figma

### Community 163 - "Catalog archive (aitmpl.com)"
Cohesion: 0.40
Nodes (5): Catalog archive (aitmpl.com), Promote a skill, Promote an agent, Rules, Why not install everything live

### Community 164 - "Quick Reference: Project Setup"
Cohesion: 0.40
Nodes (5): New Expo Mobile App, New Landing Page, New Portfolio Site, New SaaS Dashboard, Quick Reference: Project Setup

### Community 165 - "Project Team Guide"
Cohesion: 0.40
Nodes (4): How to work here, Project context, Project Team Guide, Your team

### Community 166 - "Project Team Guide"
Cohesion: 0.40
Nodes (4): How to work here, Project context, Project Team Guide, Your team

### Community 170 - "astryx"
Cohesion: 0.50
Nodes (4): enabled, type, url, astryx

### Community 171 - "mobile/src/lib/search.js"
Cohesion: 1.00
Nodes (3): compact(), matchCase(), norm()

### Community 172 - "search.js"
Cohesion: 1.00
Nodes (3): compact(), matchCase(), norm()

### Community 174 - "V"
Cohesion: 0.67
Nodes (3): ee, q(), V()

### Community 175 - "deactivateAndFlush"
Cohesion: 0.67
Nodes (3): computeBlankness(), deactivateAndFlush(), _resetData()

### Community 177 - "applyWithGuard"
Cohesion: 0.67
Nodes (3): applyWithGuard(), guard(), reportError()

### Community 178 - "blur"
Cohesion: 0.67
Nodes (3): blur(), blurTextInput(), Ep()

### Community 179 - "deactivateAndFlush"
Cohesion: 0.67
Nodes (3): computeBlankness(), deactivateAndFlush(), _resetData()

## Knowledge Gaps
- **665 isolated node(s):** `$schema`, `oxc`, `react/rules-of-hooks`, `warn`, `G` (+660 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `mapChildrenToProps`, `t`, `push`, `c`, `ci`, `ru`, `o`, `lc`, `n`, `cm`, `.forEach`, `applyWithGuard`, `blur`, `deactivateAndFlush`, `is`, `enqueue`, `tl`, `u`, `dh`, `._createEventHandlers`, `back`, `kp`, `hc`, `wc`, `es`, `El`, `sd`, `Qf`, `_startListeningToNativeValueUpdates`?**
  _High betweenness centrality (0.326) - this node is a cross-community bridge._
- **Why does `_` connect `_` to `_stopListeningForNativeValueUpdates`, `ru`, `l`, `t`, `.add`, `deactivateAndFlush`, `o`, `is`, `c`, `f`, `n`, `dh`, `blur`, `ah`, `Ta`, `Sr`, `ur`, `ar`, `H`, `es`, `sd`, `mt`, `push`, `Qf`, `runAfterInteractions`, `mapChildrenToProps`?**
  _High betweenness centrality (0.249) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `src/lib/cube.js`, `useTheme`, `mobile/src/lib/cube.js`, `Intuitive.jsx`, `App.jsx`, `CubeTimer.jsx`, `timer/index.tsx`, `.oxlintrc.json`, `settings/index.tsx`, `src/lib/cubeColors.js`, `solve.tsx`, `animated-icon.tsx`, `PermutationMandala.jsx`, `theme.ts`, `twisty-player-dom.tsx`, `src/lib/themeMode.js`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **What connects `$schema`, `oxc`, `react/rules-of-hooks` to the rest of the system?**
  _665 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `src/lib/cube.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `gen-f2l.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08262108262108261 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.043478260869565216 - nodes in this community are weakly interconnected._