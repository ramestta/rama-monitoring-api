import { Prisma, Validator, } from "@prisma/client"
import { prisma } from "../../../config"
import { GraphQLResolveInfo } from "graphql"
import { infoExtractForGraphql } from "../../../shared/infoExtractForGraphql"


export const ValidatorById = async (id: any, includes?: { validator: boolean }, info?: GraphQLResolveInfo): Promise<Validator | null> => {
    try {
        const select = info ? infoExtractForGraphql(info) : []
        const isValidator = select.includes("validators")
        return await prisma.validator.findFirst({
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

export const AllValidator = async (includes?: { validator: boolean }, info?: GraphQLResolveInfo): Promise<Validator[] | null> => {
    try {
        const select = info ? infoExtractForGraphql(info) : []
        const isValidator = select.includes("validators")
        return await prisma.validator.findMany()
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
export const SignerAddress = async (includes?: { validator: boolean }, info?: GraphQLResolveInfo) => {
    try {
        const select = info ? infoExtractForGraphql(info) : []
        const isValidator = select.includes("validators")
        return await prisma.validator.findMany({
            select: {
                validatorId: true,
                signer: true,
                signerMaticBalance: true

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






