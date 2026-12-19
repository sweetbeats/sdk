import { Schema } from 'effect';
export declare const BuiltInRoleName: readonly ['owner', 'manager', 'dj', 'observer', 'guest'];
export type BuiltInRoleName = (typeof BuiltInRoleName)[number];
export declare const isBuiltInRole: (role: string) => role is BuiltInRoleName;
export type CustomRoleName = string & {
    _customRoleNameBrand: 'CustomRoleName';
};
export declare const CustomRoleName: Schema.refine<CustomRoleName, Schema.String>;
export declare const RoleName: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
export type RoleName = typeof RoleName.Type;
