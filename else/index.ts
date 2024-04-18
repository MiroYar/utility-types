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
 * type User = {
 *   a: string;
 *   b?: string;
 *   c?: number;
 * };
 *
 * Concrete<User>
 *
 * // {
 * //   id: string;
 * //   name: string;
 * //   age: number;
 * // }
 */
export type Concrete<Type> = {
  [Property in keyof Type]-?: Type[Property];
};
