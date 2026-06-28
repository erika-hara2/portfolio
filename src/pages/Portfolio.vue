<script setup lang="ts">
import catMv from "@/assets/cat-mv.png";
import noImage from "@/assets/no-image.png";
</script>
<template>
  <div class="bg-[#f7f2ea] min-h-screen">
    <!-- Header -->
    <header
      class="h-20 flex items-center justify-center gap-12 text-[#18216e] font-semibold tracking-widest"
    >
      <a
        href="#profile"
        class="transition-opacity duration-300 hover:opacity-70"
        >PROFILE</a
      >
      <a href="#works" class="transition-opacity duration-300 hover:opacity-70"
        >WORKS</a
      >
      <a
        href="#contact"
        class="transition-opacity duration-300 hover:opacity-70"
        >CONTACT</a
      >
    </header>

    <!-- Hero -->
    <section class="relative h-[500px] overflow-hidden">
      <img :src="catMv" alt="cat" class="w-full h-full object-cover" />

      <div class="absolute inset-0 bg-[#18216e]/60"></div>

      <div
        class="absolute inset-0 flex flex-col items-center justify-center text-white"
      >
        <h1 class="text-7xl font-bold tracking-widest">ERIKA HARA</h1>

        <p class="mt-4 text-xl tracking-[0.4em]">FRONTEND ENGINEER</p>
      </div>
    </section>

    <!-- Profile -->
    <section id="profile" class="py-28 text-center">
      <h2 class="text-5xl font-bold text-[#18216e]">PROFILE</h2>

      <div class="w-16 h-1 bg-[#fe7e39] mx-auto mt-6"></div>

      <h3 class="mt-12 text-3xl font-bold text-[#18216e]">原 絵里佳</h3>

      <p class="max-w-3xl mx-auto mt-8 text-gray-700 leading-9">
        フロントエンドエンジニアとして<br />
        Vue.js・TypeScriptを中心に<br />
        Webアプリケーション開発に携わっています。<br /><br />

        保守性や使いやすさを意識した<br />
        SaaSプロダクト開発を得意としています。
      </p>
    </section>

    <!-- Works -->
    <section id="works" class="py-28 bg-white">
      <h2 class="text-center text-5xl font-bold text-[#18216e]">WORKS</h2>

      <div class="w-16 h-1 bg-[#fe7e39] mx-auto mt-6"></div>

      <div
        class="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <!-- Card1 -->
        <router-link to="/workgroups" class="block">
          <div
            class="bg-white rounded-xl shadow-md overflow-hidden border transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <img :src="noImage" class="h-56 w-full object-cover" />

            <div class="p-6">
              <h3 class="text-2xl font-bold text-[#18216e]">
                勤怠管理システム
              </h3>

              <p class="mt-4 text-sm text-gray-600">
                SaaSプロダクト開発。 実務でのフロントエンド開発経験。
              </p>

              <div class="flex gap-2 flex-wrap mt-4">
                <span class="border px-3 py-1 rounded text-sm"> Vue3 </span>

                <span class="border px-3 py-1 rounded text-sm">
                  TypeScript
                </span>
              </div>
            </div>
          </div>
        </router-link>

        <!-- Card2 -->
        <router-link to="/servicesite" class="block">
          <div
            class="bg-white rounded-xl shadow-md overflow-hidden border transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <img :src="noImage" class="h-56 w-full object-cover" />

            <div class="p-6">
              <h3 class="text-2xl font-bold text-[#18216e]">サービスサイト</h3>

              <p class="mt-4 text-sm text-gray-600">
                WordPressのカスタムテーマ開発によるサービスサイト。
              </p>

              <div class="flex gap-2 flex-wrap mt-4">
                <span class="border px-3 py-1 rounded text-sm">
                  WordPress
                </span>
                <span class="border px-3 py-1 rounded text-sm"> JQuery </span>
                <span class="border px-3 py-1 rounded text-sm"> CSS </span>
                <span class="border px-3 py-1 rounded text-sm"> HTML </span>
              </div>
            </div>
          </div>
        </router-link>
        <!-- Card3 -->
        <router-link to="/mediasite" class="block">
          <div
            class="bg-white rounded-xl shadow-md overflow-hidden border transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <img :src="noImage" class="h-56 w-full object-cover" />

            <div class="p-6">
              <h3 class="text-2xl font-bold text-[#18216e]">メディアサイト</h3>

              <p class="mt-4 text-sm text-gray-600">
                WordPressのカスタムテーマ開発によるメディアサイト
              </p>

              <div class="flex gap-2 flex-wrap mt-4">
                <span class="border px-3 py-1 rounded text-sm">
                  WordPress
                </span>
                <span class="border px-3 py-1 rounded text-sm"> JQuery </span>
                <span class="border px-3 py-1 rounded text-sm"> CSS </span>
                <span class="border px-3 py-1 rounded text-sm"> HTML </span>
              </div>
            </div>
          </div>
        </router-link>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="py-28 text-center">
      <h2 class="text-5xl font-bold text-[#18216e]">お仕事のご依頼はこちら</h2>

      <p class="mt-6 text-gray-600">Web制作・フロントエンド開発など</p>

      <button
        class="mt-10 px-12 py-5 rounded-full bg-[#fe7e39] text-white font-bold hover:opacity-90 transition"
      >
        CONTACT ME
      </button>
    </section>
  </div>
</template>
