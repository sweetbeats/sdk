declare const lengthyString: unique symbol;
export type StringWithLength = string & {
    [lengthyString]: never;
};
/**
 * An explicit replacement for the || behavior with strings
 * @returns whether or not input is a non-empty string
 */
export declare function isNonEmptyString(input: string | undefined | null): input is StringWithLength;
export {};
