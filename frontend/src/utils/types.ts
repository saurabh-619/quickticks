export type ObjectKeys<T> = {
  [K in keyof T]: string;
};
