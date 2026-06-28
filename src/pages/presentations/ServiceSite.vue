<template>
  <div class="bg-[#f7f2ea] min-h-screen">
    <header class="h-20 flex items-center justify-center">
      <h1 class="text-4xl font-bold text-[#18216e]">サービスサイト</h1>
    </header>

    <main class="max-w-4xl mx-auto p-8">
      <section>
        <h2 class="text-2xl font-bold">概要</h2>
        <p class="mt-4">
          WordPressの自作テーマを用いて、サービスサイトのフロントエンド実装を担当しました。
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
            ブログ・お知らせ・導入事例などの投稿一覧／詳細ページ実装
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
          既存の静的HTML構造をそのまま移植するのではなく、get_template_partを用いてセクション単位で分割し、
          再利用可能なテンプレート構造として設計しました。これにより、共通パーツの管理や修正を一元化し、保守性の高いテーマ構成を実現しています。
          また、トップページ・サービス・導入事例などの各セクションをテンプレート化することで、ページ間の構造を統一し、拡張しやすい設計としました。
          さらに、カスタム投稿タイプとACFを組み合わせることで、管理画面から柔軟にコンテンツ更新が可能なCMS構造を構築し、運用面の負荷を軽減しています。
          フォーム機能については、既存の外部フォーム（Pudot）からHubSpotフォームへの移行を行い、より高度なフォーム管理とデータ収集を実現しました。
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
