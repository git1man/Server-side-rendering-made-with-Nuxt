<template>
  <section v-if="items.length || page > 0" class="max-w-7xl mx-auto py-8">
    <h2 class="text-xl font-semibold text-gray-900 mb-4">Related Products</h2>

    <div class="flex items-center gap-3">
      <!-- Previous -->
      <button
        type="button"
        aria-label="Previous products"
        class="shrink-0 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow hover:bg-gray-50 transition disabled:cursor-not-allowed cursor-pointer disabled:opacity-40 disabled:hover:bg-white"
        :disabled="!hasPrev || pending"
        @click="go(-1)"
      >
        <svg
          class="h-5 w-5 text-gray-700"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M12.78 15.28a.75.75 0 0 1-1.06 0l-5-5a.75.75 0 0 1 0-1.06l5-5a.75.75 0 1 1 1.06 1.06L8.31 9.75l4.47 4.47a.75.75 0 0 1 0 1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>

      <!-- Products -->
      <div
        class="flex-1 min-w-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 transition-opacity duration-200"
        :class="{ 'opacity-50': pending }"
      >
        <div
          v-for="product in items"
          :key="product.id"
          class="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200"
        >
          <NuxtLink :to="`/product/${product.id}`">
            <div class="group/card">
              <div
                class="group/image aspect-square bg-gray-100 overflow-hidden relative"
              >
                <!-- Main image -->
                <img
                  :src="product.thumbnail"
                  :alt="product.title"
                  class="w-full h-full object-cover transition-all duration-200 group-hover/image:scale-105"
                  :class="{
                    'group-hover/image:opacity-0': product.images.length > 1,
                  }"
                />

                <!-- Hover image -->
                <img
                  v-if="product.images.length > 1"
                  :src="product.images[1]"
                  :alt="product.title"
                  class="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-200 group-hover/image:opacity-100 group-hover/image:scale-105"
                />
              </div>
            </div>
          </NuxtLink>

          <div class="p-3">
            <NuxtLink :to="`/product/${product.id}`">
              <h3 class="text-sm font-medium text-gray-900 truncate">
                {{ product.title }}
              </h3>
            </NuxtLink>

            <div class="flex items-center justify-between mt-1">
              <p class="text-base font-semibold text-green-800">
                ${{ product.price }}
              </p>
              <p
                class="rounded-md bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800"
              >
                <span class="text-yellow-400">★</span> {{ product.rating }}
              </p>
            </div>
            <div class="mt-2">
              <button
                v-if="isMounted"
                class="rounded-md px-4 py-2 text-white cursor-pointer"
                :class="
                  cartStore.isInCart(product.id)
                    ? 'bg-red-500 hover:bg-red-400'
                    : 'bg-green-600 hover:bg-green-400'
                "
                @click="
                  cartStore.isInCart(product.id)
                    ? cartStore.removeItemFromCart(product.id)
                    : cartStore.addToCart(product)
                "
              >
                {{
                  cartStore.isInCart(product.id) ? "Remove Item" : "Add To Cart"
                }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Next -->
      <button
        type="button"
        aria-label="Next products"
        class="shrink-0 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow hover:bg-gray-50 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer disabled:hover:bg-white"
        :disabled="!hasNext || pending"
        @click="go(1)"
      >
        <svg
          class="h-5 w-5 text-gray-700"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M7.22 4.72a.75.75 0 0 1 1.06 0l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l4.47-4.47-4.47-4.47a.75.75 0 0 1 0-1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  category: { type: String, required: true },
  productId: { type: Number, default: null },
});

const store = useCategoryStore();
const cartStore = useProductStore();
const limit = 6; // cards per page
const page = ref(0); // zero-based
const isMounted = ref(false);

// fetch every product in the category once (DummyJSON returns all when limit=0)
const { data: related, pending } = await useAsyncData(
  () => `related-${props.category}`,
  async () => (await store.fetchCatagoury(props.category, 0, 0)) ?? [],
  {
    watch: [() => props.category],
  },
);

// all related products, without the one currently being viewed
const filtered = computed(() =>
  (related.value ?? []).filter((p) => p.id !== Number(props.productId)),
);

const totalPages = computed(() => Math.ceil(filtered.value.length / limit));

// the 6 products shown on the current page
const items = computed(() =>
  filtered.value.slice(page.value * limit, (page.value + 1) * limit),
);

const hasPrev = computed(() => page.value > 0);
const hasNext = computed(() => page.value + 1 < totalPages.value);

function go(step) {
  if (step < 0 && !hasPrev.value) return;
  if (step > 0 && !hasNext.value) return;
  page.value += step;
}

// go back to the first page when the viewed product or category changes
watch(
  () => [props.category, props.productId],
  () => {
    page.value = 0;
  },
);

onMounted(() => {
  isMounted.value = true;
});
</script>
<style scoped></style>
