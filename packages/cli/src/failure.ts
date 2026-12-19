import isNil from 'lodash/isNil.js';
import {
  AccentContrastSchema,
  BadRequestSchema,
  ConflictSchema,
  ForbiddenSchema,
  NotFoundSchema,
  PlanLimitReachedSchema,
  PlatformUnreachableSchema,
  PreconditionFailedSchema,
  StationReadOnlySchema,
  TooManyRequestsSchema,
  UnauthorizedSchema,
  UnprocessableEntitySchema,
  type ProblemTag,
} from '@sweet.beats/console-api';
import { strongFromEntries, strongKeys } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import { isRecord, renderJson } from './render.ts';
import { redact } from './store.ts';

// A failed request, shown. The contract's errors are problem documents (RFC
// 9457), but the client hands back the error class, which has lost `type`,
// `title` and `status`: they are written back by encoding the class through the
// schema that declared it, so the CLI prints what the station sent and not a
// second copy of the titles.

const problemSchemas = {
  BadRequest: BadRequestSchema,
  Unauthorized: UnauthorizedSchema,
  Forbidden: ForbiddenSchema,
  NotFound: NotFoundSchema,
  Conflict: ConflictSchema,
  PreconditionFailed: PreconditionFailedSchema,
  UnprocessableEntity: UnprocessableEntitySchema,
  AccentContrast: AccentContrastSchema,
  PlanLimitReached: PlanLimitReachedSchema,
  StationReadOnly: StationReadOnlySchema,
  PlatformUnreachable: PlatformUnreachableSchema,
  TooManyRequests: TooManyRequestsSchema,
} as const satisfies Record<ProblemTag | 'PlatformUnreachable' | 'TooManyRequests', Schema.Top>;

type KnownTag = keyof typeof problemSchemas;

const isKnownTag = (tag: string): tag is KnownTag => Object.hasOwn(problemSchemas, tag);

type Problem = {
  readonly type: string | undefined;
  readonly title: string;
  readonly status: number | undefined;
  readonly detail: string | undefined;
};

const PROBLEM_MEMBERS = new Set(['type', 'title', 'status', 'instance', '_tag']);

const detailOf = (document: Readonly<Record<string, unknown>>): string | undefined => {
  const rest = strongKeys(document).filter((key) => !PROBLEM_MEMBERS.has(key));
  const reason = document['reason'];
  return typeof reason === 'string'
    ? reason
    : rest.length === 0
      ? undefined
      : JSON.stringify(strongFromEntries(rest.map((key) => [key, document[key]])));
};

// The status of an HTTP failure that is not one of the contract's errors (a
// rate limiter's plain-text 429, a proxy's 502).
const statusOf = (error: unknown): number | undefined => {
  const response = isRecord(error)
    ? isRecord(error['response'])
      ? error['response']
      : isRecord(error['reason']) && isRecord(error['reason']['response'])
        ? error['reason']['response']
        : undefined
    : undefined;
  return typeof response?.['status'] === 'number' ? response['status'] : undefined;
};

const problemOf = (error: unknown): Problem => {
  const tag = isRecord(error) ? error['_tag'] : undefined;
  if (typeof tag === 'string' && isKnownTag(tag)) {
    const encoded = Schema.encodeUnknownResult(problemSchemas[tag])(error);
    if (Result.isSuccess(encoded) && isRecord(encoded.success)) {
      const document = encoded.success;
      return {
        type: typeof document['type'] === 'string' ? document['type'] : undefined,
        title: typeof document['title'] === 'string' ? document['title'] : tag,
        status: typeof document['status'] === 'number' ? document['status'] : undefined,
        detail: detailOf(document),
      };
    }
  }
  const message = error instanceof Error ? error.message : `${error}`;
  const status = statusOf(error);
  return isNil(status)
    ? { type: undefined, title: message, status, detail: undefined }
    : { type: undefined, title: `the station answered ${status}`, status, detail: message };
};

// The text for stderr. Under `--json` the problem is its own JSON, one line a
// parser can read; otherwise the members a person needs, one to a line.
export const renderFailure = (
  error: unknown,
  options: { readonly json: boolean; readonly secrets: readonly string[] },
): string => {
  const problem = problemOf(error);
  const members = {
    ...(isNil(problem.type) ? {} : { type: problem.type }),
    title: problem.title,
    ...(isNil(problem.status) ? {} : { status: problem.status }),
    ...(isNil(problem.detail) ? {} : { detail: problem.detail }),
  };
  const text = options.json
    ? renderJson(members)
    : [
        `error: ${members.title}`,
        ...(isNil(problem.status) ? [] : [`  status: ${problem.status}`]),
        ...(isNil(problem.detail) ? [] : [`  detail: ${problem.detail}`]),
        ...(isNil(problem.type) ? [] : [`  type:   ${problem.type}`]),
      ].join('\n');
  return redact(text, options.secrets);
};
