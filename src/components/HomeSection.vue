<template>
    <div class="flex flex-col justify-center items-center p-6 mx-auto mt-48">
        <h1 class="text-2xl font-bold text-center md:text-5xl text-olive font-aniyah" v-html="content.title"></h1>
        <p class="mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.description"></p>
        <div class="grid grid-cols-3 items-center mt-12 max-w-lg text-xl text-center uppercase align-middle md:text-2xl font-forum">
            <p class="pr-8 border-r" v-html="content.location.title"></p>
            <p class="px-8 border-r" v-html="content.datetime.date"></p>
            <p v-html="content.location.city"></p>
        </div>
        <p class="mt-12 mb-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.datetime.text_1"></p>
        <transition name="fade">
            <button v-if="btnConfirmAssist && !buttonClicked" @click="showForm = !showForm; buttonClicked = true" class="flex flex-row gap-x-2 px-4 py-2 font-bold text-white rounded bg-olive hover:bg-lime-800 font-forum"><MessageSquareText /> {{ content.attendance.btn_confirm }}</button>
        </transition>
        <transition name="fade">
            <form
                v-if="showForm"
                name="Confirmaciones"
                method="POST"
                class="mt-12 w-full max-w-lg font-forum"
                @submit="handleSubmit"
                netlify
                netlify-honeypot="bot-field"
            >
                <input type="hidden" name="form-name" value="Confirmaciones" />
                <div class="flex flex-col mb-4">
                    <label for="Nombre" class="mb-2 text-lg font-bold">{{ content.attendance.name }}</label>
                    <input type="text" id="Nombre" name="Nombre" class="px-4 py-2 rounded border" required />
                </div>
                <div class="flex flex-col mb-4">
                    <label for="Apellidos" class="mb-2 text-lg font-bold">{{ content.attendance.surname }}</label>
                    <input type="text" id="Apellidos" name="Apellidos" class="px-4 py-2 rounded border" required />
                </div>
                <div class="flex flex-col mb-4">
                    <label for="Asistencia" class="mb-2 text-lg font-bold">{{ content.attendance.ask_attendance }}</label>
                    <div class="flex items-center">
                        <input type="radio" id="Si" name="Asistencia" value="Si" v-model="attendance" class="mr-2" required />
                        <label for="Si" class="mr-4">{{ content.attendance.yes }}</label>
                        <input type="radio" id="No" name="Asistencia" value="No" v-model="attendance" class="mr-2" required />
                        <label for="No">{{ content.attendance.no }}</label>
                    </div>
                </div>
                <div v-if="attendance === 'Si'" class="flex flex-col mb-4">
                    <label for="Bus" class="mb-2 text-lg font-bold">{{ content.attendance.bus }}</label>
                    <div class="flex items-center">
                        <input type="radio" id="Si" name="Bus" value="Si" class="mr-2" required />
                        <label for="Si" class="mr-4">{{ content.attendance.yes }}</label>
                        <input type="radio" id="No" name="Bus" value="No" class="mr-2" required checked/>
                        <label for="No">{{ content.attendance.no }}</label>
                    </div>
                </div>
                <div v-if="attendance === 'Si'" class="flex flex-col mb-4">
                    <label for="Acompañantes" class="mb-2 text-lg font-bold">{{ content.attendance.companions }}</label>
                    <input type="number" name="Acompañantes" id="Acompañantes" class="px-4 py-2 rounded border" v-model.number="companionsCount" min="0" max="6" />
                </div>
                <div v-if="attendance === 'Si' && companionsCount > 0" class="flex flex-col mb-4">
                    <label class="mb-2 text-lg font-bold">{{ content.attendance.companion_details }}</label>
                    <div v-for="index in Math.min(companionsCount, 6)" :key="index" class="flex flex-col mb-2">
                        <label :for="`AcompañanteNombre${index}`" class="mb-2 text-lg font-bold">{{ content.attendance.companions_namesurname }} {{ index }}</label>
                        <input type="text" :id="`AcompañanteNombre${index}`" :name="`AcompañanteNombre${index}`" class="px-4 py-2 rounded border" required />
                    </div>
                </div>
                <div v-if="attendance === 'Si'" class="flex flex-col mb-4">
                    <label for="Observaciones" class="mb-2 text-lg font-bold">{{ content.attendance.observations }}</label>
                    <textarea name="Observaciones" id="Observaciones" class="px-3 py-2 rounded border resize-y"></textarea>
                </div>
                <div class="flex flex-col mb-4">
                    <button type="submit" class="flex flex-row gap-x-2 justify-center px-4 py-2 font-bold text-white rounded bg-olive hover:bg-lime-800 font-forum"><Send />{{ content.attendance.send }}</button>
                </div>
                <div class="flex flex-col">
                    <p class="text-sm italic" v-html="content.attendance.bus_form"></p>
                </div>
            </form>
        </transition>
        <transition name="fade">
            <p v-if="showFormThanks" class="mt-12 text-xl text-center md:text-2xl font-forum">{{ content.attendance.thanks }}</p>
        </transition>
    </div>
</template>

<script>
import { MessageSquareText, Send } from 'lucide-vue-next';

export default {
    props: {
        content: {
            type: Object,
            required: true
        }
    },
    components: {
        MessageSquareText,
        Send
    },
    data() {
        return {
            attendance: '',
            companionsCount: 0,
            btnConfirmAssist: true,
            showForm: false,
            showFormThanks: false,
            buttonClicked: false
        };
    },
    watch: {
        // Observador para companionsCount
        companionsCount(newValue) {
            if (newValue > 6) {
                this.companionsCount = 6; // Forzar el valor máximo a 6
                alert("El número máximo de acompañantes permitido es 6.");
            }
        }
    },
    methods: {
        async handleSubmit(event) {
            event.preventDefault();

            // Validación adicional del número de acompañantes
            if (this.companionsCount > 6) {
                alert("El número máximo de acompañantes permitido es 6.");
                return; // Detener el envío del formulario
            }

            const formData = new FormData(event.target);

            try {
                const response = await fetch(window.location.pathname, {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams(formData).toString(),
                });

                if (response.ok) {
                    this.showForm = false;
                    this.showFormThanks = true;
                    this.btnConfirmAssist = false;
                } else {
                    alert("Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo.");
                }
            } catch (error) {
                console.error(error);
                alert("Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo.");
            }
        },
    }
};
</script>