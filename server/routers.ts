import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getAllProducts, getProductById, getCartItems, addToCart, updateCartItemQuantity, removeFromCart, clearCart } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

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
      if (!ctx.user) return [];
      return getCartItems(ctx.user.id);
    }),
    addItem: publicProcedure
      .input(z.object({ productId: z.number(), quantity: z.number(), grindOption: z.string().optional() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        return addToCart(ctx.user.id, input.productId, input.quantity, input.grindOption);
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
      if (!ctx.user) throw new Error("Not authenticated");
      return clearCart(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
