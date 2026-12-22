import baseConfig from "../../packages/config/eslint.config.base.mjs";

// Look comes from the tokens of src/global.css + tailwind.config.js (AGENTS.md "UI"); this holds it.
const hue =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
// A hex, a colour function, Tailwind's default palette (text-gray-600), white or black named
// outright (bg-white, color="white"), an arbitrary length (text-[13px]), and a type size off the
// scale of tailwind.config.js (text-base, text-2xl).
const raw = String.raw`^(white|black)$|#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?)\(|-(${hue})-\d{2,3}\b|(?<![\w-])[a-z-]+-(white|black)\b|-\[-?[\d.]+(px|rem|em)\]|(?<![\w-])text-(base|[2-9]xl)(?![\w-])`;
const look = "A raw value sets look here. Use a token of src/global.css or tailwind.config.js (src/lib/theme-colors.ts for a colour prop), or add one.";
const tokens = [
  { selector: `Literal[value=/${raw}/]`, message: look },
  { selector: `TemplateElement[value.raw=/${raw}/]`, message: look },
  // A type property given a value of its own in a style object.
  { selector: "Property[key.name=/^(fontSize|fontWeight|fontFamily|lineHeight|letterSpacing)$/] > Literal", message: look },
];
// A screen sets type through AppText and Heading, never a weight, line height or tracking of its own.
const typed = {
  selector: String.raw`Literal[value=/(?<![\w-])(font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)|leading-|tracking-)/]`,
  message: "Type is AppText's or Heading's variant (src/components/typography), not a class of the screen's.",
};

export default [
  ...baseConfig,
  // no-restricted-syntax does not merge: the last block matching a file wins.
  { files: ["**/*.ts", "**/*.tsx"], rules: { "no-restricted-syntax": ["error", ...tokens] } },
  { files: ["app/**/*.tsx"], rules: { "no-restricted-syntax": ["error", ...tokens, typed] } },
  // Where the raw colour values are defined, for the RN props that take no className.
  { files: ["src/lib/theme-colors.ts"], rules: { "no-restricted-syntax": "off" } },
];
