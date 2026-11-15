/**
 * ============================================================================
 * ANFAS TURKISH GRILL — ONLINE ORDERING & CART FEATURE TOGGLE
 * ============================================================================
 * 
 * Master toggle switch for online cart & WhatsApp checkout features.
 * 
 * 🔘 TURN ON / OFF SWITCH:
 * 
 * - Set `ENABLE_ONLINE_ORDERING = false` (CURRENT):
 *     ✓ Temporarily disables the cart drawer and WhatsApp ordering.
 *     ✓ Presents the restaurant as an elegant, clean luxury digital menu.
 *     ✓ Keeps 100% of the cart codebase, design, WhatsApp flow, and table
 *       selection logic backed up and preserved in place.
 * 
 * - Set `ENABLE_ONLINE_ORDERING = true`:
 *     ✓ Instantly reactivates:
 *         - Header brand red cart button with live badge counter.
 *         - Signature dishes & menu items "Add to Cart" and Steppers (+/-).
 *         - Casseroles & dish modifiers customizer modal.
 *         - Slide-over Anfas WhatsApp Cart Drawer (dine-in, takeaway, table
 *           number validation, special instructions, and WhatsApp formatting).
 *         - Floating mobile cart summary bar with items count and subtotal.
 *         - Taqyeemi Google reviews flow upon return from WhatsApp.
 */
export const ENABLE_ONLINE_ORDERING: boolean = false;
