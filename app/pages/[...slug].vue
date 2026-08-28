<script setup lang="ts">
import { Content, fetchOneEntry, isPreviewing } from '@builder.io/sdk-vue'

const route = useRoute()
const config = useRuntimeConfig()
const apiKey = config.public.builderApiKey
const model = 'page'

const { data: content } = await useAsyncData(`builder-${route.path}`, () =>
  fetchOneEntry({
    model,
    apiKey,
    userAttributes: { urlPath: route.path }
  })
)

const canShowContent = computed(() => content.value || isPreviewing(route.path))
</script>

<template>
  <Content v-if="canShowContent" :api-key="apiKey" :model="model" :content="content ?? undefined" />
  <div v-else>Content not Found</div>
</template>
