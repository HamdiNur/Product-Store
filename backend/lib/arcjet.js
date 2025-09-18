import arcjet,{tokenBucket,shield,detectBot} from "@arcjet/node";

import "dotenv/config";

//inital arcjet.

export const aj=arcjet({
    key:process.env.ARCJET_KEY,
    characteristics:["ip.src"],
        rules: [
            //shield protects your app common attack e.g SQL INJECTION X55 CSRF attacks

            shield({mode:"LIVE"}),
            detectBot({
                mode:"LIVE",
                //blocks all bots except search Engine
            allow:[
                "CATEGORY:SEARCH_ENGINE"//SEE FULL LIST AT HT
            ]
            }),
            //rate Limitting
            


            tokenBucket({
                mode:"LIVE",
                refillRate:5,
                interval:10,
                capacity:10,
            })
        ]
    
})