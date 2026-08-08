import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getAllProducts, getProductById, getCartItems, addToCart, updateCartItemQuantity, removeFromCart, clearCart } from "./db";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,

  products: router({
    list: publicProcedure.query(async () => {
      return getAllProducts();
    }),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getProductById(input.id);
      }),
  }),

  cart: router({
    getItems: publicProcedure.query(async ({ ctx }) => {
      return getCartItems(ctx.user.id);
    }),
    addItem: publicProcedure
      .input(z.object({ productId: z.number(), quantity: z.number(), variantOption: z.string().optional() }))
      .mutation(async ({ ctx, input }) => {
        return addToCart(ctx.user.id, input.productId, input.quantity, input.variantOption);
      }),
    updateQuantity: publicProcedure
      .input(z.object({ cartItemId: z.number(), quantity: z.number() }))
      .mutation(async ({ input }) => {
        return updateCartItemQuantity(input.cartItemId, input.quantity);
      }),
    removeItem: publicProcedure
      .input(z.object({ cartItemId: z.number() }))
      .mutation(async ({ input }) => {
        return removeFromCart(input.cartItemId);
      }),
    clear: publicProcedure.mutation(async ({ ctx }) => {
      return clearCart(ctx.user.id);
    }),
  }),

  ai: router({
    chat: publicProcedure
      .input(z.object({
        messages: z.array(z.object({
          role: z.enum(["system", "user", "assistant"]),
          content: z.string(),
        }))
      }))
      .mutation(async ({ input }) => {
        const systemPrompt: { role: "system"; content: string } = {
          role: "system",
          content: "You are LILY's assistant. You help customers with skincare recommendations, beauty tips, and questions about LILY's products. Be friendly, knowledgeable, and professional."
        };
        const response = await invokeLLM({
          messages: [systemPrompt, ...input.messages],
        });
        return response.choices[0].message.content as string;
      }),
  }),
});

export type AppRouter = typeof appRouter;
