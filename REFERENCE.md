# Booze Hands Brewing — Reference Direction

Last Updated: 2026-08-15

関連: [BOOZE_Web_Renewal_Concept.md](./BOOZE_Web_Renewal_Concept.md)

「雰囲気が好き」ではなく、**どの部分を研究対象にするか**を分けて見る。  
丸ごと真似しない。BOOZE は飲料ブランドでも、ただのバンド公式でもない。

---

## Mix Formula

今の BOOZE に合う合成:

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

補助:

```text
Tabasco        → Scroll Story
ActiveHop / Bunta → Beer Product 表現
Hennessy       → Beer × Culture 思想
```

| Reference | BOOZE で借りる部分 |
| --- | --- |
| **Ciao Energy** | 3D缶・スクロール・Sound・技術構成 |
| **SIRUP** | 音楽とブランド世界観 |
| **24/7 Artists** | Typography・写真・Music Motion |
| **La Revoltosa** | 商品3Dと人間味・カルチャーの共存 |
| **Magic Bottle** | 「開ける」という Hero Interaction |

特に **Ciao Energy は PC とスマホの両方で一度触る。**  
2026年7月公開。今の Awwwards 系 3D プロダクトサイトが、どのくらい動かして、どのくらい UI を抑えているかの基準になる。

---

## まず絶対に見たい 6 サイト

### 1. Ciao Energy — 技術基準

