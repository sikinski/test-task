<template>
    <div class="profile-page">
        <header class="header">
            <div class="content">
                <h1 class="page-title">Ваш профиль</h1>
                <nuxt-link to="/" class="catalog-link">К покупкам</nuxt-link>

                <button class="logout-btn" @click="useLogout">Выйти
                    <img src="@/assets/images/icons/logout.svg" class="icon">
                </button>
            </div>
        </header>

        <section class="main-section">
            <div class="content">
                <nav class="page-nav">
                    <nuxt-link v-for="(tabItem, index) in tabs" :to="`/?tab=${tabItem.queryValue}`" class="nav-link"
                        :key="index" :class="{ 'nav-link_active': tabItem.queryValue === activeTab }">
                        {{ tabItem.name }}
                    </nuxt-link>
                </nav>

                <profile-info v-if="activeTab === 'info'" />
                <profile-orders v-if="activeTab === 'orders'" />
                <profile-favorites v-if="activeTab === 'favorites'" />
            </div>
        </section>

        <div class="resolution-err center">
            * Просмотр страницы доступен только в мобильном разрешении *
        </div>
    </div>
</template>

<script setup>
const route = useRoute()
const profileStore = useProfileStore()
const activeTab = computed(() => profileStore.tab)

const tabs = [
    { name: 'Информация', queryValue: 'info' },
    { name: 'Заказы', queryValue: 'orders' },
    { name: 'Избранное', queryValue: 'favorites' },
]

watch(
    () => route.query.tab,
    (val) => {
        profileStore.setTab(val || tabs[0].queryValue)
    },
    { immediate: true }
)

useHead({
    title: 'Тестовое задание',
    meta: []
})
</script>

<style lang="sass">
@use '@/assets/styles/adaptive' as *
.profile-page
    display: flex
    flex-direction: column
    height: 100%
    background-color: var(--bg-color)
    min-height: 100svh
    overflow-y: auto
    padding-bottom: 80px // 60px на фикс.навигацию, 20 дополнительно
    .header
        padding: 18px 0 4px 0
        font-size: 0.75rem
        font-weight: 600
        .content
            display: flex
            align-items: center
            justify-content: space-between
        .page-title
            color: var(--text-color)
            font-size: 0.75rem
            font-weight: 600
        .catalog-link
            color: var(--main-color)
        .logout-btn
            display: flex
            align-items: center
            color: var(--err-color)
            border: none
            padding: 8px 2px
            gap: 6px

    .main-section
        padding: 13px 0
        flex: 1
        .content
            display: flex
            flex-direction: column
            gap: 16px
        .page-nav
            display: flex
            flex-wrap: wrap
            gap: 8px
            .nav-link
                padding: 6px 8px
                font-size: 0.75rem
                font-weight: 400
                border-radius: 8px
                border: 2px solid var(--bg-color)
                color: var(--gray-color)
                transition: .3s ease
                &_active
                    border-color: var(--main-color)
                    color: var(--main-color)
                    background-color: #fff

    .resolution-err
        display: none

@media only screen and (min-width: $bp-tablet)
    .profile-page
        .header, .main-section
            display: none
        .resolution-err
            display: flex
            height: 100svh
            width: 100vw
            font-weight: 600
            font-size: 1.25rem
</style>