<template>
  <section
    class="rounded-2xl border border-[var(--u-line-strong)] bg-[var(--u-card)] p-4 shadow-[var(--u-shadow-float)] sm:p-5"
  >
    <!-- Deck Top Header & Segmented Tabs -->
    <div class="flex flex-wrap items-center justify-between gap-3 px-1 pb-4">
      <div class="flex items-baseline gap-3">
        <h2 class="text-base font-medium text-[var(--u-text)]">精选作品</h2>
        <span class="text-xs text-[var(--u-text-3)]">独立游戏、App 与微信小程序</span>
      </div>

      <div class="inline-flex rounded-[10px] bg-[var(--u-raised)] p-1">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          @click="activeFilter = tab.value"
          :class="[
            'rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors duration-150',
            activeFilter === tab.value
              ? 'bg-[var(--u-card)] text-[var(--u-text)] shadow-[var(--u-shadow-sm)]'
              : 'text-[var(--u-text-2)] hover:text-[var(--u-text)]'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Flagship Horizontal Work (shown when first item is available) -->
    <article
      v-if="flagship"
      class="grid grid-cols-1 items-center gap-5 rounded-xl border border-[var(--u-line)] bg-[var(--u-bg)] p-3 md:grid-cols-12"
    >
      <a
        :href="flagship.playable ? `/works/${flagship.slug}#play-arena` : `/works/${flagship.slug}`"
        class="block aspect-[16/10] overflow-hidden rounded-lg bg-[#161513] md:col-span-7"
      >
        <img
          :src="flagship.cover"
          :alt="flagship.title"
          class="h-full w-full object-cover"
        />
      </a>

      <div class="flex flex-col gap-3 px-2 py-1 md:col-span-5">
        <div class="flex flex-wrap items-center gap-2 text-xs text-[var(--u-text-3)]">
          <span
            v-if="statusMap[flagship.status].isLive"
            class="h-1.5 w-1.5 rounded-full bg-[var(--u-accent)]"
          />
          <span class="font-mono tabular-nums">{{ flagship.catalogNo }}</span>
          <span>·</span>
          <span>{{ typeMap[flagship.type].label }}</span>
          <span>·</span>
          <span class="font-mono tabular-nums">{{ flagship.version }}</span>
        </div>

        <h3 class="text-2xl font-medium text-[var(--u-text)]">
          <a
            :href="`/works/${flagship.slug}`"
            class="transition-colors duration-150 hover:text-[var(--u-accent)]"
          >
            {{ flagship.title }}
          </a>
        </h3>

        <p class="text-sm leading-relaxed text-[var(--u-text-2)]">
          {{ flagship.tagline }}
        </p>

        <div class="mt-2 flex flex-wrap items-center gap-4">
          <a
            v-if="flagship.playable"
            :href="`/works/${flagship.slug}#play-arena`"
            class="u-btn-accent h-9 px-3.5 text-[13px]"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
            在线试玩
          </a>
          <WorkQrButton
            v-else-if="flagship.miniprogram"
            :miniprogram="flagship.miniprogram"
            label="微信扫码体验"
          />
          <a
            :href="`/works/${flagship.slug}`"
            class="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--u-text)] transition-colors duration-150 hover:text-[var(--u-accent)]"
          >
            <span>查看作品与日志</span>
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </article>

    <!-- Companion Illustrated Works Grid -->
    <div
      v-if="companions.length"
      class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      <article
        v-for="work in companions"
        :key="work.slug"
        class="flex flex-col gap-3 rounded-xl border border-[var(--u-line)] bg-[var(--u-bg)] p-3 transition-colors duration-150 hover:border-[var(--u-line-strong)]"
      >
        <a
          :href="`/works/${work.slug}`"
          class="block aspect-[16/10] overflow-hidden rounded-lg bg-[#161513]"
        >
          <img
            :src="work.cover"
            :alt="work.title"
            loading="lazy"
            class="h-full w-full object-cover"
          />
        </a>

        <div class="flex flex-1 flex-col gap-2 px-1.5 pb-1">
          <div class="flex items-center justify-between gap-2 text-xs text-[var(--u-text-3)]">
            <span>
              <span class="font-mono tabular-nums">{{ work.catalogNo }}</span>
              · {{ typeMap[work.type].label }}
            </span>
            <span class="font-mono tabular-nums">{{ work.platforms.slice(0, 2).join(' / ') }}</span>
          </div>

          <h3 class="text-lg font-medium text-[var(--u-text)]">
            <a
              :href="`/works/${work.slug}`"
              class="transition-colors duration-150 hover:text-[var(--u-accent)]"
            >
              {{ work.title }}
            </a>
          </h3>

          <p class="flex-1 text-sm leading-relaxed text-[var(--u-text-2)]">
            {{ work.tagline }}
          </p>

          <div
            class="mt-2 flex items-center justify-between border-t border-[var(--u-line)] pt-3 text-[13px]"
          >
            <WorkQrButton
              v-if="work.miniprogram"
              :miniprogram="work.miniprogram"
              label="微信扫码体验"
              variant="text"
            />
            <span v-else class="text-xs text-[var(--u-text-3)]">
              {{ work.downloads.slice(0, 2).map((d) => d.label).join(' · ') || work.techStack }}
            </span>

            <a
              :href="`/works/${work.slug}`"
              class="inline-flex items-center gap-1 font-medium text-[var(--u-text)] transition-colors duration-150 hover:text-[var(--u-accent)]"
            >
              <span>详情</span>
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </article>
    </div>

    <!-- Bottom link to full archive -->
    <div class="mt-4 flex items-center justify-between px-1 pt-2 text-xs text-[var(--u-text-3)]">
      <span class="font-mono tabular-nums">共收录 {{ allWorks.length }} 件作品</span>
      <a
        href="/works"
        class="inline-flex items-center gap-1 font-medium text-[var(--u-text-2)] transition-colors duration-150 hover:text-[var(--u-text)]"
      >
        <span>浏览全部作品</span>
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
        </svg>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import WorkQrButton from './WorkQrButton.vue'
import type { WorkItem, WorkType } from '@/data/works'
import { WORK_STATUS, WORK_TYPE } from '@/data/works'

const props = defineProps<{
  allWorks: WorkItem[]
}>()

const typeMap = WORK_TYPE
const statusMap = WORK_STATUS
const activeFilter = ref<'all' | WorkType>('all')

const tabs = [
  { value: 'all' as const, label: '全部' },
  { value: 'game' as const, label: '独立游戏' },
  { value: 'app' as const, label: 'App' },
  { value: 'miniprogram' as const, label: '小程序' }
]

const visibleList = computed(() => {
  if (activeFilter.value === 'all') {
    const featured = props.allWorks.filter((w) => w.featured)
    return featured.length ? featured : props.allWorks.slice(0, 3)
  }
  return props.allWorks.filter((w) => w.type === activeFilter.value)
})

const flagship = computed(() => visibleList.value[0] || null)
const companions = computed(() => visibleList.value.slice(1))
</script>
