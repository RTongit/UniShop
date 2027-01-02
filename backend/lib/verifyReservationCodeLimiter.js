import { rateLimit } from 'express-rate-limit'

const verifyReservationCodeLimiter = rateLimit({
    windowMs : 10*60*1000,
    limit : 5,
    standardHeaders: true,
    legacyHeaders: false,
    ipv6Subnet: 56,
    message: {message : 'Too many verification attempts. Please try again after 10 minutes.'}

})
export default verifyReservationCodeLimiter