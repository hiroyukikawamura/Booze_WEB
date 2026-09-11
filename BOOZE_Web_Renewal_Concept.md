# Booze Hands Brewing Website Renewal
## Creative / Experience Direction v0.2

Last Updated: 2026-08-15

v0.1 からの主な変更:

- Hero は缶を主役にしない。開栓は音楽世界へのトリガー
- スクロール本文は体験フロー優先。ナビは Utility
- Audio Reactive は Prototype から外す
- Phase 1 を Art Direction & Asset Production に変更
- CMS は導入しない。コンテンツは TypeScript データで分離
- Prototype 合格条件に iPhone Safari を含める

画面上の HOW は [EXPERIENCE_FLOW.md](./EXPERIENCE_FLOW.md)。  
リファレンスは [REFERENCE.md](./REFERENCE.md)。

---

## 0. Official Decisions

実装に入る前に固定する方針。

### ① 缶が先か、音が先か

**同時。** 正確には:

> 開栓というビールの行為が、音楽を起動する。

缶自体を Hero の最終主役にはしない。

伝えたい構造:

> 音楽をやっている人間たちが、そのカルチャーの延長としてビールまで作っている。

避けたい見え方:

> B.H.B. IPA → ビールブランド → 実はバンドもやってます

### ② セクション順

スクロール本文:

```text
Hero
Music
Beer
Live
About
Contact
```

固定ナビ（即ジャンプ）:

```text
MUSIC
LIVE
BEER
ABOUT
```

**Scroll = Experience**  
**Navigation = Utility**

物語にナビを付き合わせない。

### ③ Prototype 合格条件

説明文を読まなくても、Hero から Music への遷移だけで

> 「音楽とビールを扱う何か」である

ことが伝わる。

技術条件:

```text
Desktop Chrome 60fps 近辺
iPhone Safari で破綻なし
Sound OFF でも成立
Reduced Motion でも内容理解可能
```

---

## 1. Project Overview

### Project
**Booze Hands Brewing（BOOZE）公式Webサイト リニューアル**

### Goal
現在の1ページ型ブランドサイトを全面的に再設計し、  
**「音楽 × クラフトビール」というBOOZE固有のカルチャーを、Web上で体験できるサイト**へ進化させる。

単なるバンド公式サイト、ビールの商品紹介サイトではなく、

> Music × Beer × Live × Web Experience

を一体化したブランド体験を目指す。

最終的には、国内外のWebデザイン参考サイト・アワード系媒体に掲載されるレベルの  
**クリエイティブ性、技術性、完成度を持つサイト**を目標とする。  
ただし掲載そのものを目的にはしない。

---

## 2. Core Concept

### Main Idea

**一本のビールを開けるところから、音楽と夜が始まる。**

缶は世界の中心ではなく、**世界への入口**。

ユーザーは情報を「読む」のではなく、

- 缶を開ける
- 音が鳴る
- 反射の中にライブが見える
- ラベルの闇が画面を覆う
- 楽曲と映像が始まる
- 泡・ホップ・光が形を変える
- ライブ空間へ移動する

という一連の流れを体験する。

関係性:

```text
Beer をトリガーに Music の世界が開く
```

Beer → Music ではない。Music が本体で、Beer はその延長であり入口である。

---

## 3. Brand Experience Keywords

サイト全体の判断基準となるキーワード。

- Soul
- R&B
- Groove
- Craft Beer
- Hops
- Night
- Live
- Warm
- Analog
- Urban
- Underground
- Organic
- Liquid
- Rhythm
- Texture

### Avoid

以下の方向には寄せすぎない。

- テック企業的
- SF / Cyberpunk
- 無機質な3Dデモ
- ゲームUI
- 高級ホテル的ラグジュアリー
- WebGLを見せること自体が目的のサイト
- ビールECの商品ヒーロー

技術はあくまで**BOOZEの世界観を表現する手段**とする。

---

## 4. Experience Principle

### 重要方針

**「Animation First」ではなく「Concept First」。**

アニメーションを増やすこと自体を目的にしない。

各演出には必ず、

- 音
- ビール
- ホップ
- ライブ
- グルーヴ

のいずれかとの意味的な接続を持たせる。

コード品質より、**素材品質の方が最終ビジュアルへの影響が大きい**。  
缶モデルが安っぽければ、Three.js をどれだけ詰めても質感は出ない。

---

## 5. Main Experience Flow

