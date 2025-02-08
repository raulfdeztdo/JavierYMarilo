<!-- Spinner.vue -->
<template>
    <div class="spinner">
        <div class="spinner-inner"></div>
    </div>
</template>

<script>
export default {
    name: 'Spinner'
};
</script>

<style scoped>
.spinner {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100vw;
    position: fixed;
    top: 0;
    left: 0;
    background-color: rgba(255, 255, 255, 0.8);
    z-index: 1000;
}

.spinner-inner {
    border: 4px solid #f3f3f3;
    border-top: 4px solid #57664d;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
</style>