- Site: [ciaoenergy.com](https://www.ciaoenergy.com/)
- Awwwards: [CIAO ENERGY - LAUNCH WEBSITE](https://www.awwwards.com/sites/ciao-energy-launch-website)（2026年7月 SOTD）

Three.js で **一つの 3D プロダクトを中心に、スクロール・サウンドデザイン・ローディング・プロダクト説明まで一体化**。Webflow ベースだが、考え方は R3F 実装へ転用できる。

今の構想に最も近い **技術基準サイト**。

見るポイント:

- 缶を画面中央に置いたままどう展開するか
- 3D を飾りではなくナビゲーションとして使う方法
- スクロール中のタイポグラフィ
- ローディング → 本編の繋ぎ
- Sound と 3D の共存
- **3D があっても UI が意外とシンプルなこと**

注意: 缶を長く見せすぎると飲料ブランドになる。BOOZE では開栓後すぐ Music へ渡す。

---

### 2. SIRUP – OWARI DIARY — 音楽側の最重要

- Awwwards: [SIRUP's 3rd Album OWARI DIARY](https://www.awwwards.com/sites/sirups-3rd-album-owari-diary)

アルバムを Discography として並べず、音・映像・手書きを混ぜて **「日記という作品世界」そのものを Web 体験** にしている。

参考にするのは WebGL そのものより:

> 音楽作品のコンセプトを UI の文法にする

置換:

```text
SIRUP          BOOZE
日記            Beer × Music
手書き          缶
ページ          泡 / 液体
記憶            波形
音              ライブ照明 / Groove
```

---

### 3. 24/7 Artists — タイポとスクロールの拍

- Site: [247artists.com](https://247artists.com/)
- Awwwards: [24/7 Artists](https://www.awwwards.com/sites/24-7-artists)

音楽のリズムを、動的なビジュアル・奥行き・モーションで表現した 1 ページ。GSAP / Lenis のケーススタディあり。

見るポイント:

- 巨大タイポ
- 写真の扱い
- 前後レイヤー
- セクション遷移
- ナビゲーション
- スクロールに「拍」を感じさせる方法

**Music / Live は、これくらい DOM 表現を強くしていい。**  
全部を WebGL にする必要がないことも分かる。

---

### 4. ActiveHop — 缶の Product 3D

- Awwwards: [ActiveHop](https://www.awwwards.com/sites/activehop)（SOTD）

ホップ飲料。ボトルの 3D / WebGL とプロダクト回転が参考。

研究対象は **B.H.B. IPA 缶の見せ方（主に Beer セクション）**。

丸ごと真似すると完全に飲料ブランドサイトになる。

```text
ActiveHop の Product 3D
        ＋
SIRUP の Music Experience
```

---

### 5. La Revoltosa — 3D と人間味の共存

- Site: [larevoltosa.es](https://larevoltosa.es/)
- Awwwards: [La Revoltosa](https://www.awwwards.com/sites/la-revoltosa)（2026年5月 SOTD）

Three.js + GSAP + WebGL。3D 商品、スクロール、Mouse Interaction、イラスト、コピーを一つのブランド人格にまとめている。

重要なのは **「3D があるから無機質になる」問題を回避していること。**

プロダクト 3D がありながら、写真・コピー・イラスト・文化・人間・飲むシチュエーションが出てくる。

BOOZE で混ぜるべきもの:

```text
3D缶
+
ライブ映像
+
メンバー写真
+
荒い写真 Texture
+
大胆な Typography
```

---

### 6. Magic Bottle — 開栓 Hero

- Case: [Magic Bottle / estudio/nk](https://www.nk.studio/work/magic-bottle/)

少し古いが、**「開栓から体験が始まる」Hero に直結**。  
ボトルを開ける行為をインタラクションにし、3D・ストーリー・操作を一体化。

BOOZE Hero への直訳:

```text
ENTER WITH SOUND
↓
缶へ Pointer / Tap
↓
PSSSHHH
↓
缶が開く
↓
音楽・ライブ世界が解放
```

缶は入口。開いた先が Music。Magic Bottle の「開ける」だけ借りて、商品カタログにはしない。

---

## 次に見る 5 サイト

### 7. Bunta Beer — 缶 × タイポ × 写真

- Awwwards: [Bunta Beer](https://www.awwwards.com/sites/bunta-beer)

クラフトビール。3D Product Scroll Animation が個別掲載されている。

```text
3D PRODUCT
+
超巨大 Typography
+
Food photography
```

BOOZE は缶だけで画面を完成させず、**缶 × ライブ写真 × Typography**。

---

### 8. Tabasco – The Root of a Legacy — モーフィング型スクロール

- Awwwards: [Tabasco - The Root of a Legacy](https://www.awwwards.com/sites/tabasco-the-root-of-a-legacy)（2026年7月）

155年のストーリーをスクロール駆動 3D で **唐辛子 → 熟成 → 樽 → 商品** と変化。モバイル含む WebGL scrollytelling。

BOOZE のストーリー設計の参考:

```text
CAN
↓
BUBBLE
↓
WAVE
↓
HOPS
↓
LIGHT
↓
LIVE
```

---

### 9. Hennessy House of Moves — 酒 × カルチャー

- Awwwards: [Hennessy House of Moves](https://www.awwwards.com/sites/hennessy-house-of-moves)

酒ブランドが Art × Music × Design を WebGL の 3D 空間にまとめている。WebGL / GSAP / Sound。

借りるのは見た目より思想:

> 酒の商品サイトではなく、酒を中心にカルチャーを見せる

BOOZE が今やろうとしていることそのもの。  
ただし Hennessy はラグジュアリーに寄るので、Avoid（高級ホテル的）を超えない。

---

### 10. Rauw Alejandro Official — 体験と公式情報の同居

- Awwwards: [Rauw — Official Website](https://www.awwwards.com/sites/rauw-official-website)

Immersive なアーティスト公式。3D、Motion Graphics、コード。

見るポイント:

**「バンド公式サイトとして必要な情報」と「体験サイト」をどう同居させるか**

ナビ = Utility、Scroll = Experience の検証用。

---

### 11. DRIMAGE — Audio Reactive 予備

- Awwwards: [DRIMAGE Official Website](https://www.awwwards.com/sites/drimage-official-website)

Music & Sound / Data Visualization / Sound-Audio / 3D / WebGL / GSAP / Three.js。

**Phase 4（Audio Reactive）で分解する。** Prototype では見なくてよい。

---

## 国内

### 側島製罐「Open the can!」

- Site: [sobajima.jp/120th-anniversary](https://sobajima.jp/120th-anniversary/)
- SANKOU! 掲載（2026）

缶メーカーの物性から **「Open the can!」というコンセプトを作り、FV・タイポ・モーションへ展開**。

WebGL 技術参考ではなく:

> 一つの言葉・行為をサイト全体のクリエイティブディレクションへ発展させる

BOOZE の「缶を開ける → 夜・音楽が始まる」と思想的に近い。

---

## Section Assignment

実装時は「この挙動を BOOZE ではこうする」まで落とす。現状の割り当て:

### Hero

研究対象: Magic Bottle / Ciao Energy / 側島製罐 / La Revoltosa（実写の混ぜ方）

BOOZE での実装意図:

```text
ENTER WITH SOUND
→ 開栓 SE
→ 缶は短く現れる
→ 反射にライブ映像
→ ラベルの黒が画面を覆う
→ 楽曲 + 実写
```

借りないもの: 缶を最後まで中央に置き続ける Product Hero。

### Music

研究対象: SIRUP / 24/7 Artists / Hennessy

BOOZE での実装意図:

```text
コンセプトを UI 文法にする
巨大タイポ + 写真レイヤー + 拍のあるスクロール
WebGL 必須ではない
```

借りないもの: Discography 一覧だけの Music。

### Beer

研究対象: ActiveHop / Bunta Beer / Ciao Energy（プロダクト回転のみ）

BOOZE での実装意図:

```text
ここで初めて缶をプロダクトとして見せる
3D × 巨大タイポ × ライブ写真
```

借りないもの: 飲料 EC 的な商品ヒーロー全体。

### Live

研究対象: 24/7 Artists / Rauw / La Revoltosa

BOOZE での実装意図:

```text
DOM を強くする
Poster / 写真 / 巨大日付タイポ
公演情報は data/live.ts
```

借りないもの: 情報リストだけの Live。

### Scroll Story（横断）

研究対象: Tabasco / Ciao Energy

```text
CAN → BUBBLE → WAVE → HOPS → LIGHT → LIVE
```

### Audio Reactive（Phase 4）

研究対象: DRIMAGE

Prototype では開栓 SE + BGM / loop まで。

---

## Viewing Notes

1. Ciao Energy は実機（PC + iPhone）で触る
2. スクリーンショットより「音を出したあとの時間」を見る
3. UI がシンプルなサイトほど、BOOZE の基準に近い
4. 飲料サイトを見るときは、必ず SIRUP か 24/7 をセットで見る
5. 実装前に各セクション 3 サイトまで。増やさない
