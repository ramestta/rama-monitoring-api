import { Checkpoint, Prisma, type User } from "@prisma/client"
import { prisma } from "../../../config"
import { GraphQLResolveInfo } from "graphql"
import { infoExtractForGraphql } from "../../../shared/infoExtractForGraphql"


export const CheckpointById = async (id: any, includes?: { checkpoint: boolean }, info?: GraphQLResolveInfo): Promise<Checkpoint | null> => {
    try {
        const select = info ? infoExtractForGraphql(info) : []
        const isCheckpoint = select.includes("checkpoints")
        return await prisma.checkpoint.findFirst({
            where: {
                id: id
            }
        })
    } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
            if (e.code === 'P2001') {
                console.log(
                    'data does not exist'
                )
            }
        }
        throw e
    }
}

export const AllCheckpoint = async (includes?: { checkpoint: boolean }, info?: GraphQLResolveInfo): Promise<Checkpoint[] | null> => {
    try {
        const select = info ? infoExtractForGraphql(info) : []
        const isCheckpoint = select.includes("checkpoints")
        return await prisma.checkpoint.findMany()
    } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
            // The .code property can be accessed in a type-safe manner
            if (e.code === 'P2001') {
                console.log(
                    'data does not exist'
                )
            }
        }
        throw e
    }
}