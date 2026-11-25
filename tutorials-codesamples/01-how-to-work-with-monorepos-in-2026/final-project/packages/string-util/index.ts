export default class StringUtil {
  static removeEmptySpaces(str: string): string {
    return str.replace(/\s/g, '')
  }

  static isEmpty(str: string): boolean {
    return str.length === 0
  }
}