```text
暗転

BOOZE HANDS BREWING
MUSIC × HOPS

ENTER WITH SOUND

↓ click / tap

プシュッ（開栓SE）
Audio Context 解放
BGM / short loop 開始

↓

缶が一瞬現れる

↓

缶表面の反射にライブ映像

↓

カメラがラベルへ寄る

↓

ラベルの黒が画面全体になる

↓

ライブ映像 ＋ BOOZEの楽曲
＝ MUSIC

↓

波形 / Groove
泡・粒子が音楽の余韻を持つ

↓

波形がホップへ変化
＝ BEER

↓

ホップがライブ照明・光へ変化
＝ LIVE

↓

ライブ写真 / 映像 / 公演情報

↓

ABOUT / CULTURE

Music & hops
for another toast in the night.

↓

CONTACT / SNS
```

セクションが独立して切り替わるのではなく、  
**一つの連続した世界が形を変えながら進む感覚**を重視する。

現行 Hero の YouTube MV を背景としてそのまま残す必要はない。  
ただし **ライブ映像・MV素材自体は捨てない**。  
WebGL と実写映像を混ぜる方が、3D だけより人間味が出る。

---

## 6. Site Structure

```text
Scroll (Experience)

Hero
Music
Beer
Live
About
Contact


Nav (Utility)

MUSIC
LIVE
BEER
ABOUT
```

About を先に置かない。BOOZE は最初に理念を説明する必要がない。

まず音を聴かせ、ビールを見せ、ライブを見せたあとに

> 「俺たちはこういうバンドです」

と About を出す。

ナビから Live / Contact へすぐ行けるようにし、  
ピン留めスクロール体験に利用者を閉じ込めない。

---

## 7. Hero

役割:

- 世界観への入口
- BOOZEの第一印象を決定
- 音声体験開始のユーザー操作
- **缶で音楽を起動する**

想定:

```text
BOOZE
HANDS
BREWING

MUSIC × HOPS

ENTER WITH SOUND
```

クリック / タップ時に缶を開けるSE。

缶は短く現れ、反射・ラベルクローズアップを経て Music へ渡す。  
Hero の終わりは缶ではなく、**楽曲とライブ映像が始まった状態**。

---

## 8. Hero WebGL

Hero で缶を使うが、主役は缶ではない。

### 3D Model

Blender等で缶モデルを制作。

Format:

```text
GLB / GLTF
```

Texture:

```text
WebP / KTX2
```

想定表現:

- 開栓後の短い登場
- 缶の回転（短時間）
- Pointer追従
- Reflection（ライブ映像を乗せる）
- Metallic material
- Condensation / 水滴（やりすぎない）
- Lighting
- Label close-up → 画面を黒で覆う遷移

WebGLは装飾背景ではなく、**入口の物質感**を担う。  
その先の時間は実写映像と音が持つ。

---

## 9. Scroll Experience

スクロールはページ移動ではなく、  
**映像のタイムラインを操作する感覚**を目指す。

GSAP ScrollTriggerを中心に構築。

### Example（Hero → Music）

```text
0 - 10%
ENTER / 暗転タイポ

10 - 20%
開栓後、CAN が短い間だけ現れる

20 - 35%
CAN reflection にライブ映像

35 - 50%
Label close-up

50 - 70%
ラベルの黒が画面を覆う

70 - 100%
Live footage + Music 開始
```

必要に応じて、

- pin
- scrub
- parallax
- scale
- rotation
- camera movement
- video texture

を組み合わせる。

ナビジャンプ時はピン体験を中断し、対象セクションへ即移動する。

---

## 10. Music Experience

Spotify埋め込みだけで終わらせず、  
音楽自体がWebサイトを動かす構造を検討する。

ただし **FFT / Audio Reactive は Prototype に含めない。**

### Prototype でやること

```text
ユーザークリック
↓
Web Audio Context 解放
↓
開栓SE
↓
BGM / short loop
↓
映像開始
```

「ENTER WITH SOUND」と「音楽解析で Shader が動く」は別機能。

### Later: Audio Reactive

Web Audio API を利用。

```text
Audio
↓
AnalyserNode
↓
FFT
↓
Bass / Mid / High
↓
Shader Uniform
↓
Visual Reaction
```

例:

```text
Bass
→ 大きなPulse

Mid
→ Shape distortion

High
→ Fine particles

Overall volume
→ Lighting / Bloom
```

Spotify埋め込みだけでは解析できない。  
本格的に Audio Reactive をやるなら、**自前で再生可能な BOOZE 楽曲ファイル**が必要。  
企画上、楽曲素材の用意を必須アセットとする。

---

