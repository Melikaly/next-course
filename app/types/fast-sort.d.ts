declare module 'fast-sort' {
  interface SortFn {
    <T>(arr: T[]): {
      asc(selector?: (item: T) => any): T[];
      desc(selector?: (item: T) => any): T[];
    };
  }

  const sort: SortFn;
  export default sort;
}
