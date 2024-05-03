import checkpointsModule from "./modules/checkpoints"
import validatorsModule from './modules/validators'
import delegatorsModule from './modules/delegators'
import type { Express } from "express"
// import { checkpointTypeDefs, checkpointResolver } from "./modules/checkpoint/graph"
// author : @ramestta

// temporary: will remove in future
// let checkpointTypeDefs: any
// let checkpointResolver: any

export default {
    initRest: (app: Express): void => {
        checkpointsModule.init(app)
        validatorsModule.init(app)
        delegatorsModule.init(app)
    },
    // initGraph: () => {
    //     return {
    //         typeDefs: `
    //         ${checkpointTypeDefs}
    //         `
    //         ,
    //         resolvers: {
    //             Query: {
    //                 ...checkpointResolver.Query,
    //             },
    //             Mutation: {
    //                 ...checkpointResolver.Mutation,

    //             }
    //         }
    //     }
    // }
}
