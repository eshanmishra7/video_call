import { chatClient } from "../lib/Stream.js";
export async function getStreamToken(req,res){
    try{
        const token=chatClient.createToken(req.user.clerkId.toString());

        res.status(200).json({
            token,
            userId:req.user.clerkId.toString(),
            userName:req.user.name,
            userImage:req.user.profileImage,
        });
    }
    catch(error){

        console.error("Error in getStreamToken:",error);
        res.status(500).json({message:'Internal server error'});

    }
}