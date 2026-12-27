import mongoose from 'mongoose';
import Purchase from "../models/Purchase.js";
import Item from "../models/ItemModel.js";

export default async function expireDueReservations() {
    try {

        const now = new Date();
        // Find reserved purchases whose expiresAt time has passed.
        const expiredPurchases = await Purchase.find({status : "reserved",expiresAt : {$lt : now}});

        if(expiredPurchases.length==0) return;

        // For each purchase:
        for(let i = 0;i<expiredPurchases.length;i++) {
            // start a session : 
            const session = await mongoose.startSession();
            try {
                await session.withTransaction(async ()=>{
                    // mark the purchase as expired
                    const expiredPurchase = await Purchase.findOneAndUpdate({_id : expiredPurchases[i]._id,status : "reserved",expiresAt : {$lt : now}},
                       {$set : {status : "expired"}},
                       {session,returnDocument: "after"}
                    );
                    if(!expiredPurchase) return

                    // change its reserved item back to available
                    const availableItem = await Item.findOneAndUpdate({_id : expiredPurchase.item,seller :expiredPurchase.seller,status : "reserved"},
                       {$set : {status : "available"}},
                       {session,returnDocument: "after"}
                    );

                    if (!availableItem) {
                       throw new Error("Could not reopen the reserved item.");
                    }
                })

            }
            catch(error) {console.log(`Could not expire reservation ${expiredPurchases[i]._id}: , ${error.message}`)}
            finally {await session.endSession()}   
        }

    }
    catch(error) {
        throw error;
    }
}