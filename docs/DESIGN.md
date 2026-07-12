---
id: sen-badge
name: SEN배지 (SEN Badge)
country: KR
category: education
homepage: "https://www.sen.go.kr"
primary_color: "#175cd3"
logo:
  type: wordmark
  text: "SEN배지"
verified: "2026-07-11"
omd: "0.1"
runtime_deps:
  icons: lucide-react
  fonts: [Pretendard]
ds:
  name: SEN배지 Design System
  url: "https://www.sen.go.kr"
  type: prose-derived
  description: "SEN배지 — the design system for Seoul Metropolitan Office of Education's official digital-badge service. A visual language grounded in trust, accuracy, and quiet formality."
tokens:
  source: prose-derived
  extracted: "2026-07-11"
  colors:
    primary: "#175cd3"
    primary-hover: "#1656c6"
    primary-active: "#1451ba"
    brand: "#175cd3"
    canvas: "#ffffff"
    surface: "#f5f6f7"
    foreground: "#333333"
    muted: "#767676"
    on-primary: "#ffffff"
    hairline: "#dadce0"
    border-subtle: "#e9ebee"
    accent-link: "#0068c3"
    accent-visited: "#6633b9"
    error: "#e74c3c"
    warning: "#f5a623"
    secondary-text: "#5f6368"
  typography:
    family: { sans: "Pretendard", mono: "ui-monospace" }
    display:     { size: 32, weight: 700, lineHeight: 1.38, use: "Landing hero, prominent titles" }
    page-title:  { size: 22, weight: 700, lineHeight: 1.36, use: "Screen and section headers" }
    card-title:  { size: 17, weight: 700, lineHeight: 1.41, use: "Badge card titles, list headings" }
    body-lg:     { size: 17, weight: 400, lineHeight: 1.62, tracking: -0.34, use: "Long-form body, detail descriptions" }
    body:        { size: 14, weight: 400, lineHeight: 1.5, use: "Standard list rows" }
    body-small:  { size: 13, weight: 400, lineHeight: 1.38, use: "Secondary metadata, attributions" }
    caption:     { size: 12, weight: 400, lineHeight: 1.33, use: "Issue dates, source bylines" }
  spacing: [4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64]
  rounded: { sm: 4, md: 8, lg: 16, full: 9999 }
  shadow:
    subtle: "0 1px 2px rgba(0,0,0,0.06)"
    standard: "0 2px 8px rgba(0,0,0,0.1)"
    prominent: "0 4px 16px rgba(0,0,0,0.12)"
  components_harvested: true
  components:
    button-primary: { type: button, bg: "#175cd3", fg: "#ffffff", radius: "4px", height: "48px", font: "16px / 700", states: "hover #1656c6, pressed #1451ba, disabled #dadce0", use: "Primary action CTA" }
    button-secondary: { type: button, bg: "#ffffff", fg: "#333333", border: "1px solid #dadce0", radius: "4px", states: "hover #f5f6f7", use: "취소, 닫기, secondary action" }
    button-ghost: { type: button, bg: "transparent", fg: "#175cd3", padding: "8px 12px", font: "14px / 500", use: "더보기, 전체보기 expand affordance" }
    chip: { type: badge, bg: "#f5f6f7", fg: "#333333", radius: "9999px", height: "32px", padding: "0 14px", active: "bg #175cd3, fg #ffffff", use: "Category / filter chip" }
    input-emphasis: { type: input, bg: "#ffffff", fg: "#333333", border: "2px solid #175cd3", height: "56px", padding: "0 56px 0 16px", font: "17px / 400", use: "Emphasis input for badge search / lookup" }
    input: { type: input, bg: "#ffffff", border: "1px solid #dadce0", radius: "4px", height: "40px", padding: "0 12px", focus: "2px solid #175cd3", use: "Standard text input" }
    card: { type: card, bg: "#ffffff", border: "1px solid #e9ebee", radius: "4px", padding: "16px", use: "Badge card / content card" }
    card-grid: { type: card, bg: "#ffffff", border: "1px solid #e9ebee", radius: "8px", use: "Badge grid item (내 배지 모음)" }
    tile: { type: card, bg: "#ffffff", radius: "16px", padding: "16px", shadow: "0 1px 2px rgba(0,0,0,0.06) on hover", use: "Navigation tile (바로가기)" }
    badge-status: { type: badge, bg: "#ffffff", fg: "#175cd3", border: "1px solid #175cd3", radius: "2px", use: "Status / verification label (공식 인증)" }
    tab: { type: tab, fg: "#5f6368", font: "16px / 400", active: "fg #175cd3, weight 700, 3px brand underline", use: "Section tabs" }
    toast: { type: toast, bg: "#333333", fg: "#ffffff", font: "14px / 400", use: "Save / verification confirmation, 2.5s dismiss" }
---

## 1. Visual Theme & Atmosphere

SEN배지's interface should feel like an official record desk that also happens to be a warm one — the place where your growth is quietly filed, dated, and vouched for by the Seoul Metropolitan Office of Education. The page opens on pure white (`#ffffff`) with a single decisive accent: **SEN Blue `#175CD3`** — a confident institutional blue that carries the weight of an official seal without turning cold. Body text sits in achromatic grays (`#333` for headings, lighter grays for metadata), so the one sustained color a user encounters reads as authority, not decoration. The blue is scarce on purpose: when it appears, it means *this is official*.

