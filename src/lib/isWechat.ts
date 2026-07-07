/**
 * 判断当前是否为微信内置浏览器（含小程序 webview、朋友圈打开、企业微信等）。
 * 依据 UA 中的 MicroMessenger 标识。SSR 场景下会返回 false。
 */
export function isWechatBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /MicroMessenger/i.test(navigator.userAgent);
}
