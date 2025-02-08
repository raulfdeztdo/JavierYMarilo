<template>
    <div>
        <!-- Spinner: siempre visible mientras isLoading sea true -->
        <Spinner v-if="isLoading" />

        <!-- Contenido de la página: solo visible cuando isLoading sea false -->
        <div v-else class="min-h-screen-personalized">
            <div class="justify-center hidden p-4 uppercase divide-x md:flex font-forum">
                <a class="px-3 py-2 cursor-pointer" @click="setActiveSection('home')">{{ content.nav.home }}</a>
                <a class="px-3 py-2 cursor-pointer" @click="setActiveSection('program')">{{ content.nav.program }}</a>
                <a class="px-3 py-2 cursor-pointer" @click="setActiveSection('details')">{{ content.nav.details }}</a>
            </div>
            <div class="absolute top-0 right-0 flex items-center p-4 space-x-4">
                <LanguageSwitcher class="hidden md:flex" :currentLanguage="language" @change-language="setLanguage" />
                <label class="z-20 block hamburger md:hidden">
                    <input type="checkbox" v-model="isMenuOpen">
                    <svg :class="{'stroke-white': isMenuOpen, 'stroke-dark-olive': !isMenuOpen}" viewBox="0 0 32 32" class="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
                        <path class="line line-top-bottom" d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"></path>
                        <path class="line" d="M7 16 27 16"></path>
                    </svg>
                </label>
            </div>
            <div>
                <nav class="hidden mt-4 space-x-8 text-black uppercase md:absolute md:top-0 font-forum">
                    <div class="cursor-pointer menu-item" v-for="item in menuItems" :key="item" @click="setActiveSection(item.toLowerCase())">{{ content.nav[item.toLowerCase()] }}</div>
                </nav>
            </div>
            <div v-if="isMenuOpen" @click.self="toggleMenu" class="absolute top-0 left-0 z-10 flex flex-col items-center justify-center w-full h-full uppercase bg-black bg-opacity-70 backdrop-blur-sm font-forum md:hidden">
                <div class="cursor-pointer menu-item" v-for="item in menuItems" :key="item" @click="setActiveSection(item.toLowerCase())">{{ content.nav[item.toLowerCase()] }}</div>
                <LanguageSwitcher class="absolute bottom-0" :currentLanguage="language" @change-language="setLanguage" />
            </div>
            <transition name="fade" mode="out-in">
                <component :is="activeComponent" :key="activeSection" :content="content" />
            </transition>
        </div>
    </div>
</template>

<script>
import { ref, watch, computed, defineAsyncComponent, onMounted } from "vue";
import LanguageSwitcher from "./components/LanguageSwitcher.vue";
import Spinner from "./components/Spinner.vue";

export default {
    components: { LanguageSwitcher, Spinner },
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
                program: "",
                location: ""
            },
            attendance: {
                name: "",
                surname: "",
                ask_attendance: "",
                yes: "",
                no: "",
                bus: "",
                companions: "",
                observations: ""
            },
            details: {
                title: "",
                description: "",
                accomodation: [
                    {
                        name: "",
                        mapUrl: "",
                        webUrl: ""
                    },
                    {
                        name: "",
                        mapUrl: "",
                        webUrl: ""
                    },
                    {
                        name: "",
                        mapUrl: "",
                        webUrl: ""
                    }
                ],
                giftText: "",
                bankDetails: ""
            },
            program: {
                timeline: []
            }
        });
        const isMenuOpen = ref(false);
        const menuItems = ref(["home", "program", "details"]);
        const activeSection = ref("home");
        const isLoading = ref(true);

        const setLanguage = (lang) => {
            language.value = lang;
        };

        const toggleMenu = () => {
            isMenuOpen.value = !isMenuOpen.value;
        };

        const setActiveSection = (section) => {
            activeSection.value = section;
            isMenuOpen.value = false;
        };

        const activeComponent = computed(() => {
            switch (activeSection.value) {
                case "home":
                    return defineAsyncComponent(() => import("./components/HomeSection.vue").catch(error => {
                        console.error("Error loading HomeSection:", error);
                        return import("./components/HomeSection.vue");
                    }));
                case "program":
                    return defineAsyncComponent(() => import("./components/ProgramSection.vue").catch(error => {
                        console.error("Error loading ProgramSection:", error);
                        return import("./components/HomeSection.vue");
                    }));
                case "details":
                    return defineAsyncComponent(() => import("./components/DetailsSection.vue").catch(error => {
                        console.error("Error loading DetailsSection:", error);
                        return import("./components/HomeSection.vue");
                    }));
                default:
                    return defineAsyncComponent(() => import("./components/HomeSection.vue"));
            }
        });

        // Simular la carga inicial
        onMounted(async () => {
            try {
                const response = await fetch(`/locales/${language.value}.json`);
                content.value = await response.json();
                menuItems.value = Object.keys(content.value.nav);
            } catch (error) {
                console.error("Error loading content:", error);
            } finally {
                isLoading.value = false; // Desactiva el spinner una vez que todo esté cargado
            }
        });

        watch(language, async (newLang) => {
            isLoading.value = true;
            const response = await fetch(`/locales/${newLang}.json`);
            content.value = await response.json();
            menuItems.value = Object.keys(content.value.nav);
            isLoading.value = false;
        });

        watch(isMenuOpen, (newValue) => {
            if (newValue) {
                document.body.classList.add('no-scroll');
            } else {
                document.body.classList.remove('no-scroll');
            }
        });

        return { language, content, setLanguage, isMenuOpen, toggleMenu, menuItems, activeSection, setActiveSection, activeComponent, isLoading };
    },
};
</script>