## 11. Beer Experience

BeerセクションではB.H.B. IPAを中心に展開。  
ここが初めて、缶をプロダクトとしてじっくり見せてよい場所。

表示候補:

- Beer Name
- Style
- ABV
- Brewery
- Collaboration
- Tasting Notes
- Hops
- Aroma
- Concept
- Available Places / EC

### Visual Language

```text
Beer
Foam
Liquid
Bubble
Hop
Condensation
Amber light
```

スクロールやPointerに反応して、

- 泡が増える
- ホップが浮遊する
- 缶を回転できる
- Flavor Noteが現れる

などを検討する。

---

## 12. Live Experience

Live情報を単なる一覧にしない。

### Direction

**Poster Wall / Live Archive / Stage Space**

ライブ写真・フライヤー・映像・タイポグラフィを組み合わせる。

例:

```text
2026
08.23

VENUE

EVENT NAME
```

巨大なタイポグラフィと写真をレイヤー化し、  
ライブ会場を移動しているような感覚を作る。

開催日時・会場・チケット等の重要情報はHTML DOMで提供する。

更新は CMS ではなくローカルデータファイルで行う。詳細は 23。

---

## 13. About

BOOZEの説明は文章中心にしすぎない。  
Music / Beer / Live を体験したあとに置く。

伝える内容:

- Soul / R&B Band
- Craft Beer
- Ishinomaki Hop Works
- Live Culture
- Music × Beer

コピー・写真・映像・短いテキストで世界観を理解させる。

---

## 14. Visual Direction

### Base Color

```text
Near Black
Charcoal
Warm Off White
Amber / Beer Gold
```

Accent:

```text
Hop Green
```

ただしGreenは使用量を抑える。

### Lighting

基本は暗い空間。

```text
Black
+
Amber
+
Warm light
```

ライブハウスとバーの中間のような照明を狙う。

---

## 15. Typography

タイポグラフィは非常に重要。

方向性:

- Bold Sans Serif
- Condensed Typeface
- Editorial Typography
- Large Type
- Mixed Scale

巨大な英字と小さな日本語を組み合わせる。

例:

```text
MUSIC
&
HOPS

FOR
ANOTHER
TOAST
IN THE
NIGHT.
```

スクロールのリズムと文字組みを同期させる。

---

## 16. Motion Language

サイト全体でモーションの文法を統一する。

主な動き:

```text
Flow
Float
Rotate
Pulse
Wave
Expand
Distort
Morph
```

避ける:

```text
意味のないFade In連発
過剰なBounce
UIパーツごとに違うEase
目的のないParallax
```

「液体」と「Groove」を共通の動きとして扱う。

---

## 17. Technology Stack

### Framework

```text
Next.js
React
TypeScript
```

バージョンは実装開始時に最新安定版を採用する。

### WebGL

```text
Three.js
@react-three/fiber
@react-three/drei
```

### Animation

```text
GSAP
GSAP ScrollTrigger
Lenis
```

### Audio

```text
Web Audio API
```

### State

必要になった場合のみ:

```text
Zustand
```

### Styling

```text
SCSS
SCSS Modules
```

既存プロジェクトとの親和性を考慮し、SCSSを基本とする。

### CMS

**導入しない。**

---

## 18. Architecture

Canvasをセクションごとに複数生成しない。

**Persistent Canvas方式**を採用する。

```text
APP

├── WebGL Canvas
│   └── fixed / fullscreen
│
└── DOM
    ├── Hero
    ├── Music
    ├── Beer
    ├── Live
    ├── About
    └── Contact
```

### Concept

```text
DOM Scroll
↓
GSAP Timeline
↓
Scene State
↓
React Three Fiber
↓
WebGL
```

1つのWebGL空間を維持しながら、スクロールに応じてシーンを変化させる。  
実写映像は video texture / DOM video として同じ空間に混ぜる。

---

## 19. Suggested Directory Structure

```text
src/

app/
  layout.tsx
  page.tsx

components/

  dom/
    Hero/
    Music/
    Beer/
    Live/
    About/
    Contact/
    Nav/

  webgl/
    Canvas.tsx

    scenes/
      HeroScene.tsx
      MusicScene.tsx
      BeerScene.tsx
      LiveScene.tsx

    models/
      BeerCan.tsx

    effects/
      Particles.tsx
      BeerFoam.tsx
      HopParticles.tsx
      AudioReactive.tsx
      VideoReflection.tsx

    shaders/
      liquid.vert
      liquid.frag
      noise.vert
      noise.frag

animation/
  scroll.ts
  timeline.ts

audio/
  AudioEngine.ts
  analyser.ts

data/
  live.ts
  beer.ts
  music.ts

store/
  experience.ts

styles/
  globals.scss
  variables.scss
  mixins.scss
```