SEN배지 does not chase the marketing-forward, self-promotional look of consumer badge platforms. The surface is calm and record-first: a badge, its issuer, its date, its validity — the facts that make the record trustworthy — are what fill the frame, on the assumption that the user came to *see what they've earned and prove it*, not to be hyped. Warmth lives in the undertone (soft `-요` copy, breathing room, growth that "accumulates" rather than "competes"), while the dominant note stays official-trust. Typography uses **Pretendard** — a humanist Korean-first sans that reads clearly for the adult professionals (교원·직원) who use this — with generous line-height so dense factual metadata never feels bureaucratic.

**Key Characteristics:**
- SEN Blue (`#175CD3`) as the singular brand accent — reserved for official/verified moments, never spent on decoration
- Achromatic chrome (white background, gray text) so the blue reads with maximum authority
- The badge and its verification facts (발급기관·발급일·유효성) are the visual centerpiece
- Calm, record-first surfaces — clarity and provenance over hype or density
- Pretendard (Korean-first humanist sans, OFL) for body, tuned for adult professional readers
- Wordmark uses solid letterforms in SEN Blue — never gradient, never line-art, never recolored
- RGB(23, 92, 211) / `#175CD3` — the single source-of-truth accent value across all media

## 2. Color Palette & Roles

### Primary
- **SEN Blue** (`#175CD3`): RGB(23, 92, 211). The brand-defining color — wordmark, verification/official-seal accents, primary CTA, active-state indicators. It stands for "the Office of Education vouches for this."
- **Pure White** (`#ffffff`): Page background, input fill, card surfaces. The neutral canvas that lets `#175CD3` carry the entire brand load.
- **Near Black / Heading Gray** (`#222222` ~ `#333333`): Primary heading and body text. SEN배지 uses `#333` as the canonical body color rather than pure black — a faint warmth that keeps dense factual metadata comfortable to read.

### Secondary / Service
- **Link Blue** (`#0068c3`): Inline text links inside body copy and detail screens. Kept slightly distinct from the brand accent so an ordinary link never reads as the official seal.
- **Visited Purple** (`#6633b9`): Visited-link state on text links.
- **Deep Official Blue** (`#0f3e8c`): A darker blue for high-emphasis official labels and legal/verification headers — distinguishable from the brand accent for the rare moments that need extra gravitas.

### Neutral Scale
- **Body Text** (`#333333`): Default body color, standard reading text.
- **Secondary Text** (`#5f6368`): Issuer attributions, dates, secondary metadata.
- **Caption Text** (`#767676`): Captions, fine print, breadcrumb separators.
- **Disabled Text** (`#999999`): Disabled labels, placeholder fallback.
- **Border Light** (`#dadce0`): Standard divider lines, card borders.
- **Border Subtle** (`#e9ebee`): Section separators, list-row dividers.
- **Background Fill** (`#f5f6f7`): Card backgrounds, alternate row surfaces.
- **Background Dim** (`#fafafa`): Section bands, tertiary surfaces.

### Semantic
- **Critical Red** (`#e74c3c`): Error states, expired or invalid-badge flags.
- **Valid / Positive** (`#175CD3` reused as semantic positive — SEN배지 does not branch a separate semantic green; the brand blue itself carries "valid / 유효 / officially confirmed" meaning on verification surfaces).
- **Information Blue** (`#0068c3`): Informational links, neutral status.
- **Warning Yellow** (`#f5a623`): Caution labels, non-blocking advisories (e.g., "곧 만료" 안내).

### Brand-color usage discipline
SEN Blue appears on three roles only: (1) the wordmark itself, (2) verification / official-seal accents (valid-state marks, issuer emphasis), and (3) primary action accents (active tab underline, primary CTA backgrounds). It is never used as a hero background, never as a card fill, never tinted with opacity to "soften" — no gradient, no line-rendering, no color shift, no opacity adjustment on the blue. Its scarcity is what makes it read as official.

## 3. Typography Rules

### Font Family
- **Primary (web body)**: `Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", "맑은 고딕", system-ui, sans-serif` — Pretendard is a Korean-first humanist sans with excellent Hangul coverage and a familiar geometric-Latin feel; the platform Korean sans (Apple SD Gothic Neo / Malgun Gothic) sit behind it as fallbacks. Licensed under OFL (free for product use). <!-- substituted from reference Apple SD Gothic Neo → Pretendard for cross-platform web availability + Hangul coverage -->
- **Monospace (verification codes)**: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — for verification hashes, credential IDs, and any fixed-width factual string on 진위 확인 surfaces.
- **Optional serif (rare editorial)**: `"Noto Serif KR", serif` (OFL) — only for a dedicated landing/editorial moment; never mixed into chrome or list rows.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Notes |
|------|------|------|--------|-------------|-------|
| Display (landing) | Pretendard | 33px | 700 | 45px | Landing hero, prominent titles |
| Page Title | Pretendard | 23px | 700 | 31px | Screen and section headers |
| Card Title | Pretendard | 18px | 700 | 25px | Badge card titles, list headings |
| Body Large | Pretendard | 18px | 400 | 29px | Long-form body, detail descriptions — `letter-spacing: -0.34px` |
| Body | Pretendard | 15px | 400 | 22.5px | Standard list rows, metadata-rich text |
| Body Small | Pretendard | 14px | 400 | 19px | Secondary metadata, attributions |
| Caption | Pretendard | 13px | 400 | 17px | Issue dates, source bylines, fine print |
| Emphasis Input | Pretendard | 18–21px | 400 | n/a | The bordered search / lookup input — large, readable, no weight |

