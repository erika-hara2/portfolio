# WorkGroups（従業員一覧）サンプル

従業員一覧ページの構成練習用として作成したVue.jsアプリケーションです。

## ディレクトリ構成

```
src/
 ├─ main.ts
 ├─ App.vue
 ├─ style.css
 ├─ router/
 ├─ domain/
 │    └─ workGroups/
 │         ├─ index.ts          # エクスポート
 │         ├─ types.ts          # 型定義
 │         └─ init.ts           # 初期化関数
 ├─ store/
 │    └─ workGroups.ts          # Pinia ストア
 └─ pages/
      ├─ containers/
      │    └─ WorkGroups.vue    # コンテナコンポーネント
      └─ presentations/
           └─ WorkGroups.vue    # プレゼンテーションコンポーネント
```

## 実装方針

### 1. Container / Presentation パターン

- `containers/WorkGroups.vue` - ロジック担当（データ取得、検索処理）
- `presentations/WorkGroups.vue` - 表示担当（propsを受け取って描画するだけ）

### 2. Domain層

`domain/workGroups/` に型定義と初期化ロジックを分離。

### 3. 状態管理

Piniaでワークグループのデータを管理。

## 使用技術

- Vue 3
- TypeScript
- Pinia
- Tailwind CSS
- Vite

## ローカル実行方法

```bash
npm install
npm run dev
```
