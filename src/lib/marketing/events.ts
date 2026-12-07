export const MARKETING_EVENTS = {
  signupCompleted: 'signup_completed',
  leadSubmitted: 'lead_submitted',
  consultationRequested: 'consultation_requested',
  checkoutStarted: 'checkout_started',
  trialStarted: 'trial_started',
  purchaseCompleted: 'purchase_completed',
  subscriptionActivated: 'subscription_activated',
  subscriptionCancelled: 'subscription_cancelled',
} as const;

export type MarketingEventKind =
  | 'trial'
  | 'first_payment'
  | 'renewal'
  | 'activation'
  | 'cancellation'
  | 'lead'
  | 'consultation';

export type MarketingEventPayload = {
  cid?: string | null;
  kind?: MarketingEventKind | null;
};