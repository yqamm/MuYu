export const NAV_ID: string = 'muyu_main_navigation';
/**
 * 打开一个「按路由参数渲染」的二级页。
 *
 * 显式使用 NEW_INSTANCE：同一路由再次入栈时一定拿新实例，
 * 避免复用旧页面导致 aboutToAppear 不执行、构造参数不刷新。
 */
export function pushParamPage(pathStack: NavPathStack | undefined, name: string, param: Object): void {
    if (pathStack === undefined) {
        return;
    }
    pathStack.pushPath(new NavPathInfo(name, param), { launchMode: LaunchMode.NEW_INSTANCE });
}
