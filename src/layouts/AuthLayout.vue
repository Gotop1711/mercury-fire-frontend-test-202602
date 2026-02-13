<script setup lang="ts">
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="auth-bg flex flex-center">
        <router-view />
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<style scoped>
.auth-bg {
  min-height: 100vh;
  background: #e9eefc;
}
</style>
