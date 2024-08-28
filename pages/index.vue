<script setup lang="ts">
definePageMeta({
    layout: false,
});

const { data, status, error } = await useApiFetch('/api/fetch-resources', {
    lazy: true,
});

console.log(data.value, error.value);
const sticky = ref(false);
// Scroll event handler
const handleScroll = () => {
    sticky.value = window.scrollY >= 27;
};

// Set up scroll event listener
onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    // Initialize sticky value based on initial scroll position
    handleScroll();
});

// Clean up scroll event listener
onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});

const isEven = computed(() => (index: number) => index % 2 === 0);

const selectedWhatYouGetIndex = ref(0);
const toggleWhatYouGetIndex = (index: number) => {
    selectedWhatYouGetIndex.value = index;
};

const selectedCustomsClearance = ref(0);
const toggleCustomsClearance = (index: number) => {
    selectedCustomsClearance.value = index;
};
const message = ref({
    name: null,
    email: null,
    phone: null,
    address: null,
    subject: null,
    message: null,
});

const resetMessage = () => {
    message.value = {
        name: null,
        email: null,
        phone: null,
        address: null,
        subject: null,
        message: null,
    };
};

const sendingMessage = ref(false);
const sendMessage = async () => {
    sendingMessage.value = true;
    const { data, error } = await useApiFetch('/api/contact-us-public', {
        method: 'POST',
        body: message.value,
    });

    if (data.value) {
        resetMessage();
        sendingMessage.value = false;
        useToast({ title: 'Success', message: 'Your Message has been sent successfully', type: 'success', duration: 5000 });
    }
    if (error.value) {
        sendingMessage.value = false;
        useToast({ title: 'Error', message: error.value.message, type: 'error', duration: 5000 });
    }
};
</script>

