import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
    /**
     * Global CSS
     */
    globalCss: {
        html: {
            colorPalette: "teal",
        },

        body: {
            bg: "bg.canvas",
            color: "fg.default",
        },

        "*::placeholder": {
            opacity: 1,
            color: "fg.subtle",
        },

        "*::selection": {
            bg: "teal.300",
            color: "black",
        },
    },

    /**
     * Theme tokens
     * Só o essencial
     */
    theme: {
        tokens: {
            fonts: {
                body: { value: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" },
                heading: { value: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" },
            },
            shadows: {
                glowTealSm: { value: "0 0 24px rgba(45, 212, 191, 0.25)" },
                glowTealMd: { value: "0 0 32px rgba(45, 212, 191, 0.35)" },
                glowPrimary: { value: "0 0 28px rgba(45, 212, 191, 0.22)" },
            },
        },

        /**
         * Semantic tokens mínimos
         * Não mudam o visual agora, mas te dão consistência
         */
        semanticTokens: {
            colors: {
                "bg.canvas": {
                    value: { _light: "white", _dark: "gray.950" },
                },
                "bg.surface": {
                    value: { _light: "white", _dark: "gray.900" },
                },

                "fg.default": {
                    value: { _light: "gray.900", _dark: "gray.50" },
                },
                "fg.subtle": {
                    value: { _light: "gray.600", _dark: "gray.400" },
                },

                "border.subtle": {
                    value: { _light: "gray.200", _dark: "gray.800" },
                },

                "primary.bg": {
                    value: { _light: "rgba(45, 212, 191, 0.1)", _dark: "rgba(45, 212, 191, 0.15)" },
                },
                "primary.border": {
                    value: { _light: "rgba(45, 212, 191, 0.3)", _dark: "rgba(45, 212, 191, 0.4)" },
                },
                "primary.gradient": {
                    value: "linear-gradient(90deg, rgba(45,212,191,0.9), rgba(99,102,241,0.9), rgba(236,72,153,0.9))",
                },
                "accent.teal": {
                    value: { _light: "rgb(45, 212, 191)", _dark: "rgb(45, 212, 191)" },
                },
                "accent.indigo": {
                    value: { _light: "rgb(99, 102, 241)", _dark: "rgb(99, 102, 241)" },
                },
                "accent.pink": {
                    value: { _light: "rgb(236, 72, 153)", _dark: "rgb(236, 72, 153)" },
                },
            },
        },
    },
})

export const system = createSystem(defaultConfig, config)
