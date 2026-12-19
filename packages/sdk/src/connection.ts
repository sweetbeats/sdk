import { Context } from 'effect';
import type { SweetBeatsConfig } from './config.ts';

export class SweetBeatsConnection extends Context.Service<SweetBeatsConnection, SweetBeatsConfig>()(
  '@sweet.beats/sdk/SweetBeatsConnection',
) {}
