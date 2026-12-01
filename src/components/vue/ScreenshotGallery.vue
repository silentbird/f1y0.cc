<template>
  <div>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <button
        v-for="(shot, index) in screenshots"
        :key="shot.src + index"
        type="button"
        @click="openAt(index)"
        class="u-card-interactive group overflow-hidden rounded-xl p-2 text-left"
      >
        <div class="aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#161513]">
          <img
            :src="shot.src"
            :alt="shot.caption"
            loading="lazy"
            class="h-full w-full object-cover"
          />
        </div>
        <p class="px-1.5 pt-2.5 pb-1 text-xs leading-relaxed text-[var(--u-text-2)]">
          {{ shot.caption }}
        </p>
      </button>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="activeIndex !== null"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/90 p-4 backdrop-blur-sm sm:p-8"
        role="dialog"
        aria-modal="true"
        @click.self="close"
      >
        <div class="relative flex w-full max-w-5xl flex-col items-center">
          <div class="mb-3 flex w-full items-center justify-between text-xs text-[#b4ada1]">
            <span class="font-mono tabular-nums">{{ activeIndex + 1 }} / {{ screenshots.length }}</span>
            <button
              type="button"
              @click="close"
              class="rounded-lg border border-[#efe9de]/16 bg-[#1c1a18] px-3 py-1.5 text-xs font-medium text-[#efe9de] transition-colors duration-150 hover:bg-[#262421]"
            >
              关闭 (Esc)
            </button>
          </div>

          <div class="relative w-full overflow-hidden rounded-xl border border-[#efe9de]/12 bg-[#161513]">
            <img
              :src="screenshots[activeIndex].src"
              :alt="screenshots[activeIndex].caption"
              class="max-h-[76vh] w-full object-contain"
            />

            <button
              v-if="screenshots.length > 1"
              type="button"
              aria-label="上一张"
              @click="prev"
              class="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-[#efe9de]/18 bg-[#161513]/75 text-[#efe9de] transition-colors duration-150 hover:bg-[#161513]"
            >
              ←
            </button>
            <button
              v-if="screenshots.length > 1"
              type="button"
              aria-label="下一张"
              @click="next"
              class="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-[#efe9de]/18 bg-[#161513]/75 text-[#efe9de] transition-colors duration-150 hover:bg-[#161513]"
            >
              →
            </button>
          </div>

          <p class="mt-3 text-center text-sm text-[#d6cfc2]">
            {{ screenshots[activeIndex].caption }}
          </p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { WorkScreenshot } from '@/data/works'

const props = defineProps<{
  screenshots: WorkScreenshot[]
}>()

const activeIndex = ref<number | null>(null)

function openAt(idx: number) {
  activeIndex.value = idx
}

function close() {
  activeIndex.value = null
}

function prev() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + props.screenshots.length) % props.screenshots.length
}

function next() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % props.screenshots.length
}

function onKeydown(e: KeyboardEvent) {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key === 'ArrowRight') next()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>
