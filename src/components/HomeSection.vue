<!-- filepath: /Users/raulfdez/Desktop/JavierYMarilo/src/components/HomeSection.vue -->
<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-48">
        <h1 class="text-2xl font-bold text-center md:text-5xl text-olive font-aniyah" v-html="content.title"></h1>
        <p class="mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.description"></p>
        <div class="grid items-center max-w-lg grid-cols-3 mt-12 text-xl text-center uppercase align-middle md:text-2xl font-forum">
            <p class="pr-8 border-r" v-html="content.location.title"></p>
            <p class="px-8 border-r" v-html="content.datetime.date"></p>
            <p v-html="content.location.city"></p>
        </div>
        <p class="mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.datetime.text_1"></p>
    </div>
</template>

<script>
export default {
    props: {
        content: {
            type: Object,
            required: true
        }
    }
};
</script>