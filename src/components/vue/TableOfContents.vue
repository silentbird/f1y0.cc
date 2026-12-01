<template>
  <div v-if="filteredHeadings.length">
    <!-- Mobile Collapsible TOC -->
    <div class="mb-6 rounded-xl border border-[var(--u-line)] bg-[var(--u-card)] p-4 lg:hidden">
      <button
        type="button"
        @click="mobileOpen = !mobileOpen"
        class="flex w-full items-center justify-between text-xs font-medium text-[var(--u-text)]"
      >
        <span>目录（{{ filteredHeadings.length }}）</span>
        <span class="text-[var(--u-text-3)]">{{ mobileOpen ? '收起' : '展开' }}</span>
      </button>
      <nav
        v-show="mobileOpen"
        aria-label="文章目录"
        class="mt-3 space-y-1 border-t border-[var(--u-line)] pt-3"
      >
        <a
          v-for="item in filteredHeadings"
          :key="item.slug"
          :href="`#${item.slug}`"
          @click="mobileOpen = false"
          :style="{ paddingLeft: `${(item.depth - 2) * 12}px` }"
          class="block py-1 text-xs text-[var(--u-text-2)] transition-colors duration-150 hover:text-[var(--u-text)]"
        >
          {{ item.text }}
        </a>
      </nav>
    </div>

    <!-- Desktop Sticky TOC -->
    <aside class="hidden lg:block">
      <div class="sticky top-24 border-l border-[var(--u-line)] pl-5">
        <p class="mb-3 text-xs font-medium text-[var(--u-text-3)]">目录</p>
        <nav aria-label="文章目录" class="space-y-1.5">
          <a
            v-for="item in filteredHeadings"
            :key="item.slug"
            :href="`#${item.slug}`"
            :style="{ paddingLeft: `${(item.depth - 2) * 12}px` }"
            :class="[
              'block py-0.5 text-[13px] leading-snug transition-colors duration-150',
              activeSlug === item.slug
                ? 'font-medium text-[var(--u-accent)]'
                : 'text-[var(--u-text-3)] hover:text-[var(--u-text)]'
            ]"
          >
            {{ item.text }}
          </a>
        </nav>
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

export interface TocHeading {
  depth: number
  slug: string
  text: string
}

const props = defineProps<{
  headings: TocHeading[]
}>()

const filteredHeadings = computed(() =>
  props.headings.filter((h) => h.depth >= 2 && h.depth <= 4)
)

const activeSlug = ref<string>(filteredHeadings.value[0]?.slug || '')
const mobileOpen = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  const elements = filteredHeadings.value
    .map((h) => document.getElementById(h.slug))
    .filter((el): el is HTMLElement => Boolean(el))

  if (!elements.length) return

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) {
        activeSlug.value = visible[0].target.id
      }
    },
    {
      rootMargin: '-88px 0px -65% 0px',
      threshold: 0
    }
  )

  for (const el of elements) {
    observer.observe(el)
  }
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
