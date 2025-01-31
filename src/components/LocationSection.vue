<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-48">
        <h1 class="text-xl font-bold text-center md:text-3xl text-olive font-aniyah" v-html="content.locationSection.title"></h1>
        <p class="mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.locationSection.description"></p>
        <div class="grid items-center max-w-lg grid-cols-1 mt-12 text-xl text-center uppercase align-middle md:text-2xl font-forum">
            <p v-html="content.locationSection.busInfo"></p>
            <p v-html="content.locationSection.church"></p>
            <p v-html="content.locationSection.celebration"></p>
        </div>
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