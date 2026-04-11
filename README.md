# WorkGroups（従業員一覧）サンプル

このフォルダは、従業員一覧ページの構成練習用として作成したコードをまとめています。

## ディレクトリ構成

src/
 ├─ main.ts
 ├─ App.vue
 ├─ style.css
 ├─ router/index.ts
 ├─ store/index.ts
 ├─ store/modules/workGroups.ts
 └─ pages/
      ├─ containers/WorkGroups.vue        # 親（コンテナ）コンポーネント
      └─ presentations/WorkGroups.vue     # 子（プレゼンテーション）コンポーネント

## 実装方針

### 1. Container / Presentation パターン
- `containers/WorkGroups.vue`
  - Vuex からデータを取得してロジックを扱う
- `presentations/WorkGroups.vue`
  - 受け取った props を表示するだけ

### 2. Vuex ストア
`store/modules/workGroups.ts` に従業員一覧データを保持。

### 3. 表示内容
- ID
- 所属（department）
- 名前（name）


## 使用技術
- Vue 3
- TypeScript
- Vuex
- Tailwind CSS

## ローカル実行方法
npm install
npm run dev

## 補足
- UI 分離 + Vuex の練習用の構成です。
