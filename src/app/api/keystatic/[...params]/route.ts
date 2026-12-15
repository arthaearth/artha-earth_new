import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

/**
 * Обробник створюється при першому запиті, а не при імпорті: без змінних KEYSTATIC_* (їх ще не створено)
 * збірка все одно проходить, а помилка про відсутні змінні зʼявляється лише в адмінці.
 */
type Handler = ReturnType<typeof makeRouteHandler>;
let handler: Handler | undefined;
const get = () => (handler ??= makeRouteHandler({ config }));

export const GET: Handler["GET"] = (req, ...rest) => get().GET(req, ...rest);
export const POST: Handler["POST"] = (req, ...rest) => get().POST(req, ...rest);
