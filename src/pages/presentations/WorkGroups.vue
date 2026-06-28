<template>
  <div class="bg-[#f7f2ea] min-h-screen">
    <header class="h-20 flex items-center justify-center">
      <h1 class="text-4xl font-bold text-[#18216e]">勤怠管理システム</h1>
    </header>

    <main class="max-w-4xl mx-auto p-8">
      <section>
        <h2 class="text-2xl font-bold">概要</h2>
        <p class="mt-4">
          勤怠管理システムの申請機能を担当。
          従業員が勤務予定や休憩時間を申請できる画面の実装を行った。
          新規申請・閲覧・再申請の各モードに対応し、
          就業規則や企業設定に応じて入力内容が動的に変化する仕様を実装した。
        </p>
      </section>

      <section class="mt-10">
        <h2 class="text-2xl font-bold">担当範囲</h2>

        <ul class="mt-4">
          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            申請フォームの実装
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            勤務予定、休憩時間の追加・削除機能
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            バリデーション実装
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            申請、再申請、取り下げ機能
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            エラーハンドリング実装
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            API連携
          </li>
        </ul>
      </section>

      <section class="mt-10">
        <h2 class="text-2xl font-bold">技術的な工夫</h2>

        <p class="mt-4">
          複雑な画面状態（新規申請・閲覧・再申請）を整理するため、Composition
          APIを用いてロジックをComposableに分離し、状態管理と業務ロジックの責務を分離しました。
          また、勤務情報の追加・削除に対応できるよう、フォームデータを構造化し柔軟に拡張可能な設計としています。
          さらに、ルールベースで入力項目が動的に変化する仕様に対応し、フロント側で制御ロジックを吸収することで影響範囲を局所化しました。
          APIエラー時の処理を統一し、ユーザー体験の安定化を図りました。
        </p>
      </section>

      <section class="mt-10">
        <h2 class="text-2xl font-bold">技術</h2>
        <p class="mt-4">
          Vue3 / TypeScript / Vuex / Vite / Tailwind CSS / Mockoon / Composition
          API
        </p>
      </section>
    </main>
  </div>
</template>
