<script setup lang="ts">
defineProps<{
    data: TopMenu[];
    sticky: boolean;
}>();
</script>

<template>
    <div>
        <div class="max-w-7xl mx-auto px-6 flex items-center justify-between gap-5">
            <div>
                <ApplicationLogo :sticky="sticky" />
            </div>
            <div>
                <ul class="flex items-center gap-8 font-normal" :class="!sticky && 'text-white'">
                    <li v-for="item in data" :key="item.id">
                        <NuxtLink :href="item.link" class="hover:text-green-400 transition-colors">
                            {{ item.name }}
                        </NuxtLink>
                    </li>
                </ul>
            </div>
            <div :class="[!sticky && 'text-white', 'font-normal']">
                {{ useSettingValue('app_email') }}
            </div>
        </div>
    </div>
</template>
