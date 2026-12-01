<template>
  <div>
    <!-- Clean Search & Filter Bar -->
    <div class="mb-8 space-y-4 border-b border-[var(--u-line)] pb-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div class="relative flex-1">
          <svg
            class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--u-text-3)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref="searchInput"
            v-model="query"
            type="search"
            placeholder="搜索文章、标签或作品"
            class="h-10 w-full rounded-[10px] border border-[var(--u-line-strong)] bg-[var(--u-card)] pl-10 pr-14 text-sm text-[var(--u-text)] placeholder-[var(--u-text-3)] transition-colors duration-150 focus:border-[var(--u-accent)] focus:outline-none"
          />
          <button
            v-if="query"
            type="button"
            @click="query = ''"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded px-1.5 py-0.5 text-xs text-[var(--u-text-3)] hover:text-[var(--u-text)]"
          >
            清空
          </button>
          <kbd
            v-else
            class="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--u-line-strong)] bg-[var(--u-raised)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--u-text-3)] sm:inline-block"
          >
            /
          </kbd>
        </div>

        <select
          v-if="workOptions.length"
          v-model="selectedWork"
          aria-label="按关联作品筛选"
          class="h-10 rounded-[10px] border border-[var(--u-line-strong)] bg-[var(--u-card)] px-3 text-xs text-[var(--u-text)] focus:border-[var(--u-accent)] focus:outline-none"
        >
          <option value="all">全部关联作品</option>
          <option v-for="w in workOptions" :key="w.slug" :value="w.slug">
            {{ w.title }}
          </option>
        </select>
      </div>

      <!-- Category Segmented Tabs + Tags -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="inline-flex flex-wrap rounded-[10px] bg-[var(--u-raised)] p-1">
          <button
            type="button"
            @click="selectedCategory = 'all'"
            :class="[
              'rounded-[6px] px-3 py-1 text-xs font-medium transition-colors duration-150',
              selectedCategory === 'all'
                ? 'bg-[var(--u-card)] text-[var(--u-text)] shadow-[var(--u-shadow-sm)]'
                : 'text-[var(--u-text-2)] hover:text-[var(--u-text)]'
            ]"
          >
            全部
            <span class="ml-1 font-mono text-[11px] tabular-nums text-[var(--u-text-3)]">
              {{ posts.length }}
            </span>
          </button>
          <button
            v-for="cat in categories"
            :key="cat.name"
            type="button"
            @click="selectedCategory = cat.name"
            :class="[
              'rounded-[6px] px-3 py-1 text-xs font-medium transition-colors duration-150',
              selectedCategory === cat.name
                ? 'bg-[var(--u-card)] text-[var(--u-text)] shadow-[var(--u-shadow-sm)]'
                : 'text-[var(--u-text-2)] hover:text-[var(--u-text)]'
            ]"
          >
            {{ cat.name }}
            <span class="ml-1 font-mono text-[11px] tabular-nums text-[var(--u-text-3)]">
              {{ cat.count }}
            </span>
          </button>
        </div>

        <button
          v-if="hasActiveFilter"
          type="button"
          @click="resetAll"
          class="text-xs font-medium text-[var(--u-accent)] hover:underline"
        >
          重置筛选
        </button>
      </div>

      <!-- Quiet Tags Line -->
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
        <span class="text-[var(--u-text-3)]">标签</span>
        <button
          v-for="tag in tags"
          :key="tag"
          type="button"
          @click="selectedTag = selectedTag === tag ? null : tag"
          :class="[
            'transition-colors duration-150',
            selectedTag === tag
              ? 'font-medium text-[var(--u-accent)] underline underline-offset-4'
              : 'text-[var(--u-text-2)] hover:text-[var(--u-text)]'
          ]"
        >
          #{{ tag }}
        </button>
      </div>
    </div>

    <!-- Editorial Post Rows -->
    <div v-if="filteredPosts.length" class="divide-y divide-[var(--u-line)] border-b border-[var(--u-line)]">
      <article
        v-for="post in filteredPosts"
        :key="post.slug"
        class="group py-6 transition-colors duration-150"
      >
        <div class="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
          <div class="flex shrink-0 items-center gap-3 font-mono text-xs tabular-nums text-[var(--u-text-3)] sm:w-28 sm:flex-col sm:items-start sm:gap-1">
            <time>{{ post.dateLabel }}</time>
            <span>{{ post.readingTime }} min</span>
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2 text-xs text-[var(--u-text-3)]">
              <span>{{ post.category }}</span>
              <template v-if="post.work">
                <span>·</span>
                <a
                  :href="`/works/${post.work.slug}`"
                  class="border-b border-[var(--u-line-strong)] pb-px text-[var(--u-text-2)] transition-colors duration-150 hover:border-[var(--u-accent)] hover:text-[var(--u-accent)]"
                >
                  {{ post.work.title }}
                </a>
              </template>
            </div>

            <h2 class="mt-1.5 text-xl font-medium leading-snug text-[var(--u-text)]">
              <a
                :href="`/blog/${post.slug}`"
                class="transition-colors duration-150 group-hover:text-[var(--u-accent)]"
              >
                {{ post.title }}
              </a>
            </h2>

            <p class="mt-2 text-sm leading-relaxed text-[var(--u-text-2)]">
              {{ post.excerpt }}
            </p>

            <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-3 text-xs text-[var(--u-text-3)]">
                <button
                  v-for="tag in post.tags"
                  :key="tag"
                  type="button"
                  @click="selectedTag = tag"
                  class="transition-colors duration-150 hover:text-[var(--u-text)]"
                >
                  #{{ tag }}
                </button>
              </div>
              <a
                :href="`/blog/${post.slug}`"
                class="text-xs font-medium text-[var(--u-text-2)] transition-colors duration-150 hover:text-[var(--u-accent)]"
              >
                阅读全文 →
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
      <p class="text-sm text-[var(--u-text-2)]">没有找到匹配的文章</p>
      <button
        type="button"
        @click="resetAll"
        class="u-btn-secondary mt-4 h-9 px-4 text-xs"
      >
        显示全部文章
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

