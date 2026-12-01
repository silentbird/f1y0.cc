<template>
  <div class="inline-block">
    <button
      type="button"
      @click="open = true"
      :class="
        variant === 'text'
          ? 'inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--u-accent)] transition-opacity duration-150 hover:opacity-80'
          : 'u-btn-accent'
      "
    >
      <svg
        class="h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect width="5" height="5" x="3" y="3" rx="1" />
        <rect width="5" height="5" x="16" y="3" rx="1" />
        <rect width="5" height="5" x="3" y="16" rx="1" />
        <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
        <path d="M21 21v.01" />
        <path d="M12 7v3a2 2 0 0 1-2 2H7" />
        <path d="M3 12h.01" />
        <path d="M12 3h.01" />
        <path d="M12 16v.01" />
        <path d="M16 12h1" />
        <path d="M21 12v.01" />
        <path d="M12 21v-1" />
      </svg>
      <span>{{ label }}</span>
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/75 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        @click.self="open = false"
      >
        <div
          class="relative w-full max-w-sm rounded-2xl border border-[var(--u-line-strong)] bg-[var(--u-card)] p-6 text-center text-[var(--u-text)] shadow-2xl"
        >
          <button
            type="button"
            aria-label="关闭二维码弹窗"
            @click="open = false"
            class="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--u-line)] text-[var(--u-text-2)] transition-colors duration-150 hover:bg-[var(--u-raised)] hover:text-[var(--u-text)]"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>

          <p class="text-xs text-[var(--u-text-3)]">微信小程序</p>
          <h3 class="mt-1 text-lg font-medium text-[var(--u-text)]">
            {{ miniprogram.appName }}
          </h3>

          <div
            class="mx-auto mt-5 flex h-52 w-52 items-center justify-center rounded-xl border border-[var(--u-line)] bg-white p-3"
          >
            <img
              :src="miniprogram.qrImage"
              :alt="`${miniprogram.appName} 微信小程序码`"
              class="h-full w-full object-contain"
            />
          </div>

          <p class="mt-4 text-xs leading-relaxed text-[var(--u-text-2)]">
            {{ miniprogram.tip || '打开微信扫一扫，无需下载即可体验小程序。' }}
          </p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { WorkMiniProgramConfig } from '@/data/works'

withDefaults(
  defineProps<{
    miniprogram: WorkMiniProgramConfig
    label?: string
    variant?: 'button' | 'text'
  }>(),
  {
    label: '微信扫码体验',
    variant: 'button'
  }
)

const open = ref(false)

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) open.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>
