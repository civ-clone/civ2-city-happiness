import { PendingEffectRegistry } from '@civ-clone/core-pending-effect';
import Captured from '@civ-clone/core-city/Rules/Captured';
import Transferred from '@civ-clone/core-city/Rules/Transferred';
export declare const getRules: (
  pendingEffects?: PendingEffectRegistry
) => (Captured | Transferred)[];
export default getRules;
