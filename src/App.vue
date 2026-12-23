<script setup lang="ts">
import components from "@/components";
import { RouterLink, RouterView } from "vue-router";
import { useColorScheme, type ColorScheme } from "@/composables/colorScheme";

const { colorScheme } = useColorScheme();

const schemes: { value: ColorScheme; label: string }[] = [
    { value: "auto", label: "Auto" },
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
];
</script>

<template>
    <div id="app">
        <aside id="nav">
            <RouterLink to="/" class="py-4 ps-0 text-center">
                <img
                    class="image__oruga"
                    src="https://raw.githubusercontent.com/oruga-ui/theme-bootstrap/main/public/logo.svg"
                    alt="Logo Oruga Theme Bootstrap" />
                <b>Oruga Bootstrap Theme</b>
            </RouterLink>

            <div class="color-scheme" role="group" aria-label="Color scheme">
                <button
                    v-for="scheme in schemes"
                    :key="scheme.value"
                    type="button"
                    class="color-scheme__btn"
                    :class="{ active: colorScheme === scheme.value }"
                    :aria-pressed="colorScheme === scheme.value"
                    @click="colorScheme = scheme.value">
                    {{ scheme.label }}
                </button>
            </div>

            <hr />

            <RouterLink
                v-for="component in components"
                :key="component"
                :to="{ name: component }">
                {{ component }}
            </RouterLink>
        </aside>

        <main class="main">
            <RouterView />
        </main>
    </div>
</template>

<style lang="scss">
#app {
    display: flex;
    width: 100%;

    main {
        flex-grow: 1;
        width: 100%;
        height: 100vh;
        padding: 2rem;
        padding-bottom: 6rem;
        padding-left: calc(var(--vp-sidebar-width) + 2rem);
    }

    #nav {
        position: fixed;
        left: 0;
        display: flex;
        flex-direction: column;
        height: 100vh;
        min-width: var(--vp-sidebar-width);
        padding: 20px;
        padding-top: 0px;
        overflow-y: scroll;
        background-color: var(--vp-sidebar-bg-color);

        .theme-label {
            font-size: 1.25rem;
            text-align: center;
            padding: 1rem 0;
        }

        hr {
            width: 100%;
            margin-top: 0;
        }

        a {
            font-weight: 500;
            color: var(--vp-c-text-1);
            text-decoration: none;
            padding: 5px;
            font-size: 1rem;

            &.router-link-exact-active {
                color: rgb(181, 122, 255);
            }
        }
    }
}

.color-scheme {
    display: flex;
    gap: 2px;
    padding: 2px;
    margin-bottom: 0.75rem;
    border: 1px solid var(--vp-c-divider, var(--bs-border-color));
    border-radius: 6px;

    &__btn {
        flex: 1;
        padding: 2px 0;
        font-size: 0.8rem;
        font-weight: 500;
        color: var(--vp-c-text-2, inherit);
        cursor: pointer;
        background: transparent;
        border: 0;
        border-radius: 4px;

        &:hover {
            color: var(--vp-c-text-1);
        }

        &.active {
            color: var(--vp-c-text-1);
            background-color: var(--vp-c-bg-soft, var(--bs-tertiary-bg));
        }
    }
}

.image__oruga {
    height: 64px;
    display: flex;
    margin: 0 auto;
}

@media (max-width: 576px) {
    #app {
        #nav {
            display: none;
        }
    }
}
</style>
