<template>
  <NuxtImg
    class="h-14 w-full"
    :src="sticky ? useSettingValue('app_logo_light') : useSettingValue('app_logo_dark')"
    :atl="useSettingValue('app_name')"
    :title="useSettingValue('app_name')"
  />
</template>

<script setup lang="ts">
defineProps<{
  sticky: boolean
}>()
</script>
