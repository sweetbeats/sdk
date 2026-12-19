import { Schema } from 'effect';
export type Uuid<T = unknown> = string & {
    _uuidBrand: 'Uuid';
    _type: T;
};
export declare const Uuid: <T>() => Schema.refine<Uuid<T>, Schema.String>;
export declare const newUuid: <T>() => Uuid<T>;
export declare const isUuid: <T>(v: unknown) => v is Uuid<T>;
export type MemberId = string & {
    _memberIdBrand: 'MemberId';
};
export declare const MemberId: Schema.refine<MemberId, Schema.String>;
export declare const isMemberId: (v: unknown) => v is MemberId;
export declare const newMemberId: () => MemberId;