export interface SearchablePost {
  slug: string
  title: string
  dateLabel: string
  category: string
  tags: string[]
  excerpt: string
  readingTime: number
  plainText: string
  work?: { slug: string; title: string } | null
}

const props = defineProps<{
  posts: SearchablePost[]
}>()

const query = ref('')
const selectedCategory = ref('all')
const selectedTag = ref<string | null>(null)
const selectedWork = ref('all')
const searchInput = ref<HTMLInputElement | null>(null)

const categories = computed(() => {
  const map = new Map<string, number>()
  for (const p of props.posts) {
    map.set(p.category, (map.get(p.category) || 0) + 1)
  }
  return Array.from(map.entries()).map(([name, count]) => ({ name, count }))
})

const tags = computed(() => {
  const set = new Set<string>()
  for (const p of props.posts) {
    for (const t of p.tags) set.add(t)
  }
  return Array.from(set)
})

const workOptions = computed(() => {
  const map = new Map<string, { slug: string; title: string }>()
  for (const p of props.posts) {
    if (p.work) map.set(p.work.slug, p.work)
  }
  return Array.from(map.values())
})

const hasActiveFilter = computed(
  () =>
    Boolean(query.value.trim()) ||
    selectedCategory.value !== 'all' ||
    selectedTag.value !== null ||
    selectedWork.value !== 'all'
)

const filteredPosts = computed(() => {
  const q = query.value.trim().toLowerCase()
  return props.posts.filter((post) => {
    if (selectedCategory.value !== 'all' && post.category !== selectedCategory.value) return false
    if (selectedTag.value && !post.tags.includes(selectedTag.value)) return false
    if (selectedWork.value !== 'all' && post.work?.slug !== selectedWork.value) return false
    if (!q) return true

    const haystack = [
      post.title,
      post.excerpt,
      post.category,
      post.tags.join(' '),
      post.work?.title || '',
      post.plainText
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

function resetAll() {
  query.value = ''
  selectedCategory.value = 'all'
  selectedTag.value = null
  selectedWork.value = 'all'
}

function onKeydown(e: KeyboardEvent) {
  if (
    e.key === '/' &&
    document.activeElement?.tagName !== 'INPUT' &&
    document.activeElement?.tagName !== 'TEXTAREA'
  ) {
    e.preventDefault()
    searchInput.value?.focus()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  const params = new URLSearchParams(window.location.search)
  const cat = params.get('category')
  const tag = params.get('tag')
  const work = params.get('work') || params.get('game')
  if (cat) selectedCategory.value = cat
  if (tag) selectedTag.value = tag
  if (work) selectedWork.value = work
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>
