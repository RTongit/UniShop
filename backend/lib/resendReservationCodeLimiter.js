import { rateLimit } from 'express-rate-limit'

const resendReservationCodeLimiter = rateLimit({
    windowMs : 10*60*1000,
    limit : 3,
    standardHeaders: true,
    legacyHeaders: false,
    ipv6Subnet: 56,
    message: {message : 'Too many reservation code requests. Please try again after 10 minutes.'}

})
export default resendReservationCodeLimiter