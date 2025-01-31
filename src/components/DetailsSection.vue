<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-40 md:mt-24">
        <h1 class="text-xl font-bold text-center md:text-3xl text-olive font-aniyah" v-html="content.details.title"></h1>
        <p class="mt-6 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.details.description"></p>
        <div class="grid items-center max-w-lg grid-cols-1 mt-6 text-xl text-center uppercase align-middle md:text-2xl font-forum">
                        <div class="grid grid-cols-3 gap-4">
                <div>{{ content.details.hotel1.name }}</div>
                <div class="flex items-center justify-center">
                    <a :href="content.details.hotel1.mapUrl" target="_blank" class="text-black">
                        <i class="fas fa-map-marker-alt"></i>
                    </a>
                </div>
                <div class="flex items-center justify-center">
                    <a :href="content.details.hotel1.webUrl" target="_blank" class="text-black">
                        <i class="fas fa-link"></i>
                    </a>
                </div>
                <div>{{ content.details.hotel2.name }}</div>
                <div class="flex items-center justify-center">
                    <a :href="content.details.hotel2.mapUrl" target="_blank" class="text-black">
                        <i class="fas fa-map-marker-alt"></i>
                    </a>
                </div>
                <div class="flex items-center justify-center">
                    <a :href="content.details.hotel2.webUrl" target="_blank" class="text-black">
                        <i class="fas fa-link"></i>
                    </a>
                </div>
                <div>{{ content.details.apartment.name }}</div>
                <div class="flex items-center justify-center">
                    <a :href="content.details.apartment.mapUrl" target="_blank" class="text-black">
                        <i class="fas fa-map-marker-alt"></i>
                    </a>
                </div>
                <div class="flex items-center justify-center">
                    <a :href="content.details.apartment.webUrl" target="_blank" class="text-black">
                        <i class="fas fa-link"></i>
                    </a>
                </div>
            </div>
        </div>
        <p class="max-w-2xl mt-6 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.details.giftText"></p>
        <p class="mt-6 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.details.bankDetails"></p>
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