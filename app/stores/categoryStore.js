import { getCatagoury } from "../services/services";
import { defineStore } from "pinia";
export const useCategoryStore = defineStore("category", {
  state: () => (
    "category",
    {
      products: [],
      total: 0,
      loading: false,
      total: 0,
      error: null,
    }
  ),
  actions: {
    async fetchCatagoury(slug, limit = 20, skip = 0) {
      this.loading = true;
      this.error = null;
      try {
        const data = await getCatagoury(slug, limit, skip);
        this.products = data.products;
        this.total = data.total;
        return this.products;
      } catch (err) {
        this.error = err;
        this.products = [];
        this.total = 0;
      } finally {
        this.loading = false;
      }
    },
  },
});
