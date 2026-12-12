/**
 * 确保命名空间存在，若不存在则自动加上`minecraft:`命名空间
 * @param identifier 要检查的标识符
 * @return 存在命名空间的标识符
 */
export function ensureNamespace(identifier: string): string {
  if (identifier.includes(":")) {
    return identifier;
  }
  return `minecraft:${identifier}`;
}

/**
 * 确保命名空间**不**存在，若存在则自动去掉命名空间
 * @param identifier 要检查的标识符
 * @return 不存在命名空间的标识符
 */
export function ensureNoNamespace(identifier: string): string {
  if (identifier.includes(":")) {
    return identifier.split(":")[1];
  }
  return identifier;
}
