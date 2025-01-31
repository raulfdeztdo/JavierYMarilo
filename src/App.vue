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
                <HomeSection v-show="activeSection === 'home'" :content="content" />
                <DetailsSection v-show="activeSection === 'details'" :content="content" />
                <LocationSection v-show="activeSection === 'location'" :content="content" />
                <ContactSection v-show="activeSection === 'contact'" :content="content" />
            </div>
        </transition>

        <!-- Formulario oculto inicialmente -->
        <form
            v-show="activeSection === 'contact'"
            name="confirmaciones"
            method="POST"
            class="w-full max-w-lg mt-12 uppercase font-forum"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            @submit="handleSubmit"
        >
            <input type="hidden" name="form-name" value="confirmaciones" />
            <input type="hidden" name="bot-field" />
            <div class="flex flex-col mb-4">
                <label for="name" class="mb-2 text-lg font-bold">{{ content.contact.form.name }}</label>
                <input type="text" id="name" name="name" class="px-4 py-2 border rounded" required />
            </div>
            <div class="flex flex-col mb-4">
                <label for="attendance" class="mb-2 text-lg font-bold">{{ content.contact.form.attendance }}</label>
                <div class="flex items-center">
                    <input type="radio" id="yes" name="attendance" value="yes" v-model="attendance" class="mr-2" required />
                    <label for="yes" class="mr-4">{{ content.contact.form.yes }}</label>
                    <input type="radio" id="no" name="attendance" value="no" v-model="attendance" class="mr-2" required />
                    <label for="no">{{ content.contact.form.no }}</label>
                </div>
            </div>
            <div v-if="attendance === 'yes'" class="flex flex-col mb-4">
                <label for="bus" class="mb-2 text-lg font-bold">{{ content.contact.form.bus }}</label>
                <select id="bus" name="bus" class="px-4 py-2 border rounded" required>
                    <option value="yes">{{ content.contact.form.yes }}</option>
                    <option value="no">{{ content.contact.form.no }}</option>
                </select>
            </div>
            <div v-if="attendance === 'yes'" class="flex flex-col mb-4">
                <label for="bus_return" class="mb-2 text-lg font-bold">{{ content.contact.form.bus_return }}</label>
                <select id="bus_return" name="bus_return" class="px-4 py-2 border rounded" required>
                    <option value="yes">{{ content.contact.form.yes }}</option>
                    <option value="no">{{ content.contact.form.no }}</option>
                </select>
            </div>
            <div class="flex flex-col mb-4">
                <button type="submit" class="px-4 py-2 font-bold text-white rounded bg-olive hover:bg-lime-800">{{ content.contact.form.send }}</button>
            </div>
        </form>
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
        const attendance = ref("");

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

        const handleSubmit = async (event) => {
            event.preventDefault();

            const formData = new FormData(event.target);

            try {
                const response = await fetch("/", {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams(formData).toString(),
                });

                if (response.ok) {
                    alert("Formulario enviado correctamente.");
                } else {
                    alert("Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo.");
                }
            } catch (error) {
                console.error(error);
                alert("Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo.");
            }
        };

        watch(language, async (newLang) => {
            const response = await fetch(`/locales/${newLang}.json`);
            content.value = await response.json();
            menuItems.value = Object.keys(content.value.nav);
        }, { immediate: true });

        return { language, content, setLanguage, isMenuOpen, toggleMenu, menuItems, activeSection, setActiveSection, attendance, handleSubmit };
    },
};
</script>