> 가독성을 위해 전체 타입 스케일을 기존 대비 **+1px** 상향했습니다. 코드의 폰트 크기(`text-[Npx]`)와 일치합니다.

### Principles
- **One family, everywhere**: Pretendard carries chrome, body, and titles. A single family keeps the surface calm and coherent — the register is set by weight and size, not by switching typefaces.
- **Tight letter-spacing on Korean body**: `letter-spacing: -0.34px` on 18px body — Korean glyphs are visually wide, so slight negative tracking improves rhythm and keeps factual metadata dense-but-legible.
- **Three weights cover 95% of UI**: Regular (400), Medium (500), Bold (700). Light is reserved for very large display only.
- **Bold the headline, never the chrome**: Titles in 700 to anchor a screen; navigation, tabs, and links stay in 400. The contrast itself is the typographic signal.
- **Korean punctuation aware**: Use `「 」`, `『 』`, `·` (middle dot for KR enumerated lists such as 발급기관 · 발급일) where appropriate; never substitute Western quotes mechanically.

## 4. Component Stylings

### Buttons

**Primary CTA — SEN Blue Solid**
- Background: `#175CD3`
- Text: `#ffffff`
- Radius: 4px (default), 8px (large card CTA)
- Min-height: 48px (large), 40px (medium), 32px (small)
- Font: 16px weight 700 (large), 14px weight 700 (medium)
- Hover: ~6% darken (`#1656c6`)
- Pressed: ~12% darken (`#1451ba`)
- Disabled: `#dadce0` background, `#999999` text
- Use: 로그인, 배지 확인, 진위 확인, 발급 신청 — primary action

**Lookup Submit (Blue Magnifier)**
- Background: `#175CD3` (matches the emphasis-input border)
- Icon: white magnifier glyph
- Width/Height: ~52px square (within the blue-bordered input)
- Radius: 0 (sits flush inside the blue-bordered lookup container)
- Use: The badge/verification lookup submit button — never recolored

**Secondary — Outline**
- Background: `#ffffff`
- Text: `#333333`
- Border: 1px solid `#dadce0`
- Radius: 4px
- Hover: `#f5f6f7` background
- Use: 취소, 닫기, 보조 액션

**Ghost / Text-only "더보기"**
- Background: transparent
- Text: `#175CD3` (or `#333333` for neutral surfaces)
- Padding: 8px 12px
- Font: 13–14px weight 500
- Use: "더보기 →", "전체보기" — list-end expand affordances

**Pill Quick Action**
- Background: `#f5f6f7`
- Text: `#333333`
- Radius: 9999px
- Height: 32px, padding 0 14px
- Selected: `#175CD3` background, white text
- Use: Filter chips, category quick-filter

### Inputs

**Emphasis Input — Bordered Search / Lookup**
- Container: white `#ffffff` background, **2–3px solid `#175CD3` border** (the blue frame that marks the primary lookup)
- Border-radius: small (typically 0–4px on desktop, slightly rounded on mobile)
- Height: 50–58px as a page-level lookup; 44–48px in a top bar
- Padding: 0 16px (left), 0 56px (right, leaving room for the submit button)
- Font: 17–20px weight 400, color `#333333`, placeholder `#999999`
- Inside-right: blue submit button (see above) — the button sits *inside* the blue frame, not after it
- Use: The primary badge / verification lookup affordance. Give it visual weight; it is the one input that earns the brand blue.

**Standard Text Input**
- Background: `#ffffff`
- Border: 1px solid `#dadce0`
- Radius: 4px
- Height: 40px (default), 48px (large form)
- Padding: 0 12px
- Focus: 2px solid `#175CD3` (focus ring uses brand blue)
- Error: 1px solid `#e74c3c` border, 13px red helper text below
- Use: Login forms, profile fields, application forms

**Textarea**
- Same border + focus rules as text input
- Min-height: 120px
- Resizing: vertical only

### Cards

**Badge / Content Card**
- Background: `#ffffff`
- Border: 1px solid `#e9ebee` (or no border, divider-only)
- Radius: 4–8px
- Padding: 16px
- Title: 17px weight 700 `#333333`, 2-line clamp (badge name)
- Issuer + date: 12px weight 400 `#767676` (발급기관 · 발급일)
- Thumbnail: 16:9 or 4:3, 4px radius (badge artwork or content image)
- Use: 배지 카드, 안내·소식 카드

**Badge Grid Item (내 배지 모음)**
- Background: `#ffffff`
- Border: 1px solid `#e9ebee`
- Radius: 8px
- Thumbnail: 1:1, 8px radius, top (badge artwork)
- Title: 14px weight 400 `#333333`, 2-line clamp (badge name)
- Issuer emphasis: 16px weight 700 `#333333` (발급기관)
- Status badge: blue `#175CD3` (유효) or red `#e74c3c` (만료) pill
- Use: 내 배지 모음 grid items

