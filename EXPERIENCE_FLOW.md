# Booze Hands Brewing — Experience Flow

Last Updated: 2026-08-15

関連:

- [BOOZE_Web_Renewal_Concept.md](./BOOZE_Web_Renewal_Concept.md)
- [REFERENCE.md](./REFERENCE.md)

企画書ではない。**画面上で何が起きるかの絵コンテ。**  
実装は Scene ID 単位で進める。

---

## Scope

この Prototype で作る:

```text
Scene 00  LOAD
Scene 01  ENTER
Scene 02  OPEN
Scene 03  REVEAL
Scene 04  MUSIC APPEARS
Scene 05  SCROLL
Scene 06  MUSIC INTRO
```

この Prototype で作らない:

```text
Beer 完成UI
Live 完成UI
About / Contact
Audio Reactive FFT
凝った Shader
CMS
細かい Responsive
本番缶モデル待ち
```

仮素材でよい:

```text
CylinderGeometry の缶
仮 SE
仮 BGM loop
仮ライブ映像 or 静止画
```

本物の缶モデルが揃うまで待たない。

---

## Locked Decisions

### 1. Hero で最初に何を見るか

缶は主役ではない。開栓が体験開始のトリガー。

```text
BOOZE
↓
OPEN
↓
BEER
↓
MUSIC
```

対立を作らない。**開栓によって音楽が始まる。**

### 2. 全体の順番（本番サイト）

Scroll:

```text
HERO → MUSIC → BEER → LIVE → ABOUT → CONTACT
```

Nav（Utility、物語に従わない）:

```text
MUSIC / LIVE / BEER / ABOUT
```

Prototype のナビは MUSIC へのジャンプだけでよい。

### 3. セクション間の変換

Fade で切らない。前の世界が次の世界へ変化する。

```text
MUSIC waveform
  → bubble
  → hop
  → BEER
  → hop particles → stage lights
  → LIVE
```

Prototype では MUSIC INTRO までの変換だけ実装する。  
Beer / Live の morph は記述のみ。コードにしない。

### 4. WebGL と実写の割合

```text
WebGL 50 : 実写・Typography 50
```

```text
3D
+ Live footage
+ Photography
+ Typography
```

WebGL だけにすると飲料ブランドの 3D デモになる。

### 5. Prototype 合格ライン

> Hero から Music 導入までを完成させ、説明文を読まなくても「音楽とビールのブランド／バンド」であることが分かる。

```text
Desktop Chrome  → 滑らか
Mac Safari      → 正常
iPhone Safari   → 体験が破綻しない
Sound OFF       → 成立
prefers-reduced-motion → 情報取得可能
```

ここまで通れば次（Art Direction 再調整 → Music 本編）。

---

## Mix Ratio on Screen

各 Scene のおおよその比重。

| Scene | WebGL | Footage / Photo | Type |
| --- | --- | --- | --- |
| 00 LOAD | 0 | 0 | 100 |
| 01 ENTER | 0 | 0 | 100 |
| 02 OPEN | 40 | 0 | 60 |
| 03 REVEAL | 70 | 10 | 20 |
| 04 MUSIC APPEARS | 30 | 50 | 20 |
| 05 SCROLL | 40 | 30 | 30 |
| 06 MUSIC INTRO | 15 | 50 | 35 |

缶が画面を支配するのは 03 の短い間だけ。

---

## Scene 00 — LOAD

ID: `load`

画面:

```text
Black
BOOZE HANDS BREWING
```

動き:

- ほぼ静止
- 必要なら極短い fade
- ローディングバーは出さない（出すなら極細の amber 一線だけ）

音: なし

DOM: タイトルのみ  
WebGL: まだ出さない

Reduced Motion: 黒地 + 文字のみで即 01 相当へ

---

## Scene 01 — ENTER

ID: `enter`

画面:

```text
BOOZE
HANDS
BREWING

MUSIC × HOPS

ENTER WITH SOUND
```

動き:

- 巨大英字が暗い空間に置いてある
- ボタン / ヒットエリアは中央〜下部
- Pointer でわずかに字が呼吸する程度（任意）

操作:

```text
Click / Tap
→ AudioContext resume
→ Scene 02
```

Sound OFF 導線も同じ画面に置く。OFF なら SE / BGM なしで 02 へ。

音: まだ鳴らさない

参考: Ciao Energy の入場、側島製罐の言葉の置き方

---

## Scene 02 — OPEN

ID: `open`

画面:

```text
暗いまま
缶のプルタブが短い間だけ見える
または画面中央の小さなハイライト
```

動き:

```text
User click
↓
Can tab opens（短く、0.4–0.8s）
↓
"PSSSH"
↓
Audio starts（BGM / short loop）
```

缶全体はまだ主役にしない。開く行為だけ。

音:

- 開栓 SE（必須、OFF 時はスキップ）
- 直後に BGM loop を小さく開始

Reduced Motion: タブアニメなし。SE だけ（または無音）で 03 へ

