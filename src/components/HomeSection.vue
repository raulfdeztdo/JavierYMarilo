<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-48">
        <h1 class="text-2xl font-bold text-center md:text-5xl text-olive font-aniyah" v-html="content.title"></h1>
        <p class="mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.description"></p>
        <div class="grid items-center max-w-lg grid-cols-3 mt-12 text-xl text-center uppercase align-middle md:text-2xl font-forum">
            <p class="pr-8 border-r" v-html="content.location.title"></p>
            <p class="px-8 border-r" v-html="content.datetime.date"></p>
            <p v-html="content.location.city"></p>
        </div>
        <p class="mt-12 mb-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.datetime.text_1"></p>
        <transition name="fade">
            <button v-if="btnConfirmAssist && !buttonClicked" @click="showForm = !showForm; buttonClicked = true" class="flex flex-row px-4 py-2 font-bold text-white rounded bg-olive hover:bg-lime-800 font-forum gap-x-2"><MessageSquareText /> Confirma tu asistencia</button>
        </transition>
        <transition name="fade">
            <form
                v-if="showForm"
                name="Confirmaciones"
                method="POST"
                class="w-full max-w-lg mt-12 font-forum"
                @submit="handleSubmit"
                netlify
                netlify-honeypot="bot-field"
            >
                <input type="hidden" name="form-name" value="Confirmaciones" />
                <div class="flex flex-col mb-4">
                    <label for="Nombre" class="mb-2 text-lg font-bold">{{ content.attendance.name }}</label>
                    <input type="text" id="Nombre" name="Nombre" class="px-4 py-2 border rounded" required />
                </div>
                <div class="flex flex-col mb-4">
                    <label for="Apellidos" class="mb-2 text-lg font-bold">{{ content.attendance.surname }}</label>
                    <input type="text" id="Apellidos" name="Apellidos" class="px-4 py-2 border rounded" required />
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
                    <input type="number" name="Acompañantes" id="Acompañantes" class="px-4 py-2 border rounded" value="0"  min="0"/>
                </div>
                <div v-if="attendance === 'Si'" class="flex flex-col mb-4">
                    <label for="Observaciones" class="mb-2 text-lg font-bold">{{ content.attendance.observations }}</label>
                    <textarea name="Observaciones" id="Observaciones" class="px-3 py-2 border rounded resize-y"></textarea>
                </div>
                <div class="flex flex-col mb-4">
                    <button type="submit" class="flex flex-row justify-center px-4 py-2 font-bold text-white rounded bg-olive hover:bg-lime-800 font-forum gap-x-2"><Send />{{ content.attendance.send }}</button>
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
            btnConfirmAssist: true,
            showForm: false,
            showFormThanks: false,
            buttonClicked: false
        };
    },
    methods: {
        async handleSubmit(event) {
            event.preventDefault();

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