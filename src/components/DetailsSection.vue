<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-36">
        <h1 class="text-xl font-bold text-center md:text-3xl text-olive font-aniyah" v-html="content.details.title"></h1>
        <p class="mt-6 text-xl text-center md:text-2xl font-forum" v-html="content.details.description"></p>
        <h2 class="flex flex-row items-center mt-6 text-xl font-bold text-center md:text-2xl font-forum gap-x-2"><BusFront /> {{ content.details.bus.title }}</h2>
        <div class="grid items-center max-w-lg grid-cols-1 mt-6 text-xl text-center align-middle md:text-2xl font-forum">
            <p v-html="content.details.bus.description"></p>
            <h3 class="mt-6">{{ content.details.bus.out.title }}</h3>
            <p class="flex flex-row items-center justify-center gap-x-2"><Clock />{{ content.details.bus.out.time }}</p>
            <h3 class="hidden mt-6">{{ content.details.bus.return.title }}</h3>
            <p class="flex flex-row items-center justify-center hidden mb-4 gap-x-2"><Clock />{{ content.details.bus.return.time }}</p>
        </div>
        <h2 class="flex flex-row items-center mt-6 text-xl font-bold text-center lex md:text-2xl font-forum gap-x-2"><BedDouble /> {{ content.details.accomodation.title }}</h2>
        <div class="grid items-center max-w-lg grid-cols-1 mt-6 text-xl text-center align-middle md:text-2xl font-forum">
            <p>{{ content.details.accomodation.description }}</p>
            <div v-for="(acco, index) in content.details.accomodation.items" :key="index" class="grid grid-cols-8 gap-4 mt-6 mb-4">
                <div class="col-span-6">{{ acco.name }}</div>
                <div class="flex items-center justify-center">
                    <a :href="acco.mapUrl" target="_blank" class="text-black">
                        <MapPinned class="cursor-pointer" />
                    </a>
                </div>
                <div class="flex items-center justify-center">
                    <a :href="acco.webUrl" target="_blank" class="text-black">
                        <Link class="cursor-pointer" />
                    </a>
                </div>
            </div>
        </div>
        <p class="max-w-2xl mt-6 text-xl text-center md:text-2xl font-forum" v-html="content.details.giftText"></p>
        <p class="flex flex-row items-center justify-center mt-6 text-xl font-bold text-center md:text-2xl font-forum gap-x-2">
            <span v-html="content.details.account"></span>
            <button @click="copyToClipboard(content.details.account, 'account')" class="relative ml-2 text-black">
                <Copy class="ml-2 cursor-pointer" />
                <!-- Tooltip para account -->
                <transition name="fade">
                    <div v-if="activeTooltip === 'account'" class="absolute px-2 py-1 text-sm text-white transform -translate-x-1/2 bg-black rounded -top-8 left-1/2">
                        {{ content.details.copied }}
                    </div>
                </transition>
            </button>
        </p>
        <p class="flex flex-row items-center justify-center mt-6 text-xl font-bold text-center md:text-2xl font-forum gap-x-2">
            <span>Swift: {{ content.details.swift }}</span>
            <button @click="copyToClipboard(content.details.swift, 'swift')" class="relative ml-2 text-black">
                <Copy class="ml-2 cursor-pointer" />
                <!-- Tooltip para swift -->
                <transition name="fade">
                    <div v-if="activeTooltip === 'swift'" class="absolute px-2 py-1 text-sm text-white transform -translate-x-1/2 bg-black rounded -top-8 left-1/2">
                        {{ content.details.copied }}
                    </div>
                </transition>
            </button>
        </p>
    </div>
</template>

<script>
import { MapPinned, Copy, Link, BusFront, BedDouble, Clock } from 'lucide-vue-next';

export default {
    props: {
        content: {
            type: Object,
            required: true
        }
    },
    components: {
        MapPinned,
        Copy,
        Link,
        BusFront,
        BedDouble,
        Clock
    },
    data() {
        return {
            activeTooltip: null // Estado para controlar el tooltip activo
        };
    },
    methods: {
        copyToClipboard(text, tooltipId) {
            // Eliminar espacios del texto
            const textWithoutSpaces = text.replace(/\s+/g, '');
            // Copiar al portapapeles
            navigator.clipboard.writeText(textWithoutSpaces).then(() => {
                // Mostrar el tooltip correspondiente
                this.activeTooltip = tooltipId;
                // Ocultar el tooltip después de 2 segundos
                setTimeout(() => {
                    this.activeTooltip = null;
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar al portapapeles: ', err);
            });
        }
    }
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>