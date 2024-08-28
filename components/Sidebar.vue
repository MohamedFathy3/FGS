<script lang="ts" setup>
defineProps({
    open: {
        type: Boolean,
        default: false,
    },
});
const emit = defineEmits(['toggleSidebar']);
const menuItems = ref([
    'Overview',
    { name: 'Overview', path: '/dashboard/', icon: 'solar:monitor-linear', subMenus: [], permission: [] },
    'Website Options',
    {
        name: 'Sections',
        path: '/dashboard/website-data/sections',
        icon: 'solar:server-outline',
        subMenus: [],
        permission: ['list-section'],
    },
    {
        name: 'Menus',
        path: '/dashboard/website-data/menus',
        icon: 'solar:hamburger-menu-outline',
        subMenus: [],
        permission: ['list-menu'],
    },
    {
        name: 'Services',
        path: '/dashboard/website-data/services',
        icon: 'solar:star-circle-linear',
        subMenus: [],
        permission: ['list-service'],
    },
    {
        name: 'Contact Messages',
        path: '/dashboard/website-data/messages',
        icon: 'solar:chat-line-line-duotone',
        subMenus: [],
        permission: ['list-message'],
    },
    {
        name: 'Offices',
        path: '/dashboard/website-data/offices',
        icon: 'solar:widget-outline',
        subMenus: [],
        permission: ['list-office'],
    },
    'Admin & Settings',
    {
        name: 'Admins',
        path: '/dashboard/admins-area/admins',
        icon: 'solar:shield-user-linear',
        permission: ['list-admin'],
        subMenus: [],
    },
    {
        name: 'Settings',
        path: '/dashboard/settings/update',
        icon: 'solar:settings-outline',
        subMenus: [],
        permission: ['page-setting'],
    },
    {
        name: 'Email Templates',
        path: '/dashboard/settings/email-templates',
        icon: 'solar:letter-linear',
        subMenus: [],
        permission: ['list-email-template'],
    },
]);

const route = useRoute();

const activeMenuItem = ref(route.fullPath);

function toggleSubMenuOpen(path: string) {
    activeMenuItem.value = path;
}
</script>

<template>
    <div class="text-white/75 p-5 flex flex-col gap-8">
        <div :class="[open ? 'flex items-center justify-between gap-5' : 'px-4']">
            <div :class="['flex items-center gap-3 place-content-center']">
                <Icon v-if="open" class="size-7" name="solar:share-circle-bold-duotone" />
                <div v-if="open" class="text-base">
                    <span class="text-white">FGS <span class="font-extralight opacity-75">Dashboard</span></span>
                </div>
            </div>
            <Icon v-if="!open" class="size-5 mx-auto cursor-pointer" name="solar:round-alt-arrow-right-linear" @click="emit('toggleSidebar')" />
            <Icon v-if="open" class="size-5 cursor-pointer hover:text-white" name="solar:round-alt-arrow-left-linear" @click="emit('toggleSidebar')" />
        </div>
        <div class="relative pr-2 scrollbar-w-2 scrollbar-track-rounded-full scrollbar-thumb-rounded-full scrollbar scrollbar-thumb-white/25 overflow-y-hidden hover:overflow-y-auto">
            <ul class="flex flex-col gap-2 font-normal text-sm mb-12">
                <template v-for="(item, i) in menuItems" :key="i">
                    <template v-if="typeof item === 'string'">
                        <li v-if="open" class="text-xs first:mt-0 mt-5 opacity-75">{{ item }}</li>
                        <li v-else class="first:mt-0 mt-5 opacity-75 text-center">...</li>
                    </template>
                    <template v-else>
                        <li v-if="useCheckPermission(item.permission as string[])" class="relative">
                            <NuxtLink
                                :class="[
                                    open ? 'px-6 rounded-full' : 'px-4 rounded-xl',
                                    route.fullPath === item.path ? 'bg-white text-slate-700' : 'hover:bg-white/10 hover:text-white',
                                    'relative group py-2 flex items-center justify-between gap-3 w-full cursor-pointer',
                                ]"
                                :to="item.subMenus.length > 0 ? '' : item.path"
                                @click="toggleSubMenuOpen(item.path)"
                            >
                                <div class="items-center flex gap-2">
                                    <Icon :name="item.icon" class="size-5 opacity-75" />
                                    <div v-if="open">{{ item.name }}</div>
                                </div>
                                <Icon
                                    v-if="item.subMenus.length > 0 && open"
                                    :class="[activeMenuItem === item.path || item.subMenus.some((m) => m.path === activeMenuItem) ? 'rotate-90' : '', 'size-4 ease-in-out duration-300 opacity-75']"
                                    name="solar:alt-arrow-down-line-duotone"
                                />
                                <div v-if="!open" class="amj__tooltip-content">
                                    <span class="amj__tooltip-text">{{ item.name }}</span>
                                </div>
                            </NuxtLink>
                            <TransitionExpand>
                                <template v-if="activeMenuItem === item.path || item.subMenus.some((m) => m.path === activeMenuItem)">
                                    <ul v-if="item.subMenus.length > 0" class="bg-white/10 rounded-xl p-2 flex flex-col gap-2 mt-2">
                                        <template v-for="(subItem, s) in item.subMenus" :key="s">
                                            <li v-if="useCheckPermission(subItem.permission as string[])" class="relative">
                                                <NuxtLink
                                                    :class="[
                                                        open ? 'px-4 rounded-full' : 'px-2 rounded-xl',
                                                        route.fullPath === subItem.path ? 'bg-white text-slate-700' : 'hover:bg-white/10 hover:text-white',
                                                        'relative group py-2 flex items-center justify-between gap-3 w-full',
                                                    ]"
                                                    :to="subItem.path"
                                                >
                                                    <div class="items-center flex gap-2">
                                                        <Icon :name="subItem.icon" class="size-5 opacity-75" />
                                                        <div v-if="open">{{ subItem.name }}</div>
                                                    </div>
                                                    <Icon v-if="subItem.subMenus.length > 0 && open" class="size-4 opacity-75" name="solar:alt-arrow-down-line-duotone" />
                                                    <div v-if="!open" class="amj__tooltip-content">
                                                        <span class="amj__tooltip-text">{{ subItem.name }}</span>
                                                    </div>
                                                </NuxtLink>
                                            </li>
                                        </template>
                                    </ul>
                                </template>
                            </TransitionExpand>
                        </li>
                    </template>
                </template>
            </ul>
        </div>
    </div>
</template>
