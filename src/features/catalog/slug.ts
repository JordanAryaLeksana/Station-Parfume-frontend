import axios from "axios";

import { getProductDetail } from "./api";

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MAX_SLUG_LENGTH = 100;

export function isProductSlug(slug: string): boolean {
  return slug.length <= MAX_SLUG_LENGTH && SLUG_PATTERN.test(slug);
}

export async function isUnknownProduct(slug: string): Promise<boolean> {
  if (!isProductSlug(slug)) return true;

  try {
    return (await getProductDetail(slug)).slug !== slug;
  } catch (error) {
    return axios.isAxiosError(error) && error.response?.status === 404;
  }
}
