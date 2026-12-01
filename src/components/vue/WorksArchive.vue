<template>
  <div>
    <!-- Clean Filter Header -->
    <div
      class="mb-8 flex flex-col gap-4 border-b border-[var(--u-line)] pb-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="inline-flex flex-wrap rounded-[10px] bg-[var(--u-raised)] p-1">
        <button
          v-for="tab in typeTabs"
          :key="tab.value"
          type="button"
          @click="selectedType = tab.value"
          :class="[
            'rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors duration-150',
            selectedType === tab.value
              ? 'bg-[var(--u-card)] text-[var(--u-text)] shadow-[var(--u-shadow-sm)]'
              : 'text-[var(--u-text-2)] hover:text-[var(--u-text)]'
          ]"
        >
          <span>{{ tab.label }}</span>
          <span class="ml-1.5 font-mono text-[11px] tabular-nums text-[var(--u-text-3)]">
            {{ tab.count }}
          </span>
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <select
          v-model="selectedStatus"
          aria-label="按开发状态筛选"
          class="h-9 rounded-lg border border-[var(--u-line-strong)] bg-[var(--u-card)] px-3 text-xs text-[var(--u-text)] focus:border-[var(--u-accent)] focus:outline-none"
        >
          <option value="all">全部状态</option>
          <option value="released">已发布</option>
          <option value="demo">Web 可试玩</option>
          <option value="in-dev">开发中</option>
        </select>

        <label class="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--u-text-2)]">
          <input
            v-model="playableOnly"
            type="checkbox"
            class="h-4 w-4 rounded border-[var(--u-line-strong)] accent-[var(--u-accent)]"
          />
          <span>仅看在线试玩</span>
        </label>

        <button
          v-if="hasActiveFilter"
          type="button"
          @click="resetFilters"
          class="text-xs font-medium text-[var(--u-accent)] hover:underline"
        >
          重置
        </button>
      </div>
    </div>

    <!-- Illustrated Works Grid -->
    <div v-if="filteredWorks.length" class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <article
        v-for="work in filteredWorks"
        :key="work.slug"
        class="u-card-interactive flex flex-col gap-4 rounded-2xl p-3"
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

        <div class="flex flex-1 flex-col gap-2.5 px-2 pb-1">
          <div class="flex items-center justify-between gap-2 text-xs text-[var(--u-text-3)]">
            <div class="flex items-center gap-2">
              <span
                v-if="statusMap[work.status].isLive"
                class="h-1.5 w-1.5 rounded-full bg-[var(--u-accent)]"
              />
              <span class="font-mono tabular-nums">{{ work.catalogNo }}</span>
              <span>·</span>
              <span>{{ typeMap[work.type].label }}</span>
              <span>·</span>
              <span>{{ statusMap[work.status].label }}</span>
            </div>
            <span class="font-mono tabular-nums">{{ work.version }}</span>
          </div>

          <h2 class="text-xl font-medium text-[var(--u-text)]">
            <a
              :href="`/works/${work.slug}`"
              class="transition-colors duration-150 hover:text-[var(--u-accent)]"
            >
              {{ work.title }}
            </a>
          </h2>

          <p class="flex-1 text-sm leading-relaxed text-[var(--u-text-2)]">
            {{ work.tagline }}
          </p>

          <!-- Quiet Progress Bar only when in-dev -->
          <div v-if="work.status === 'in-dev'" class="pt-1">
            <div class="mb-1.5 flex items-center justify-between font-mono text-[11px] tabular-nums text-[var(--u-text-3)]">
              <span>当前进度</span>
              <span>{{ work.progress }}%</span>
            </div>
            <div class="h-1 w-full overflow-hidden rounded-full bg-[var(--u-raised)]">
              <div
                class="h-full rounded-full bg-[var(--u-accent)]"
                :style="{ width: `${work.progress}%` }"
              />
            </div>
          </div>

          <div
            class="mt-2 flex items-center justify-between border-t border-[var(--u-line)] pt-3.5 text-[13px]"
          >
            <span class="text-xs text-[var(--u-text-3)]">
              {{ work.platforms.join(' / ') }}
              <template v-if="devlogCounts[work.slug]">
                · <span class="font-mono tabular-nums">{{ devlogCounts[work.slug] }}</span> 篇日志
              </template>
            </span>

            <div class="flex items-center gap-4">
              <a
                v-if="work.playable"
                :href="`/works/${work.slug}#play-arena`"
                class="inline-flex items-center gap-1 font-medium text-[var(--u-accent)] transition-opacity duration-150 hover:opacity-80"
              >
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6 3 20 12 6 21 6 3" />
                </svg>
                试玩
              </a>
              <WorkQrButton
                v-else-if="work.miniprogram"
                :miniprogram="work.miniprogram"
                label="扫码体验"
                variant="text"
              />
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
        </div>
      </article>
    </div>

    <!-- Empty State -->
    <div
      v-else
      class="rounded-2xl border border-dashed border-[var(--u-line-strong)] py-16 text-center"
    >
      <p class="text-sm text-[var(--u-text-2)]">当前筛选条件下暂无匹配作品</p>
      <button
        type="button"
        @click="resetFilters"
        class="u-btn-secondary mt-4 h-9 px-4 text-xs"
      >
        重置筛选
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import WorkQrButton from './WorkQrButton.vue'
import type { WorkItem, WorkStatusKey, WorkType } from '@/data/works'
import { WORK_STATUS, WORK_TYPE } from '@/data/works'

const props = defineProps<{
  works: WorkItem[]
  devlogCounts: Record<string, number>
}>()

const typeMap = WORK_TYPE
const statusMap = WORK_STATUS

const selectedType = ref<'all' | WorkType>('all')
const selectedStatus = ref<'all' | WorkStatusKey>('all')
const playableOnly = ref(false)

const typeTabs = computed(() => [
  { value: 'all' as const, label: '全部', count: props.works.length },
  {
    value: 'game' as const,
    label: '独立游戏',
    count: props.works.filter((w) => w.type === 'game').length
  },
  {
    value: 'app' as const,
    label: 'App',
    count: props.works.filter((w) => w.type === 'app').length
  },
  {
    value: 'miniprogram' as const,
    label: '小程序',
    count: props.works.filter((w) => w.type === 'miniprogram').length
  }
])

const hasActiveFilter = computed(
  () => selectedType.value !== 'all' || selectedStatus.value !== 'all' || playableOnly.value
)

const filteredWorks = computed(() => {
  return props.works.filter((work) => {
    if (selectedType.value !== 'all' && work.type !== selectedType.value) return false
    if (selectedStatus.value !== 'all' && work.status !== selectedStatus.value) return false
    if (playableOnly.value && !work.playable) return false
    return true
  })
})

function resetFilters() {
  selectedType.value = 'all'
  selectedStatus.value = 'all'
  playableOnly.value = false
}

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const typeParam = params.get('type') as WorkType | null
  if (typeParam && ['game', 'app', 'miniprogram'].includes(typeParam)) {
    selectedType.value = typeParam
  }
})
</script>
