const mainServer = "https://dummyjson.com/products";
export function getProducts(limit = 15, skip = 0) {
  return $fetch(mainServer, {
    query: { limit, skip },
  });
}
export function getProduct(id) {
  return $fetch(`${mainServer}/${id}`);
}
export function getCatagouries() {
  return $fetch(`${mainServer}/categories`);
}
export function getCatagoury(slug, limit = 20, skip = 0) {
  return $fetch(`${mainServer}/category/${slug}`, {
    query: { limit, skip },
  });
}
export function searchProduct(search) {
  return $fetch(`${mainServer}/categories/${search}`);
}
