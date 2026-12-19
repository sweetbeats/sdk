import { Schema } from 'effect';
export type HexColor = string & {
    _hexColorBrand: 'HexColor';
};
export declare const HexColor: Schema.refine<HexColor, Schema.String>;
export declare const hexColor: (value: string) => HexColor;