参考: Magic Bottle の開栓 Interaction

---

## Scene 03 — REVEAL

ID: `reveal`

画面:

```text
3D CAN が短い間だけ現れる
Slow rotation
Background: near black / amber light
```

動き:

- 缶は中央に出るが、長く置かない
- ゆっくり回転
- Pointer 追従は弱くてよい
- ラベルは読めるが、商品説明は出さない

仮素材: `CylinderGeometry` + 仮ラベル色 / 既存 `BHB_beer.webp` をテクスチャにしてもよい

音: BGM 継続

ここが「飲料サイト」に見える最大のリスク。  
**3〜4 秒相当のスクロール幅、または短い自動遷移で 04 へ渡す。**

参考: Ciao Energy / ActiveHop の 3D。見せ方だけ借りて滞在時間は短くする。

---

## Scene 04 — MUSIC APPEARS

ID: `music-appears`

画面:

```text
缶表面の reflection / mask の中に
ライブ映像が現れる

BOOZE track が前に出る
```

動き:

```text
Reflection に footage
↓
Camera がラベルへ寄る
↓
ラベルの黒が画面を覆う
↓
実写が全面に近づく
```

Typography（小さく）:

```text
MUSIC
```

音: BGM を楽曲として認識できる音量へ

WebGL 50 以下。実写が勝ち始める。

Sound OFF: 映像と MUSIC の文字だけで「音楽が始まった」と分かる

参考: La Revoltosa の 3D×人間味、SIRUP の作品世界

---

## Scene 05 — SCROLL

ID: `scroll`

ここからスクロールがタイムラインになる。

画面:

```text
CAN moves backward / 画面外へ
MUSIC typography comes forward
Live visual が奥で続く
```

動き:

```text
Scroll
↓
缶が後退・縮小・暗くなる
↓
巨大な MUSIC が手前に来る
↓
映像がフルに近づく
```

ピン留めしてよい。ナビで MUSIC へ飛ぶ場合はこの Scene をスキップして 06 へ。

参考: 24/7 Artists の拍、Tabasco の scrollytelling（長さは短く）

---

## Scene 06 — MUSIC INTRO

ID: `music-intro`

Prototype の終点。Music 本編 UI ではない。

画面:

```text
Full live visual（映像 or 写真）
巨大タイポ MUSIC
Track 名（仮でよい）
```

DOM:

```text
MUSIC
Midnight Toast   ← 仮
```

WebGL: 残すなら奥の粒子 / 弱い lighting だけ。缶はもういない。

合格の見え方:

> 説明を読まなくても、バンドがいて、ビールがその入口だったと分かる。

次の本番（この Prototype の外）:

- Spotify / プレイリスト
- 波形
- Discography 的な情報

ここでは入れない。

参考: 24/7 Artists の DOM の強さ、SIRUP の世界観

---

## Later Scenes（記述のみ・未実装）

### Scene 07 — MUSIC → BEER

```text
waveform → bubble → hop → BEER
```

### Scene 08 — BEER

ここで初めて缶をプロダクトとして見せる。  
Style / ABV / 石巻ホップ / Tasting Notes。

### Scene 09 — BEER → LIVE

```text
hop particles → stage lights → LIVE
```

### Scene 10 — LIVE

巨大日付タイポ + 写真。情報は `src/data/live.ts`。

### Scene 11 — ABOUT

体験のあとに「俺たちはこういうバンドです」。

### Scene 12 — CONTACT

メール / SNS / フォーム。

---

## Technical Mapping（Prototype）

```text
Persistent Canvas (R3F)     Scene 02–05 の 3D / video texture
DOM Layer                   00, 01, 05, 06 のタイポと UI
GSAP ScrollTrigger          Scene 05 のピンとスクラブ
Lenis                       スムーズスクロール
Web Audio                   click 後に SE + loop
CylinderGeometry            仮缶
```

ディレクトリ（renewal/）:

```text
renewal/src/app/
renewal/src/components/dom/
renewal/src/components/webgl/
renewal/src/animation/
renewal/src/audio/
```

---

## Reduced Motion / Sound OFF

`prefers-reduced-motion`:

```text
00–01 タイポ
02 開栓アニメなし
03 缶の静止画 or ラベル写真
04–06 映像 or 写真 + MUSIC 文字
スクロールピンなし。通常スクロールで情報へ
```

Sound OFF:

```text
SE / BGM なし
04 の「音楽が始まった」は映像と MUSIC タイポで担う
```

---

## Development Loop

```text
Concept.md          ✓
Reference.md        ✓
Experience Flow     ← このファイル
↓
Technical Skeleton
↓
Hero Prototype (00–06)
↓
実機確認（Chrome / Safari / iPhone）
↓
Art Direction 再調整
↓
Music 本編へ
```

Design → Code ではなく **Design ↔ Prototype**。  
静止画では camera / easing / 音 / pointer は決めきれない。