---

## 20. DOM / WebGL Responsibility

### DOM

- Heading
- Body Copy
- Navigation
- Links
- Live information
- Beer information
- SEO content
- Contact
- Accessibility critical UI
- Sound ON / OFF

### WebGL

- Beer Can（入口および Beer セクション）
- Liquid
- Bubble
- Hop
- Particles
- Lighting
- Depth
- Visual Effects
- Video reflection / texture

重要な情報をWebGLの中だけに置かない。

---

## 21. Performance Strategy

クリエイティブサイトでもPerformanceを犠牲にしない。

### Desktop

```text
Full WebGL
Particles
Post Processing
High quality materials
Video texture
```

### Mobile High-End

```text
Reduced DPR
Reduced particles
Simplified effects
Lower resolution video
```

### Low-End / Fallback

```text
Static image
Video
Simplified Canvas
```

検討項目:

- devicePixelRatio制御
- lazy loading
- model compression
- texture compression
- WebP / AVIF
- KTX2
- Draco / Meshopt
- dynamic import
- scene preload
- FPS monitoring

Safari で事故りやすい組み合わせ:

```text
WebGL
fixed canvas
smooth scroll
audio
viewport height
video texture
```

Prototype 時点で実機確認する。Phase 5 まで待たない。

---

## 22. Accessibility

必須対応:

```text
prefers-reduced-motion
```

Reduce Motion環境では、

- camera movement削減
- large transform削減
- parallax削減
- particle削減

を行う。

音声はユーザー操作後に開始する。

Sound ON / OFF UIを常設する。  
Sound OFF でも Hero → Music の意味は映像とタイポで成立させる。

---

## 23. Content Management

CMS は導入しない。

BOOZE規模では、運用効率より**表現品質と実装自由度**を優先する。  
Headless CMS の設定・API・型・プレビューコストの方が大きい。

JSX へベタ書きせず、更新箇所だけ分離する。

```ts
// src/data/live.ts

export const liveEvents = [
  {
    date: "2026.08.23",
    title: "Ignis Lumina Waves",
    venue: "アクアイグニス仙台",
    link: "https://taiwanfest-sendai.com/",
  },
]
```

表示側は `liveEvents.map(...)` のみ。  
更新時はデータファイルを書き換える。

将来 CMS 化したくなった場合も、取得元の差し替えで済むように **UI とコンテンツを分離**しておく。  
Phase 1 で CMS-ready なデータ構造まで。導入はしない。

Beer / Music も同様に `src/data/` で管理する。

---

## 24. SEO

WebGLサイトでもSEOを犠牲にしない。

主要情報はDOMに保持。

対象:

- Booze Hands Brewing
- Band
- Soul
- R&B
- Craft Beer
- Ishinomaki Hop Works
- B.H.B. IPA
- Live

Metadata / OGP / Structured Dataも整備する。

GA（現行 `G-7NXSGQF31P`）はリニューアル後も引き継ぐ。

---

## 25. Deployment

今詰める運用面は CMS ではなく、**Next.js をどこへどうデプロイするか**。

選択肢:

```text
静的書き出し（既存サーバ / 現行ホスティング）
Vercel 等への移行
```

構成が変わるため、Prototype 前に方針を決める。  
未決事項として残す。

---

## 26. Award / Reference Site Goal

研究対象サイトの役割分けは [REFERENCE.md](./REFERENCE.md) に固定する。

方向性の一言:

```text
Ciao Energy の 3D技術
        ×
SIRUP の 音楽世界
        ×
24/7 Artists の タイポ
        ×
La Revoltosa の 人間味
        ×
Magic Bottle の 開栓 Interaction
```

目標掲載先候補:

### Japan

- SANKOU!
- MUUUUU.ORG
- 81-web.com
- Web Design Garden

### Global

- Awwwards
- CSS Design Awards
- CSS Winner

掲載そのものを目的にはしないが、

```text
Concept
Art Direction
Typography
Motion
Interaction
Technology
Performance
```

すべての完成度を高いレベルで揃える。

---

## 27. Development Phases

### Phase 1
## Art Direction & Asset Production

決めるもの:

```text
Color
Typography
Photography
Video
3D Style
Motion Style
Hero Composition
```

最初に最低限揃える素材:

