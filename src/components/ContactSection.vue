<template>
    <div class="flex flex-col items-center justify-center p-6 mx-auto mt-40 md:mt-24">
        <h1 class="text-xl font-bold text-center md:text-3xl text-olive font-aniyah" v-html="content.contact.title"></h1>
        <p class="max-w-3xl mt-12 text-xl text-center uppercase md:text-2xl font-forum" v-html="content.contact.description"></p>
        <div class="grid items-center max-w-lg grid-cols-1 mt-12 text-xl text-center uppercase align-middle md:text-2xl font-forum">
            <p>
                <i class="pr-2 text-black fab fa-whatsapp"></i>
                <span v-html="content.contact.whatsapp1"></span>
            </p>
            <p>
                <i class="pr-2 text-black fab fa-whatsapp"></i>
                <span v-html="content.contact.whatsapp2"></span>
            </p>
        </div>
        <transition name="fade">
            <form
                v-show="showForm"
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