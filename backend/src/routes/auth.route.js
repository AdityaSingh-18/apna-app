import {
    checkInvitationController,
    registerController,
    loginController,
} from '../controllers/auth.controller.js';

export const authRoute = async (fastify) => {
    fastify.post('/check-invitation', checkInvitationController);
    fastify.post('/register', registerController);
    fastify.post('/login', loginController);
};