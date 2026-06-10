import gameQueryService from "./internal/services/gameQueryService.js";

export const GameModuleApi = {

    findById: (id) => gameQueryService.findById(id)
}