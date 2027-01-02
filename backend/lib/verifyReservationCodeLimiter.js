import { rateLimit,ipKeyGenerator } from 'express-rate-limit'

const verifyReservationCodeLimiter = rateLimit({
    windowMs : 10*60*1000,
    limit : 5,
    keyGenerator : (req)=>{
        // keyGenerator must return string : 
        if(req.params.itemId) return req.params.itemId.toString();

        // the ip if above does not match and it falls in a group  : 
        return ipKeyGenerator(req.ip, 56)
    },
    standardHeaders: true,
    legacyHeaders: false,
    ipv6Subnet: 56,
    message: {message : 'Too many verification attempts. Please try again after 10 minutes.'}

})
export default verifyReservationCodeLimiter