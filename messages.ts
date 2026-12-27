import { defineTranslations } from "@getpaseo/plugin/client";
import en from "./en.json";
import uk from "./uk.json";

export const messages = defineTranslations({ resources: { en, uk } });
