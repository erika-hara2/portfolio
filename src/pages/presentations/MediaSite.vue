<template>
  <div class="bg-[#f7f2ea] min-h-screen">
    <header class="h-20 flex items-center justify-center">
      <h1 class="text-4xl font-bold text-[#18216e]">メディアサイト</h1>
    </header>

    <main class="max-w-4xl mx-auto p-8">
      <section>
        <h2 class="text-2xl font-bold">概要</h2>
        <p class="mt-4">
          WordPressの自作テーマを用いて、メディアサイトのフロントエンド実装を担当しました。
          カスタム投稿・カスタムフィールド（ACF）を活用し、コンテンツを管理画面から更新できる構造で構築しています。
          また、既存の静的HTML構造を分割し、再利用可能なテンプレートパーツとして設計することで、保守性と拡張性を高めました。
        </p>
      </section>

      <!-- 追加：余白統一 -->
      <section class="mt-10">
        <h2 class="text-2xl font-bold">担当範囲</h2>

        <ul class="mt-4">
          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            WordPress自作テーマの設計・実装
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            カスタム投稿タイプおよびカスタムフィールド（ACF）の構築
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            特集・お知らせなどの投稿一覧／詳細ページ実装
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            タクソノミー（カテゴリ・タグ）によるコンテンツ管理
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            レスポンシブ対応およびUI調整
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            フォーム機能の実装および外部フォーム（Pudot）からHubSpotフォームへの移行対応
          </li>
        </ul>
      </section>

      <!-- 追加：余白統一 -->
      <section class="mt-10">
        <h2 class="text-2xl font-bold">技術的な工夫</h2>

        <p class="mt-4">
          WordPressのカスタム投稿タイプおよびタクソノミーを活用し、記事・セミナー・資料など複数のコンテンツを一元管理できるメディア構造を設計しました。
          また、カテゴリー・タグによる多軸でのコンテンツ分類を実装し、ユーザーが目的別に情報へアクセスできる構造としています。
          TOPページでは新着記事やセミナー情報を動的に取得し表示することで、更新性の高いサイト運用を実現しました。
          さらに、外部メディア（Note等）の記事についてはRSSフィード連携を用いて取得・表示することで、社内コンテンツと外部コンテンツを統合した情報発信基盤として設計しています。
        </p>
      </section>

      <section class="mt-10">
        <h2 class="text-2xl font-bold">技術</h2>
        <p class="mt-4">
          WordPress（自作テーマ） / PHP / HTML / CSS / JavaScript / jQuery /
          ACF（Advanced Custom Fields） / Sass / Webpack
        </p>
      </section>
    </main>
  </div>
</template>
