<script setup lang="ts">
const { data, status } = await useApiFetch('/api/fetch-resources', {
    lazy: true,
});
</script>
<template>
    <div>
        <div v-if="status !== 'pending'" class="flex flex-col items-start relative gap-5 min-h-screen bg-white">
            <TheHeader :data="(data as TopMenu[]).menu" />
            <ToastList />
            <main>
                <slot />
            </main>
            <TheFooter />
        </div>
        <div v-else>Loading...</div>
    </div>
</template>
