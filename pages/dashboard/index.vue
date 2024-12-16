<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
})

const userStore = useUserStore()
</script>

<template>
  <div class="grid lg:grid-cols-12 gap-5">
    <div class="intro-x lg:col-span-12 text-2xl">
      <span class="font-normal">Hello</span>, {{ userStore.user?.name }}
    </div>
  </div>
</template>