**Navigation Tile (바로가기)**
- Background: `#ffffff` or `#f5f6f7` (subtle elevation)
- Radius: 12–16px
- Padding: 16–20px
- Icon: 32–40px, brand-colored where applicable
- Label: 13px weight 500 `#333333`, centered
- Use: 내 배지 / 진위 확인 / 발급 신청 / 성장 기록 tiles — the quick grid users scan at a glance

### Badges & Chips

**Category Chip**
- Background: `#f5f6f7`
- Text: `#333333` weight 400
- Radius: 9999px
- Height: 28–32px, padding 0 12px
- Selected: `#175CD3` bg, white text, weight 500
- Use: Category filter (전체 / 연수 / 자격 / 활동 등)

**Status Badge (유효 / 만료 / 공식)**
- "만료" / "무효": red `#e74c3c` background, white text, weight 700, 4px radius
- "공식 인증" (official label): `#175cd3` outline 1px, blue text, white bg, 2px radius — small and quiet, but unmistakable
- "SEN" mark: blue `#175CD3` square 4px radius, white "SEN" — the issuer signifier on badge cards

### Navigation

**Global Top Bar**
- Background: `#ffffff`
- Logo (SEN배지 wordmark): blue `#175CD3`, solid letterforms, ~24–28px height
- Service links: `#333333` weight 400, 14px, separated by `·` middle dot
- Active link: `#175CD3` (rare on chrome — usually reserved for the active section tab)
- Height: ~56–64px on desktop, 50–56px on mobile

**Section Tabs (내 배지 / 진위 확인 / 발급 …)**
- Inactive: `#5f6368` weight 400, 16px
- Active: `#175CD3` weight 700 with 3px blue underline
- Padding: 0 16px, height 48px
- Hover: `#333333` color shift
- Use: The tab discipline — color and weight together carry active state

**Footer**
- Background: `#ffffff` or very pale gray
- Links: `#5f6368` 12–13px weight 400
- Logo lockup with copyright in `#999999` 12px

## 5. Layout Principles

### Spacing System
- Base unit: 4px (with frequent 8px / 16px multiples)
- Standard scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64
- Page gutter: 16px on mobile, 20–24px on desktop
- Card-internal padding: 16px standard

### Grid & Container
- Desktop: ~1080px max content width — a comfortable reading measure that keeps a badge record and its details in one focused column rather than sprawling wide
- Detail / verification: 1080px max with an optional right rail for related badges
- Mobile: full-width with 16px gutter
- Badge grid: 4-column (mobile: 4-col tighter), 5–6 col on desktop secondary surfaces

### Whitespace Philosophy
- **Calm-first**: A SEN배지 screen surfaces one clear thing at a time — a badge, a verification result, a growth record — with room to breathe. Don't crowd the fold with competing elements; the record should feel filed, not flung.
- **Section bands** separate concerns (내 배지 / 진위 확인 / 성장 기록) with 24–32px vertical breathing room between them, but tight 8–12px gaps within a group so related facts stay together.
- **The badge or lookup is the focal axis; everything else left-aligns.** The primary record (or the emphasis lookup) anchors the eye; lists, issuer metadata, and side-rail content left-align off the left margin.

### Border Radius Scale
- 0: table cells, lookup submit (flush blue)
- 2–4px: Buttons, inputs, badges, content cards (default)
- 8px: Badge grid items, modal panels
- 12–16px: Navigation tiles, prominent grouped panels
- 9999px: Pills, chips, avatars

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow | Content rows, list items, record body |
| Subtle | `0 1px 2px rgba(0,0,0,0.06)` | Navigation tiles, hover-elevated cards |
| Standard | `0 2px 8px rgba(0,0,0,0.1)` | Dropdowns, lookup suggestions, popovers |
| Prominent | `0 4px 16px rgba(0,0,0,0.12)` | Modals, full-screen sheets |

**Shadow Philosophy**: SEN배지 uses shadows sparingly and exclusively for affordance signaling — never for decoration. The surface is mostly flat (borders + background tints carry separation), and shadow appears only when something *moves* (a lookup suggestion list, a modal over content). The brand blue never casts a tinted shadow — shadows are pure black with low opacity, so the blue stays clean and authoritative. Flatness reads as calm and trustworthy; decoration would read as marketing.

## 7. Do's and Don'ts

### Do
- Use SEN Blue (`#175CD3`) on the wordmark, verification/official accents, and primary CTA only — three roles, period
- Anchor the badge and its verification facts (발급기관·발급일·유효성) as the visual centerpiece
- Use Pretendard for all body and chrome
- Reserve serif (Noto Serif KR) for a rare dedicated editorial/landing moment only
- Use `letter-spacing: -0.34px` on 17px Korean body for a comfortable factual rhythm
- Show issuer + date (`발급기관`, `발급일`, `유효` status) on every badge card — provenance is non-negotiable
- Keep badge grids scannable (4–6 col) but never crowded
- Pair the active tab blue with weight 700 + underline; color alone is not enough