<template>
    <div>
        <div v-if="status !== 'pending'" class="relative flex flex-col items-start min-h-screen bg-white">
            <ToastList />
            <TheHeader :sticky="sticky" :class="[sticky ? 'fixed bg-white shadow-xl' : 'absolute', 'w-full p-3  z-50 ease-in-out duration-300']" :data="(data as IndexApi).menu as TopMenu[]" />
            <template v-if="data && (data as IndexApi).sections.length > 0">
                <template v-if="((data as IndexApi).sections as Section[]).some((s) => s.slug === 'intro')">
                    <section
                        id="intro"
                        :style="{ backgroundImage: `url(${((data as IndexApi).sections as Section[]).find((s) => s.slug === 'intro')?.backgroundUrl})` }"
                        class="relative bg-contain bg-no-repeat bg-center min-h-screen w-full place-content-center items-center flex flex-col"
                    >
                        <div class="absolute inset-0 bg-gradient-to-r from-slate-700/90 to-slate-700/75" />
                        <div class="z-10 text-center text-white max-w-xl">
                            <div class="font-medium leading-tight text-sm tracking-[0.5rem]">{{ ((data as IndexApi).sections as Section[]).find((s) => s.slug === 'intro')?.subTitle }}</div>
                            <div class="text-5xl font-extralight mt-3">{{ ((data as IndexApi).sections as Section[]).find((s) => s.slug === 'intro')?.description }}</div>
                        </div>
                    </section>
                </template>
                <template v-if="((data as IndexApi).sections as Section[]).some((s) => s.slug === 'what-you-get')">
                    <section id="what-you-get" class="pb-8 pt-24 grid lg:grid-cols-12 items-center max-w-7xl w-full mx-auto px-6 gap-8">
                        <div class="lg:col-span-6 flex flex-col gap-5">
                            <div class="text-3xl capitalize" v-html="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'what-you-get')?.title"></div>
                            <div>
                                <ul class="capitalize flex items-center whitespace-nowrap gap-5 text-lg">
                                    <template v-for="(heading, index) in ((data as IndexApi).sections as Section[]).find((s) => s.slug === 'what-you-get')?.children" :key="heading.id">
                                        <li
                                            @click="toggleWhatYouGetIndex(index)"
                                            class="pb-2 border-b-[3px]"
                                            :class="[selectedWhatYouGetIndex === index ? 'border-green-500' : 'border-transparent opacity-60 hover:border-green-500', 'ease-in-out duration-300 cursor-pointer']"
                                        >
                                            {{ heading.title }}
                                        </li>
                                    </template>
                                </ul>
                                <div class="mt-8 rich-text" v-html="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'what-you-get')?.children[selectedWhatYouGetIndex]?.description" />
                            </div>
                        </div>
                        <div class="lg:col-span-6">
                            <NuxtImg class="w-full object-contain" :src="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'what-you-get')?.imageUrl" />
                        </div>
                    </section>
                </template>
                <template v-if="((data as IndexApi).services as Service[]).length > 0">
                    <section id="freight-options" class="bg-slate-100 w-full pb-8 pt-24">
                        <div class="max-w-7xl mx-auto px-6">
                            <div class="text-3xl text-center capitalize">Freight Options</div>
                            <div class="mt-12">
                                <ul class="grid lg:grid-cols-3 bg-white">
                                    <template v-for="(service, index) in (data as IndexApi).services as Service[]" :key="service.id">
                                        <li class="flex flex-col gap-5 h-full">
                                            <div :class="{ 'order-last': isEven(index), 'order-first': !isEven(index) }" class="relative h-64 bg-slate-700 w-full overflow-hidden">
                                                <NuxtImg class="object-cover object-center h-64 w-full" :src="service.imageUrl" :alt="service.name" :title="service.name" />
                                                <div :class="isEven(index) ? '-top-3' : '-bottom-3'" class="size-6 bg-white right-[50%] absolute rotate-45" />
                                            </div>
                                            <div class="p-5 grow">
                                                <div class="text-xl">{{ service.name }}</div>
                                                <div class="mt-3 font-light" v-html="service.description" />
                                            </div>
                                        </li>
                                    </template>
                                </ul>
                            </div>
                        </div>
                    </section>
                </template>
                <template v-if="((data as IndexApi).sections as Section[]).some((s) => s.slug === 'our-services')">
                    <section
                        class="relative bg-cover bg-no-repeat bg-fixed bg-center min-h-[35rem] w-full place-content-center items-center flex flex-col"
                        id="our-services"
                        :style="{ backgroundImage: `url(${((data as IndexApi).sections as Section[]).find((s) => s.slug === 'our-services')?.backgroundUrl})` }"
                    >
                        <div class="absolute inset-0 bg-gradient-to-r from-slate-700/95 to-slate-700/85" />
                        <div class="max-w-4xl mx-auto px-6 z-10 text-white">
                            <div class="text-3xl text-center capitalize pt-8 border-t-2 border-white/75">{{ ((data as IndexApi).sections as Section[]).find((s) => s.slug === 'our-services')?.title }}</div>
                            <div class="mt-12 max-w-xl mx-auto text-lg">
                                <div class="mt-3 text-center tracking-widest" v-html="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'our-services')?.description" />
                            </div>
                        </div>
                    </section>
                </template>
                <template v-if="((data as IndexApi).sections as Section[]).some((s) => s.slug === 'customs-clearance')">
                    <section id="customs-clearance" class="pb-8 pt-24 grid lg:grid-cols-12 items-center max-w-7xl w-full mx-auto px-6 gap-8">
                        <div class="lg:col-span-6 flex flex-col gap-5">
                            <div class="text-3xl capitalize" v-html="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'customs-clearance')?.title"></div>
                            <div>
                                <ul class="capitalize flex items-center whitespace-nowrap gap-5 text-lg">
                                    <template v-for="(heading, index) in ((data as IndexApi).sections as Section[]).find((s) => s.slug === 'customs-clearance')?.children" :key="heading.id">
                                        <li
                                            @click="toggleCustomsClearance(index)"
                                            class="pb-2 border-b-[3px]"
                                            :class="[selectedCustomsClearance === index ? 'border-green-500' : 'border-transparent opacity-60 hover:border-green-500', 'ease-in-out duration-300 cursor-pointer']"
                                        >
                                            {{ heading.title }}
                                        </li>
                                    </template>
                                </ul>
                                <div class="mt-8 rich-text" v-html="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'customs-clearance')?.children[selectedCustomsClearance]?.description" />
                            </div>
                        </div>
                        <div class="lg:col-span-6">
                            <NuxtImg class="w-full object-contain" :src="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'customs-clearance')?.imageUrl" />
                        </div>
                    </section>
                </template>
                <template v-if="((data as IndexApi).sections as Section[]).some((s) => s.slug === 'we-adapt-to-your-demands')">
                    <section id="we-adapt-to-your-demands" class="bg-slate-100 pb-8 pt-24 w-full px-6 gap-8">
                        <div class="flex flex-col gap-5 max-w-7xl mx-auto">
                            <div class="text-3xl capitalize text-center" v-html="((data as IndexApi).sections as Section[]).find((s) => s.slug === 'we-adapt-to-your-demands')?.title"></div>
                            <div class="mt-8 grid lg:grid-cols-3 max-w-5xl mx-auto lg:divide-x divide-slate-200">
                                <template v-for="section in ((data as IndexApi).sections as Section[]).find((s) => s.slug === 'we-adapt-to-your-demands')?.children">
                                    <div class="p-5 h-full bg-white">
                                        <div class="text-xl pb-5 border-b border-slate-200">{{ section.title }}</div>
                                        <div class="mt-5 font-light" v-html="section.description" />
                                    </div>
                                </template>
                            </div>
                        </div>
                    </section>
                </template>
                <section id="contact" class="w-full pb-8 pt-24">
                    <div class="grid lg:grid-cols-12 gap-8 max-w-7xl mx-auto px-6">
                        <div class="lg:col-span-6">
                            <div class="text-3xl capitalize text-center">Contact us</div>
                            <form @submit.prevent="sendMessage" class="mt-5 grid lg:grid-cols-12 gap-5 font-light">
                                <input
                                    v-model="message.name"
                                    required
                                    placeholder="Full Name"
                                    class="placeholder:text-slate-400 lg:col-span-6 transition-colors p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:ring-0 focus:border-black"
                                />
                                <input
                                    v-model="message.email"
                                    required
                                    placeholder="Email Address"
                                    type="email"
                                    class="placeholder:text-slate-400 lg:col-span-6 transition-colors p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:ring-0 focus:border-black"
                                />
                                <input
                                    v-model="message.phone"
                                    placeholder="Phone Number/Cell Number"
                                    class="placeholder:text-slate-400 lg:col-span-6 transition-colors p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:ring-0 focus:border-black"
                                />
                                <input
                                    v-model="message.address"
                                    placeholder="Your Address"
                                    class="placeholder:text-slate-400 lg:col-span-6 transition-colors p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:ring-0 focus:border-black"
                                />
                                <input v-model="message.subject" placeholder="Subject" class="placeholder:text-slate-400 lg:col-span-12 transition-colors p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:ring-0 focus:border-black" />
                                <textarea
                                    v-model="message.message"
                                    rows="5"
                                    required
                                    placeholder="Your Message"
                                    class="placeholder:text-slate-400 lg:col-span-12 transition-colors p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:ring-0 focus:border-black"
                                />
                                <div class="lg:col-span-12 flex place-content-center mt-5">
                                    <button type="submit" :disabled="sendingMessage" class="bg-black rounded-full text-white px-12 py-4 font-light hover:bg-primary transition-colors">Send Message</button>
                                </div>
                            </form>
                        </div>
                        <div class="lg:col-span-6">
                            <NuxtImg class="h-full w-full rounded-2xl object-cover" src="./images/contactus3.png" alt="contact-us" title="Contact us" />
                        </div>
                    </div>
                </section>
                <template v-if="((data as IndexApi).offices as Office[]).length > 0">
                    <section id="offices" class="bg-slate-100 w-full pb-8 pt-24">
                        <div class="max-w-5xl mx-auto px-6">
                            <div class="text-3xl capitalize">Keep in touch</div>
                            <div class="mt-12">
                                <ul class="grid lg:grid-cols-3 gap-5">
                                    <template v-for="office in (data as IndexApi).offices as Office[]" :key="office.id">
                                        <li class="flex flex-col h-full border border-slate-200 bg-white">
                                            <div class="relative h-44 bg-slate-700 w-full overflow-hidden">
                                                <NuxtImg class="h-44 w-full object-cover object-center" :src="office.imageUrl" :alt="office.title" :title="office.title" />
                                                <div class="size-6 bg-white right-[50%] -bottom-3 absolute rotate-45" />
                                            </div>
                                            <div class="p-5 grow">
                                                <div class="text-xl">{{ office.title }}</div>
                                                <div class="mt-3 font-light" v-html="office.address" />
                                                <div class="mt-3 font-light" v-html="office.phone" />
                                            </div>
                                        </li>
                                    </template>
                                </ul>
                            </div>
                        </div>
                    </section>
                </template>
            </template>
            <TheFooter />
        </div>
        <div v-else>Loading...</div>
    </div>
</template>
