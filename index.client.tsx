// Generated from entry.tsx with node build.mjs. See LICENSE and markdown-LICENSE.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// markdown.js
var markdown_exports = {};
__export(markdown_exports, {
  EnrichedMarkdownText: () => EnrichedMarkdownText,
  default: () => EnrichedMarkdownText_default2
});
import { useMemo, useCallback, useRef, useEffect } from "react";
import { Platform as Platform2 } from "react-native";
import { Platform, processColor } from "react-native";
import { jsx } from "react/jsx-runtime";
function mergeSubStyle(defaultStyle, userStyle) {
  if (!userStyle) return defaultStyle;
  const result = { ...defaultStyle, ...userStyle };
  for (const key in result) {
    const defaultValue = defaultStyle[key];
    const userValue = userStyle[key];
    if (typeof defaultValue === "object" && defaultValue !== null && !Array.isArray(defaultValue) && typeof userValue === "object" && userValue !== null && !Array.isArray(userValue)) {
      result[key] = {
        ...defaultValue,
        ...userValue
      };
    }
    if (key.toLowerCase().includes("color")) {
      const value = result[key];
      if (typeof value === "string") {
        result[key] = normalizeColor(value) ?? defaultValue;
      } else if (value === void 0 || value === null) {
        result[key] = defaultValue;
      }
    }
  }
  return result;
}
function isSubStyleEqual(a, b) {
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) return false;
  for (const key of keys) {
    const valueA = a[key];
    const valueB = b[key];
    if (valueA === valueB) continue;
    if (typeof valueA === "object" && valueA !== null && typeof valueB === "object" && valueB !== null && isSubStyleEqual(
      valueA,
      valueB
    )) {
      continue;
    }
    return false;
  }
  return true;
}
function isStyleEqual(a, b, referenceKeys) {
  for (const key of referenceKeys) {
    const subA = a[key];
    const subB = b[key];
    if (subA === subB) continue;
    if (!subA || !subB) return false;
    if (!isSubStyleEqual(
      subA,
      subB
    )) {
      return false;
    }
  }
  return true;
}
function normalizeLinkPatternEntries(entries, owner) {
  return Object.entries(entries ?? {}).sort(([a], [b]) => b.length - a.length).filter(([pattern]) => {
    try {
      RegExp(pattern);
    } catch {
      if (false) {
        console.warn(
          `${owner} pattern "${pattern}" is not a valid regex and will be ignored.`
        );
      }
      return false;
    }
    if (false) {
      warnAboutUnsafePattern(owner, pattern);
    }
    return true;
  });
}
function normalizeLinkVariantEntries(linkVariants) {
  return normalizeLinkPatternEntries(
    linkVariants,
    "[MarkdownStyle] linkVariants"
  );
}
function normalizeLinkPillStyle(style) {
  const hasConfig = typeof style.pill === "object" && style.pill !== null;
  const config = typeof style.pill === "object" && style.pill !== null ? style.pill : {};
  const dimension = (value, fallback) => value === void 0 || !Number.isFinite(value) ? fallback : Math.max(0, value);
  return {
    enabled: style.pill === true || hasConfig,
    borderColor: config.borderColor ?? "transparent",
    label: config.label ?? "",
    iconUri: config.iconUri ?? "",
    iconTintColor: config.iconTintColor,
    borderRadius: dimension(config.borderRadius, 8),
    paddingHorizontal: dimension(config.paddingHorizontal, 6),
    paddingVertical: dimension(config.paddingVertical, 2),
    lineHeight: dimension(config.lineHeight, 0),
    borderWidth: dimension(config.borderWidth, 0),
    maxWidth: dimension(config.maxWidth, 0)
  };
}
function normalizeLinkPillContent(content) {
  if (!content) return void 0;
  return Object.entries(content).map(([url, { label, iconUri, iconTintColor }]) => ({
    url,
    label: label ?? "",
    iconUri: iconUri ?? "",
    iconTintColor: normalizeColor(iconTintColor)
  })).sort((a, b) => a.url < b.url ? -1 : a.url > b.url ? 1 : 0);
}
function isLinkPillContentEqual(a, b) {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  return a.every((entry, index) => {
    const other = b[index];
    return entry.url === other.url && entry.label === other.label && entry.iconUri === other.iconUri && entry.iconTintColor === other.iconTintColor;
  });
}
function resolveAdmonitionColors(user) {
  const transparent = normalizeColor("transparent");
  const result = {};
  for (const type of ADMONITION_TYPES) {
    const override = user?.[type];
    result[type] = {
      color: (override?.color ? normalizeColor(override.color) : void 0) ?? normalizeColor(ADMONITION_COLOR_DEFAULTS[type]),
      backgroundColor: override?.backgroundColor ? normalizeColor(override.backgroundColor) ?? transparent : transparent
    };
  }
  return result;
}
function normalizeLinkContextMenuItems(menus) {
  return normalizeLinkPatternEntries(
    menus,
    "[EnrichedMarkdownText] linkContextMenuItems"
  ).flatMap(([pattern, items]) => {
    const visible = items.filter((item) => item.visible !== false).map((item) => ({
      text: item.text,
      icon: item.icon ?? "",
      disabled: item.disabled ?? false,
      destructive: item.destructive ?? false
    }));
    return visible.length > 0 ? [{ pattern, items: visible }] : [];
  });
}
function isLinkContextMenuItemsEqual(a, b) {
  if (a === b) return true;
  if (a.length !== b.length) return false;
  return a.every((entry, index) => {
    const other = b[index];
    return entry.pattern === other.pattern && entry.items.length === other.items.length && entry.items.every((item, itemIndex) => {
      const otherItem = other.items[itemIndex];
      return item.text === otherItem.text && item.icon === otherItem.icon && item.disabled === otherItem.disabled && item.destructive === otherItem.destructive;
    });
  });
}
function dispatchLinkContextMenuItem(menus, pattern, itemText, url) {
  if (!menus || !Object.prototype.hasOwnProperty.call(menus, pattern)) return;
  const item = menus[pattern]?.find((candidate) => candidate.text === itemText);
  if (item && item.visible !== false && !item.disabled) item.onPress({ url });
}
function resolveAccessibilityLabels(labels) {
  return {
    list: {
      bulletPoint: labels?.list?.bulletPoint ?? DEFAULT_ACCESSIBILITY_LABELS.list.bulletPoint,
      nestedBulletPoint: labels?.list?.nestedBulletPoint ?? DEFAULT_ACCESSIBILITY_LABELS.list.nestedBulletPoint,
      orderedItem: labels?.list?.orderedItem ?? DEFAULT_ACCESSIBILITY_LABELS.list.orderedItem,
      nestedOrderedItem: labels?.list?.nestedOrderedItem ?? DEFAULT_ACCESSIBILITY_LABELS.list.nestedOrderedItem
    },
    blockquote: {
      quote: labels?.blockquote?.quote ?? DEFAULT_ACCESSIBILITY_LABELS.blockquote.quote,
      nestedQuote: labels?.blockquote?.nestedQuote ?? DEFAULT_ACCESSIBILITY_LABELS.blockquote.nestedQuote
    },
    table: {
      row: labels?.table?.row ?? DEFAULT_ACCESSIBILITY_LABELS.table.row
    },
    math: {
      equation: labels?.math?.equation ?? DEFAULT_ACCESSIBILITY_LABELS.math.equation
    },
    rotor: {
      headings: labels?.rotor?.headings ?? DEFAULT_ACCESSIBILITY_LABELS.rotor.headings,
      links: labels?.rotor?.links ?? DEFAULT_ACCESSIBILITY_LABELS.rotor.links,
      images: labels?.rotor?.images ?? DEFAULT_ACCESSIBILITY_LABELS.rotor.images
    }
  };
}
var EnrichedMarkdownText_default, EnrichedMarkdown_default, DISABLED_REGEX, DEFAULT_REGEX, toNativeRegexConfig, toNativeTextLinkRegexConfig, toNativeLinkRecognition, isNativeRegexEqual, isLinkRecognitionEqual, normalizeColor, ADMONITION_TYPES, ADMONITION_COLOR_DEFAULTS, DEFAULT_HEADING_FONT_WEIGHT, HEADING_DEFAULTS, getSystemFont, getMonospaceFont, defaultTextColor, codeBlockTextColor, DEFAULT_CODE_BLOCK_SYNTAX_COLORS, INHERIT_SYNTAX_TOKENS, PUBLIC_SYNTAX_TOKEN_KEYS, baseHeader, DEFAULT_NORMALIZED_STYLE, refCache, structuralCache, LRU_MAX, styleReferenceKeys, normalizeMarkdownStyle, DEFAULT_ACCESSIBILITY_LABELS, warned, warnOnce, normalizeMenuItem, normalizeLegacyBooleanMenuItem, DEFAULT_COPY_LABEL, DEFAULT_COPY_AS_MARKDOWN_LABEL, DEFAULT_COPY_IMAGE_URL_LABEL, DEFAULT_COPY_IMAGE_URLS_LABEL, buildPluralTemplates, defaultMd4cFlags, EnrichedMarkdownText, EnrichedMarkdownText_default2;
var init_markdown = __esm({
  "markdown.js"() {
    EnrichedMarkdownText_default = "EnrichedMarkdownText";
    EnrichedMarkdown_default = "EnrichedMarkdown";
    DISABLED_REGEX = {
      pattern: "",
      caseInsensitive: false,
      dotAll: false,
      isDisabled: true,
      isDefault: false
    };
    DEFAULT_REGEX = {
      pattern: "",
      caseInsensitive: false,
      dotAll: false,
      isDisabled: false,
      isDefault: true
    };
    toNativeRegexConfig = (regex) => {
      if (regex === null) {
        return DISABLED_REGEX;
      }
      if (regex === void 0) {
        return DEFAULT_REGEX;
      }
      const source = regex.source;
      const hasLookbehind = source.includes("(?<=") || source.includes("(?<!");
      if (hasLookbehind) {
        const lookbehindContent = source.match(/\(\?<[=!](.*?)\)/)?.[1] || "";
        if (/[*+{]/.test(lookbehindContent)) {
          if (false) {
            console.error(
              "Variable-width lookbehinds are not supported. Using default link regex."
            );
          }
          return DEFAULT_REGEX;
        }
      }
      return {
        pattern: source,
        caseInsensitive: regex.ignoreCase,
        dotAll: regex.dotAll,
        isDisabled: false,
        isDefault: false
      };
    };
    toNativeTextLinkRegexConfig = (regex) => {
      const config = toNativeRegexConfig(regex ?? null);
      return config.isDefault ? DISABLED_REGEX : config;
    };
    toNativeLinkRecognition = (config) => ({
      text: toNativeTextLinkRegexConfig(config?.text),
      inlineCode: toNativeTextLinkRegexConfig(config?.inlineCode)
    });
    isNativeRegexEqual = (previous, next) => previous.pattern === next.pattern && previous.caseInsensitive === next.caseInsensitive && previous.dotAll === next.dotAll && previous.isDisabled === next.isDisabled && previous.isDefault === next.isDefault;
    isLinkRecognitionEqual = (previous, next) => previous !== void 0 && isNativeRegexEqual(previous.text, next.text) && isNativeRegexEqual(previous.inlineCode, next.inlineCode);
    normalizeColor = (color) => {
      if (!color) return void 0;
      if (Platform.OS === "web") return color;
      const processed = processColor(color);
      if (processed === null || processed === void 0) {
        if (false) {
          console.warn(
            `[MarkdownStyle] Ignoring invalid color value "${color}"; falling back to the default.`
          );
        }
        return void 0;
      }
      return processed;
    };
    ADMONITION_TYPES = [
      "note",
      "tip",
      "important",
      "warning",
      "caution"
    ];
    ADMONITION_COLOR_DEFAULTS = {
      note: "#0969DA",
      tip: "#1A7F37",
      important: "#8250DF",
      warning: "#9A6700",
      caution: "#CF222E"
    };
    DEFAULT_HEADING_FONT_WEIGHT = "bold";
    HEADING_DEFAULTS = {
      h1: { fontSize: 30, color: "#111827" },
      h2: { fontSize: 24, color: "#111827" },
      h3: { fontSize: 20, color: "#111827" },
      h4: { fontSize: 18, color: "#111827" },
      h5: { fontSize: 16, color: "#374151" },
      h6: { fontSize: 14, color: "#4B5563" }
    };
    getSystemFont = () => Platform2.select({
      ios: "System",
      android: "sans-serif",
      web: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      default: "sans-serif"
    });
    getMonospaceFont = () => Platform2.select({
      ios: "Menlo",
      android: "monospace",
      web: 'ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, Consolas, "DejaVu Sans Mono", monospace',
      default: "monospace"
    });
    defaultTextColor = normalizeColor("#1F2937");
    codeBlockTextColor = normalizeColor("#F3F4F6");
    DEFAULT_CODE_BLOCK_SYNTAX_COLORS = {
      keyword: normalizeColor("#FF7B72"),
      operatorColor: codeBlockTextColor,
      punctuation: codeBlockTextColor,
      string: normalizeColor("#A5D6FF"),
      number: normalizeColor("#79C0FF"),
      constant: normalizeColor("#79C0FF"),
      comment: normalizeColor("#8B949E"),
      function: normalizeColor("#D2A8FF"),
      type: normalizeColor("#FFA657"),
      variable: codeBlockTextColor,
      property: normalizeColor("#79C0FF"),
      tag: normalizeColor("#7EE787"),
      attribute: normalizeColor("#79C0FF"),
      embedded: codeBlockTextColor
    };
    INHERIT_SYNTAX_TOKENS = /* @__PURE__ */ new Set([
      "operatorColor",
      "punctuation",
      "variable",
      "embedded"
    ]);
    PUBLIC_SYNTAX_TOKEN_KEYS = {
      operatorColor: "operator"
    };
    baseHeader = {
      fontFamily: getSystemFont(),
      fontWeight: DEFAULT_HEADING_FONT_WEIGHT,
      marginTop: 0,
      marginBottom: 8,
      textAlign: "auto"
    };
    DEFAULT_NORMALIZED_STYLE = Object.freeze({
      paragraph: {
        fontSize: 16,
        fontFamily: getSystemFont(),
        fontWeight: "",
        color: defaultTextColor,
        lineHeight: Platform2.select({ ios: 24, android: 26, default: 26 }),
        marginTop: 0,
        marginBottom: 16,
        textAlign: "auto"
      },
      h1: {
        ...baseHeader,
        fontSize: HEADING_DEFAULTS.h1.fontSize,
        color: normalizeColor(HEADING_DEFAULTS.h1.color),
        lineHeight: Platform2.select({ ios: 36, android: 38, default: 38 })
      },
      h2: {
        ...baseHeader,
        fontSize: HEADING_DEFAULTS.h2.fontSize,
        color: normalizeColor(HEADING_DEFAULTS.h2.color),
        lineHeight: Platform2.select({ ios: 30, android: 32, default: 32 })
      },
      h3: {
        ...baseHeader,
        fontSize: HEADING_DEFAULTS.h3.fontSize,
        color: normalizeColor(HEADING_DEFAULTS.h3.color),
        lineHeight: Platform2.select({ ios: 26, android: 28, default: 28 })
      },
      h4: {
        ...baseHeader,
        fontSize: HEADING_DEFAULTS.h4.fontSize,
        color: normalizeColor(HEADING_DEFAULTS.h4.color),
        lineHeight: Platform2.select({ ios: 24, android: 26, default: 26 })
      },
      h5: {
        ...baseHeader,
        fontSize: HEADING_DEFAULTS.h5.fontSize,
        color: normalizeColor(HEADING_DEFAULTS.h5.color),
        lineHeight: Platform2.select({ ios: 22, android: 24, default: 24 })
      },
      h6: {
        ...baseHeader,
        fontSize: HEADING_DEFAULTS.h6.fontSize,
        color: normalizeColor(HEADING_DEFAULTS.h6.color),
        lineHeight: Platform2.select({ ios: 20, android: 22, default: 22 })
      },
      blockquote: {
        fontSize: 16,
        fontFamily: getSystemFont(),
        fontWeight: "",
        color: normalizeColor("#4B5563"),
        lineHeight: Platform2.select({ ios: 24, android: 26, default: 26 }),
        marginTop: 0,
        marginBottom: 16,
        borderColor: normalizeColor("#D1D5DB"),
        borderWidth: 3,
        gapWidth: 16,
        backgroundColor: normalizeColor("#F9FAFB"),
        borderRadius: 0,
        padding: 0,
        admonitions: resolveAdmonitionColors(void 0)
      },
      list: {
        fontSize: 16,
        fontFamily: getSystemFont(),
        fontWeight: "",
        color: defaultTextColor,
        lineHeight: Platform2.select({ ios: 22, android: 26, default: 26 }),
        marginTop: 0,
        marginBottom: 16,
        bulletColor: normalizeColor("#6B7280"),
        bulletSize: 6,
        markerMinWidth: 0,
        markerColor: normalizeColor("#6B7280"),
        markerFontWeight: "500",
        gapWidth: 12,
        marginLeft: 24,
        itemSpacing: 0
      },
      codeBlock: {
        fontSize: 14,
        fontFamily: getMonospaceFont(),
        fontWeight: "",
        color: codeBlockTextColor,
        lineHeight: Platform2.select({ ios: 20, android: 22, default: 22 }),
        marginTop: 0,
        marginBottom: 16,
        backgroundColor: normalizeColor("#1F2937"),
        borderColor: normalizeColor("#374151"),
        borderRadius: 8,
        borderWidth: 1,
        padding: 16,
        syntaxColors: { ...DEFAULT_CODE_BLOCK_SYNTAX_COLORS }
      },
      link: {
        fontFamily: "",
        color: normalizeColor("#2563EB"),
        underline: true,
        backgroundColor: normalizeColor("transparent")
      },
      linkVariants: [],
      strong: { fontFamily: "", fontWeight: "bold", color: void 0 },
      em: {
        fontFamily: "",
        fontStyle: "italic",
        color: void 0
      },
      strikethrough: { color: normalizeColor("#9CA3AF") },
      underline: { color: defaultTextColor },
      code: {
        // Native uses '' (inherit); web needs an explicit monospace stack so inline
        // code doesn't fall back to the browser's default proportional font.
        fontFamily: Platform2.select({ web: getMonospaceFont(), default: "" }),
        fontSize: 0,
        fontScale: 1,
        color: normalizeColor("#E01E5A"),
        backgroundColor: normalizeColor("#FDF2F4"),
        borderColor: normalizeColor("#F8D7DA")
      },
      image: {
        height: 200,
        maxHeight: 0,
        aspectRatio: 0,
        resizeMode: "",
        borderRadius: 8,
        marginTop: 0,
        marginBottom: 16
      },
      video: {
        marginTop: 0,
        marginBottom: 16,
        borderRadius: 8,
        aspectRatio: 16 / 9,
        backgroundColor: normalizeColor("#000000")
      },
      inlineImage: { size: 20 },
      thematicBreak: {
        color: normalizeColor("#E5E7EB"),
        height: 1,
        marginTop: 24,
        marginBottom: 24
      },
      table: {
        fontSize: 14,
        fontFamily: getSystemFont(),
        fontWeight: "",
        color: defaultTextColor,
        marginTop: 0,
        marginBottom: 16,
        lineHeight: Platform2.select({ ios: 20, android: 22, default: 22 }),
        headerFontFamily: "",
        headerBackgroundColor: normalizeColor("#F3F4F6"),
        headerTextColor: normalizeColor("#111827"),
        rowEvenBackgroundColor: normalizeColor("#FFFFFF"),
        rowOddBackgroundColor: normalizeColor("#F9FAFB"),
        borderColor: normalizeColor("#E5E7EB"),
        borderWidth: 1,
        borderRadius: 6,
        cellPaddingHorizontal: 12,
        cellPaddingVertical: 8,
        horizontalOverflow: 0,
        align: ""
      },
      math: {
        fontSize: 20,
        color: defaultTextColor,
        backgroundColor: normalizeColor("#F3F4F6"),
        padding: 12,
        marginTop: 0,
        marginBottom: 16,
        textAlign: "center"
      },
      inlineMath: { color: defaultTextColor },
      taskList: {
        checkedColor: Platform2.select({
          ios: normalizeColor("#007AFF"),
          android: normalizeColor("#2196F3"),
          default: normalizeColor("#007AFF")
        }),
        borderColor: normalizeColor("#9E9E9E"),
        checkboxSize: 14,
        checkboxBorderRadius: 3,
        checkmarkColor: normalizeColor("#FFFFFF"),
        checkedTextColor: normalizeColor("#000000"),
        checkedStrikethrough: false
      },
      spoiler: {
        color: normalizeColor("#374151"),
        particles: { density: 8, speed: 20 },
        solid: { borderRadius: 4 }
      },
      superscript: {
        fontScale: Platform2.select({ android: 0.65, default: 0.75 }),
        baselineOffsetScale: 0.35
      },
      subscript: {
        fontScale: Platform2.select({ android: 0.65, default: 0.75 }),
        baselineOffsetScale: 0.2
      },
      highlight: {
        color: defaultTextColor,
        backgroundColor: normalizeColor("#FEF08A")
      }
    });
    refCache = /* @__PURE__ */ new WeakMap();
    structuralCache = [];
    LRU_MAX = 8;
    styleReferenceKeys = Object.keys(DEFAULT_NORMALIZED_STYLE);
    normalizeMarkdownStyle = (style) => {
      if (!style || Object.keys(style).length === 0)
        return DEFAULT_NORMALIZED_STYLE;
      const refHit = refCache.get(style);
      if (refHit) return refHit;
      const structIdx = structuralCache.findIndex(
        (e) => isStyleEqual(e.style, style, styleReferenceKeys)
      );
      if (structIdx !== -1) {
        const entry = structuralCache.splice(structIdx, 1)[0];
        structuralCache.unshift(entry);
        refCache.set(style, entry.result);
        return entry.result;
      }
      const result = {};
      Object.keys(DEFAULT_NORMALIZED_STYLE).forEach((key) => {
        if (Array.isArray(DEFAULT_NORMALIZED_STYLE[key])) return;
        const userValue = style[key];
        result[key] = mergeSubStyle(
          DEFAULT_NORMALIZED_STYLE[key],
          userValue
        );
      });
      const transparent = normalizeColor("transparent");
      const linkBase = result.link;
      result.linkVariants = normalizeLinkVariantEntries(style.linkVariants).map(
        ([pattern, override]) => {
          const pill = normalizeLinkPillStyle(override);
          return {
            pattern,
            pill: {
              ...pill,
              iconTintColor: normalizeColor(pill.iconTintColor),
              borderColor: normalizeColor(pill.borderColor) ?? transparent
            },
            fontFamily: override.fontFamily ?? linkBase.fontFamily,
            color: (override.color ? normalizeColor(override.color) : null) ?? linkBase.color,
            underline: override.underline ?? linkBase.underline,
            backgroundColor: override.backgroundColor ? normalizeColor(override.backgroundColor) ?? transparent : transparent
          };
        }
      );
      if (style.taskList?.checkboxSize === void 0) {
        const listSize = result.list.fontSize;
        result.taskList.checkboxSize = Math.round(
          listSize * 0.9
        );
      }
      const image = result.image;
      if (!image.resizeMode && (image.maxHeight > 0 || image.aspectRatio > 0)) {
        result.image.resizeMode = "cover";
      }
      if (!style.highlight?.color) {
        const paragraphColor = result.paragraph.color;
        result.highlight.color = paragraphColor;
      }
      result.blockquote.admonitions = resolveAdmonitionColors(
        style.blockquote?.admonitions
      );
      const codeBlock = result.codeBlock;
      const userSyntaxColors = style.codeBlock?.syntaxColors;
      const resolvedSyntaxColors = {};
      for (const token in DEFAULT_CODE_BLOCK_SYNTAX_COLORS) {
        const publicKey = PUBLIC_SYNTAX_TOKEN_KEYS[token] ?? token;
        const userValue = userSyntaxColors?.[publicKey];
        if (typeof userValue === "string") {
          resolvedSyntaxColors[token] = normalizeColor(userValue) ?? DEFAULT_CODE_BLOCK_SYNTAX_COLORS[token];
        } else if (INHERIT_SYNTAX_TOKENS.has(token)) {
          resolvedSyntaxColors[token] = codeBlock.color;
        } else {
          resolvedSyntaxColors[token] = DEFAULT_CODE_BLOCK_SYNTAX_COLORS[token];
        }
      }
      codeBlock.syntaxColors = resolvedSyntaxColors;
      const finalResult = Object.freeze(result);
      refCache.set(style, finalResult);
      structuralCache.unshift({ style, result: finalResult });
      if (structuralCache.length > LRU_MAX) structuralCache.pop();
      return finalResult;
    };
    DEFAULT_ACCESSIBILITY_LABELS = {
      list: {
        bulletPoint: "Bullet point",
        nestedBulletPoint: "Nested bullet point",
        orderedItem: "List item {n}",
        nestedOrderedItem: "Nested list item {n}"
      },
      blockquote: {
        quote: "Blockquote",
        nestedQuote: "Nested blockquote"
      },
      table: {
        row: "Row {n}: {content}"
      },
      math: {
        equation: "Math: {latex}"
      },
      rotor: {
        headings: "Headings",
        links: "Links",
        images: "Images"
      }
    };
    warned = /* @__PURE__ */ new Set();
    warnOnce = (key, msg) => {
      if (warned.has(key)) return;
      warned.add(key);
      console.warn(msg);
    };
    normalizeMenuItem = (raw, defaultEnabled, defaultLabel) => {
      if (raw === void 0)
        return { enabled: defaultEnabled, label: defaultLabel };
      const obj = typeof raw === "object" && raw !== null ? raw : {};
      return {
        enabled: typeof obj.enabled === "boolean" ? obj.enabled : defaultEnabled,
        label: typeof obj.label === "string" ? obj.label : defaultLabel
      };
    };
    normalizeLegacyBooleanMenuItem = (raw, parentProp, field, defaultEnabled, defaultLabel) => {
      if (typeof raw === "boolean") {
        warnOnce(
          `${parentProp}.${field}`,
          `[react-native-enriched-markdown] ${parentProp}.${field} as a boolean is deprecated; use { enabled: ${raw} }. The boolean form will be removed in 0.8.`
        );
        return { enabled: raw, label: defaultLabel };
      }
      return normalizeMenuItem(raw, defaultEnabled, defaultLabel);
    };
    DEFAULT_COPY_LABEL = "Copy";
    DEFAULT_COPY_AS_MARKDOWN_LABEL = "Copy as Markdown";
    DEFAULT_COPY_IMAGE_URL_LABEL = "Copy Image URL";
    DEFAULT_COPY_IMAGE_URLS_LABEL = "Copy {count} Image URLs";
    buildPluralTemplates = (pluralLabels, singularLabel) => {
      if (!pluralLabels) return [];
      const IntlRef = Intl;
      if (typeof IntlRef.PluralRules !== "function") return [];
      let pluralRules;
      try {
        pluralRules = new IntlRef.PluralRules();
      } catch {
        return [];
      }
      const { other } = pluralLabels;
      const byCategory = {
        zero: pluralLabels.zero ?? other,
        one: pluralLabels.one ?? other,
        two: pluralLabels.two ?? other,
        few: pluralLabels.few ?? other,
        many: pluralLabels.many ?? other,
        other
      };
      const templates = [];
      for (let n = 0; n <= 100; n++) {
        templates.push(
          n === 1 ? singularLabel : byCategory[pluralRules.select(n)] ?? other
        );
      }
      return templates;
    };
    defaultMd4cFlags = {
      underline: false,
      superscript: false,
      subscript: false,
      latexMath: true,
      highlight: false,
      hardSoftBreaks: false,
      preserveBlankLines: false,
      admonitions: true
    };
    EnrichedMarkdownText = ({
      markdown,
      markdownStyle = {},
      containerStyle,
      onLinkPress,
      onLinkLongPress,
      onImagePress,
      onTaskListItemPress,
      enableTaskListItemToggle = true,
      onCopyPress,
      onLatexError,
      onCodeBlockPress,
      enableBlockContextMenu = true,
      enableLinkPreview,
      selectable = true,
      md4cFlags = defaultMd4cFlags,
      allowFontScaling = true,
      maxFontSizeMultiplier,
      allowTrailingMargin = false,
      flavor = "commonmark",
      streamingAnimation = false,
      streamingConfig,
      spoilerOverlay = "particles",
      contextMenuItems,
      linkContextMenuItems,
      imageRequestHeaders,
      linkPillContent,
      linkRecognition,
      selectionMenuConfig,
      accessibilityLabels,
      selectionColor,
      selectionHandleColor,
      textBreakStrategy,
      lineBreakStrategyIOS,
      writingDirection = "first-strong",
      numberOfLines,
      ellipsizeMode,
      renderers: _renderers,
      ...rest
    }) => {
      const linkRecognitionRef = useRef(
        void 0
      );
      const nativeLinkRecognition = useMemo(() => {
        const next = toNativeLinkRecognition(linkRecognition);
        if (!isLinkRecognitionEqual(linkRecognitionRef.current, next)) {
          linkRecognitionRef.current = next;
        }
        return linkRecognitionRef.current;
      }, [linkRecognition]);
      const normalizedStyleRef = useRef(null);
      const normalized = normalizeMarkdownStyle(markdownStyle);
      if (normalizedStyleRef.current !== normalized) {
        normalizedStyleRef.current = normalized;
      }
      const normalizedStyle = normalizedStyleRef.current;
      const normalizedMd4cFlags = useMemo(
        () => ({
          underline: md4cFlags.underline ?? false,
          superscript: md4cFlags.superscript ?? false,
          subscript: md4cFlags.subscript ?? false,
          latexMath: md4cFlags.latexMath ?? true,
          highlight: md4cFlags.highlight ?? false,
          hardSoftBreaks: md4cFlags.hardSoftBreaks ?? false,
          preserveBlankLines: md4cFlags.preserveBlankLines ?? false,
          // Admonitions are a GitHub-flavor feature; force them off in commonmark so
          // `> [!NOTE]` renders as a plain blockquote.
          admonitions: flavor === "github" ? md4cFlags.admonitions ?? true : false
        }),
        [md4cFlags, flavor]
      );
      const contextMenuCallbacksRef = useRef(/* @__PURE__ */ new Map());
      useEffect(() => {
        const callbacksMap = /* @__PURE__ */ new Map();
        if (contextMenuItems) {
          for (const item of contextMenuItems) {
            callbacksMap.set(item.text, item.onPress);
          }
        }
        contextMenuCallbacksRef.current = callbacksMap;
      }, [contextMenuItems]);
      const nativeContextMenuItems = useMemo(
        () => contextMenuItems?.filter((item) => item.visible !== false).map((item) => ({ text: item.text, icon: item.icon })),
        [contextMenuItems]
      );
      const linkContextMenuItemsRef = useRef(linkContextMenuItems);
      linkContextMenuItemsRef.current = linkContextMenuItems;
      const nativeLinkContextMenuItemsRef = useRef([]);
      const nativeLinkContextMenuItems = useMemo(() => {
        const next = normalizeLinkContextMenuItems(linkContextMenuItems);
        if (!isLinkContextMenuItemsEqual(nativeLinkContextMenuItemsRef.current, next)) {
          nativeLinkContextMenuItemsRef.current = next;
        }
        return nativeLinkContextMenuItemsRef.current;
      }, [linkContextMenuItems]);
      const handleLinkContextMenuItemPress = useCallback(
        (event) => {
          const { url, pattern, itemText } = event.nativeEvent;
          dispatchLinkContextMenuItem(
            linkContextMenuItemsRef.current,
            pattern,
            itemText,
            url
          );
        },
        []
      );
      const nativeImageRequestHeaders = useMemo(
        () => imageRequestHeaders ? Object.entries(imageRequestHeaders).map(([name, value]) => ({ name, value })).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0) : void 0,
        [imageRequestHeaders]
      );
      const linkPillContentRef = useRef(void 0);
      const nativeLinkPillContent = useMemo(() => {
        const next = normalizeLinkPillContent(linkPillContent);
        if (!isLinkPillContentEqual(linkPillContentRef.current, next)) {
          linkPillContentRef.current = next;
        }
        return linkPillContentRef.current;
      }, [linkPillContent]);
      const handleContextMenuItemPress = useCallback(
        (e) => {
          const { itemText, selectedText, selectionStart, selectionEnd } = e.nativeEvent;
          const callback = contextMenuCallbacksRef.current.get(itemText);
          callback?.({
            text: selectedText,
            selection: { start: selectionStart, end: selectionEnd }
          });
        },
        []
      );
      const handleLinkPress = useCallback(
        (e) => {
          const { url, sourceType } = e.nativeEvent;
          onLinkPress?.({
            url,
            sourceType
          });
        },
        [onLinkPress]
      );
      const handleLinkLongPress = useCallback(
        (e) => {
          const { url } = e.nativeEvent;
          onLinkLongPress?.({ url });
        },
        [onLinkLongPress]
      );
      const handleImagePress = useCallback(
        (e) => {
          const { url, altText } = e.nativeEvent;
          onImagePress?.({ url, altText });
        },
        [onImagePress]
      );
      const handleTaskListItemPress = useCallback(
        (e) => {
          const { index, checked, text } = e.nativeEvent;
          onTaskListItemPress?.({ index, checked, text });
        },
        [onTaskListItemPress]
      );
      const handleCopyPress = useCallback(
        (e) => {
          const { code, language } = e.nativeEvent;
          onCopyPress?.({ code, language });
        },
        [onCopyPress]
      );
      const handleLatexError = useCallback(
        (e) => {
          const { source, message: message2, displayMode } = e.nativeEvent;
          onLatexError?.({ source, message: message2 || void 0, displayMode });
        },
        [onLatexError]
      );
      const handleCodeBlockPress = useCallback(
        (e) => {
          const { code, language } = e.nativeEvent;
          onCodeBlockPress?.({ code, language });
        },
        [onCodeBlockPress]
      );
      const tableMode = streamingConfig?.tableMode ?? "progressive";
      const codeBlockMode = streamingConfig?.codeBlockMode ?? "progressive";
      const normalizedStreamingConfig = useMemo(
        () => ({ tableMode, codeBlockMode }),
        [tableMode, codeBlockMode]
      );
      const normalizedSelectionMenuConfig = useMemo(() => {
        const config = selectionMenuConfig;
        const copy = normalizeMenuItem(config?.copy, true, DEFAULT_COPY_LABEL);
        const copyAsMarkdown = normalizeLegacyBooleanMenuItem(
          config?.copyAsMarkdown,
          "selectionMenuConfig",
          "copyAsMarkdown",
          true,
          DEFAULT_COPY_AS_MARKDOWN_LABEL
        );
        const copyImageUrl = normalizeLegacyBooleanMenuItem(
          config?.copyImageUrl,
          "selectionMenuConfig",
          "copyImageUrl",
          true,
          DEFAULT_COPY_IMAGE_URL_LABEL
        );
        const pluralLabels = config?.copyImageUrl?.pluralLabels;
        return {
          copyAsMarkdown: copyAsMarkdown.enabled,
          copyImageUrl: copyImageUrl.enabled,
          copyLabel: copy.label,
          copyAsMarkdownLabel: copyAsMarkdown.label,
          copyImageUrlLabel: copyImageUrl.label,
          copyImageUrlsLabel: pluralLabels?.other ?? DEFAULT_COPY_IMAGE_URLS_LABEL,
          copyImageUrlPluralTemplates: buildPluralTemplates(
            pluralLabels,
            copyImageUrl.label
          )
        };
      }, [selectionMenuConfig]);
      const resolvedAccessibilityLabels = useMemo(
        () => resolveAccessibilityLabels(accessibilityLabels),
        [accessibilityLabels]
      );
      const sharedProps = {
        markdown,
        linkRecognition: nativeLinkRecognition,
        markdownStyle: normalizedStyle,
        onLinkPress: handleLinkPress,
        onLinkLongPress: handleLinkLongPress,
        onImagePress: handleImagePress,
        enableImagePress: onImagePress != null,
        onTaskListItemPress: handleTaskListItemPress,
        enableTaskListItemToggle,
        onCopyPress: handleCopyPress,
        onLatexError: handleLatexError,
        onCodeBlockPress: handleCodeBlockPress,
        enableCodeBlockPress: onCodeBlockPress != null,
        enableBlockContextMenu,
        enableLinkPreview: onLinkLongPress == null && (enableLinkPreview ?? true),
        selectable,
        md4cFlags: normalizedMd4cFlags,
        isGFM: flavor === "github",
        allowFontScaling,
        maxFontSizeMultiplier,
        allowTrailingMargin,
        streamingAnimation,
        streamingConfig: normalizedStreamingConfig,
        spoilerOverlay,
        style: containerStyle,
        contextMenuItems: nativeContextMenuItems,
        linkContextMenuItems: nativeLinkContextMenuItems,
        onLinkContextMenuItemPress: handleLinkContextMenuItemPress,
        imageRequestHeaders: nativeImageRequestHeaders,
        linkPillContent: nativeLinkPillContent,
        selectionMenuConfig: normalizedSelectionMenuConfig,
        accessibilityLabels: resolvedAccessibilityLabels,
        onContextMenuItemPress: handleContextMenuItemPress,
        selectionColor,
        selectionHandleColor,
        textBreakStrategy,
        lineBreakStrategyIOS,
        writingDirection,
        numberOfLines,
        ellipsizeMode,
        ...rest
      };
      if (flavor === "github") {
        return /* @__PURE__ */ jsx(EnrichedMarkdown_default, { ...sharedProps });
      }
      return /* @__PURE__ */ jsx(EnrichedMarkdownText_default, { ...sharedProps });
    };
    EnrichedMarkdownText_default2 = EnrichedMarkdownText;
  }
});