### Don't
- Don't apply gradient, opacity tint, or line-render to the SEN Blue wordmark
- Don't let the emphasis input drop below 44px height — it must read as a primary surface, not a stray form field
- Don't use SEN Blue as a hero background or large fill — it's an accent that means "official," not a wash
- Don't mix serif editorial with Pretendard on the same surface — pick editorial *or* chrome
- Don't introduce a second brand color — SEN배지 is a one-accent system, full stop
- Don't strip issuer + date from badge cards — it's the trust contract, not chrome
- Don't use pure black `#000000` for body — `#333333` is the canonical body gray
- Don't hype or self-promote (marketing exaggeration, 자랑/과장) — the tone is quiet official trust, not a sales pitch

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | <768px | Single-column, full-width lookup input |
| Tablet | 768–1024px | 2-col grid, condensed top bar |
| Desktop | >1024px | Full grid (4-col nav tiles, badge + record bands), 1080px max width |

### Touch Targets
- Emphasis input: 50–58px height at page level, 44–48px in a top bar — always above the 44px touch minimum
- Buttons: 48px (large), 40px (medium), 32px (small)
- Navigation tiles: minimum 64px square hit area
- Content card row: 56px minimum row height

### Collapsing Strategy
- Navigation-tile grid: 6-col → 4-col → 2-col as viewport narrows
- Badge + record bands stack vertically below tablet
- Right rail collapses below 1024px (related badges move below main column)
- Top-bar shortcuts collapse into a hamburger / overflow menu on mobile

### Image Behavior
- Card thumbnails: 16:9 standard, 4px radius, lazy-loaded
- Badge thumbnails: 1:1, 8px radius
- Profile / avatar: circular (9999px), 24–48px
- Landing hero: full-width edge-to-edge, no radius

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary brand: SEN Blue (`#175CD3`)
- CTA hover: Darker Blue (~`#1656c6`)
- Background: Pure White (`#ffffff`)
- Heading + body text: Dark Gray (`#333333`)
- Secondary text: Mid Gray (`#5f6368`)
- Caption: Gray (`#767676`)
- Disabled: Light Gray (`#999999`)
- Border: Soft Gray (`#dadce0`)
- Subtle border: Pale Gray (`#e9ebee`)
- Card fill: Background Gray (`#f5f6f7`)
- Text link: Blue (`#0068c3`)
- Visited link: Purple (`#6633b9`)
- Error / invalid: Red (`#e74c3c`)

### Example Component Prompts
- "Build the SEN배지 emphasis lookup input: white input with 3px solid `#175CD3` border, 56px tall, 17px text, placeholder `#999`, with a 52px-square `#175CD3` submit button containing a white magnifier icon, flush inside the blue frame on the right."
- "Create a SEN배지 badge card: white background, 1px solid `#e9ebee` border, 4px radius, 16:9 badge artwork top with 4px radius, badge name 17px weight 700 `#333` with 2-line clamp, issuer `#767676` 12px + middle dot + issue date (발급기관 · 발급일)."
- "Design a navigation-tile grid: 4-column responsive grid (collapses to 2-col below 480px), each tile 16px radius, white bg, 32px brand-colored icon centered top, 13px weight 500 `#333` label, 16px padding, subtle `0 1px 2px rgba(0,0,0,0.06)` shadow on hover."
- "Build a section-tab bar (내 배지 / 진위 확인 / 발급): horizontal row, 48px height, inactive tabs `#5f6368` 16px weight 400, active tab `#175CD3` weight 700 with 3px blue underline."
- "Create a SEN배지 primary CTA: `#175CD3` background, white text 16px weight 700, 48px height, 4px radius, hover `#1656c6`, pressed `#1451ba`, disabled `#dadce0` bg `#999` text."

### Iteration Guide
1. The badge and its verification facts are the brand — a SEN배지 screen that hides who issued it, when, and whether it's valid is wrong
2. One blue, three roles: wordmark, verification/official accent, primary CTA. Never as a fill, never as a tint
3. Calm beats density — the screen should feel filed and unhurried, not busy
4. Pretendard everywhere for chrome and body; serif only for a rare editorial moment
5. Issuer + date on every badge card — the record is only trustworthy if its provenance is visible
6. `#333` for body text, never pure black
7. Cards are mostly border + tint, not shadow — flat by default

---

## 10. Voice & Tone

SEN배지 speaks like **a trustworthy official guide at the Seoul Metropolitan Office of Education** — it files your growth, dates it, and vouches for it officially, yet it explains unfamiliar concepts in plain human words and stays beside the user. Warmth is the undertone; the dominant note is the trust of an official endorsement. A badge is framed not as "a mission to clear" or "an asset to show off," but as **"a record of growth that an official institution has certified."** The default register is soft 존댓말 (`~해요`); verification and legal copy shift up to formal `~합니다` (격식 5).

Where competitor badge platforms lean self-promotional ("자랑하세요 / showcase"), SEN배지 stays quiet and official. It treats teachers and staff (교원·직원) as the professionals they are — never lecturing, never nagging like a training-completion coach, never cold like a government notice.

