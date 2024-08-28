<script setup lang="ts"></script>

<template>
    <div class="bg-slate-200 py-4 w-full">
        <div class="max-w-7xl mx-auto px-6 flex md:flex-row flex-col items-center justify-between gap-5">
            <div class="text-sm font-light">{{ useSettingValue('copyrights_text') }}</div>
            <ApplicationSocialMediaList />
        </div>
    </div>
</template>

<style scoped></style>
