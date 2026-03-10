<script setup lang="ts">
definePageMeta({
  layout: false
})

const { data, status, error } = await useApiFetch('/api/fetch-resources', {
  lazy: true
})

const sticky = ref(false)
const selectedWhatYouGetIndex = ref(0)
const selectedCustomsClearance = ref(0)
const isMobileMenuOpen = ref(false)

// Message form
const message = ref({
  name: '',
  email: '',
  phone: '',
  address: '',
  subject: '',
  message: ''
})

const sendingMessage = ref(false)

// Computed
const isEven = computed(() => (index: number) => index % 2 === 0)

// Handlers
const handleScroll = () => {
  sticky.value = window.scrollY >= 27
}

const toggleWhatYouGetIndex = (index: number) => {
  selectedWhatYouGetIndex.value = index
}

const toggleCustomsClearance = (index: number) => {
  selectedCustomsClearance.value = index
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const resetMessage = () => {
  message.value = {
    name: '',
    email: '',
    phone: '',
    address: '',
    subject: '',
    message: ''
  }
}

const sendMessage = async () => {
  sendingMessage.value = true
  
  const { data, error } = await useApiFetch('/api/contact-us-public', {
    method: 'POST',
    body: message.value
  })

  if (data.value) {
    resetMessage()
    useToast({ 
      title: 'Success', 
      message: 'Your Message has been sent successfully', 
      type: 'success', 
      duration: 5000 
    })
  }
  
  if (error.value) {
    useToast({ 
      title: 'Error', 
      message: error.value.message, 
      type: 'error', 
      duration: 5000 
    })
  }
  
  sendingMessage.value = false
}

// Lifecycle
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div>
    <!-- Loading State -->
    <div v-if="status === 'pending'" class="min-h-screen flex items-center justify-center">
      <div class="text-center">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4" />
        <p class="text-lg">Loading...</p>
      </div>
    </div>

    <!-- Main Content -->
    <div
      v-else
      class="relative flex flex-col items-start min-h-screen bg-white overflow-x-hidden"
    >
      <ToastList />

      <!-- Header -->
      <TheHeader
        :sticky="sticky"
        :data="(data as IndexApi)?.menu as TopMenu[]"
        :is-mobile-menu-open="isMobileMenuOpen"
        :class="[
          sticky ? 'fixed bg-white shadow-xl' : 'absolute',
          'w-full p-4 z-50 ease-in-out duration-300'
        ]"
        @toggle-mobile-menu="toggleMobileMenu"
      />

      <!-- Dynamic Sections -->
      <template v-if="data && (data as IndexApi)?.sections?.length">
        <!-- Intro Section -->
        <template v-if="(data as IndexApi).sections.some((s: Section) => s.slug === 'intro')">
          <section
            id="intro"
            class="relative bg-cover bg-no-repeat bg-center min-h-[50vh] md:min-h-screen w-full place-content-center items-center flex flex-col px-4"
            :style="{
              backgroundImage: `url(${(data as IndexApi).sections.find((s: Section) => s.slug === 'intro')?.backgroundUrl})`
            }"
          >
            <div class="absolute inset-0 bg-gradient-to-r from-slate-700/90 to-slate-700/75" />
            
            <div class="z-10 text-center text-white max-w-[90%] sm:max-w-xl">
              <div class="font-medium text-xs sm:text-sm tracking-[0.2rem] sm:tracking-[0.5rem]">
                {{ (data as IndexApi).sections.find((s: Section) => s.slug === 'intro')?.subTitle }}
              </div>
              <div class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extralight mt-3">
                {{ (data as IndexApi).sections.find((s: Section) => s.slug === 'intro')?.description }}
              </div>
            </div>
          </section>
        </template>

        <!-- What You Get Section -->
        <template v-if="(data as IndexApi).sections.some((s: Section) => s.slug === 'what-you-get')">
          <section
            id="what-you-get"
            class="py-16 md:py-20 lg:py-24 px-4 sm:px-6 grid lg:grid-cols-12 items-center max-w-7xl mx-auto gap-8"
          >
            <div class="lg:col-span-6 flex flex-col gap-5 order-2 lg:order-1">
              <h2
                class="text-2xl sm:text-3xl capitalize text-center lg:text-left"
                v-html="(data as IndexApi).sections.find((s: Section) => s.slug === 'what-you-get')?.title"
              />

              <!-- Tabs -->
              <div>
                <!-- Mobile Tabs -->
                <div class="lg:hidden overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide">
                  <ul class="inline-flex gap-5 text-sm sm:text-base">
                    <li
                      v-for="(heading, index) in (data as IndexApi).sections.find((s: Section) => s.slug === 'what-you-get')?.children"
                      :key="heading.id"
                      class="pb-2 border-b-[3px] inline-block cursor-pointer transition-colors duration-300"
                      :class="[
                        selectedWhatYouGetIndex === index 
                          ? 'border-green-500' 
                          : 'border-transparent opacity-60 hover:border-green-500'
                      ]"
                      @click="toggleWhatYouGetIndex(index)"
                    >
                      {{ heading.title }}
                    </li>
                  </ul>
                </div>

                <!-- Desktop Tabs -->
                <ul class="hidden lg:flex items-center gap-5 text-lg">
                  <li
                    v-for="(heading, index) in (data as IndexApi).sections.find((s: Section) => s.slug === 'what-you-get')?.children"
                    :key="heading.id"
                    class="pb-2 border-b-[3px] cursor-pointer transition-colors duration-300 whitespace-nowrap"
                    :class="[
                      selectedWhatYouGetIndex === index 
                        ? 'border-green-500' 
                        : 'border-transparent opacity-60 hover:border-green-500'
                    ]"
                    @click="toggleWhatYouGetIndex(index)"
                  >
                    {{ heading.title }}
                  </li>
                </ul>

                <!-- Content -->
                <div
                  class="mt-8 rich-text"
                  v-html="(data as IndexApi).sections
                    .find((s: Section) => s.slug === 'what-you-get')
                    ?.children[selectedWhatYouGetIndex]?.description"
                />
              </div>
            </div>

            <!-- Image -->
            <div class="lg:col-span-6 order-1 lg:order-2">
              <NuxtImg
                class="w-full h-auto object-contain rounded-lg"
                :src="(data as IndexApi).sections.find((s: Section) => s.slug === 'what-you-get')?.imageUrl"
                loading="lazy"
              />
            </div>
          </section>
        </template>

        <!-- Freight Options -->
        <template v-if="(data as IndexApi)?.services?.length">
          <section
            id="freight-options"
            class="bg-slate-100 w-full py-16 md:py-20 lg:py-24"
          >
            <div class="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 class="text-2xl sm:text-3xl text-center capitalize">
                Freight Options
              </h2>

              <div class="mt-12">
                <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white">
                  <li
                    v-for="(service, index) in (data as IndexApi).services as Service[]"
                    :key="service.id"
                    class="flex flex-col gap-5 h-full border-b md:border-b-0 md:border-r last:border-b-0 last:md:border-r-0 border-slate-200"
                  >
                    <!-- Image -->
                    <div
                      class="relative h-48 sm:h-56 md:h-64 bg-slate-700 w-full overflow-hidden"
                      :class="{
                        'order-last': isEven(index),
                        'order-first': !isEven(index)
                      }"
                    >
                      <NuxtImg
                        class="object-cover object-center w-full h-full"
                        :src="service.imageUrl"
                        :alt="service.name"
                        :title="service.name"
                        loading="lazy"
                      />
                      <div
                        class="hidden md:block size-6 bg-white absolute rotate-45"
                        :class="isEven(index) ? '-top-3' : '-bottom-3'"
                        style="right: 50%"
                      />
                    </div>

                    <!-- Content -->
                    <div class="p-5 grow">
                      <h3 class="text-lg sm:text-xl">
                        {{ service.name }}
                      </h3>
                      <div
                        class="mt-3 font-light text-sm sm:text-base"
                        v-html="service.description"
                      />
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </template>

        <!-- Our Services -->
        <template v-if="(data as IndexApi).sections.some((s: Section) => s.slug === 'our-services')">
          <section
            id="our-services"
            class="relative bg-cover bg-no-repeat bg-fixed bg-center min-h-[30rem] md:min-h-[35rem] w-full place-content-center items-center flex flex-col"
            :style="{
              backgroundImage: `url(${(data as IndexApi).sections.find((s: Section) => s.slug === 'our-services')?.backgroundUrl})`
            }"
          >
            <div class="absolute inset-0 bg-gradient-to-r from-slate-700/95 to-slate-700/85" />

            <div class="max-w-4xl mx-auto px-4 sm:px-6 z-10 text-white">
              <h2 class="text-xl sm:text-2xl md:text-3xl text-center capitalize pt-8 border-t-2 border-white/75">
                {{ (data as IndexApi).sections.find((s: Section) => s.slug === 'our-services')?.title }}
              </h2>

              <div class="mt-8 md:mt-12 max-w-xl mx-auto">
                <div
                  class="text-center text-sm sm:text-base md:text-lg tracking-widest"
                  v-html="(data as IndexApi).sections.find((s: Section) => s.slug === 'our-services')?.description"
                />
              </div>
            </div>
          </section>
        </template>

        <!-- Customs Clearance -->
        <template v-if="(data as IndexApi).sections.some((s: Section) => s.slug === 'customs-clearance')">
          <section
            id="customs-clearance"
            class="py-16 md:py-20 lg:py-24 px-4 sm:px-6 grid lg:grid-cols-12 items-center max-w-7xl mx-auto gap-8"
          >
            <div class="lg:col-span-6 flex flex-col gap-5 order-2 lg:order-1">
              <h2
                class="text-2xl sm:text-3xl capitalize text-center lg:text-left"
                v-html="(data as IndexApi).sections.find((s: Section) => s.slug === 'customs-clearance')?.title"
              />

              <!-- Tabs -->
              <div>
                <!-- Mobile Tabs -->
                <div class="lg:hidden overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide">
                  <ul class="inline-flex gap-5 text-sm sm:text-base">
                    <li
                      v-for="(heading, index) in (data as IndexApi).sections.find((s: Section) => s.slug === 'customs-clearance')?.children"
                      :key="heading.id"
                      class="pb-2 border-b-[3px] inline-block cursor-pointer transition-colors duration-300"
                      :class="[
                        selectedCustomsClearance === index 
                          ? 'border-green-500' 
                          : 'border-transparent opacity-60 hover:border-green-500'
                      ]"
                      @click="toggleCustomsClearance(index)"
                    >
                      {{ heading.title }}
                    </li>
                  </ul>
                </div>

                <!-- Desktop Tabs -->
                <ul class="hidden lg:flex items-center gap-5 text-lg">
                  <li
                    v-for="(heading, index) in (data as IndexApi).sections.find((s: Section) => s.slug === 'customs-clearance')?.children"
                    :key="heading.id"
                    class="pb-2 border-b-[3px] cursor-pointer transition-colors duration-300 whitespace-nowrap"
                    :class="[
                      selectedCustomsClearance === index 
                        ? 'border-green-500' 
                        : 'border-transparent opacity-60 hover:border-green-500'
                    ]"
                    @click="toggleCustomsClearance(index)"
                  >
                    {{ heading.title }}
                  </li>
                </ul>

                <!-- Content -->
                <div
                  class="mt-8 rich-text"
                  v-html="(data as IndexApi).sections
                    .find((s: Section) => s.slug === 'customs-clearance')
                    ?.children[selectedCustomsClearance]?.description"
                />
              </div>
            </div>

            <!-- Image -->
            <div class="lg:col-span-6 order-1 lg:order-2">
              <NuxtImg
                class="w-full h-auto object-contain rounded-lg"
                :src="(data as IndexApi).sections.find((s: Section) => s.slug === 'customs-clearance')?.imageUrl"
                loading="lazy"
              />
            </div>
          </section>
        </template>

        <!-- We Adapt to Your Demands -->
        <template v-if="(data as IndexApi).sections.some((s: Section) => s.slug === 'we-adapt-to-your-demands')">
          <section
            id="we-adapt-to-your-demands"
            class="bg-slate-100 py-16 md:py-20 lg:py-24 w-full px-4 sm:px-6"
          >
            <div class="flex flex-col gap-5 max-w-7xl mx-auto">
              <h2
                class="text-2xl sm:text-3xl capitalize text-center"
                v-html="(data as IndexApi).sections.find((s: Section) => s.slug === 'we-adapt-to-your-demands')?.title"
              />

              <div class="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                <div
                  v-for="section in (data as IndexApi).sections.find((s: Section) => s.slug === 'we-adapt-to-your-demands')?.children"
                  :key="section.id"
                  class="p-5 h-full bg-white rounded-lg shadow-sm"
                >
                  <h3 class="text-lg sm:text-xl pb-5 border-b border-slate-200">
                    {{ section.title }}
                  </h3>
                  <div
                    class="mt-5 font-light text-sm sm:text-base"
                    v-html="section.description"
                  />
                </div>
              </div>
            </div>
          </section>
        </template>

        <!-- Contact Section -->
        <section
          id="contact"
          class="w-full py-16 md:py-20 lg:py-24"
        >
          <div class="grid lg:grid-cols-12 gap-8 max-w-7xl mx-auto px-4 sm:px-6">
            <div class="lg:col-span-6">
              <h2 class="text-2xl sm:text-3xl capitalize text-center">
                Contact us
              </h2>

              <form
                class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 font-light"
                @submit.prevent="sendMessage"
              >
                <input
                  v-model="message.name"
                  required
                  placeholder="Full Name"
                  class="col-span-1 placeholder:text-slate-400 p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:outline-none focus:border-black transition-colors"
                >

                <input
                  v-model="message.email"
                  required
                  type="email"
                  placeholder="Email Address"
                  class="col-span-1 placeholder:text-slate-400 p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:outline-none focus:border-black transition-colors"
                >

                <input
                  v-model="message.phone"
                  placeholder="Phone Number"
                  class="col-span-1 placeholder:text-slate-400 p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:outline-none focus:border-black transition-colors"
                >

                <input
                  v-model="message.address"
                  placeholder="Your Address"
                  class="col-span-1 placeholder:text-slate-400 p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:outline-none focus:border-black transition-colors"
                >

                <input
                  v-model="message.subject"
                  placeholder="Subject"
                  class="sm:col-span-2 placeholder:text-slate-400 p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:outline-none focus:border-black transition-colors"
                >

                <textarea
                  v-model="message.message"
                  rows="5"
                  required
                  placeholder="Your Message"
                  class="sm:col-span-2 placeholder:text-slate-400 p-3 border-b-[3px] border-slate-200 border-x-0 border-t-0 focus:outline-none focus:border-black transition-colors resize-none"
                />

                <div class="sm:col-span-2 flex justify-center mt-5">
                  <button
                    type="submit"
                    :disabled="sendingMessage"
                    class="bg-black rounded-full text-white px-12 py-4 font-light hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {{ sendingMessage ? 'Sending...' : 'Send Message' }}
                  </button>
                </div>
              </form>
            </div>

            <div class="lg:col-span-6">
              <NuxtImg
                class="w-full h-full max-h-[500px] rounded-2xl object-cover"
                src="./images/contactus3.png"
                alt="Contact us"
                title="Contact us"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <!-- Offices -->
        <template v-if="(data as IndexApi)?.offices?.length">
          <section
            id="offices"
            class="bg-slate-100 w-full py-16 md:py-20 lg:py-24"
          >
            <div class="max-w-5xl mx-auto px-4 sm:px-6">
              <h2 class="text-2xl sm:text-3xl capitalize text-center">
                Keep in touch
              </h2>

              <div class="mt-12">
                <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <li
                    v-for="office in (data as IndexApi).offices as Office[]"
                    :key="office.id"
                    class="flex flex-col h-full border border-slate-200 bg-white rounded-lg overflow-hidden"
                  >
                    <div class="relative h-40 sm:h-44 bg-slate-700 w-full overflow-hidden">
                      <NuxtImg
                        class="w-full h-full object-cover object-center"
                        :src="office.imageUrl"
                        :alt="office.title"
                        :title="office.title"
                        loading="lazy"
                      />
                      <div class="size-6 bg-white absolute -bottom-3 rotate-45" style="right: 50%" />
                    </div>

                    <div class="p-5 grow">
                      <h3 class="text-lg sm:text-xl">
                        {{ office.title }}
                      </h3>
                      <div
                        class="mt-3 font-light text-sm sm:text-base"
                        v-html="office.address"
                      />
                      <div
                        class="mt-3 font-light text-sm sm:text-base"
                        v-html="office.phone"
                      />
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </template>
      </template>

      <!-- Footer -->
      <TheFooter />
    </div>
  </div>
</template>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

:deep(.rich-text) {
  @apply text-sm sm:text-base;
}

:deep(.rich-text h1) {
  @apply text-xl sm:text-2xl md:text-3xl mb-4;
}

:deep(.rich-text h2) {
  @apply text-lg sm:text-xl md:text-2xl mb-3;
}

:deep(.rich-text h3) {
  @apply text-base sm:text-lg md:text-xl mb-2;
}

:deep(.rich-text p) {
  @apply mb-3;
}

:deep(.rich-text ul),
:deep(.rich-text ol) {
  @apply pl-5 mb-3;
}

:deep(.rich-text li) {
  @apply mb-1;
}

@media (max-width: 640px) {
  button,
  [role="button"],
  input,
  textarea,
  select,
  .cursor-pointer {
    @apply min-h-[44px];
  }
}
</style>