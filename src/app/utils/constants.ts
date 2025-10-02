/**
 * Diccionario que mapea los códigos de estado de una orden
 * a su representación en español.
 *
 * @constant
 * @type {Record<string, string>}
 * @readonly
 *
 * @property {string} accepted           Código "accepted": orden aceptada.
 * @property {string} ready_to_pick_up   Código "ready_to_pick_up": lista para recoger.
 * @property {string} canceled           Código "canceled": orden cancelada.
 * @property {string} pending            Código "pending": orden pendiente.
 * @property {string} rejected           Código "rejected": orden rechazada.
 * @property {string} completed          Código "completed": orden completada.
 */
export const status: Record<string,string> = {
    "accepted": "aceptada",
    "ready_to_pick_up": "listo para recoger",
    "canceled": "cancelada",
    "pending": "pendiente",
    "rejected": "rechazada",
    "completed": "completada"
}