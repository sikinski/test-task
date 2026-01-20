<template>
    <div id="app">
        <main>
            <nuxt-page />
        </main>

        <nav class="app-nav">
            <nuxt-link class="link" to="/1">
                <span class="icon icon_home"></span>
                Главная
            </nuxt-link>
            <nuxt-link class="link" to="/2">
                <span class="icon icon_catalog"></span>
                Каталог
            </nuxt-link>
            <nuxt-link class="link" to="/3">
                <span class="icon icon_bag"></span>
                Корзина
            </nuxt-link>
            <nuxt-link class="link" to="/4">
                <span class="icon icon_info"></span>
                О магазине
            </nuxt-link>
            <nuxt-link class="link" to="/">
                <span class="icon icon_user"></span>
                Профиль
            </nuxt-link>
        </nav>
    </div>
</template>

<script setup>
</script>

<style lang="sass">
@use '@/assets/styles/adaptive' as *
#app
    min-height: 100svh
    display: flex
    flex-direction: column
    justify-content: space-between
    overflow-y: auto
    main
        flex: 1
        overflow-y: auto
    .app-nav
        position: fixed
        bottom: 20px
        left: calc(var(--content-padding) / 2)
        width: calc(100% - var(--content-padding))
        background-color: var(--light-color)
        border-radius: 8px 8px 0 0
        box-shadow: 0px 0px 12px 6px #3341551A
        display: grid
        grid-template-columns: repeat(5, 1fr)
        padding: 13px 0
        .link
            display: flex
            flex-direction: column
            align-items: center
            justify-content: center
            text-align: center
            font-size: 0.5rem
            font-weight: 400
            color: var(--gray-color)
            // padding: 8px
            .icon
                &_home
                    mask-image: url(@/assets/images/icons/home.svg)
                &_catalog
                    mask-image: url(@/assets/images/icons/catalog.svg)
                &_bag
                    mask-image: url(@/assets/images/icons/bag.svg)
                &_info
                    mask-image: url(@/assets/images/icons/info.svg)
                &_user
                    mask-image: url(@/assets/images/icons/user.svg)
                display: block
                width: 24px
                height: 24px
                mask-size: contain
                mask-position: center
                mask-repeat: no-repeat
                background-color: var(--gray-color)
        .router-link-active
            color: var(--main-color)
            .icon
                background-color: var(--main-color)
            

</style>