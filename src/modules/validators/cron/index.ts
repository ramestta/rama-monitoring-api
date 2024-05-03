
import { request, gql, GraphQLClient } from 'graphql-request';
import { prisma } from '../../../config';
import { Validator } from '@prisma/client';
import { Web3 } from 'web3'

import { StakingClient } from '@ramestta/rama-staking'
import { Web3ClientPlugin } from '@ramestta/rama-web3'
import { use } from '@ramestta/ramajs'

// var web3 = new Web3('https://polygon-rpc.com');

const mainRPC = "https://polygon-rpc.com";

const childRPC = "https://blockchain.ramestta.com";

use(Web3ClientPlugin);

const stakingClient = new StakingClient();

async function getStakeClient(isMainnet: boolean, version: string, ramaRPC: string, polygonRPC: string) {
    const _network = isMainnet ? "mainnet" : "testnet";
    return stakingClient.init({
        network: _network,
        version: version,
        parent: {
            provider: polygonRPC,
            defaultConfig: {
                from: ''
            },
        },
        child: {
            provider: ramaRPC,
            defaultConfig: {
                from: ''
            },
        }
    });
}



const endpoint = process.env.SUBGRAPH_URL ?? "https://api.studio.thegraph.com/query/67334/ramestta-root-subgraph/version/latest"
const client = new GraphQLClient(endpoint, {});

// const validatorsQuery = gql`
//     query {
//         validators {
//             activationEpoch
//             # auctionAmount
//             commissionRate
//             deactivationEpoch
//             delegatedStake
//             id
//             isInAuction
//             jailEndEpoch
//             # liquidatedRewards
//             # nonce
//             owner
//             selfStake
//             signer
//             signerPubKey
//             status
//             totalStaked
//             validatorId
//     }
//     }
//   `

const validatorQuery = gql`
    query  getValidatorById($id: ID!){
            validator(id: $id) {
                    activationEpoch
                    auctionAmount
                    commissionRate
                    deactivationEpoch
                    delegatedStake
                    id
                    isInAuction
                    jailEndEpoch
                    # liquidatedRewards
                    # nonce
                    owner
                    selfStake
                    signer
                    signerPubKey
                    status
                    totalStaked
                    validatorId
               }  
    }  
  `
// const delegatorQuery = gql`
// query getDelegatorById($id:ID!){
//     delegator(id:$id){
//             counter
//             claimedRewards
//             unclaimedAmount
//             # address
//     }
// }
// `

export const saveValidatorsInfo = async (ID: string) => {
    // if (ID === undefined) {
    //     console.log("ID is undefined. Cannot proceed.");
    //     return;
    // }
    const id = `validator:${ID}`
    // const delegatorid = `delegator:2:0xf4157a60d718513fc1f3bb51d36ada068c59d575`
    // console.log("ID:", id); // Log the ID being used
    await getStakeClient(true, "v1", childRPC, mainRPC)
    const dataResult = await stakingClient.stakeManager.getValidatorDetails(ID) as any
    console.log({ dataResult })



    // const delegatorResult = await client.request(delegatorQuery, { id: delegatorid }) as { delegator: any }
    // console.log("========>119", delegatorResult);
    const validatorResult = await client.request(validatorQuery, { id: id }) as { validator: any }
    // const result = await client.request(validatorsQuery) as { validators: any }
    console.log("======>123 result", validatorResult);
    const signerAddress = validatorResult.validator.signer
    var web3 = new Web3(mainRPC);
    var balance = await web3.eth.getBalance(signerAddress);
    // console.log({ balance })



    // await prisma.validator.createMany({
    //     data: validatorResult.validator
    // })

    const data: Validator = {
        ...validatorResult.validator,
        signerMaticBalance: balance.toString(),
        // delegatorCount: delegatorResult.delegator.counter,
        // delegatorClaimedRewards: delegatorResult.delegator.claimedRewards,
        // delegatorUnclaimedRewards: delegatorResult.delegator.unclaimedAmount,
        contractAddress: dataResult.contractAddress,

    }

    await createOrUpdate(id, data as any)
}

const createOrUpdate = async (id: string, data: Validator) => {
    try {
        const validator = await prisma.validator.findFirst({
            where: {
                id: id
            }
        })
        if (!validator) {
            try {
                await prisma.validator.create({
                    data: data
                });
            } catch (error) {
                console.log({ error })
            }

        } else {
            try {

                await prisma.validator.update({
                    where: {
                        id: id
                    },
                    data: {
                        signerMaticBalance: data.signerMaticBalance,
                        contractAddress: data.contractAddress,
                        delegatorCount: data.delegatorCount,
                        delegatorClaimedRewards: data.delegatorClaimedRewards?.toString(),
                        delegatorUnclaimedRewards: data.delegatorUnclaimedRewards
                    }

                })
            } catch (error) {
                console.log({ error })
            }
        }
    } catch (error) {

    }


}
