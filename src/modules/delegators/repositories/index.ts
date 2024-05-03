import { Delegator, Prisma } from "@prisma/client"
import { prisma } from "../../../config"
import { GraphQLResolveInfo } from "graphql"
import { infoExtractForGraphql } from "../../../shared/infoExtractForGraphql"


export const DelegatorById = async (id: any, includes?: { delegator: boolean }, info?: GraphQLResolveInfo): Promise<Delegator | null> => {
    try {
        const select = info ? infoExtractForGraphql(info) : []
        const isDelegator = select.includes("delegators")
        return await prisma.delegator.findFirst({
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

export const AllDelegator = async (includes?: { delegator: boolean }, info?: GraphQLResolveInfo): Promise<Delegator[] | null> => {
    try {
        const select = info ? infoExtractForGraphql(info) : []
        const isDelegator = select.includes("delegators")
        return await prisma.delegator.findMany()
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

