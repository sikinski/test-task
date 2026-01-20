<template>
    <div class="profile-info">
        <!-- По клику открытие bottom sheet-->
        <button class="payment-btn" @click="showPaymentMenu = true">
            Способ оплаты
            <img src="@/assets/images/icons/arrow-right.svg" alt="" class="icon">
        </button>

        <form class="profile-info-form form">
            <ui-custom-input v-model="profileInfoForm.name" label="ФИО" placeholder="Введите ваше имя" />
            <ui-custom-input v-model="profileInfoForm.phone" label="Телефон" :phone-mask="true"
                placeholder="Введите ваш телефон" :validation-error="phoneHasError" />
            <ui-custom-input v-model="profileInfoForm.email" label="Почта" placeholder="Введите ваш email"
                :validation-error="emailHasError" />
            <ui-custom-input v-model="profileInfoForm.address" label="Адрес доставки" placeholder="Введите адрес" />

            <label class="form-control">
                <input type="checkbox" v-model="profileInfoForm.allowTgNotif" />
                <span>отправлять акции и скидки мне в Telegram</span>
            </label>
        </form>

        <client-only>
            <vue-bottom-sheet v-if="showPaymentMenu" ref="paymentBottomSheet" @closed="showPaymentMenu = false">
                <div class="content" style="padding-top: 20px; padding-bottom: 20px;">
                    * способы оплаты, другой макет *
                </div>
            </vue-bottom-sheet>
        </client-only>
    </div>
</template>

<script setup>
const profileInfoForm = ref({
    name: '',
    phone: '',
    email: '',
    address: '',
    allowTgNotif: false
})

// ==== В реальности при имеющемся адресе бэкэнда получаем данные пользователи и присваиваем форме profileInfoForm
// const { data: userInfo } = await useAsyncData('user-info', () =>
//     $fetch('/api/getUserInfo', { initialCache: false })
// )

// profileInfoForm.value = userInfo.value

// === Валидация ====
const validateEmail = (value) => {
    if (!value) return true
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailPattern.test(value)
}

const phoneHasError = computed(() => {
    const russianPhoneLength = 11
    const digits = profileInfoForm.value.phone.replace(/\D/g, '')
    return digits.length > 0 && digits.length !== russianPhoneLength
})

const emailHasError = computed(() => !validateEmail(profileInfoForm.value.email))

watch(
    profileInfoForm,
    async (form) => {
        if (phoneHasError.value || emailHasError.value || !form.name || !form.phone) { // имя и телефон обязательны ?
            return
        }

        // Отправка POST /api/clients
        // что ожидает бэкэнд
        //     "params": {
        //         "id": 123,
        //         "name": "Имя",
        //         "phone": "+79001234567",
        //         "email": "email@example.com"
        //     }
        // Почему-то не видно полей про уведомления в Tg, адрес

        await $fetch('/api/saveUserInfo', {
            method: 'POST',
            body: profileInfoForm.value,
        })
        // .then(res => {
        //     requestSent.value = true
        // }).catch((e) => {
        //     serverError.value = true
        // }) 

        // ---- не делаю try/catch, нет кнопки для сохранения формы, соответственно ошибки при вводе в инпутах будут сбивать пользователя. 

    },
    { deep: true }
)

// Bottom sheet
import VueBottomSheet from "@webzlodimir/vue-bottom-sheet";
import "@webzlodimir/vue-bottom-sheet/dist/style.css";

const showPaymentMenu = ref(false)
const paymentBottomSheet = ref(null)

watch(showPaymentMenu, async (show) => {
    if (show) {
        await nextTick()
        document.documentElement.style.overflowY = 'hidden'
        paymentBottomSheet.value?.open()
    } else {
        document.documentElement.style.overflowY = 'auto'
        paymentBottomSheet.value?.close()
    }
})
</script>

<style lang="sass">
.profile-info
    display: flex
    flex-direction: column
    gap: 16px
    .payment-btn
        background-color: #fff
        border-radius: 8px
        padding: 10px 14px
        color: var(--main-color)
        display: flex
        justify-content: space-between
        border: none
        font-size: 1.125rem
        .icon
            width: 7px
</style>