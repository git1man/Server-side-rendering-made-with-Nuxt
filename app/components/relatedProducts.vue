<template>
    <div>
        <h1>this is the realated products</h1>
    </div>
</template>

<script setup>
const props=defineProps({
    category:{type:String,required:true},
    productId:{type:Number,required:true}
})
const isMounted=ref(false)
const store=useCategoriesStore();
const route=useRoute()
const {total}=storeToRefs(store)
const limit=6

</script>
<style scoped>

</style>