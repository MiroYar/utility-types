/**
 * @example
 * type MyType = {
 *      a: string
 *      b: never
 * }
 *
 * OmitNever<MyType>
 *
 * // { a: string }
 */
export type OmitNever<T> = Pick<
  T,
  {
    [Prop in keyof T]: [T[Prop]] extends [never] ? never : Prop;
  }[keyof T]
>;

/**
 * @example
 * type Type1 = { a: string; b: number }
 *
 * type Type2 = { b: boolean; c: string }
 *
 * Override<Type1, Type2>
 *
 * // {
 * //   a: string
 * //   b: boolean
 * //   c: string
 * // }
 */
export type Override<T, U> = Omit<T, keyof U> & U;

/**
 * @example
 * type Type = {
 *   a: string;
 *   b?: string;
 *   c?: number;
 * };
 *
 * Concrete<Type>
 *
 * // {
 * //   a: string;
 * //   b: string;
 * //   c: number;
 * // }
 */
export type Concrete<Type> = {
  [Property in keyof Type]-?: Type[Property];
};

/**
 * @example
 * type Type = {
 *   a: string;
 *   b?: string;
 *   c?: number;
 * };
 *
 * Inconcrete<Type>
 *
 * // {
 * //   a?: string;
 * //   b?: string;
 * //   c?: number;
 * // }
 */
export type Inconcrete<Type> = {
  [Property in keyof Type]?: Type[Property];
};
