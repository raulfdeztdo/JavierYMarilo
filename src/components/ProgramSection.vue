<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-40 md:mt-24">
        <h1 class="text-xl font-bold text-center md:text-3xl text-olive font-aniyah" v-html="content.program.title"></h1>
        <p class="mt-6 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.program.description"></p>

        <!-- Timeline Section -->
        <div class="relative w-full max-w-4xl mt-12 font-forum">
            <!-- Vertical Line -->
            <div
                :class="{
                    'left-1/2 transform -translate-x-1/2': !isMobile, // Centrada en escritorio
                    'left-0': isMobile // A la izquierda en móviles
                }"
                class="absolute w-px h-full bg-olive"
            ></div>

            <!-- Timeline Events -->
            <div v-if="content.program.timeline && content.program.timeline.length > 0">
                <div
                    v-for="(event, index) in content.program.timeline"
                    :key="index"
                    class="relative mb-8"
                    @mouseenter="!isMobile && (hoveredEvent = index)"
                    @mouseleave="!isMobile && (hoveredEvent = null)"
                    :ref="`event-${index}`"
                >
                    <!-- Highlighted Line Section -->
                    <div
                        v-if="(isMobile && activeEvent === index) || (!isMobile && hoveredEvent === index)"
                        class="absolute w-1 h-24 transition-all duration-300 bg-olive"
                        :class="{
                            'left-1/2 transform -translate-x-1/2': !isMobile, // Centrada en escritorio
                            'left-0': isMobile // A la izquierda en móviles
                        }"
                        :style="{
                            top: '50%',
                            transform: isMobile ? 'translateY(-50%)' : 'translate(-50%, -50%)'
                        }"
                    ></div>

                    <!-- Event Content -->
                    <div
                        :class="{
                            'ml-auto': !isMobile && index % 2 === 0, // Alternar en escritorio
                            'mr-auto': !isMobile && index % 2 !== 0, // Alternar en escritorio
                            'ml-0': isMobile, // Todos a la derecha en móviles
                            'w-full md:w-1/2': true, // Ancho completo en móviles, mitad en escritorio
                            'opacity-100': (isMobile && activeEvent === index) || (!isMobile && hoveredEvent === index),
                            'opacity-50': !((isMobile && activeEvent === index) || (!isMobile && hoveredEvent === index)),
                            'scale-105': (isMobile && activeEvent === index) || (!isMobile && hoveredEvent === index)
                        }"
                        class="p-4 transition-all duration-300"
                    >
                        <div class="p-6 bg-white rounded-lg shadow-lg">
                            <img :src="event.image" :alt="event.title" class="object-cover w-full h-48 rounded-lg" />
                            <h3 class="text-xl font-bold">{{ event.title }}</h3>
                            <p class="text-gray-600">{{ event.time }}</p>
                            <p class="text-gray-600">{{ event.location }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Rest of the content -->
        <div class="grid items-center max-w-lg grid-cols-1 mt-6 text-xl text-center uppercase align-middle md:text-2xl font-forum">
            <div class="grid grid-cols-3 gap-4">
                <div>{{ content.program.hotel1.name }}</div>
                <div class="flex items-center justify-center">
                    <a :href="content.program.hotel1.mapUrl" target="_blank" class="text-black">
                        <i class="fas fa-map-marker-alt"></i>
                    </a>
                </div>
                <div class="flex items-center justify-center">
                    <a :href="content.program.hotel1.webUrl" target="_blank" class="text-black">
                        <i class="fas fa-link"></i>
                    </a>
                </div>
                <div>{{ content.program.hotel2.name }}</div>
                <div class="flex items-center justify-center">
                    <a :href="content.program.hotel2.mapUrl" target="_blank" class="text-black">
                        <i class="fas fa-map-marker-alt"></i>
                    </a>
                </div>
                <div class="flex items-center justify-center">
                    <a :href="content.program.hotel2.webUrl" target="_blank" class="text-black">
                        <i class="fas fa-link"></i>
                    </a>
                </div>
                <div>{{ content.program.apartment.name }}</div>
                <div class="flex items-center justify-center">
                    <a :href="content.program.apartment.mapUrl" target="_blank" class="text-black">
                        <i class="fas fa-map-marker-alt"></i>
                    </a>
                </div>
                <div class="flex items-center justify-center">
                    <a :href="content.program.apartment.webUrl" target="_blank" class="text-black">
                        <i class="fas fa-link"></i>
                    </a>
                </div>
            </div>
        </div>
        <p class="max-w-2xl mt-6 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.program.giftText"></p>
        <p class="mt-6 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.program.bankDetails"></p>
    </div>
</template>

<script>
export default {
    props: {
        content: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            hoveredEvent: null, // Índice del evento sobre el que se pasa el ratón (solo escritorio)
            isMobile: false, // Indica si el usuario está en un dispositivo móvil
            activeEvent: 0, // Índice del evento activo en móviles
            lastScrollPosition: 0, // Última posición del scroll
            scrollThreshold: 100 // Umbral de scroll en píxeles
        };
    },
    mounted() {
        this.checkIfMobile();
        if (this.isMobile) {
            window.addEventListener("scroll", this.handleScroll);
        }
        window.addEventListener("resize", this.checkIfMobile); // Actualizar al cambiar el tamaño de la pantalla
    },
    methods: {
        // Verificar si el usuario está en un dispositivo móvil
        checkIfMobile() {
            this.isMobile = window.innerWidth <= 768; // 768px es un breakpoint común para móviles
        },
        // Manejar el scroll en móviles
        handleScroll() {
            const currentScrollPosition = window.scrollY;

            // Calcular la posición de cada evento en la pantalla
            const eventPositions = this.content.program.timeline.map((_, index) => {
                const element = this.$refs[`event-${index}`][0];
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top + window.scrollY; // Posición absoluta del evento
                }
                return null;
            });

            // Encontrar el evento más cercano al centro de la pantalla
            const viewportCenter = window.scrollY + window.innerHeight / 2;
            let closestEventIndex = 0;
            let closestDistance = Infinity;

            eventPositions.forEach((position, index) => {
                if (position !== null) {
                    const distance = Math.abs(position - viewportCenter);
                    if (distance < closestDistance) {
                        closestDistance = distance;
                        closestEventIndex = index;
                    }
                }
            });

            // Activar el evento más cercano al centro de la pantalla
            if (this.activeEvent !== closestEventIndex) {
                this.activeEvent = closestEventIndex;
            }

            // Actualizar la última posición del scroll
            this.lastScrollPosition = currentScrollPosition;
        }
    },
    beforeDestroy() {
        if (this.isMobile) {
            window.removeEventListener("scroll", this.handleScroll);
        }
        window.removeEventListener("resize", this.checkIfMobile); // Limpiar el listener
    }
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>