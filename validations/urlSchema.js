import {z} from "zod";

export const createUrlSchema=z.object({
    oringinal_url:z.string().url("Invalid Url formate"),
    short_url:z.string().min(3, "Alias must be at least 3 characters").max(20, "Alias must be at most 20 characters")
});