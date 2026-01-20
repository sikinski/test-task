<template>
    <div class="input-wrapper" :class="{ 'input-error': validationError }">
        <label class="label" v-if="label">{{ label }}</label>
        <input type="text" class="input" :value="modelValue" @input="onInput" @focus="isFocused = true"
            @blur="isFocused = false" :placeholder="placeholder" />
    </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
    modelValue: String,
    label: String,
    placeholder: String,
    validationError: Boolean,
    phoneMask: Boolean,
    onlyNumber: Boolean
})

const emit = defineEmits(['update:modelValue'])

const isFocused = ref(false)

function onInput(event) {
    let rawValue = event.target.value

    // Phone input
    if (props.phoneMask) {
        rawValue = maskPhone(rawValue)
        event.target.value = rawValue
        emit('update:modelValue', rawValue)
        return
    }

    // Numeric input
    if (props.onlyNumber) {
        let numeric = rawValue.replace(/[^0-9.]/g, '')

        // Dots
        const parts = numeric.split('.')
        if (parts.length > 2) {
            numeric = parts[0] + '.' + parts.slice(1).join('')
        }

        event.target.value = numeric
        emit('update:modelValue', numeric ? Number(numeric) : null)
        return
    }

    // По умолчанию
    emit('update:modelValue', rawValue)
}
</script>

<style lang="sass" src="@/assets/styles/forms.sass"></style>