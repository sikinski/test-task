const useProfileStore = defineStore('profile', () => {
    const tab = ref('info')

    function setTab(value) {
        tab.value = value || 'info'
    }

    return { tab, setTab }
})

export default useProfileStore