import type { UnknownAction } from '@reduxjs/toolkit';

interface PendingAction extends UnknownAction {
  type: `${string}/pending`;
}

interface RejectedAction extends UnknownAction {
  type: `${string}/rejected`;
  error: { message?: string; name: string };
}

interface FulfilledAction extends UnknownAction {
  type: `${string}/fulfilled`;
  payload: unknown;
}

export function isPendingAction(action: UnknownAction): action is PendingAction {
  return typeof action.type === 'string' && action.type.endsWith('/pending');
}

export function isRejectedAction(action: UnknownAction): action is RejectedAction {
  return typeof action.type === 'string' && action.type.endsWith('/rejected');
}

export function isFulfilledAction(action: UnknownAction): action is FulfilledAction {
  return typeof action.type === 'string' && action.type.endsWith('/fulfilled');
}
