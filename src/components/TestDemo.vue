<script setup>
import { ref } from 'vue'

const textChanged = ref(false)
const inputValue = ref('')
const showError = ref(false)

const changeText = () => {
  textChanged.value = true
}

const submitForm = () => {
  showError.value = inputValue.value.trim() === ''
}
</script>

<template>
  <section>
    <h2>Тестовый компонент</h2>
    <button id="btn-change" @click="changeText">Изменить текст</button>
    <p v-if="textChanged" class="success-message">Текст изменен!</p>

    <input v-model="inputValue" type="text" />
    <button id="btn-submit" @click="submitForm">Отправить</button>
    <p v-if="showError" class="error">Поле не может быть пустым</p>
  </section>
</template>
