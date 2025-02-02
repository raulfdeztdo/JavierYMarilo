<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-40 md:mt-24">
        <h1 class="text-xl font-bold text-center md:text-3xl text-olive font-aniyah" v-html="content.contact.title"></h1>
        <p class="max-w-3xl mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.contact.description"></p>
        <div class="grid items-center max-w-lg grid-cols-1 mt-12 text-xl text-center uppercase align-middle gap-y-3 md:text-2xl font-forum">
            <a :href="'https://wa.me/' + content.contact.tlfn1" target="_blank">
                <p>
                    <i class="pr-2 text-black fab fa-whatsapp"></i>
                    <span v-html="content.contact.whatsapp1"></span>
                </p>
            </a>
            <a :href="'https://wa.me/' + content.contact.tlfn2" target="_blank">
                <p>
                    <i class="pr-2 text-black fab fa-whatsapp"></i>
                    <span v-html="content.contact.whatsapp2"></span>
                </p>
            </a>
        </div>
        <p class="max-w-3xl mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.contact.description2"></p>
        <transition name="fade">
            <form
                v-show="showForm"
                name="Confirmaciones"
                method="POST"
                class="w-full max-w-lg mt-12 uppercase font-forum"
                @submit="handleSubmit"
                netlify
                netlify-honeypot="bot-field"
            >
                <input type="hidden" name="form-name" value="Confirmaciones" />
                <div class="flex flex-col mb-4">
                    <label for="Nombre" class="mb-2 text-lg font-bold">{{ content.contact.form.name }}</label>
                    <input type="text" id="Nombre" name="Nombre" class="px-4 py-2 border rounded" required />
                </div>
                <div class="flex flex-col mb-4">
                    <label for="Asistencia" class="mb-2 text-lg font-bold">{{ content.contact.form.attendance }}</label>
                    <div class="flex items-center">
                        <input type="radio" id="Si" name="Asistencia" value="Si" v-model="attendance" class="mr-2" required />
                        <label for="Si" class="mr-4">{{ content.contact.form.yes }}</label>
                        <input type="radio" id="No" name="Asistencia" value="No" v-model="attendance" class="mr-2" required />
                        <label for="No">{{ content.contact.form.no }}</label>
                    </div>
                </div>
                <div v-if="attendance === 'Si'" class="flex flex-col mb-4">
                    <label for="BusIda" class="mb-2 text-lg font-bold">{{ content.contact.form.bus }}</label>
                    <select id="BusIda" name="BusIda" class="px-4 py-2 border rounded" required>
                        <option value="Si">{{ content.contact.form.yes }}</option>
                        <option value="No">{{ content.contact.form.no }}</option>
                    </select>
                </div>
                <div v-if="attendance === 'Si'" class="flex flex-col mb-4">
                    <label for="BusVuelta" class="mb-2 text-lg font-bold">{{ content.contact.form.bus_return }}</label>
                    <select id="BusVuelta" name="BusVuelta" class="px-4 py-2 border rounded" required>
                        <option value="Si">{{ content.contact.form.yes }}</option>
                        <option value="No">{{ content.contact.form.no }}</option>
                    </select>
                </div>
                <div class="flex flex-col mb-4">
                    <button type="submit" class="px-4 py-2 font-bold text-white rounded bg-olive hover:bg-lime-800">{{ content.contact.form.send }}</button>
                </div>
            </form>
        </transition>
        <p v-if="!showForm" class="mt-12 text-xl text-center uppercase md:text-2xl font-forum">{{ content.contact.form.thanks }}</p>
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
            attendance: '',
            showForm: true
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
                    this.showForm = false; // Oculta el formulario después del envío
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

<style>
.fade-enter-active, .fade-leave-active {
    transition: opacity 1s;
}
.fade-enter, .fade-leave-to /* .fade-leave-active in <2.1.8 */ {
    opacity: 0;
}
</style>