| Context | Tone (Korean example copy preserved) |
|---|---|
| Onboarding / first screen | Maximize plain language, introduce the concept kindly; officiality stays subtle. (`SEN배지는 당신의 학습과 역량을 서울시교육청이 공식 인증해 모아두는 곳이에요.`) |
| Empty state | Explain the concept, then point to the next action; considerate of first-timers. (`디지털 배지는 당신의 학습과 역량을 공식적으로 증명하는 기록이에요. 첫 연수를 이수하면 여기에 배지가 발급됩니다.`) |
| Success / completion | Warmth up a touch, official certification made clear. (`'디지털 교수학습' 배지를 획득했어요. 서울시교육청이 이 성취를 공식 인증합니다.`) |
| Badge detail & verification | **Officiality + accuracy at maximum (격식 5).** Facts stated plainly. (`발급기관 서울시교육청 · 발급일 2026.03.12 · 현재 유효. 이 배지의 진위는 공개 검증 링크로 확인할 수 있습니다.`) |
| Error / guidance | Lower the formality, raise warmth and clarity to ease the moment. (`배지를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.`) |
| Push notification | Minimal and calm; no nagging, no streak pressure. (`새 배지가 도착했어요. 성장 기록에 한 걸음이 더해졌습니다.`) |
| Landing / intro | Officiality and a growth narrative together; no marketing exaggeration. (`교원·학생·직원의 성장을 한곳에 모으고, 서울시교육청이 공식 인증합니다.`) |
| CTAs | Guiding, not commanding. Verb-based but never pushy (`오늘 배지 확인하기`, `진위 확인`, `살펴보기`). |

**Forbidden phrases.** Cold-notice tone — `귀하`, `~함을 알려드립니다`, `~하시기 바랍니다`. Coach-nagging — `완주하세요`, `힘내요`, `도전`, `미션`, `챌린지` (with `🔥`/`💪`). English jargon — `크리덴셜`, `큐레이션`, `포트폴리오 빌더`, `레벨업` (translate to `인증`, `성장 기록/모음`). Self-PR / marketing — `showcase`, `자랑하세요`, `뽐내세요`. Childish over-praise for adult professionals — `대단해요!`, `최고예요!`, `짱`. Raw standards terms — `블록체인`, `DID`, `verifiable presentation` (always wrap in a plain-language explanation). Emoji: restrained by default — at most one in a celebratory moment, never on verification or official surfaces. Exclamation marks: at most one per line.

**Voice samples.** <!-- SEN배지 is a new/prototype service — these are planning copy, not yet production-verified -->

- `SEN배지는 당신의 학습과 역량을 서울시교육청이 공식 인증해 모아두는 곳이에요.` — onboarding intro.
- `디지털 배지는 당신의 학습과 역량을 공식적으로 증명하는 기록이에요. 첫 연수를 이수하면 여기에 배지가 발급됩니다.` — empty state.
- `'디지털 교수학습' 배지를 획득했어요. 서울시교육청이 이 성취를 공식 인증합니다.` — success / issuance.
- `발급기관 서울시교육청 · 발급일 2026.03.12 · 현재 유효.` — verification metadata (issuer · date · validity).
- `이 배지의 진위는 공개 검증 링크로 확인할 수 있습니다.` — verification, formal `~합니다`.
- `배지를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.` — error, blameless and warm.
- `새 배지가 도착했어요. 성장 기록에 한 걸음이 더해졌습니다.` — push notification.
- `교원·학생·직원의 성장을 한곳에 모으고, 서울시교육청이 공식 인증합니다.` — landing line.

## 11. Principles

1. **The certified record is the brand.** The badge together with its verification facts (발급기관·발급일·유효성) is treated as the logotype. *UI implication:* never hide who issued a badge, when, or whether it is valid; never demote the badge below the visual top of a badge screen; the "공식 인증" mark is not decoration you can drop.
2. **Calm is the service.** Users come to SEN배지 to see a trustworthy record and prove it — not to be hyped or overwhelmed. *UI implication:* surface one clear thing at a time (a badge, a result, a record) with room to breathe. If a screen starts competing for attention with itself, it has stopped being SEN배지.
3. **One blue, three roles.** SEN Blue is the wordmark, the verification/official accent, and the primary CTA — nothing else. *UI implication:* if a design uses blue as a fill, a wash, a tint, or a shadow color, it has drifted off-system. Reject or re-scope.
4. **One family, register set by weight.** Pretendard carries everything; serif (Noto Serif KR) is reserved for a rare editorial moment. *UI implication:* never mix serif editorial and Pretendard on the same surface; set the surface's register with size and weight first.
5. **Provenance is non-negotiable.** Every badge carries a visible issuer, issue date, and validity. A credential's whole value is that the user can always see *who certified this, and whether it still holds*. *UI implication:* issuer + date + validity is a required slot on any badge card, never demoted to a hover or a separate detail screen.
6. **Korean-first, plain-language.** Microcopy, font tracking, punctuation, line-height — all tuned for Korean. And unfamiliar standards are translated into human words. *UI implication:* design at Korean baseline (`letter-spacing: -0.34px` body, Korean punctuation, soft `~해요` / formal `~합니다` by surface), and write `진위 확인` not "verify DID," `성장 기록` not "portfolio."
7. **Official trust over hype.** The design earns trust by being accurate, sourced, and quiet — not by marketing flourish. *UI implication:* avoid self-promotional patterns (`자랑하세요`, `showcase`, streak-nagging, over-praise). Where a competitor would shout, SEN배지 states the fact and cites the issuer.
8. **Trust is built by consistency.** The certification mark reads as official because it appears in the same form, the same place, with the same blue, every time. *UI implication:* surface-level redesign is allowed; the certification mark's color, position, and the provenance slot are not. They are the brand.

