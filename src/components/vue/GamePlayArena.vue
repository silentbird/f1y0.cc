<template>
  <section id="play-arena" class="scroll-mt-24">
    <div
      ref="containerRef"
      class="overflow-hidden rounded-2xl border border-[var(--u-line-strong)] bg-[#141311]"
    >
      <!-- Quiet Arena Toolbar -->
      <div
        class="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe9de]/10 bg-[#1c1a18] px-4 py-3 text-xs text-[#b4ada1]"
      >
        <div class="flex items-center gap-2.5">
          <span
            class="h-2 w-2 rounded-full"
            :class="isPlaying ? 'bg-[#4cc38a]' : 'bg-[#e06540]'"
          />
          <span class="font-medium text-[#efe9de]">浏览器试玩区</span>
          <span class="hidden text-[#8a847a] sm:inline">· {{ title }}</span>
        </div>

        <div class="flex items-center gap-2">
          <button
            v-if="isPlaying"
            type="button"
            @click="restartGame"
            class="inline-flex items-center gap-1.5 rounded-lg border border-[#efe9de]/14 bg-[#262421] px-2.5 py-1.5 text-xs font-medium text-[#efe9de] transition-colors duration-150 hover:bg-[#312e2a]"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            重开
          </button>

          <button
            type="button"
            @click="toggleFullscreen"
            class="inline-flex items-center gap-1.5 rounded-lg border border-[#efe9de]/14 bg-[#262421] px-2.5 py-1.5 text-xs font-medium text-[#efe9de] transition-colors duration-150 hover:bg-[#312e2a]"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" />
              <path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" />
            </svg>
            {{ isFullscreen ? '退出全屏' : '全屏' }}
          </button>

          <a
            :href="playable.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 rounded-lg border border-[#efe9de]/14 bg-[#262421] px-2.5 py-1.5 text-xs font-medium text-[#efe9de] transition-colors duration-150 hover:bg-[#312e2a]"
          >
            新窗口 ↗
          </a>
        </div>
      </div>

      <!-- Viewport -->
      <div
        class="relative w-full bg-[#0e0d0c]"
        :style="{
          aspectRatio: isFullscreen ? 'auto' : playable.aspectRatio || '16 / 10',
          height: isFullscreen ? 'calc(100vh - 52px)' : undefined
        }"
      >
        <template v-if="isPlaying">
          <iframe
            :key="iframeKey"
            :src="playable.url"
            :title="`${title} 在线试玩`"
            class="h-full w-full border-0"
            allow="autoplay; fullscreen; gamepad"
          />
        </template>

        <!-- Click-to-start Poster Overlay -->
        <div
          v-else
          class="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center"
        >
          <img
            :src="cover"
            :alt="title"
            class="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div class="absolute inset-0 bg-[#141311]/55" />
          <div class="relative z-10 flex max-w-md flex-col items-center">
            <h3 class="font-display-serif text-2xl font-medium text-[#f6f1e7] sm:text-3xl">
              在浏览器中试玩《{{ title }}》
            </h3>
            <p v-if="playable.note" class="mt-2.5 text-sm leading-relaxed text-[#d6cfc2]">
              {{ playable.note }}
            </p>
            <button
              type="button"
              @click="launchGame"
              class="mt-6 inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#e06540] px-6 text-sm font-medium text-[#fdfbf7] transition-colors duration-150 hover:bg-[#eb7652]"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
              启动试玩
            </button>
          </div>
        </div>
      </div>

      <!-- Controls Legend with Keycaps -->
      <div
        v-if="playable.controls?.length"
        class="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#efe9de]/10 bg-[#191816] px-4 py-3 text-xs text-[#8a847a]"
      >
        <span class="text-[#b4ada1]">操作方式</span>
        <div
          v-for="ctrl in playable.controls"
          :key="ctrl.key"
          class="flex items-center gap-2"
        >
          <kbd
            class="rounded border border-[#efe9de]/16 bg-[#262421] px-1.5 py-0.5 font-mono text-[11px] text-[#efe9de]"
          >
            {{ ctrl.key }}
          </kbd>
          <span>{{ ctrl.action }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { WorkPlayableConfig } from '@/data/works'

defineProps<{
  title: string
  cover: string
  playable: WorkPlayableConfig
}>()

const isPlaying = ref(false)
const iframeKey = ref(0)
const isFullscreen = ref(false)
const containerRef = ref<HTMLElement | null>(null)

function launchGame() {
  isPlaying.value = true
}

function restartGame() {
  iframeKey.value += 1
}

async function toggleFullscreen() {
  if (!containerRef.value) return
  if (!document.fullscreenElement) {
    isPlaying.value = true
    await containerRef.value.requestFullscreen().catch(() => {})
  } else {
    await document.exitFullscreen().catch(() => {})
  }
}

function onFullscreenChange() {
  isFullscreen.value = Boolean(document.fullscreenElement)
}

onMounted(() => document.addEventListener('fullscreenchange', onFullscreenChange))
onUnmounted(() => document.removeEventListener('fullscreenchange', onFullscreenChange))
</script>
