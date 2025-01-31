<template>
    <div class="min-h-screen-personalized">
        <div class="justify-center hidden p-4 uppercase divide-x md:flex font-forum">
            <a class="px-3 py-2 cursor-pointer" @click="setActiveSection('home')">{{ content.nav.home }}</a>
            <a class="px-3 py-2 cursor-pointer" @click="setActiveSection('details')">{{ content.nav.details }}</a>
            <a class="px-3 py-2 cursor-pointer" @click="setActiveSection('location')">{{ content.nav.location }}</a>
            <a class="px-3 py-2 cursor-pointer" @click="setActiveSection('contact')">{{ content.nav.contact }}</a>
        </div>
        <div class="absolute top-0 right-0 flex items-center p-4 space-x-4">
            <LanguageSwitcher class="hidden md:flex" :currentLanguage="language" @change-language="setLanguage" />
            <button @click="toggleMenu" class="block md:hidden">
                <svg v-if="!isMenuOpen" :class="{'text-white': !isMenuOpen, 'text-white': isMenuOpen}" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
                <svg v-else class="w-6 h-6" fill="none" stroke="white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
        <div>
            <nav class="hidden mt-4 space-x-8 text-black uppercase md:absolute md:top-0 font-forum">
                <div class="cursor-pointer menu-item" v-for="item in menuItems" :key="item" @click="setActiveSection(item.toLowerCase())">{{ content.nav[item.toLowerCase()] }}</div>
            </nav>
        </div>
        <div v-if="isMenuOpen" @click.self="toggleMenu" class="absolute top-0 left-0 flex flex-col items-center justify-center w-full h-full uppercase bg-black bg-opacity-70 backdrop-blur-sm font-forum md:hidden">
            <div class="cursor-pointer menu-item" v-for="item in menuItems" :key="item" @click="setActiveSection(item.toLowerCase())">{{ content.nav[item.toLowerCase()] }}</div>
            <LanguageSwitcher class="absolute bottom-0" :currentLanguage="language" @change-language="setLanguage" />
        </div>
        <transition name="fade" mode="out-in">
            <div>
                <!-- Cargar todos los componentes inicialmente con v-show -->
                <HomeSection v-show="activeSection === 'home'" :content="content" />
                <DetailsSection v-show="activeSection === 'details'" :content="content" />
                <LocationSection v-show="activeSection === 'location'" :content="content" />
                <ContactSection v-show="activeSection === 'contact'" :content="content" />
            </div>
        </transition>
    </div>
</template>

<script>
import { ref, watch, computed } from "vue";
import LanguageSwitcher from "./components/LanguageSwitcher.vue";
import HomeSection from "./components/HomeSection.vue";
import DetailsSection from "./components/DetailsSection.vue";
import LocationSection from "./components/LocationSection.vue";
import ContactSection from "./components/ContactSection.vue";

export default {
    components: { LanguageSwitcher, HomeSection, DetailsSection, LocationSection, ContactSection },
    setup() {
        const language = ref("es");
        const content = ref({
            title: "",
            description: "",
            location: {
                title: "",
                city: ""
            },
            datetime: {
                date: "",
                text_1: ""
            },
            nav: {
                home: "",
                details: "",
                location: "",
                contact: ""
            }
        });
        const isMenuOpen = ref(false);
        const menuItems = ref(["home", "details", "location", "contact"]);
        const activeSection = ref("home");

        const setLanguage = (lang) => {
            language.value = lang;
        };

        const toggleMenu = () => {
            isMenuOpen.value = !isMenuOpen.value;
        };

        const setActiveSection = (section) => {
            activeSection.value = section;
            isMenuOpen.value = false; // Cerrar el menú en móvil después de seleccionar una sección
        };

        watch(language, async (newLang) => {
            const response = await fetch(`/locales/${newLang}.json`);
            content.value = await response.json();
            menuItems.value = Object.keys(content.value.nav);
        }, { immediate: true });

        return { language, content, setLanguage, isMenuOpen, toggleMenu, menuItems, activeSection, setActiveSection };
    },
};
</script>