## 12. States

| State | Treatment |
|---|---|
| **Empty (no badges yet)** | Single line in `#333` body weight 400: `아직 발급된 배지가 없어요.` Followed by a short `#5f6368` line that explains and points forward (`첫 연수를 이수하면 여기에 배지가 발급됩니다.`). No illustration. No CTA. |
| **Empty (record band, no items)** | One-line `#767676` 13px caption explaining why (`표시할 성장 기록이 아직 없어요.`). Never `데이터가 없습니다`. |
| **Empty (first-time user)** | Default state shows a plain-language intro to digital badges (`디지털 배지는 당신의 학습과 역량을 공식적으로 증명하는 기록이에요.`) — the concept explanation *is* the empty-state default. |
| **Loading (lookup suggestions)** | Suggestions skeleton: 3 rows of `#f5f6f7` blocks at 36px height, no shimmer. Resolves <120ms typically. |
| **Loading (badge list first paint)** | Section-tab bar renders immediately with cached labels; badge rows render as gray `#f5f6f7` skeleton blocks matching final card geometry (1:1 badge thumb + 2 text lines). |
| **Loading (infinite scroll)** | 24px gray spinner centered at list bottom. No overlay. Existing rows stay visible. |
| **Error (badge load)** | Body sentence in `#333` 16px: `배지를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.` With small text-only retry link in `#175CD3` (`다시 시도`). |
| **Error (network / blocking)** | Full-card centered message: `#333` 18px weight 700 title, `#5f6368` 14px subline, primary CTA `#175CD3` (`새로고침`). |
| **Error (inline form field)** | Input border becomes `#e74c3c` 1px, helper text below in red 13px (`입력한 정보를 다시 확인해 주세요.`). One sentence, blameless, action-oriented. |
| **Success (issuance / save)** | Brief 2.5s toast: `#333333` background, white 14px text, bottom-center, no icon. Single sentence (`성장 기록에 배지가 더해졌습니다.`). |
| **Disabled** | Background drops to `#dadce0`, text to `#999999`. Geometry stays identical so re-enable doesn't reflow. |
| **Skeleton** | `#f5f6f7` blocks at exact final dimensions — badge thumbnail box, title line, issuer-meta line. No shimmer on fast screens; 1.2s shimmer where a load is slower. |

## 13. Motion & Easing

**Durations:**

| Token | Value | Use |
|---|---|---|
| `motion-instant` | 0ms | Toggles, focus rings, color state changes |
| `motion-fast` | 150ms | Hover, button press feedback, autocomplete row fade-in |
| `motion-standard` | 200ms | Tab content swaps, dropdown open, modal fade |
| `motion-slow` | 300ms | Page transitions, full-screen sheet presentations |

**Easings:**

| Token | Curve | Use |
|---|---|---|
| `ease-default` | `ease-in-out` | The dominant easing — SEN배지 leans on browser-default `ease-in-out` for almost everything |
| `ease-enter` | `cubic-bezier(0.0, 0.0, 0.2, 1)` | Modals, dropdowns, suggestions appearing |
| `ease-exit` | `cubic-bezier(0.4, 0.0, 1, 1)` | Dismissals — slightly faster than entries |

**Motion stance.** Motion in SEN배지 is *invisible* — it should never be the thing the user notices. Trust comes from stability, not flourish; spring physics, overshoot, and elaborate stagger sequences are forbidden because bouncy, playful motion undercuts the sense of an official record. The lookup suggestion list opens in 150ms with a flat fade; section-tab content swaps in 200ms with no slide; modals fade-in over a static backdrop in 200ms without translate-Y theatrics. If motion ever draws attention to itself here, it reads as marketing — which is exactly the tone SEN배지 avoids.

**Signature motions.**

1. **Lookup suggestion reveal.** Suggestions list fades in below the input over 150ms with `ease-enter`. No translate-Y. The list disappears on blur in 100ms. The input's blue border does not animate — it's there or it's not.
2. **Tab swap (section tabs).** Active-tab underline does *not* slide between tabs. The previous tab's underline disappears, the new one appears. Discrete, not continuous — calm, not showy.
3. **Modal / login overlay.** Fade-in over 200ms with `ease-enter`, backdrop `rgba(0,0,0,0.5)`. Dismissal 150ms `ease-exit`. No scale, no spring.
4. **Reduce motion.** Under `prefers-reduced-motion: reduce` all `motion-*` tokens collapse to `motion-instant`. No exceptions. The product stays fully functional — SEN배지 is legible and usable with motion off, and reduces gracefully.

<!--
Brandfit conversion note — SEN배지

This DESIGN.md was adapted from an external reference design system (Naver).
The conversion followed the design-brandfit method: keep the reference's
*visual tokens* (they are a verified, coherent foundation) and rewrite only
the meta, voice, and copy to fit our brand (docs/brandvoice.md).

Kept from the reference (visual foundation, unchanged in structure):
- Typography scale, weights, line-heights, -0.34px Korean body tracking.
- 4px spacing scale, radius scale, shadow definitions, breakpoints,
  touch targets, motion durations and easing curves.
