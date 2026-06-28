<template>
  <div class="bg-[#f7f2ea] min-h-screen">
    <header class="h-20 flex items-center justify-center">
      <h1 class="text-4xl font-bold text-[#18216e]">勤怠管理システム</h1>
    </header>

    <main class="max-w-4xl mx-auto p-8">
      <section>
        <h2 class="text-2xl font-bold">概要</h2>
        <p class="mt-4">
          勤怠管理システムのスケジュール申請機能を担当。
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
            スケジュール申請フォームの実装
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            勤務予定、休憩時間の追加・削除機能
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            スケジュール雛形選択機能
          </li>

          <li
            class="relative pl-5 text-black before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-[#18216e]"
          >
            勤怠グループ変更時の動的データ取得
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
            勤務パターンのバリデーション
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
          このプロジェクトでは、画面状態の複雑さ（新規申請・閲覧・再申請）を整理するため、Composition
          APIを用いてロジックをComposableへ分離し、状態管理と業務ロジックを切り離した設計としました。
          また、勤務予定や休憩時間の追加・削除に対応するため、フォームデータを構造化し、動的に増減できる設計を採用することで、実際の業務フローに沿った柔軟な入力体験を実現しています。
          さらに、就業規則や企業設定に応じて入力項目が変化する仕様をフロント側で吸収し、APIレスポンスに依存しすぎないUI制御を実装しました。これにより、仕様変更に対して影響範囲を局所化できる構造としています。
          加えて、日跨ぎ勤務（例：22時〜翌5時など）に対応するため、時刻情報と日付種別を分離して管理し、正確な勤務時間の計算と表示ができるよう実装しました。
          最後に、APIエラー時のハンドリングを統一し、ユーザーへのフィードバックを適切に行うことで、操作中断時のUX低下を防ぐ設計としています。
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
