import { request, gql, GraphQLClient } from 'graphql-request';
import { prisma } from '../../../config';
// import { Checkpoint } from '@prisma/client';
// import Web3 from 'web3';
// import contractABI from './contractABI.json'




const endpoint = process.env.SUBGRAPH_URL ?? "https://api.studio.thegraph.com/query/67334/pingaksha-root-subgraph/version/latest"
const client = new GraphQLClient(endpoint, {});



// const provider = "https://rpc.ankr.com/polygon_mumbai";
// const web3 = new Web3(provider);

// const contractAddress = "0x4DeB327E827B48134F6ae1Ba1443145a3ECeb1A9";
// // const contract = new ether.Contract(contractAddress, contractABI, provider);
// const contract = new web3.eth.Contract(contractABI, contractAddress);
// async function getDetails() {
//     try {
//         const data = await contract.methods.validators(1).call(); // Replace `getData` with your actual getter function name
//         console.log('Data from contract:', data);
//         return data;
//     } catch (error) {
//         console.error('Error fetching data from contract:', error);
//     }
// }

const checkpointsQuery = gql`
 query {
    checkpoints {
        checkpointNumber
        proposer
        # reward
        timestamp
        id
        transactionHash
    }
 }`
export const saveCheckpointsInfo = async () => {
    // const id = `checkpoint:${ID}`
    try {
        const CheckpointResult = await client.request(checkpointsQuery) as { checkpoints: any }
        // console.log("======>123 result", CheckpointResult);

        // const delegatorsReward = await getDetails();

        await prisma.checkpoint.createMany({
            data: CheckpointResult.checkpoints
        })
        // const checkpoint = await prisma.checkpoint.findMany({
        //     where: {
        //         id: 'validator:1'
        //     }
        // })
        // console.log({ checkpoint });


    } catch (error) {
        console.error("An error occurred while fetching data:", error);
    }
}

// const createOrUpdate = async (id: string, data: Checkpoint) => {
//     try {
//         const checkpoint = await prisma.checkpoint.findFirst({
//             where: {
//                 id: id
//             }
//         })
//         if (!checkpoint) {
//             try {
//                 await prisma.checkpoint.create({
//                     data: data
//                 });
//             } catch (error) {
//                 console.log({ error })
//             }

//         } else {
//             try {

//                 await prisma.checkpoint.update({
//                     where: {
//                         id: id
//                     },
//                     data: {
//                         delegatorsReward: data.delegatorsReward,

//                     }

//                 })
//             } catch (error) {
//                 console.log({ error })
//             }
//         }
//     } catch (error) {
//     }
// }