// draft.ts
var literal = /"(?:[^"\\\r\n]|\\.)*"/.source;
var spec = new RegExp(
  String.raw`^\s*Card\s*\(\s*(${literal})\s*,\s*\[\s*Draft\s*\(\s*(${literal})(?:\s*,\s*(?:title\s*:\s*)?(${literal}))?\s*\)\s*,?\s*\]\s*\)\s*$`
);
function draftParts(text) {
  if (!text.includes("Draft")) return;
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const parts = [];
  let start = 0;
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*(?:```|~~~)/.test(lines[i])) continue;
    if (!/^\s*```ui\s*$/.test(lines[i])) return;
    const before = lines.slice(start, i).join("\n").trim();
    if (before) parts.push({ text: before });
    const first = ++i;
    while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) i++;
    if (i === lines.length) return;
    const m = spec.exec(lines.slice(first, i).join("\n"));
    if (!m) return;
    try {
      parts.push({
        header: JSON.parse(m[1]),
        text: JSON.parse(m[2]),
        label: m[3] ? JSON.parse(m[3]) : "Draft"
      });
    } catch {
      return;
    }
    start = i + 1;
  }
  if (!start) return;
  const after = lines.slice(start).join("\n").trim();
  if (after) parts.push({ text: after });
  return parts;
}

