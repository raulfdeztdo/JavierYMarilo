<!-- filepath: /Users/raulfdez/Desktop/JavierYMarilo/src/App.vue -->
<template>
    <div class="relative min-h-screen">
        <div class="absolute top-0 right-0 flex items-center p-4 space-x-4">
            <LanguageSwitcher :currentLanguage="language" @change-language="setLanguage" />
            <button @click="toggleMenu" class="block md:hidden">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
            </button>
        </div>
        <div>
            <nav class="hidden mt-4 space-x-8 text-black uppercase md:absolute md:top-0 font-forum">
                <div class="menu-item" v-for="item in menuItems" :key="item">{{ item }}</div>
            </nav>
        </div>
        <div class="flex flex-col items-center justify-center min-h-screen p-6 mx-auto">
            <div v-if="isMenuOpen" class="absolute top-0 left-0 flex flex-col items-center justify-center w-full h-full bg-black bg-opacity-50 md:hidden">
                <div class="menu-item" v-for="item in menuItems" :key="item">{{ item }}</div>
            </div>
            <h1 class="text-2xl font-bold text-center md:text-5xl text-olive font-aniyah">{{ content.title }}</h1>
            <p class="mt-12 text-xl text-center uppercase md:text-2xl font-forum">{{ content.description }}</p>
            <div class="grid items-center max-w-lg grid-cols-3 mt-12 text-xl text-center uppercase align-middle md:text-2xl font-forum">
                <p class="pr-8 border-r-2" v-html="content.location.title"></p>
                <p class="px-8 border-r-2" v-html="content.datetime.date"></p>
                <p v-html="content.location.city"></p>
            </div>
            <p class="mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.datetime.text_1"></p>
        </div>
    </div>
</template>

<style scoped>
.menu-item {
    font-size: 1.5rem;
    color: white;
    margin: 1rem 0;
    opacity: 0;
    animation: fadeIn 0.5s forwards;
}
@keyframes fadeIn {
    to {
        opacity: 1;
    }
}
</style>

<script>
import { ref, watchEffect } from "vue";
import LanguageSwitcher from "./components/LanguageSwitcher.vue";

export default {
    components: { LanguageSwitcher },
    setup() {
        const language = ref("es");
        const content = ref({});
        const isMenuOpen = ref(false);
        const menuItems = ref(["Inicio", "Sobre Nosotros", "Servicios", "Contacto"]);

        const setLanguage = (lang) => {
            language.value = lang;
        };

        const toggleMenu = () => {
            isMenuOpen.value = !isMenuOpen.value;
        };

        watchEffect(async () => {
            const response = await fetch(`/locales/${language.value}.json`);
            content.value = await response.json();
        });

        return { language, content, setLanguage, isMenuOpen, toggleMenu, menuItems };
    },
};
</script>