1. B.H.B. IPA の缶ラベル元データ
2. 缶の 3D モデル
3. ライブ写真・動画（Hero 反射 / Music 遷移用）
4. BOOZE の楽曲素材（自前再生可能なファイル）
5. 開栓・泡・環境音などの SE
6. フォント
7. ロゴデータ

まず Hero のビジュアルと、入口に使う実写素材を確定する。

---

### Phase 2
## Experience Prototype

最小構成:

```text
Hero
+
ENTER WITH SOUND
+
開栓SE
+
短い 3D Can
+
缶反射のライブ映像
+
ラベルが画面を覆う遷移
+
Music（楽曲 + 映像）
+
GSAP Scroll
```

ここで、

**「この体験だけでBOOZEらしいか」**

を判断する。

Prototype 合格条件:

```text
説明なしで「音楽とビールを扱う何か」と伝わる
缶が最終主役になっていない
Desktop Chrome 60fps 近辺
iPhone Safari で破綻なし
Mac Safari / Android Chrome でも確認
Sound OFF でも成立
Reduced Motion でも内容理解可能
```

Audio Reactive / FFT はこの Phase に含めない。

---

### Phase 3
## Core Sections

追加:

```text
Beer
Live
About
Contact
Nav
```

Hero で作った Visual Language を全セクションへ展開する。  
Live / Beer / Music は `src/data/` から描画する。

---

### Phase 4
## Audio Reactive

Web Audio API と WebGL を接続。

BOOZE楽曲に反応するVisualを実装する。  
自前の楽曲ファイルが前提。

---

### Phase 5
## Optimization

対応:

```text
Mobile 追加最適化
Performance
Accessibility
SEO
Fallback
Core Web Vitals
```

実機確認自体は Phase 2 から開始済み。ここは仕上げ。

---

### Phase 6
## Final Polish

調整:

```text
Micro Interaction
Typography
Timing
Ease
Loading
Transition
Sound Design
Responsive
```

---

## 28. First Implementation Target

最初にサイト全体を作らない。

まず以下だけを実装する。

```text
Full Screen Hero

+
ENTER WITH SOUND

+
Can Opening Sound

+
短い B.H.B. IPA 3D Can

+
Reflection にライブ映像

+
Label close-up → 黒で画面を覆う

+
Music 開始（楽曲 + 実写）

+
Scroll Driven Camera
```

### Prototype Goal

この Prototype だけで、

> 「普通のバンドサイトではない」
> 「ビール屋でもない」
> 「音楽の延長にビールがある」

と感じられる状態を作る。

ここをサイト全体の品質基準とする。

実装開始は、本 MD の方針固定と Phase 1 素材の目処が立ってから。

---

## 29. Development Principle

実装判断に迷った場合は、以下の優先順位で判断する。

```text
1. BOOZEらしいか
2. Conceptと接続しているか
3. 見ていて気持ちいいか
4. 操作しやすいか
5. Performanceに問題がないか
6. 技術的に面白いか
```

**技術的に面白いかは最後。**

缶を長く見せたくなったら、Beer セクションへ回す。Hero では入口に徹する。

---

## 30. Success Criteria

リニューアル成功の基準。

### Brand

- 音楽とビールのブランドであることが説明なしでも伝わる
- 「ビールが先でバンドが後」に見えない
- 他のバンドサイトと明確に差別化されている
- BOOZEの世界観が一貫している

### Creative

- Hero から Music への遷移だけで強い印象を残す
- スクロール体験に物語がある
- MotionとTypographyが統一されている
- WebGLが装飾ではなくConceptを表現している
- 実写映像が人間味を残している

### Technical

- Desktopで滑らかに動作
- iPhone Safari で破綻しない
- SEO可能
- Accessibility対応
- Reduce Motion対応
- Sound OFF可能

### Business / Activity

- Musicへ自然に誘導できる
- Live情報へ到達できる（ナビ含む）
- Beerの魅力が伝わる
- SNS / Contactへ誘導できる
- 将来的にECへ接続可能
- Live 更新はデータファイルの編集で完結する

---

# Final Direction

Booze Hands BrewingのWebサイトは、

**「バンドの情報を掲載するWebサイト」から、  
「音楽とビールを体験するデジタル空間」へ進化させる。**

サイト全体の中心に置くのは技術でも缶でもなく、

> **Music × Beer × Night × Groove**

というBOOZEのカルチャー。

缶は入口。開いた先が音楽。  
React / WebGL / Audio / Animation は、その世界をブラウザ上に存在させるための手段として使用する。