// android.tsx
import { copyText } from "@getpaseo/plugin/client/react-native";
import {
  Platform as Platform3,
  UIManager,
  Text,
  View,
  Pressable,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Linking
} from "react-native";
import { useRef as useRef2, useState, Component } from "react";
import {
  useComposers
} from "@getpaseo/plugin/client";
import { Markdown, TextInput } from "@getpaseo/plugin/client/ui";
import { z } from "zod";

// format.ts
function formatQuote(source) {
  const body = formatBody(source);
  if (!source.caption) return body;
  return body.startsWith(">") ? `> ${source.caption}
>
${body}` : `> ${source.caption}
${body}`;
}
function formatBody(source) {
  const code = source.code;
  const text = code ? normalize(source.text) : normalize(source.text).trim();
  if (code && text.includes("\n")) {
    const fence = text.includes("```") ? "````" : "```";
    return `${fence}${code.language ?? ""}
${text}
${fence}`;
  }
  const body = code ? "`" + text.replace(/`/g, "\\`") + "`" : text;
  return body.split("\n").map((line) => line.trim() ? `> ${line}` : ">").join("\n");
}
function joinParagraph(existing, snippet) {
  if (!existing.trim()) return snippet;
  if (existing.endsWith("\n\n")) return snippet;
  if (existing.endsWith("\n")) return `
${snippet}`;
  return `

${snippet}`;
}
function normalize(text) {
  return text.replace(/ /g, " ").replace(/\r\n?/g, "\n").replace(/[ \t]+$/gm, "").replace(/^\n+|\n+$/g, "");
}
var CONTEXT_TURNS = 8;
var TURN_LIMIT = 6e3;
var CONTEXT_LIMIT = 3e4;
function buildSideChatSystemPrompt(turns, quote) {
  const source = findSourceTurn(turns, quote);
  const recent = turns.slice(-CONTEXT_TURNS);
  const picked = source !== null && !recent.includes(turns[source]) ? [turns[source], ...recent] : recent;
  let budget = CONTEXT_LIMIT;
  const rendered = [];
  for (const turn of [...picked].reverse()) {
    const text = clip(turn.text, TURN_LIMIT);
    if (text.length > budget) break;
    budget -= text.length;
    rendered.unshift(`<${turn.role}>
${text}
</${turn.role}>`);
  }
  return [
    "You are a side chat branched off a main conversation in the same workspace.",
    "The user highlighted a passage from that conversation and asks about it here, so the main thread stays focused.",
    "Answer the question about the quoted passage. Keep it conversational and concise.",
    "Do not modify files or run commands that change state unless the user explicitly asks in this side chat.",
    "",
    "Recent turns of the main conversation, oldest first:",
    "<main_conversation>",
    rendered.join("\n\n"),
    "</main_conversation>"
  ].join("\n");
}
function findSourceTurn(turns, quote) {
  const needle = squash(quote).slice(0, 80);
  if (needle.length < 8) return null;
  for (let index = turns.length - 1; index >= 0; index -= 1) {
    if (squash(turns[index].text).includes(needle)) return index;
  }
  return null;
}
function squash(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}
function clip(text, limit) {
  const trimmed = text.trim();
  if (trimmed.length <= limit) return trimmed;
  const head = Math.floor(limit * 0.6);
  const tail = limit - head;
  return `${trimmed.slice(0, head)}
[\u2026]
${trimmed.slice(-tail)}`;
}
function sideChatTitle(question) {
  const line = question.trim().split("\n")[0] ?? "";
  const short = line.length > 48 ? `${line.slice(0, 47)}\u2026` : line;
  return `Side chat: ${short || "quote"}`;
}

// messages.ts
import { defineTranslations } from "@getpaseo/plugin/client";

// en.json
var en_default = {
  ariaSelection: "Selection",
  quote: "Quote",
  quoteTitle: "Quote into the message box",
  reply: "Reply",
  replyTitle: "Reply to this passage",
  sideChat: "Side chat",
  sideChatTitle: "Ask about this in a side chat",
  copy: "Copy as Markdown",
  cancel: "Cancel",
  addToChat: "Add to chat",
  send: "Send",
  ask: "Ask",
  replyPlaceholder: "Reply to this passage\u2026",
  sidePlaceholder: "Ask about this in a side chat\u2026",
  hintSendAndAdd: "Enter \u2014 send \xB7 {{mod}}+Enter \u2014 add",
  hintSend: "Enter \u2014 send",
  hintAdd: "Enter \u2014 add to chat",
  hintAsk: "Enter \u2014 ask \xB7 Shift+Enter \u2014 new line",
  errorMessageBox: "The message box is not available.",
  queuedNote: "Queued \u2014 sends when the current turn ends",
  mainChatUnavailable: "The main chat is not available.",
  mainChatNoWorkspace: "The main chat has no workspace.",
  agentNotFound: "No connected host has this agent.",
  panelTitle: "Side chat",
  thinking: "Thinking\u2026",
  openAsTab: "Open as tab",
  openAsTabLabel: "Open the side chat as a tab",
  loading: "Loading\u2026",
  followUpPlaceholder: "Ask a follow-up\u2026",
  sendLabel: "Send to the side chat",
  startingSideChat: "Starting the side chat\u2026",
  sideChatNotShown: "The side chat started, but its panel could not be opened.",
  quoteFromFile: "From `{{name}}`:",
  quoteFromTerminal: "From the terminal `{{name}}`:",
  quoteFromTerminalUnnamed: "From the terminal:"
};

// uk.json
var uk_default = {
  ariaSelection: "\u0412\u0438\u0434\u0456\u043B\u0435\u043D\u043D\u044F",
  quote: "\u0426\u0438\u0442\u0443\u0432\u0430\u0442\u0438",
  quoteTitle: "\u0426\u0438\u0442\u0443\u0432\u0430\u0442\u0438 \u0432 \u043F\u043E\u043B\u0435 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F",
  reply: "\u0412\u0456\u0434\u043F\u043E\u0432\u0456\u0441\u0442\u0438",
  replyTitle: "\u0412\u0456\u0434\u043F\u043E\u0432\u0456\u0441\u0442\u0438 \u043D\u0430 \u0446\u0435\u0439 \u0443\u0440\u0438\u0432\u043E\u043A",
  sideChat: "\u0411\u0456\u0447\u043D\u0438\u0439 \u0447\u0430\u0442",
  sideChatTitle: "\u0417\u0430\u043F\u0438\u0442\u0430\u0442\u0438 \u043F\u0440\u043E \u0446\u0435\u0439 \u0443\u0440\u0438\u0432\u043E\u043A \u0443 \u0431\u0456\u0447\u043D\u043E\u043C\u0443 \u0447\u0430\u0442\u0456",
  copy: "\u041A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u044F\u043A Markdown",
  cancel: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438",
  addToChat: "\u0414\u043E\u0434\u0430\u0442\u0438 \u0432 \u0447\u0430\u0442",
  send: "\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438",
  ask: "\u0417\u0430\u043F\u0438\u0442\u0430\u0442\u0438",
  replyPlaceholder: "\u0412\u0456\u0434\u043F\u043E\u0432\u0456\u0441\u0442\u0438 \u043D\u0430 \u0446\u0435\u0439 \u0443\u0440\u0438\u0432\u043E\u043A\u2026",
  sidePlaceholder: "\u0417\u0430\u043F\u0438\u0442\u0430\u0442\u0438 \u043F\u0440\u043E \u0446\u0435\u0439 \u0443\u0440\u0438\u0432\u043E\u043A \u0443 \u0431\u0456\u0447\u043D\u043E\u043C\u0443 \u0447\u0430\u0442\u0456\u2026",
  hintSendAndAdd: "Enter \u2014 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \xB7 {{mod}}+Enter \u2014 \u0434\u043E\u0434\u0430\u0442\u0438",
  hintSend: "Enter \u2014 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438",
  hintAdd: "Enter \u2014 \u0434\u043E\u0434\u0430\u0442\u0438 \u0432 \u0447\u0430\u0442",
  hintAsk: "Enter \u2014 \u0437\u0430\u043F\u0438\u0442\u0430\u0442\u0438 \xB7 Shift+Enter \u2014 \u043D\u043E\u0432\u0438\u0439 \u0440\u044F\u0434\u043E\u043A",
  errorMessageBox: "\u041F\u043E\u043B\u0435 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0435.",
  queuedNote: "\u0423 \u0447\u0435\u0440\u0437\u0456 \u2014 \u043D\u0430\u0434\u0456\u0448\u043B\u0435\u0442\u044C\u0441\u044F, \u043A\u043E\u043B\u0438 \u043F\u043E\u0442\u043E\u0447\u043D\u0438\u0439 \u043A\u0440\u043E\u043A \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C\u0441\u044F",
  mainChatUnavailable: "\u041E\u0441\u043D\u043E\u0432\u043D\u0438\u0439 \u0447\u0430\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439.",
  mainChatNoWorkspace: "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u043C\u0443 \u0447\u0430\u0442\u0443 \u043D\u0435 \u043F\u0440\u0438\u0437\u043D\u0430\u0447\u0435\u043D\u043E \u0440\u043E\u0431\u043E\u0447\u0443 \u043E\u0431\u043B\u0430\u0441\u0442\u044C.",
  agentNotFound: "\u0416\u043E\u0434\u0435\u043D \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439 \u0445\u043E\u0441\u0442 \u043D\u0435 \u043C\u0430\u0454 \u0446\u044C\u043E\u0433\u043E \u0430\u0433\u0435\u043D\u0442\u0430.",
  panelTitle: "\u0411\u0456\u0447\u043D\u0438\u0439 \u0447\u0430\u0442",
  thinking: "\u0414\u0443\u043C\u0430\u0454\u2026",
  openAsTab: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u044F\u043A \u0432\u043A\u043B\u0430\u0434\u043A\u0443",
  openAsTabLabel: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0431\u0456\u0447\u043D\u0438\u0439 \u0447\u0430\u0442 \u044F\u043A \u0432\u043A\u043B\u0430\u0434\u043A\u0443",
  loading: "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F\u2026",
  followUpPlaceholder: "\u0414\u043E\u0434\u0430\u0442\u043A\u043E\u0432\u0435 \u0437\u0430\u043F\u0438\u0442\u0430\u043D\u043D\u044F\u2026",
  sendLabel: "\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0432 \u0431\u0456\u0447\u043D\u0438\u0439 \u0447\u0430\u0442",
  startingSideChat: "\u0417\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u0431\u0456\u0447\u043D\u0438\u0439 \u0447\u0430\u0442\u2026",
  sideChatNotShown: "\u0411\u0456\u0447\u043D\u0438\u0439 \u0447\u0430\u0442 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043E, \u0430\u043B\u0435 \u0439\u043E\u0433\u043E \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438.",
  quoteFromFile: "\u0417 `{{name}}`:",
  quoteFromTerminal: "\u0417 \u0442\u0435\u0440\u043C\u0456\u043D\u0430\u043B\u0443 `{{name}}`:",
  quoteFromTerminalUnnamed: "\u0417 \u0442\u0435\u0440\u043C\u0456\u043D\u0430\u043B\u0443:"
};

// messages.ts
var messages = defineTranslations({ resources: { en: en_default, uk: uk_default } });

// actions.ts
var QUEUE_WAIT_MS = 6 * 60 * 60 * 1e3;
async function sendReply(client, agentId, text, behavior) {
  const paseo = client.paseo;
  const agent = paseo.agents.ref(agentId);
  if (behavior === "queue") {
    const status = (await agent.refresh())?.agent.status;
    if (status === "running" || status === "initializing") {
      const interrupt = { activeTurnBehavior: "interrupt" };
      void agent.waitForFinish(QUEUE_WAIT_MS).then(() => agent.send(text, interrupt)).catch(
        (cause) => console.error("[quote] Queued reply was not sent", cause)
      );
      return "queued";
    }
  }
  const options = {
    activeTurnBehavior: behavior === "steer" ? "steer" : "interrupt"
  };
  await agent.send(text, options);
  return "sent";
}
async function startSideChat(client, input, onAgentReady) {
  const paseo = client.paseo;
  const t = (key) => client.i18n.t(messages, key);
  const parent = paseo.agents.ref(input.agentId);
  const [refetched, turns] = await Promise.all([
    parent.refresh(),
    readTurns(parent, 120)
  ]);
  const snapshot = refetched?.agent ?? parent.current();
  if (!snapshot) throw new Error(t("mainChatUnavailable"));
  const workspaceId = snapshot.workspaceId;
  if (!workspaceId) throw new Error(t("mainChatNoWorkspace"));
  const model = snapshot.model ?? snapshot.runtimeInfo?.model ?? null;
  let announced = false;
  const child = await paseo.workspaces.ref(workspaceId).agents.create({
    onEvent(creation) {
      if (announced || !creation.agentId) return;
      if (creation.phase !== "agent_ready" && creation.phase !== "prompt_started")
        return;
      announced = true;
      onAgentReady?.({ agentId: creation.agentId, workspaceId });
    },
    config: {
      provider: model ? `${snapshot.provider}/${model}` : snapshot.provider,
      modeId: snapshot.currentModeId ?? void 0,
      thinkingOptionId: snapshot.thinkingOptionId ?? void 0,
      systemPrompt: buildSideChatSystemPrompt(turns, input.quote)
    },
    parent: input.agentId,
    title: sideChatTitle(input.question),
    prompt: `${input.quote}

${input.question.trim()}`
  });
  return { agentId: child.id, workspaceId };
}
async function readTurns(agent, limit) {
  const page = await agent.timeline.refetch({
    direction: "tail",
    limit,
    projection: "projected"
  });
  const turns = [];
  for (const entry of page.entries) {
    const item = entry.item;
    if (item.type !== "user_message" && item.type !== "assistant_message")
      continue;
    const role = item.type === "user_message" ? "user" : "assistant";
    const last = turns[turns.length - 1];
    if (last && last.role === role) {
      last.text = `${last.text}

${item.text}`;
    } else {
      turns.push({ role, text: item.text });
    }
  }
  return turns;
}

// android.tsx
import { Fragment, jsx as jsx2, jsxs } from "react/jsx-runtime";
import { createElement } from "react";
var NativeText;
var schema = z.object({
  text: z.string(),
  header: z.string().optional(),
  label: z.string().optional()
});
var kind = "quote-android-text";
var Fallback = class extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? /* @__PURE__ */ jsx2(Markdown, { children: this.props.text }) : this.props.children;
  }
};
function androidSelection(client) {
  if (Platform3.OS !== "android") return;
  if (!client.addTimelineTransformer || !client.addTimelineRenderer) return;
  try {
    if (!UIManager.hasViewManagerConfig("EnrichedMarkdown")) return;
    NativeText = (init_markdown(), __toCommonJS(markdown_exports)).default;
  } catch {
    return;
  }
  const stopView = client.addTimelineRenderer({
    kind,
    version: 1,
    schema,
    Component: (props) => /* @__PURE__ */ jsx2(Fallback, { text: props.item.data.text, children: /* @__PURE__ */ createElement(Message, { ...props, client, key: props.agentId }) })
  });
  const stopTransform = client.addTimelineTransformer({
    id: "quote-selection",
    query: { itemType: "assistant_message" },
    transform({ item, phase }) {
      if (phase === "complete") {
        const parts = draftParts(item.text);
        if (parts)
          return {
            items: parts.map((data) => ({
              type: "plugin",
              kind,
              version: 1,
              data
            }))
          };
      }
      if (phase !== "complete" || !item.text.trim() || /!\[|(?:```|~~~)\s*(?:ui|app|mermaid)\b|<img\b/i.test(item.text))
        return;
      return {
        items: [
          { type: "plugin", kind, version: 1, data: { text: item.text } }
        ]
      };
    }
  });
  return () => {
    stopTransform();
    stopView();
  };
}
function Message({ agentId, client, theme, item }) {
  const c = theme.colors;
  const [source, toggle] = useState(false);
  const { text, header, label } = item.data;
  const fence = "`".repeat(
    (source ? text.match(/`+/g) ?? [] : []).reduce(
      (n, x) => Math.max(n, x.length + 1),
      3
    )
  );
  const [card, set] = useState(null);
  const [draft, edit] = useState("");
  const [busy, wait] = useState(false);
  const lock = useRef2(false);
  const [composer] = useComposers({ agentId });
  const fail = (e) => Alert.alert("Quote", e instanceof Error ? e.message : String(e));
  function append(block) {
    if (!composer) throw Error("\u5F53\u524D\u5BF9\u8BDD\u4E0D\u53EF\u7528");
    const prompt = composer.prompt;
    const next = prompt + joinParagraph(prompt, block);
    composer.setPrompt(next);
    void composer.focus({ selection: { start: next.length, end: next.length } }).catch(() => Alert.alert("\u5DF2\u52A0\u5165\u8349\u7A3F\uFF0C\u8BF7\u70B9\u8F93\u5165\u6846\u7EE7\u7EED"));
  }
  function pick(action, text2) {
    if (!text2.trim() || lock.current) return;
    const quote = formatQuote({ text: text2, code: null });
    try {
      if (action === "\u5F15\u7528") append(quote + "\n\n");
      else {
        edit("");
        set({ action, quote });
      }
    } catch (e) {
      fail(e);
    }
  }
  async function submit(add) {
    if (!card || !draft.trim() || lock.current) return;
    lock.current = true;
    wait(true);
    try {
      const body2 = card.quote + "\n\n" + draft.trim();
      if (add) append(body2);
      else if (card.action === "\u652F\u7EBF") {
        const side = await startSideChat(client, {
          agentId,
          quote: card.quote,
          question: draft
        });
        set(null);
        try {
          client.openPanel("side-chat", { ...side, location: "explorer" });
        } catch {
          Alert.alert("\u5DF2\u521B\u5EFA\u652F\u7EBF\uFF0C\u8BF7\u5728\u5DE5\u4F5C\u533A\u6253\u5F00");
        }
      } else await sendReply(client, agentId, body2, "steer");
      set(null);
      edit("");
    } catch (e) {
      fail(e);
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  const button = (label2, fn, disabled = false) => /* @__PURE__ */ jsx2(
    Pressable,
    {
      accessibilityRole: "button",
      disabled: busy || disabled,
      onPress: fn,
      style: { padding: 12, opacity: busy || disabled ? 0.45 : 1 },
      children: /* @__PURE__ */ jsx2(Text, { style: { fontSize: 16, color: c.accent }, children: label2 })
    }
  );
  const body = /* @__PURE__ */ jsx2(
    NativeText,
    {
      markdown: source ? fence + "\n" + text + "\n" + fence : text,
      flavor: "github",
      selectable: true,
      enableTaskListItemToggle: false,
      markdownStyle: {
        h1: { color: c.foreground, fontSize: 24 },
        h2: { color: c.foreground, fontSize: 21 },
        h3: { color: c.foreground, fontSize: 19 },
        h4: { color: c.foreground },
        h5: { color: c.foreground },
        h6: { color: c.foreground },
        list: {
          color: c.foreground,
          markerColor: c.foregroundMuted,
          fontSize: 16,
          lineHeight: 24
        },
        blockquote: { color: c.foregroundMuted, backgroundColor: c.surface2 },
        table: {
          color: c.foreground,
          headerTextColor: c.foreground,
          headerBackgroundColor: c.surface2,
          rowEvenBackgroundColor: c.surface0,
          rowOddBackgroundColor: c.surface0,
          borderColor: c.border
        },
        paragraph: { fontSize: 16, lineHeight: 24, color: c.foreground },
        link: { color: c.accent },
        code: { color: c.foreground, backgroundColor: c.surface2 },
        codeBlock: { color: c.foreground, backgroundColor: c.surface2 }
      },
      onLinkPress: ({ url }) => {
        if (/^https?:\/\//i.test(url)) void Linking.openURL(url).catch(fail);
      },
      selectionMenuConfig: {
        copy: { label: "\u590D\u5236" },
        copyAsMarkdown: { label: "\u590D\u5236 Markdown" }
      },
      contextMenuItems: ["\u5F15\u7528", "\u56DE\u590D", "\u652F\u7EBF"].map((action) => ({
        text: action,
        onPress: ({ text: text2 }) => pick(action, text2)
      }))
    }
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    header === void 0 ? body : /* @__PURE__ */ jsxs(
      View,
      {
        style: {
          borderWidth: 1,
          borderColor: c.border,
          padding: 12,
          gap: 12,
          backgroundColor: c.surface0,
          borderRadius: 8
        },
        children: [
          /* @__PURE__ */ jsx2(
            Text,
            {
              style: { fontWeight: "600", fontSize: 18, color: c.foreground },
              children: header
            }
          ),
          /* @__PURE__ */ jsxs(
            View,
            {
              style: {
                backgroundColor: c.surface2,
                paddingHorizontal: 10,
                borderRadius: 6
              },
              children: [
                /* @__PURE__ */ jsxs(
                  View,
                  {
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                      borderBottomWidth: 1,
                      borderColor: c.border
                    },
                    children: [
                      /* @__PURE__ */ jsx2(
                        Text,
                        {
                          numberOfLines: 1,
                          style: { flex: 1, color: c.foregroundMuted },
                          children: label
                        }
                      ),
                      button(source ? "Preview" : "Source", () => toggle(!source)),
                      button("Copy", () => void copyText(text).catch(fail))
                    ]
                  }
                ),
                /* @__PURE__ */ jsx2(View, { style: { paddingVertical: 10 }, children: body })
              ]
            }
          )
        ]
      }
    ),
    card && /* @__PURE__ */ jsx2(
      Modal,
      {
        visible: true,
        transparent: true,
        onRequestClose: () => {
          if (!lock.current) set(null);
        },
        children: /* @__PURE__ */ jsx2(
          KeyboardAvoidingView,
          {
            behavior: "height",
            style: {
              flex: 1,
              justifyContent: "center",
              padding: 14,
              backgroundColor: "#0005"
            },
            children: /* @__PURE__ */ jsxs(
              View,
              {
                style: {
                  backgroundColor: c.surface0,
                  padding: 14,
                  gap: 12,
                  borderRadius: 10
                },
                children: [
                  /* @__PURE__ */ jsx2(
                    Text,
                    {
                      style: { fontSize: 17, color: c.foreground, fontWeight: "600" },
                      children: card.action
                    }
                  ),
                  /* @__PURE__ */ jsx2(
                    Text,
                    {
                      numberOfLines: 3,
                      style: { color: c.foregroundMuted, fontSize: 15 },
                      children: card.quote
                    }
                  ),
                  /* @__PURE__ */ jsx2(
                    TextInput,
                    {
                      autoFocus: true,
                      multiline: true,
                      editable: !busy,
                      value: draft,
                      onChangeText: edit,
                      placeholder: card.action === "\u652F\u7EBF" ? "\u53EA\u5728\u652F\u7EBF\u91CC\u63D0\u95EE" : "\u5199\u4E0B\u56DE\u590D",
                      placeholderTextColor: c.foregroundMuted,
                      style: {
                        fontSize: 16,
                        color: c.foreground,
                        backgroundColor: c.surface2,
                        minHeight: 68,
                        maxHeight: 144,
                        padding: 10
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    View,
                    {
                      style: {
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "flex-end"
                      },
                      children: [
                        button("\u53D6\u6D88", () => set(null)),
                        card.action === "\u56DE\u590D" && button("\u52A0\u5165\u8349\u7A3F", () => void submit(true), !draft.trim()),
                        button(
                          busy ? "\u5904\u7406\u4E2D\u2026" : card.action === "\u56DE\u590D" ? "\u53D1\u9001" : "\u5728\u652F\u7EBF\u63D0\u95EE",
                          () => void submit(false),
                          !draft.trim()
                        )
                      ]
                    }
                  )
                ]
              }
            )
          }
        )
      }
    )
  ] });
}

// side-chat-panel.tsx
import {
  useAgent,
  usePaseo,
  useTranslation
} from "@getpaseo/plugin/client";
import { ScrollView, TextInput as TextInput2 } from "@getpaseo/plugin/client/react-native";
import {
  useCallback as useCallback2,
  useEffect as useEffect2,
  useMemo as useMemo2,
  useRef as useRef3,
  useState as useState2
} from "react";
import {
  Platform as Platform4,
  Pressable as Pressable2,
  Text as Text2,
  View as View2
} from "react-native";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var MONO = Platform4.select({
  web: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  ios: "Menlo",
  default: "monospace"
});
function splitBlocks(text) {
  const blocks = [];
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const fence = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      const body2 = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith(fence[1])) {
        body2.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ kind: "code", text: body2.join("\n") });
      continue;
    }
    const kind2 = /^\s*>/.test(line) ? "quote" : "text";
    const body = [];
    while (index < lines.length) {
      const current = lines[index];
      if (/^\s*(`{3,}|~{3,})/.test(current)) break;
      if ((/^\s*>/.test(current) ? "quote" : "text") !== kind2) break;
      body.push(kind2 === "quote" ? current.replace(/^\s*> ?/, "") : current);
      index += 1;
    }
    const joined = body.join("\n").replace(/^\n+|\n+$/g, "");
    if (joined) blocks.push({ kind: kind2, text: joined });
  }
  return blocks;
}
function message(cause) {
  return cause instanceof Error ? cause.message : String(cause);
}
function SideChatPanel({
  theme,
  layout,
  agentId,
  navigation
}) {
  const { t } = useTranslation(messages);
  const paseo = usePaseo();
  const agent = useAgent(agentId, (snapshot) => ({
    status: snapshot.status,
    title: snapshot.title
  }));
  const [turns, setTurns] = useState2(null);
  const [draft, setDraft] = useState2("");
  const [sending, setSending] = useState2(false);
  const [error, setError] = useState2(null);
  const scroll = useRef3(null);
  useEffect2(() => {
    const handle = paseo.agents.ref(agentId);
    let cancelled = false;
    let timer = null;
    const load = () => {
      timer = null;
      readTurns(handle, 200).then(
        (next) => {
          if (!cancelled) setTurns(next);
        },
        (cause) => {
          if (!cancelled) setError(message(cause));
        }
      );
    };
    load();
    const unsubscribe = handle.timeline.subscribe(() => {
      if (timer === null) timer = setTimeout(load, 250);
    });
    return () => {
      cancelled = true;
      if (timer !== null) clearTimeout(timer);
      unsubscribe();
    };
  }, [paseo, agentId]);
  const send = useCallback2(async () => {
    const text = draft.trim();
    if (!text || sending) return;
    setSending(true);
    setError(null);
    try {
      await paseo.agents.ref(agentId).send(text);
      setDraft("");
    } catch (cause) {
      setError(message(cause));
    } finally {
      setSending(false);
    }
  }, [agentId, draft, paseo, sending]);
  const onKeyPress = useCallback2(
    (event) => {
      if (Platform4.OS !== "web") return;
      const native = event.nativeEvent;
      if (native.key !== "Enter" || native.shiftKey || native.isComposing)
        return;
      event.preventDefault();
      void send();
    },
    [send]
  );
  const styles = useMemo2(() => {
    const pad = layout.compact ? 12 : 14;
    return {
      screen: { flex: 1, backgroundColor: theme.colors.surface0 },
      header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: pad,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border
      },
      title: {
        flex: 1,
        color: theme.colors.foreground,
        fontSize: 13,
        fontWeight: "600"
      },
      status: { color: theme.colors.foregroundMuted, fontSize: 12 },
      link: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
      linkText: {
        color: theme.colors.accent,
        fontSize: 12,
        fontWeight: "500"
      },
      list: { flex: 1 },
      listContent: { padding: pad, gap: 14 },
      userTurn: {
        alignSelf: "flex-end",
        maxWidth: "92%",
        padding: 10,
        borderRadius: 10,
        gap: 6,
        backgroundColor: theme.colors.surface2
      },
      assistantTurn: { gap: 8 },
      text: { color: theme.colors.foreground, fontSize: 13, lineHeight: 19 },
      quote: {
        color: theme.colors.foregroundMuted,
        fontSize: 13,
        lineHeight: 19,
        paddingLeft: 9,
        borderLeftWidth: 2,
        borderLeftColor: theme.colors.border
      },
      code: {
        color: theme.colors.foreground,
        fontFamily: MONO,
        fontSize: 12,
        lineHeight: 17,
        padding: 8,
        borderRadius: 6,
        backgroundColor: theme.colors.surface1
      },
      muted: { color: theme.colors.foregroundMuted, fontSize: 12 },
      error: {
        color: theme.colors.statusDanger,
        fontSize: 12,
        paddingHorizontal: pad
      },
      composer: {
        flexDirection: "row",
        alignItems: "flex-end",
        gap: 8,
        padding: pad,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border
      },
      input: {
        flex: 1,
        minHeight: 38,
        maxHeight: 160,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface1,
        color: theme.colors.foreground,
        fontSize: 13
      },
      send: {
        paddingHorizontal: 12,
        paddingVertical: 9,
        borderRadius: 8,
        backgroundColor: theme.colors.accent
      },
      sendText: {
        color: theme.colors.accentForeground,
        fontSize: 13,
        fontWeight: "600"
      }
    };
  }, [theme, layout.compact]);
  const renderBlocks = (text) => splitBlocks(text).map((block, index) => /* @__PURE__ */ jsx3(
    Text2,
    {
      selectable: true,
      style: block.kind === "code" ? styles.code : block.kind === "quote" ? styles.quote : styles.text,
      children: block.text
    },
    index
  ));
  const running = agent?.status === "running" || agent?.status === "initializing";
  const canSend = Boolean(draft.trim()) && !sending;
  return /* @__PURE__ */ jsxs2(View2, { style: styles.screen, children: [
    /* @__PURE__ */ jsxs2(View2, { style: styles.header, children: [
      /* @__PURE__ */ jsx3(Text2, { style: styles.title, numberOfLines: 1, children: agent?.title ?? t("panelTitle") }),
      running ? /* @__PURE__ */ jsx3(Text2, { style: styles.status, children: t("thinking") }) : null,
      navigation ? /* @__PURE__ */ jsx3(
        Pressable2,
        {
          accessibilityRole: "button",
          accessibilityLabel: t("openAsTabLabel"),
          onPress: () => navigation.openAgent({ agentId }),
          style: styles.link,
          children: /* @__PURE__ */ jsx3(Text2, { style: styles.linkText, children: t("openAsTab") })
        }
      ) : null
    ] }),
    /* @__PURE__ */ jsxs2(
      ScrollView,
      {
        ref: scroll,
        style: styles.list,
        contentContainerStyle: styles.listContent,
        onContentSizeChange: () => scroll.current?.scrollToEnd({ animated: false }),
        children: [
          turns === null ? /* @__PURE__ */ jsx3(Text2, { style: styles.muted, children: t("loading") }) : null,
          turns?.map((turn, index) => /* @__PURE__ */ jsx3(
            View2,
            {
              style: turn.role === "user" ? styles.userTurn : styles.assistantTurn,
              children: renderBlocks(turn.text)
            },
            index
          ))
        ]
      }
    ),
    error ? /* @__PURE__ */ jsx3(Text2, { style: styles.error, children: error }) : null,
    /* @__PURE__ */ jsxs2(View2, { style: styles.composer, children: [
      /* @__PURE__ */ jsx3(
        TextInput2,
        {
          value: draft,
          onChangeText: setDraft,
          onKeyPress,
          placeholder: t("followUpPlaceholder"),
          placeholderTextColor: theme.colors.foregroundMuted,
          multiline: true,
          editable: !sending,
          style: styles.input
        }
      ),
      /* @__PURE__ */ jsx3(
        Pressable2,
        {
          accessibilityRole: "button",
          accessibilityLabel: t("sendLabel"),
          accessibilityState: { disabled: !canSend },
          disabled: !canSend,
          onPress: () => void send(),
          style: [styles.send, !canSend && { opacity: 0.45 }],
          children: /* @__PURE__ */ jsx3(Text2, { style: styles.sendText, children: t("send") })
        }
      )
    ] })
  ] });
}

// entry.tsx
import { Platform as Platform5 } from "react-native";
function contribute(client) {
  if (Platform5.OS !== "android") return () => {
  };
  const removePanel = client.addWorkspacePanel({
    id: "side-chat",
    title: messages.message("panelTitle"),
    icon: "MessagesSquare",
    context: "agent",
    locations: ["explorer", "workspace"],
    Component: SideChatPanel
  });
  const stopAndroid = androidSelection(client);
  return () => {
    stopAndroid?.();
    removePanel();
  };
}
export {
  contribute as default
};
