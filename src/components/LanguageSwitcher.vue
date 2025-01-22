<template>
    <div class="flex justify-end mb-6 space-x-4 font-forum">
        <button
            v-for="lang in languages"
            :key="lang"
            :class="[
                'px-4 py-2 rounded',
                currentLanguage === lang ? 'bg-olive  text-white' : 'text-white md:text-black'
            ]"
            @click="$emit('change-language', lang)"
        >
            {{ lang.toUpperCase() }}
        </button>
    </div>
</template>

<script>
    export default {
        props: {
            currentLanguage: {
            type: String,
            required: true,
            },
        },
        setup() {
            const languages = ["es", "en"];
            return { languages };
        },
    };
</script>