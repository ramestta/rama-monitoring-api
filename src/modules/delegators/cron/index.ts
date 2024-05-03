import { request, gql, GraphQLClient } from 'graphql-request';
import { prisma } from '../../../config';
// import { Checkpoint } from '@prisma/client';



const endpoint = process.env.SUBGRAPH_URL ?? "https://api.studio.thegraph.com/query/67334/pingaksha-root-subgraph/version/latest"
const client = new GraphQLClient(endpoint, {});


const delegatorUnbondQuery = gql`
 query {
    delegatorUnbonds {
        unbondClaimedTimeStamp
        unbondClaimedTxHash
        unbondStartedTimeStamp
        unbondStartedTxHash
    }
 }`

const delegatorQuery = gql`
 query getDelegatorById($id:ID!){
    delegator(id:$id) {
        id
        validatorId
        claimedRewards
    }
 }`

export const saveDelegatorsInfo = async () => {
    try {

        const delegatorid = `delegator:2:0xf4157a60d718513fc1f3bb51d36ada068c59d575`
        const delegatorUnbondsResult = await client.request(delegatorUnbondQuery) as { delegatorUnbonds: any }
        console.log("======>32 result", delegatorUnbondsResult);

        const delegatorResult = await client.request(delegatorQuery, { id: delegatorid }) as { delegator: any }
        console.log({ delegatorResult })

        await prisma.delegator.createMany({
            data: delegatorResult.delegator

        })

    } catch (error) {
        console.error("An error occurred while fetching data:", error);
    }
}