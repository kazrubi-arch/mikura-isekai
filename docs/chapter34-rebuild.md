# 第3章・第4章 改修版

## 保護する範囲
基準は 141ac63（画面の上下見切れ対策後）。第0～2章の台本、共通エンジン、既存画像・音源、CSS、確定済み第3・4章台本は変更しない。
追加の演出表は `chapters/chapter34-cuts.js`。会話行番号に対してカットを割り当て、ヒナ・ソラで専用絵を選択する。

## 実装
- 四分割のオリジナル絵コンテをWebP化。ゲーム内で各象限を個別の16:9イラストとして描画する。
- 第3章の風飛行、水門、雷と漆黒の協力、シロネとの縦方向の対峙・周囲の移動、決め技を区別する。
- 第4章のわたぐも丸はタイミング合わせ、ちょうちん王は風の強さ調整、御蔵の大太鼓は太鼓・鈴のリレー。5人の副会長の防御は専用カットで演出する。
- 音楽・効果音は既存のMP3を再利用。必要な絵は次の場面を先読みし、画像オブジェクトのキャッシュを6シートに制限。
- スクリプトとサービスワーカーの読み込み設定を更新する。試遊経路は既存の `trial.html`（別セーブ領域）。

## テスト手順
```sh
node tests/chapter34-assets.cjs
node tests/chapter34-logic.cjs
node tests/chapter34-logic.cjs --sora
git diff --exit-code 141ac63 -- chapters/chapter0.js chapters/chapter1.js chapters/chapter2.js chapters/chapter34.js js/game.js css/ assets/audio/
```
期待する結果：52状態を通過し、確定台本3章141行・4章134行が完全一致。両主人公に対応し、剣技と成長を記録して章末から再開できる。
