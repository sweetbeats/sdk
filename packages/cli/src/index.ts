export { parseCommand, USAGE, type ParsedArgs, type UploadOptions } from './args.ts';
export { runUpload, type UploadReport } from './upload-command.ts';
// What a login that produces a credential some other way (the device flow) needs:
// the command runner, and the stores it writes through.
export { runCli } from './cli.ts';
export type { Deps } from './command.ts';
export { nodeDeps } from './node-deps.ts';
export {
  configStore,
  credentialStore,
  type ConfigStore,
  type Credential,
  type CredentialStore,
  type StorePort,
} from './store.ts';
