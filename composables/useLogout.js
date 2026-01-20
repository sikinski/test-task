export default function useLogout() {
    // В реальном проекте здесь была бы логика выхода: очистка токенов, редирект и т.д.
    return () => {
        console.log('Logout clicked')
    }
}