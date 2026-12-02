/** @type {import("prettier").Config} */
export default {
    trailingComma: "none",
    tabWidth: 4,
    useTabs: true,
    semi: false,
    singleQuote: true,
    arrowParens: "avoid",
    importOrderSeparation: true,
    importOrderSortSpecifiers: true,
    importOrderCaseIntensitive: true,
    importOrderParserPlugins: [
        "classProperries",
        "decotators-legacy",
        "typescript"
    ],
    importOrder: ["<THIRD_PARTY_MODULES>", "^@/(.*)$", "^../(.*)", "^./(.*)"],
    plugins: ["@trivago/prettier-plugin-sort-imports"]
}