import { supportedLangs, defaultLang, Lang } from "../config";

export const isValidLang = (lang: string): lang is Lang =>
  supportedLangs.includes(lang as Lang);

export const getValidLang = (raw: string | undefined): Lang =>
  isValidLang(raw ?? "") ? (raw as Lang) : defaultLang;