- Component geometry (sizes, paddings, borders, states).

Rewritten from brandvoice (meta / voice / copy):
- frontmatter (id, name, homepage, ds, category, verified date, runtime_deps).
- §1 atmosphere rationale, §2 color names/roles/discipline, §3 font family,
  §7 do/don't, §9 agent guide, §10 voice & tone, §11 principles,
  §12 states copy, §13 motion rationale.
- Removed reference-only sections: Brand Narrative and Personas
  (covered by brandvoice / PRD; not part of a design system doc).

Color decision (deliberate, user-approved):
- The reference accent (#03C75A, Naver Green) was NOT kept. On request the
  accent hue was changed to SEN Blue #175CD3 (RGB 23,92,211) so the brand
  reads as an official education credential and does not clone Naver Green.
  hover #1656C6 / pressed #1451BA derive from the same 6% / 12% darken rule
  the reference used. Neutral grays, semantic red/yellow, and all non-color
  tokens are unchanged. #175CD3 on white passes WCAG AA for white-on-blue
  CTA text; re-check contrast for any small-text use.

Fonts:
- Reference Apple SD Gothic Neo (Apple-only, not a cross-platform web font)
  substituted with Pretendard (Korean-first humanist sans, OFL) for web
  availability and full Hangul coverage. Type scale/weights unchanged.
  Optional serif Noto Serif KR (OFL) for rare editorial only.

Icons:
- Reference did not fix a library. Recommended Lucide (lucide-react) —
  uniform 2px outline, neutral and clean, matches the trust/accuracy tone.
  Recorded in frontmatter runtime_deps.icons.

Voice samples:
- SEN배지 is a new / prototype service. The Korean voice samples in §10 are
  planning copy drawn from brandvoice.md, not production-verified strings.
-->

---

**Verified:** 2026-07-11 (design-brandfit conversion from reference DS)
**Visual foundation:** Token values (color scale, typography scale, spacing, radius, shadow, motion) carried from the reference design system and left structurally intact per the brandfit method.
**Brand basis:** `docs/brandvoice.md` (SEN배지 — 신뢰·정확·격식 + 온기) drives all meta, voice, naming, and copy.
**Color:** Accent hue changed from the reference green to SEN Blue `#175CD3` at the user's request; neutrals and semantics unchanged. See conversion note above.
**Fonts:** Apple SD Gothic Neo → Pretendard (OFL) for web availability + Hangul coverage.
**Icons:** Lucide (`lucide-react`) recommended; recorded in `runtime_deps`.
**Unverified:** §10 Korean voice samples are planning copy, not yet production-verified.


---

## Included Components

The following components are part of this design system:

- Button
- Input
- Table
- Card
- Badge
- Tabs
- Dialog


---

## Iconography & SVG Guidelines

### Icon Library

SEN배지 uses **Lucide React** (`lucide-react`) as its single icon library — recorded in frontmatter `runtime_deps.icons`. Its uniform 2px outline, neutral geometry, and broad coverage (1,400+ icons, tree-shakeable, consistent 24x24 grid) match the brand's trust/accuracy tone without feeling decorative.

Use Lucide everywhere; do not mix in other libraries. (For reference, alternatives considered were Radix Icons `@radix-ui/react-icons` and Heroicons `@heroicons/react` — both fine, but Lucide is the chosen default here.)

### SVG Usage Rules

- All icons must be inline SVG components (not `<img>` tags) for color and size control.
- Icon size follows the type scale: 16px (inline), 20px (buttons), 24px (standalone).
- Icon color inherits from `currentColor` -- never hard-code fill/stroke colors.
- For custom/brand icons, export as SVG components with `currentColor` fills.
- Stroke width: 1.5px-2px for outline icons. Keep consistent across the project.

### Icon Sizing Scale

| Context | Size | Usage |
|---------|------|-------|
| Inline text | 16px (1rem) | Badges, labels, breadcrumbs |
| Button icon | 18px (1.125rem) | Icon buttons, CTA icons |
| Standalone | 24px (1.5rem) | Navigation, card icons |
| Feature | 32-48px | Hero sections, empty states |

### SVG Optimization

- Run all custom SVGs through SVGO before committing.
- Remove unnecessary attributes: `xmlns`, `xml:space`, editor metadata.
- Use `viewBox` instead of fixed `width`/`height` for scalability.


---

## Document Policies

### No Emojis

This design system must not use emojis in any UI element, component, label, status indicator, or documentation.
Use SVG icons from the chosen icon library instead. Emojis render inconsistently across platforms and break visual coherence.

- Status indicators: use colored dots or icon components, not emoji.
- Section markers: use text prefixes ("DO:" / "DON'T:") or icons, not checkmark/cross emojis.
- Navigation: use icon components, not emoji.

### Format Compliance

This document follows the Google Stitch DESIGN.md 9-section format:
1. Visual Theme & Atmosphere
2. Color Palette & Roles
3. Typography Rules
4. Component Stylings
5. Layout Principles
6. Depth & Elevation
7. Do's and Don'ts
8. Responsive Behavior
9. Agent Prompt Guide

Extended with:
- Iconography & SVG Guidelines
- Document Policies

Total target length: 250-400 lines. Keep sections concise and actionable.
